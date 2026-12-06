import { describe, expect, it } from 'vitest'
import { invoiceStage } from '../card'

describe('momento da fatura', () => {
  const card = { dueDay: 7, closingDaysBefore: 7 }
  it('aberta até o fechamento, fechada até o vencimento, vencida depois', () => {
    expect(invoiceStage('2026-12-01', card, '2026-11-29')).toBe('open')
    expect(invoiceStage('2026-12-01', card, '2026-11-30')).toBe('closed')
    expect(invoiceStage('2026-12-01', card, '2026-12-06')).toBe('closed')
    expect(invoiceStage('2026-12-01', card, '2026-12-07')).toBe('closed')
    expect(invoiceStage('2026-12-01', card, '2026-12-08')).toBe('overdue')
    expect(invoiceStage('2026-12-01', null, '2026-12-06')).toBeNull()
  })
})
