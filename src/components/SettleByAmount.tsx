import { useMemo, useState } from 'react'
import { parseMoney } from '../lib/quickEntry'
import { suggestSettlement } from '../lib/settle'
import { formatDate, moneyFull } from '../lib/format'
import { settleFee } from '../lib/fee'
import type { FeeDisplay, Transaction } from '../types'

interface Props {
  name: string
  rows: Transaction[]
  /** Taxa de uso do cartão ainda em aberto (a calculada, sem arredondamento). */
  fee?: number
  /** Regra da taxa da pessoa: embutida ou arredondada fica diluída nas compras; sem regra, a taxa é uma linha à parte. */
  display?: FeeDisplay | null
  /**
   * `feePaid`: a taxa ficou toda paga. `credit`: o que sobrou de verdade, que vira crédito.
   * `feePart`: parte da taxa que já entrou (pagamento parcial), quando ela não foi toda paga.
   */
  onConfirm: (paidIds: string[], feePaid: boolean, credit: number, feePart: number) => Promise<void> | void
  onCancel: () => void
}

const KIND_LABEL = { exata: 'Fecha certinho', perto: 'Chega perto', antigas: 'Pelas mais antigas' } as const
const cents = (value: number) => Math.round(Number(value) * 100)

/**
 * Painel "Pagou um valor": o usuário digita o que a pessoa mandou e o robô sugere o que ficou pendente.
 * Os valores comparados são os que a pessoa viu na cobrança: com a taxa embutida, cada compra já leva a parte dela da taxa.
 */
