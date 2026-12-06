import { describe, expect, it } from 'vitest'
import { LocalSource } from '../../services/localSource'
import { MemoryPersistence } from '../../services/persistence'
import type { Recurring } from '../../types'

describe('editar despesa fixa', () => {
  it('muda a despesa e os lançamentos dela ainda em aberto a partir do mês, sem mexer nos pagos', async () => {
    const local = new LocalSource(new MemoryPersistence())
    const claude: Recurring = { id: 'r1', description: 'Claude Pro', amount: 110, person: 'Gustavo', category: 'Assinaturas', wallet: 'main', day: 8, active: true, start: '2026-11-01' }
    await local.saveRecurring(claude)
    await local.launchRecurring('2026-12-01', '2026-12-06')
    const rows = await local.listAllTransactions()
    const invoices = await local.listInvoices()
    const nov = rows.find((row) => invoices.find((item) => item.id === row.invoice_id)?.period === '2026-11-01')!
    await local.setStatusMany([nov.id], 'paid')
    const next = { ...claude, amount: 120, day: 10 }
    await local.saveRecurring(next)
    expect(await local.updateRecurringLaunches(claude, next, '2026-12-01')).toBe(1)
    const after = await local.listAllTransactions()
    const period = (id: string) => invoices.find((item) => item.id === id)?.period
    expect(after.find((row) => period(row.invoice_id) === '2026-11-01')!.amount).toBe(110)
    const dec = after.find((row) => period(row.invoice_id) === '2026-12-01')!
    expect(dec.amount).toBe(120)
    expect(dec.occurred_on).toBe('2026-12-10')
    expect((await local.listRecurring())[0].amount).toBe(120)
  })
})
