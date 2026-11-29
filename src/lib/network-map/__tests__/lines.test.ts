import { describe, it, expect } from 'vitest'
import { buildMapLines } from '../lines'
import { getStopDetails } from '../details'

const lines = buildMapLines()
const byId = (id: string) => lines.find((l) => l.line === id)!

describe('buildMapLines', () => {
  it('returns the nine lines in map order', () =>
    expect(lines.map((l) => l.line)).toEqual(['cdx', 'empite', 'klexd', 'codexeed', 'gamexeed', 'fiverr', 'melsta', 'foss', 'uni']))

  it('draws the Fiverr gap as a dotted run', () =>
    expect(byId('fiverr').runs).toEqual([
      { start: '2020-01', end: '2021-05', dotted: false },
      { start: '2021-05', end: '2023-05', dotted: true },
      { start: '2023-05', end: '2025-05', dotted: false },
    ]))

  it('merges contiguous Empite roles into one ongoing run', () => {
    expect(byId('empite').runs).toEqual([{ start: '2024-07', end: null, dotted: false }])
    expect(byId('empite').ongoing).toBe(true)
  })

  it('keeps the University line solid across a short gap', () =>
    expect(byId('uni').runs).toEqual([{ start: '2020-03', end: '2024-12', dotted: false }]))

  it('marks exactly the five current lines as ongoing', () =>
    expect(lines.filter((l) => l.ongoing).map((l) => l.line)).toEqual(['cdx', 'empite', 'klexd', 'codexeed', 'gamexeed']))

  it('branches GameXeed off CodeXeed at an interchange', () => {
    const g = byId('gamexeed')
    expect(g.branchesFrom).toBe('codexeed')
    expect(g.stops).toEqual([{ id: 'gamexeed', detailsId: 'gamexeed', date: '2026-02', label: null, interchange: true }])
  })

  it('adds the Fiverr end stop and the graduation stop', () => {
    expect(byId('fiverr').stops.at(-1)).toEqual({ id: 'fiverr-swe-end', detailsId: 'fiverr-swe', date: '2025-05', label: null, interchange: false })
    expect(byId('uni').stops.at(-1)).toMatchObject({ id: 'grad', detailsId: 'grad', date: '2024-12', label: 'First class honours' })
  })

  it('has 17 stops, every one with card details', () => {
    const stops = lines.flatMap((l) => l.stops)
    expect(stops).toHaveLength(17)
    stops.forEach((s) => expect(getStopDetails(s.detailsId), s.id).toBeDefined())
  })
})
