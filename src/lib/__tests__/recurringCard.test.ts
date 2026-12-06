import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LocalSource } from '../../services/localSource'
import { MemoryPersistence } from '../../services/persistence'
import type { Recurring } from '../../types'

const store = new Map<string, string>()
beforeEach(() => {
  store.clear()
  ;(globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v) }, removeItem: (k: string) => { store.delete(k) } }
  store.set('oc:cartao', JSON.stringify({ dueDay: 7, closingDaysBefore: 7 }))
})
afterEach(() => { delete (globalThis as { localStorage?: unknown }).localStorage })

describe('despesa fixa pelo fechamento do cartão', () => {
  const item: Recurring = { id: 'r1', description: 'Claude Pro', amount: 110, person: 'Gustavo', category: 'Assinaturas', wallet: 'principal', day: 1, active: true, start: '2026-12-01' }

  it('cobrança dia 1 de dezembro (Nubank fecha 30/11) cai na fatura de janeiro', async () => {
    const local = new LocalSource(new MemoryPersistence())
    await local.saveRecurring(item)
    expect(await local.launchRecurring('2026-12-01', '2026-12-06')).toBe(1)
    const [row] = await local.listAllTransactions()
    const invoices = await local.listInvoices()
    expect(row.occurred_on).toBe('2026-12-01')
    expect(invoices.find((inv) => inv.id === row.invoice_id)?.period).toBe('2027-01-01')
  })

  it('lançamento em aberto que ficou na fatura errada é levado para a certa', async () => {
    const local = new LocalSource(new MemoryPersistence())
    await local.createPurchase({ invoiceId: '', occurredOn: '2026-12-01', description: 'Claude Pro', amount: 110, personName: 'Gustavo', categoryName: 'Assinaturas', installmentCount: 1, period: '2026-12-01' })
    await local.saveRecurring({ ...item, last: '2026-12-01' })
    await local.launchRecurring('2026-12-01', '2026-12-06')
    const [row] = await local.listAllTransactions()
    const invoices = await local.listInvoices()
    expect(invoices.find((inv) => inv.id === row.invoice_id)?.period).toBe('2027-01-01')
  })

  it('fixa criada da cobrança que já existia: lança a de 1/12 na fatura aberta (janeiro) sem duplicar', async () => {
    const local = new LocalSource(new MemoryPersistence())
    // Cobrança de novembro já importada na fatura de dezembro; a fixa ficou como lançada até dezembro.
    await local.createPurchase({ invoiceId: '', occurredOn: '2026-11-08', description: 'Claude Pro', amount: 110, personName: 'Gustavo', categoryName: 'Assinaturas', installmentCount: 1, period: '2026-12-01' })
    await local.saveRecurring({ ...item, day: 1, start: '2026-12-01', last: '2026-12-01' })
    expect(await local.launchRecurring('2026-12-01', '2026-12-06')).toBe(1)
    expect(await local.launchRecurring('2026-12-01', '2026-12-06')).toBe(0)
    const rows = await local.listAllTransactions()
    const invoices = await local.listInvoices()
    const periods = rows.map((row) => invoices.find((inv) => inv.id === row.invoice_id)?.period).sort()
    expect(periods).toEqual(['2026-12-01', '2027-01-01'])
    // Depois do fechamento de janeiro (30/12), a de 1/01 vai para fevereiro.
    expect(await local.launchRecurring('2026-12-01', '2026-12-31')).toBe(1)
  })
})
