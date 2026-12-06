import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { Icon } from './Icon'
import { messageOf, money } from '../lib/format'
import { parseMoney } from '../lib/quickEntry'
import { detectSubscriptions } from '../lib/watch'
import { getActiveWallet, getKnownWallets } from '../lib/wallet'
import { currentPeriod, periodLabel, shortPeriodLabel } from '../services/installments'
import { invoicePeriodFor, readCardFor } from '../lib/card'
import type { DataSource, Invoice, Recurring, Transaction } from '../types'

interface Props {
  source: DataSource
  invoices: Invoice[]
  transactions: Transaction[]
  people: string[]
  categories: string[]
  onClose: () => void
  onChanged: () => Promise<void>
  notify: (kind: 'notice' | 'error', text: string) => void
}

/** Quantos meses à frente da fatura aberta as fixas já ficam lançadas (6 faturas ao todo). */
export const FIXED_AHEAD = 5

const blank = () => ({ description: '', amount: '', person: '', category: '', day: '10' })

/** Despesas fixas (Netflix, academia…): o app lança sozinho todo mês na fatura do mês, para a pessoa certa. */
export default function RecurringPanel({ source, invoices, transactions, people, categories, onClose, onChanged, notify }: Props) {
  const [list, setList] = useState<Recurring[]>([])
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)
  // Editando uma despesa fixa: o formulário de baixo vira o de edição.
  const [editing, setEditing] = useState<Recurring | null>(null)
  const [alsoLaunched, setAlsoLaunched] = useState(true)
  const [adding, setAdding] = useState(false)
  function startEdit(item: Recurring) {
    setEditing(item); setAlsoLaunched(true)
    setForm({ description: item.description, amount: item.amount.toFixed(2).replace('.', ','), person: item.person, category: item.category, day: String(item.day) })
    requestAnimationFrame(() => document.getElementById('recurring-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  function cancelEdit() { setEditing(null); setAdding(false); setForm(blank()) }
  // Próxima cobrança e a fatura em que ela cai, pelo fechamento do cartão da carteira.
  // Até qual fatura a fixa já está lançada, pelo fechamento do cartão da carteira.
  function launchedUntil(item: Recurring) {
    if (!item.last) return ''
    const [y, m] = item.last.split('-').map(Number)
    const day = Math.min(item.day, new Date(Date.UTC(y, m, 0)).getUTCDate())
    return shortPeriodLabel(invoicePeriodFor(`${item.last.slice(0, 7)}-${String(day).padStart(2, '0')}`, readCardFor(item.wallet)))
  }
  const openInvoice = (item: Recurring) => invoicePeriodFor(new Date().toLocaleDateString('sv-SE'), readCardFor(item.wallet))
  const load = useCallback(async () => { try { setList(await source.listRecurring()) } catch { setList([]) } }, [source])
  useEffect(() => { void load() }, [load])
  const wallets = getKnownWallets()
  const walletName = (id: string) => wallets.find((item) => item.id === id)?.name ?? 'Cartão principal'

  // Assinaturas que o robô já viu se repetindo e ainda não são fixas.
  const suggestions = useMemo(() => {
    const known = new Set(list.map((item) => item.description.toLocaleLowerCase('pt-BR')))
    return detectSubscriptions(transactions, invoices).filter((sub) => sub.active && sub.certain && !known.has(sub.name.toLocaleLowerCase('pt-BR'))).slice(0, 4)
  }, [transactions, invoices, list])

  async function save(item: Recurring, text: string) {
    setBusy(true)
    try {
      await source.saveRecurring(item)
      const launched = await source.launchRecurring(currentPeriod(), undefined, FIXED_AHEAD)
      await load(); await onChanged()
      notify('notice', `${text}${launched ? ` Já deixei lançada ${launched === 1 ? 'na próxima fatura' : `nas próximas ${launched} faturas`}.` : ''}`)
      return true
    } catch (cause) { notify('error', messageOf(cause)); return false } finally { setBusy(false) }
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    const amount = parseMoney(form.amount) ?? 0
    if (editing) {
      const next: Recurring = { ...editing, description: form.description, amount, person: form.person, category: form.category, day: Number(form.day) }
      setBusy(true)
      try {
        await source.saveRecurring(next)
        const changed = alsoLaunched ? await source.updateRecurringLaunches(editing, next, currentPeriod()) : 0
        await load(); await onChanged()
        notify('notice', `${next.description.trim()} atualizada.${changed ? ` ${changed === 1 ? 'O lançamento em aberto também mudou' : `${changed} lançamentos em aberto também mudaram`}.` : ' Vale para os próximos meses.'}`)
        cancelEdit()
      } catch (cause) { notify('error', messageOf(cause)) } finally { setBusy(false) }
      return
    }
    const ok = await save({ id: crypto.randomUUID(), description: form.description, amount, person: form.person, category: form.category, wallet: getActiveWallet(), day: Number(form.day), active: true, start: currentPeriod() },
      `${form.description.trim()} vai ser lançada todo mês.`)
    if (ok) { setForm(blank()); setAdding(false) }
  }

  function adopt(sub: ReturnType<typeof detectSubscriptions>[number]) {
    const last = transactions.find((row) => row.id === sub.ids[sub.ids.length - 1])
    // A deste mês já existe quando ela apareceu na última fatura: começa no mês seguinte.
    const start = sub.lastPeriod >= currentPeriod() ? sub.lastPeriod : currentPeriod()
    void save({ id: crypto.randomUUID(), description: sub.name, amount: sub.monthly, person: last?.person?.name ?? '', category: last?.category?.name ?? 'Fixas', wallet: getActiveWallet(), day: Number(last?.occurred_on.slice(8, 10) ?? 10), active: true, start, last: sub.lastPeriod >= currentPeriod() ? sub.lastPeriod : undefined },
      `${sub.name} virou despesa fixa.`)
  }

  async function toggle(item: Recurring) {
    // Pausar tira as próximas faturas que ainda não foram pagas; a fatura aberta fica como está.
    if (item.active) { try { await source.dropRecurringAfter(item, openInvoice(item)) } catch { /* segue pausando */ } }
    // Ao reativar, não lança os meses em que ficou pausada.
    const back = !item.active ? { last: item.last && item.last < currentPeriod() ? undefined : item.last, start: currentPeriod() } : {}
    await save({ ...item, active: !item.active, ...back }, item.active ? `${item.description} pausada.` : `${item.description} voltou a ser lançada.`)
  }

  async function remove(item: Recurring) {
    if (!window.confirm(`Parar de lançar ${item.description}? Até a fatura aberta continua lançado; as próximas faturas em aberto saem.`)) return
    try { await source.dropRecurringAfter(item, openInvoice(item)); await source.removeRecurring(item.id); await load(); await onChanged(); notify('notice', `${item.description} não vai mais ser lançada.`) } catch (cause) { notify('error', messageOf(cause)) }
  }

  const set = (key: keyof ReturnType<typeof blank>) => (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value })

  return <section className="panel recurring-panel" aria-label="Despesas fixas">
    <div className="panel-heading"><div><h2>Despesas fixas</h2><p className="panel-sub">Netflix, academia, internet: cadastre uma vez e o app deixa lançado nas próximas 6 faturas, para quem paga, e vai renovando a cada mês.</p></div><button className="text-button" onClick={onClose}>Fechar</button></div>
    {list.length > 0 && <ul className="recurring-list">{list.map((item) => <li key={item.id} className={item.active ? '' : 'off'}>
      <span className="grow"><b>{item.description}</b><small>{money(item.amount)} · {item.person} · dia {item.day}{wallets.length > 1 ? ` · ${walletName(item.wallet)}` : ''}{item.active ? (launchedUntil(item) ? ` · lançada até a fatura ${launchedUntil(item)}` : '') : ' · pausada'}</small></span>
      <button className="text-button" disabled={busy} onClick={() => startEdit(item)} aria-label={`Editar ${item.description}`}><Icon name="edit" size={15} />Editar</button>
      <button className="text-button" disabled={busy} onClick={() => void toggle(item)}>{item.active ? 'Pausar' : 'Voltar'}</button>
      <button className="icon-button danger" aria-label={`Parar de lançar ${item.description}`} onClick={() => void remove(item)}><Icon name="trash" size={15} /></button>
    </li>)}</ul>}
    {suggestions.length > 0 && <div className="recurring-suggest"><p className="hint">O robô viu estas se repetindo todo mês:</p>
      {suggestions.map((sub) => <button key={sub.key} className="secondary-button" disabled={busy} onClick={() => adopt(sub)}><Icon name="repeat" size={15} />{sub.name} · {money(sub.monthly)}</button>)}</div>}
    {list.length > 0 && !list.every((item) => readCardFor(item.wallet)) && <p className="hint">Configure o vencimento e o fechamento do cartão em Configurações para as fixas caírem na fatura certa.</p>}
    {list.length > 0 && <p className="muted recurring-total">{list.filter((item) => item.active).length} ativas · {money(list.filter((item) => item.active).reduce((sum, item) => sum + Math.round(item.amount * 100), 0) / 100)} por mês</p>}
    {!editing && !adding && list.length > 0 && <div className="button-row"><button className="secondary-button" onClick={() => setAdding(true)}><Icon name="plus" size={16} />Nova despesa fixa</button></div>}
    {(editing || adding || list.length === 0) && <form id="recurring-form" className={`recurring-form${editing ? ' editing' : ''}`} onSubmit={(event) => void submit(event)} aria-label={editing ? `Editar ${editing.description}` : 'Nova despesa fixa'}>
      {editing && <p className="recurring-editing"><b>Editando {editing.description}</b></p>}
      <label>Descrição<input value={form.description} onChange={set('description')} maxLength={160} placeholder="Ex.: Netflix" required /></label>
      <label>Valor por mês (R$)<input value={form.amount} onChange={set('amount')} inputMode="decimal" placeholder="55,90" required /></label>
      <label>Quem paga<input value={form.person} onChange={set('person')} list="recurring-people" maxLength={80} required /></label>
      <label>Categoria<input value={form.category} onChange={set('category')} list="recurring-categories" maxLength={60} placeholder="Fixas" /></label>
      <label>Dia da cobrança<input type="number" min={1} max={31} value={form.day} onChange={set('day')} required /></label>
      <datalist id="recurring-people">{people.map((name) => <option key={name} value={name} />)}</datalist>
      <datalist id="recurring-categories">{categories.map((name) => <option key={name} value={name} />)}</datalist>
      {editing && <label className="check"><input type="checkbox" checked={alsoLaunched} onChange={(event) => setAlsoLaunched(event.target.checked)} />Mudar também o que já foi lançado a partir de {periodLabel(currentPeriod())} e ainda não foi pago</label>}
      <div className="button-row">{editing
        ? <><button className="primary-button" disabled={busy}><Icon name="check" size={16} />Salvar alterações</button><button type="button" className="text-button" onClick={cancelEdit}>Cancelar</button></>
        : <><button className="primary-button" disabled={busy}><Icon name="repeat" size={16} />Lançar todo mês</button>{list.length > 0 && <button type="button" className="text-button" onClick={cancelEdit}>Cancelar</button>}</>}</div>
    </form>}
  </section>
}
