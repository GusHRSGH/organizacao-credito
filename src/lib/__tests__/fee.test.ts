import { describe, expect, it } from 'vitest'
import { addFeeReceived, chargeCents, feeFor, feeLine, feeSplitFor, markFee, personFee, settleFee, splitFee, visibleFee } from '../fee'
import type { CardFee, Invoice, Transaction } from '../../types'

const fee = (patch: Partial<CardFee> = {}): CardFee => ({ invoice_id: 'i1', name: 'Taxa teste', mode: 'fixed', value: 50, excluded: [], overrides: {}, paid: [], ...patch })
const spend = new Map([['Ana', 1200], ['Bia', 800]])

describe('taxa de uso do cartão', () => {
  it('valor fixo dividido proporcional ao gasto', () => {
    const r = splitFee(fee(), spend)
    expect(r.shares.map((s) => [s.name, s.share])).toEqual([['Ana', 30], ['Bia', 20]])
    expect(r.total).toBe(50)
  })

  it('porcentagem sobre o gasto de cada um', () => {
    const r = splitFee(fee({ mode: 'percent', value: 3 }), spend)
    expect(r.shares.map((s) => s.share)).toEqual([36, 24])
  })

  it('arredonda cada parte para cima no centavo', () => {
    const r = splitFee(fee({ value: 60 }), new Map([['Ana', 100], ['Bia', 100], ['Caio', 100]]))
    expect(r.shares.map((s) => s.share)).toEqual([20, 20, 20])
    const odd = splitFee(fee({ value: 10 }), new Map([['Ana', 1], ['Bia', 1], ['Caio', 1]]))
    expect(odd.shares.map((s) => s.share)).toEqual([3.34, 3.34, 3.34])
    expect(odd.total).toBe(10.02)
  })

  it('quem fica de fora não paga, e quem não gastou nada não entra', () => {
    const r = splitFee(fee(), new Map([['Ana', 1200], ['Bia', 800], ['Caio', 0]]))
    expect(r.shares.map((s) => s.name)).toEqual(['Ana', 'Bia'])
    const sem = splitFee(fee({ excluded: ['Bia'] }), spend)
    expect(sem.shares.map((s) => [s.name, s.share])).toEqual([['Ana', 50]])
  })

  it('parte ajustada na mão: o resto se recalcula para manter o total', () => {
    const r = splitFee(fee({ overrides: { Ana: 40 } }), new Map([['Ana', 1200], ['Bia', 600], ['Caio', 200]]))
    expect(r.shares.map((s) => [s.name, s.share, s.manual])).toEqual([['Ana', 40, true], ['Bia', 7.5, false], ['Caio', 2.5, false]])
    expect(r.total).toBe(50)
  })

  it('repete a taxa da fatura anterior, sem ajustes nem pagamentos', () => {
    const invoices = [{ id: 'out', period: '2026-10-01' }, { id: 'nov', period: '2026-11-01' }, { id: 'dez', period: '2026-12-01' }] as Invoice[]
    const fees = [fee({ invoice_id: 'out', value: 40, paid: ['Ana'], overrides: { Ana: 10 } }), fee({ invoice_id: 'nov', value: 70, paid: ['Bia'], excluded: ['Caio'] })]
    const dez = feeFor('dez', invoices, fees)!
    expect(dez).toMatchObject({ inherited: true, fee: { invoice_id: 'dez', value: 70, excluded: ['Caio'], paid: [], overrides: {} } })
    expect(feeFor('nov', invoices, fees)!.inherited).toBe(false)
    expect(feeFor('out', [{ id: 'set', period: '2026-09-01' } as Invoice, ...invoices], fees)!.fee.value).toBe(40)
    expect(feeFor('set', [{ id: 'set', period: '2026-09-01' } as Invoice, ...invoices], fees)).toBeNull()
  })

  it('a linha da cobrança explica a conta', () => {
    const [ana] = splitFee(fee({ mode: 'percent', value: 2.5 }), spend).shares
    expect(feeLine(fee({ mode: 'percent', value: 2.5 }), ana)).toBe('Taxa teste (2,5% do seu gasto)')
  })
})

