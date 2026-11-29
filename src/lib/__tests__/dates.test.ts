import { describe, it, expect } from 'vitest'
import { currentYearMonth, formatMonth, formatRange, monthIndex } from '../dates'

describe('formatRange', () => {
  it('card style, ongoing', () => expect(formatRange('2025-08', null, 'card')).toBe('Aug 2025 to today'))
  it('card style, single month', () => expect(formatRange('2024-12', '2024-12', 'card')).toBe('Dec 2024'))
  it('card style, closed range', () => expect(formatRange('2022-06', '2022-08', 'card')).toBe('Jun 2022 to Aug 2022'))
  it('resume style, closed range', () => expect(formatRange('2024-11', '2025-07', 'resume')).toBe('Nov 2024 – Jul 2025'))
  it('resume style, ongoing', () => expect(formatRange('2025-08', null, 'resume')).toBe('Aug 2025 – Present'))
})

describe('month helpers', () => {
  it('monthIndex counts months', () => expect(monthIndex('2001-02') - monthIndex('2000-01')).toBe(13))
  it('formatMonth', () => expect(formatMonth('2026-03')).toBe('Mar 2026'))
  it('currentYearMonth pads the month', () => expect(currentYearMonth(new Date(2026, 10, 29))).toBe('2026-11'))
  it('currentYearMonth for January', () => expect(currentYearMonth(new Date(2027, 0, 1))).toBe('2027-01'))
})
