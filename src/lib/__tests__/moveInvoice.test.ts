import { describe, expect, it } from 'vitest'
import { LocalSource } from '../../services/localSource'
import { MemoryPersistence } from '../../services/persistence'

describe('editar: mudar o lançamento de fatura', () => {
  it('move para a fatura do mês escolhido, criando a fatura se precisar', async () => {
    const local = new LocalSource(new MemoryPersistence())
    await local.createPurchase({ invoiceId: '', occurredOn: '2026-12-06', description: 'Uber', amount: 23.93, personName: 'Gustavo', categoryName: 'Transporte', installmentCount: 1, period: '2027-03-01' })
    const [row] = await local.listAllTransactions()
    await local.updateTransaction(row.id, { description: 'Uber', amount: 23.93, occurredOn: '2026-12-06', personName: 'Gustavo', categoryName: 'Transporte', period: '2027-01-01' })
    const invoices = await local.listInvoices()
    const [moved] = await local.listAllTransactions()
    expect(invoices.find((item) => item.id === moved.invoice_id)?.period).toBe('2027-01-01')
  })
})