describe('limite de cada pessoa e extra por passar do limite', () => {
  const spend3 = new Map([['Gusta', 1500], ['Lia', 900], ['Rui', 600]])
  it('quem passou paga a % extra sobre tudo que gastou, por cima da parte normal', () => {
    const r = splitFee(fee({ value: 100, limits: { Gusta: 1200, Lia: 1000 }, extraPct: 10 }), spend3)
    const gusta = r.shares.find((s) => s.name === 'Gusta')!
    expect([gusta.base, gusta.extra, gusta.share]).toEqual([50, 150, 200])
    expect(r.shares.find((s) => s.name === 'Lia')!.extra).toBe(0)
    expect(r.shares.find((s) => s.name === 'Rui')!.limit).toBeNull()
    expect(r.total).toBe(250)
  })
  it('o ajuste na mão mexe só na parte normal; o extra continua', () => {
    const r = splitFee(fee({ value: 100, limits: { Gusta: 1200 }, extraPct: 10, overrides: { Gusta: 20 } }), spend3)
    expect(r.shares.find((s) => s.name === 'Gusta')!.share).toBe(170)
  })
  it('quem está fora da taxa fica livre do extra, e sem % extra não há extra', () => {
    expect(splitFee(fee({ limits: { Gusta: 1200 }, extraPct: 10, excluded: ['Gusta'] }), spend3).shares.some((s) => s.name === 'Gusta')).toBe(false)
    expect(splitFee(fee({ limits: { Gusta: 1200 } }), spend3).shares[0].extra).toBe(0)
  })
  it('aviso de perto do limite a partir de 80%', async () => {
    const { limitLevel } = await import('../fee')
    expect(limitLevel(799, 1000)).toBe('ok')
    expect(limitLevel(800, 1000)).toBe('near')
    expect(limitLevel(1000, 1000)).toBe('near')
    expect(limitLevel(1000.5, 1000)).toBe('over')
    expect(limitLevel(5000, null)).toBe('ok')
  })
  it('a cobrança explica o extra', () => {
    const f = fee({ name: 'Taxa', value: 100, limits: { Gusta: 1200 }, extraPct: 10 })
    const gusta = splitFee(f, spend3).shares[0]
    expect(feeLine(f, gusta)).toMatch(/^Taxa \(proporcional ao seu gasto \+ 10% por passar do limite de R\$\s1\.200,00\)$/)
  })
  it('limites e % extra se repetem na fatura seguinte', () => {
    const invoices = [{ id: 'nov', period: '2026-11-01' }, { id: 'dez', period: '2026-12-01' }] as Invoice[]
    expect(feeFor('dez', invoices, [fee({ invoice_id: 'nov', limits: { Gusta: 1200 }, extraPct: 10 })])!.fee).toMatchObject({ limits: { Gusta: 1200 }, extraPct: 10 })
  })
})

describe('taxa paga, desconsiderada e desfazer', () => {
  const base = { invoice_id: 'f1', name: 'Taxa', mode: 'fixed' as const, value: 30, excluded: [], overrides: {}, paid: [] }
  const spend = new Map([['Ana', 200], ['Lu', 100]])

  it('desconsiderar zera a parte da pessoa sem mexer na dos outros', () => {
    const before = splitFee(base, spend)
    const after = splitFee(markFee(base, 'Lu', 'waived'), spend)
    const ana = (s: typeof before) => s.shares.find((x) => x.name === 'Ana')!
    const lu = after.shares.find((x) => x.name === 'Lu')!
    expect(ana(after).share).toBe(ana(before).share)
    expect(lu.share).toBe(0)
    expect(lu.waived).toBe(true)
    expect(lu.forgiven).toBe(10)
    expect(after.total).toBe(20)
  })

  it('paga e desconsiderada nunca ao mesmo tempo, e desfazer volta a ficar em aberto', () => {
    const waived = markFee(base, 'Lu', 'waived')
    const paid = markFee(waived, 'Lu', 'paid')
    expect(paid.paid).toEqual(['Lu'])
    expect(paid.waived).toEqual([])
    const open = markFee(paid, 'Lu', 'open')
    expect(open.paid).toEqual([])
    expect(open.waived).toEqual([])
    expect(splitFee(open, spend).shares.find((x) => x.name === 'Lu')!.share).toBe(10)
  })

  it('soma a taxa da pessoa por estado', () => {
    const split = { fee: base, inherited: false, ...splitFee(markFee(base, 'Ana', 'paid'), spend) }
    expect(personFee([split], 'Ana')).toEqual({ due: 0, paid: 20, waived: 0, received: 0 })
    expect(personFee([split], 'Lu')).toEqual({ due: 10, paid: 0, waived: 0, received: 0 })
  })

  it('valor visível segue a regra da pessoa: arredondada é a diferença até o total redondo', () => {
    expect(visibleFee(182.4, 5.1, null)).toBe(5.1)
    expect(visibleFee(182.4, 5.1, { mode: 'embedded', style: 'note' })).toBe(5.1)
    expect(visibleFee(182.4, 5.1, { mode: 'rounded', style: 'note' })).toBe(7.6)
  })
})