export default function SettleByAmount({ name, rows, fee = 0, display = null, onConfirm, onCancel }: Props) {
  const open = useMemo(() => rows.filter((row) => row.status !== 'paid'), [rows])
  const plan = useMemo(() => settleFee(open.map((row) => cents(Number(row.amount))), cents(fee), display), [open, fee, display])
  const seen = useMemo(() => new Map(open.map((row, i) => [row.id, plan.visible[i]])), [open, plan])
  const owed = plan.owed / 100
  const [raw, setRaw] = useState('')
  const [choice, setChoice] = useState(0)
  const value = parseMoney(raw)
  const sent = value !== null && value > 0 ? cents(value) : 0
  const coversAll = sent > 0 && sent >= plan.rowsVisible
  const options = useMemo(() => (sent && !coversAll ? suggestSettlement(open.map((row) => ({ id: row.id, amount: (seen.get(row.id) ?? 0) / 100, date: row.occurred_on, group: row.installment_group })), sent / 100) : []), [open, seen, sent, coversAll])
  const picked = options[Math.min(choice, options.length - 1)]
  const paidIds = coversAll ? open.map((row) => row.id) : picked?.paidIds ?? []
  const result = sent ? plan.apply(new Set(paidIds.map((id) => open.findIndex((row) => row.id === id))), sent) : null
  const byId = new Map(open.map((row) => [row.id, row]))
  const line = (row: Transaction) => `${formatDate(row.occurred_on).slice(0, 5)} ${row.description}${row.installment_count ? ` (${row.installment_number}/${row.installment_count})` : ''} · ${moneyFull((seen.get(row.id) ?? cents(Number(row.amount))) / 100)}`
  const feeText = !result || plan.feeVisible <= 0 ? ''
    : result.feePaid ? ' A taxa também fica paga.'
      : result.feePart > 0 ? ` Da taxa, ${moneyFull(result.feePart / 100)} ${result.feePart === 1 ? 'fica paga' : 'ficam pagos'} e ${moneyFull((cents(fee) - result.feePart) / 100)} continuam pendentes.`
        : ` A taxa (${moneyFull(cents(fee) / 100)}) continua pendente.`
  const creditText = result && result.credit > 0 ? ` Sobram ${moneyFull(result.credit / 100)}, que ficam de crédito e descontam na próxima cobrança.` : ''
  const confirm = () => { if (result) void onConfirm(paidIds, result.feePaid, result.credit / 100, result.feePaid ? 0 : result.feePart / 100) }

  return <div className="settle-panel" role="group" aria-label={`Pagou um valor, ${name}`}>
    <label className="field"><span>Quanto {name.split(/\s+/)[0]} pagou? (deve {moneyFull(owed)})</span>
      <input inputMode="decimal" placeholder="Ex.: 1600" value={raw} onChange={(event) => { setRaw(event.target.value); setChoice(0) }} aria-label="Valor pago" autoFocus /></label>
    {raw && value === null && <p className="muted">Não entendi esse valor. Digite algo como 1600 ou 1.600,50.</p>}
    {display && plan.feeVisible > 0 && raw && <p className="muted">A taxa de {name.split(/\s+/)[0]} é {display.mode === 'rounded' ? 'arredondada' : 'embutida'}: cada compra conta com a parte dela da taxa, como na cobrança.</p>}
    {coversAll && result && <>
      <p>Cobre as compras: {open.length} {open.length === 1 ? 'lançamento vira pago' : 'lançamentos viram pagos'}.{feeText}{creditText}</p>
      <div className="button-row">
        <button className="primary-button" onClick={confirm}>Marcar como pago</button>
        <button className="text-button" onClick={onCancel}>Cancelar</button>
      </div>
    </>}
    {!coversAll && picked && result && <>
      {picked.leftIds.length === 0
        ? <p>Cobre tudo: {open.length} {open.length === 1 ? 'lançamento vira pago' : 'lançamentos viram pagos'}.{feeText}{creditText}</p>
        : <>
          <p>Faltam <b>{moneyFull(Math.max(0, plan.owed - sent) / 100)}</b>. Achei estes para ficarem pendentes:</p>
          <div className="settle-options" role="radiogroup" aria-label="Sugestões do robô">
            {options.map((option, index) => <label key={index} className={`settle-option${index === choice ? ' on' : ''}`}>
              <input type="radio" name="settle" checked={index === choice} onChange={() => setChoice(index)} />
              <span><b>{KIND_LABEL[option.kind]}</b>: ficam pendentes {moneyFull(option.leftTotal)}
                <small>{option.leftIds.map((id) => byId.get(id)).filter((row): row is Transaction => !!row).map(line).join(' | ')}</small></span>
            </label>)}
          </div>
          <p className="muted">{picked.paidIds.length} {picked.paidIds.length === 1 ? 'lançamento vira pago' : 'lançamentos viram pagos'}.{feeText}{creditText}</p>
          {picked.diff > 0 && <p className="settle-diff" role="alert">A conta não fecha: os lançamentos pagos somam {moneyFull(picked.paidTotal)} e {name.split(/\s+/)[0]} mandou {moneyFull(sent / 100)}. Diferença de {moneyFull(picked.diff)} a mais marcada como paga. Confirma assim mesmo?</p>}
          {picked.diff < 0 && <p className="settle-diff" role="alert">A conta não fecha: os lançamentos pagos somam {moneyFull(picked.paidTotal)} e {name.split(/\s+/)[0]} mandou {moneyFull(sent / 100)}. Sobram {moneyFull(-picked.diff)}.{result.credit > 0 ? '' : ' Eles vão para a taxa.'} Confirma assim mesmo?</p>}
        </>}
      <div className="button-row">
        <button className="primary-button" onClick={confirm}>{picked.diff !== 0 ? 'Confirmar com a diferença' : `Marcar ${picked.paidIds.length} como ${picked.paidIds.length === 1 ? 'pago' : 'pagos'}`}</button>
        <button className="text-button" onClick={onCancel}>Cancelar</button>
      </div>
    </>}
    {!coversAll && !picked && <div className="button-row"><button className="text-button" onClick={onCancel}>Cancelar</button></div>}
  </div>
}