describe('pagou um valor pela regra da taxa', () => {
  // Caso real: compras 139,88 + 86,38 + 100,27 + 36,40 com taxa embutida de 14,52 (cobrança de 377,45).
  const raw = [13988, 8638, 10027, 3640]
  const embedded = { mode: 'embedded' as const, style: 'spread' as const }

  it('embutida: as compras aparecem com a parte da taxa, como na mensagem', () => {
    const plan = settleFee(raw, 1452, embedded)
    expect(plan.owed).toBe(37745)
    expect(plan.visible.reduce((a, b) => a + b, 0)).toBe(37745)
    expect(plan.visible[0] + plan.visible[1]).toBe(23531)
  })

  it('embutida: pagar sem o Sushi e o Sorvete paga a parte da taxa dessas compras, sem crédito', () => {
    const result = settleFee(raw, 1452, embedded).apply(new Set([0, 1]), 23531)
    expect(result.credit).toBe(0)
    expect(result.feePaid).toBe(false)
    expect(result.feePart).toBe(905)
  })

  it('embutida: pagar tudo quita a taxa', () => {
    const result = settleFee(raw, 1452, embedded).apply(new Set([0, 1, 2, 3]), 37745)
    expect(result).toEqual({ feePaid: true, feePart: 1452, credit: 0 })
  })

  it('arredondada: a parte paga da taxa volta para a taxa calculada', () => {
    const plan = settleFee(raw, 1452, { mode: 'rounded', style: 'spread' })
    expect(plan.owed).toBe(38000)
    const result = plan.apply(new Set([0, 1, 2, 3]), 38000)
    expect(result).toEqual({ feePaid: true, feePart: 1452, credit: 0 })
  })

  it('à vista: a sobra das compras paga a taxa e só o resto vira crédito', () => {
    const plan = settleFee(raw, 1452, null)
    expect(plan.apply(new Set([0, 1]), 22626 + 1000)).toEqual({ feePaid: false, feePart: 1000, credit: 0 })
    expect(plan.apply(new Set([0, 1, 2, 3]), 36293 + 2000)).toEqual({ feePaid: true, feePart: 1452, credit: 548 })
  })

  it('parte da taxa já paga sai do que falta e, completando, a taxa vira paga', () => {
    const fee = { invoice_id: 'f1', name: 'Taxa', mode: 'fixed' as const, value: 30, excluded: [], overrides: {}, paid: [] }
    const spend = new Map([['Ana', 200], ['Lu', 100]])
    const part = addFeeReceived(fee, 'Lu', 4, 10)
    const lu = splitFee(part, spend).shares.find((x) => x.name === 'Lu')!
    expect(lu.share).toBe(6)
    expect(lu.received).toBe(4)
    expect(splitFee(part, spend).total).toBe(30)
    const done = addFeeReceived(part, 'Lu', 6, 10)
    expect(done.paid).toEqual(['Lu'])
    expect(done.received).toEqual({})
  })
})

describe('taxa embutida segue cada compra', () => {
  // Caso real da Rosangela: Pix e Shopee pagos, Sushi e Sorvete em aberto, taxa embutida de 14,52.
  const invoices = [{ id: 'dez', period: '2026-12-01' }] as Invoice[]
  const row = (id: string, amount: number, status: 'paid' | 'pending') => ({ id, invoice_id: 'dez', amount, status, person: { name: 'Rosangela' } }) as unknown as Transaction
  const rows = [row('pix', 139.88, 'paid'), row('shopee', 86.38, 'paid'), row('sushi', 100.27, 'pending'), row('sorvete', 36.40, 'pending')]
  const fee = { invoice_id: 'dez', name: 'Taxa', mode: 'fixed' as const, value: 14.52, excluded: [], overrides: {}, paid: [], display: { Rosangela: { mode: 'embedded' as const, style: 'spread' as const } } }

  it('o que falta da taxa é só a parte das compras em aberto', () => {
    const share = feeSplitFor('dez', invoices, [fee], rows)!.shares[0]
    expect(share.share).toBe(5.47)
    expect(share.received).toBe(9.05)
    expect(chargeCents(13667, 547, fee.display.Rosangela)).toBe(14214)
  })

  it('com tudo pago a taxa embutida fica paga junto', () => {
    const share = feeSplitFor('dez', invoices, [fee], rows.map((item) => ({ ...item, status: 'paid' })) as Transaction[])!.shares[0]
    expect(share.paid).toBe(true)
  })

  it('à vista não muda: a taxa segue inteira até ser paga', () => {
    const plain = { ...fee, display: {} }
    expect(feeSplitFor('dez', invoices, [plain], rows)!.shares[0].share).toBe(14.52)
  })
})
