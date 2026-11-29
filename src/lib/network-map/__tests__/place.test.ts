import { describe, it, expect } from 'vitest'
import { placeCard } from '../place'

const base = { stopX: 100, stopY: 100, areaW: 1000, areaH: 600, cardW: 340, cardH: 200 }

describe('placeCard', () => {
  it('prefers the right of the stop', () => expect(placeCard(base)).toEqual({ left: 118, top: 76 }))
  it('flips left near the right edge', () => expect(placeCard({ ...base, stopX: 900 }).left).toBe(542))
  it('clamps inside when neither side fits', () => expect(placeCard({ ...base, stopX: 200, areaW: 400 }).left).toBe(60))
  it('clamps up near the bottom edge', () => expect(placeCard({ ...base, stopY: 590 }).top).toBe(400))
  it('never goes above the top', () => expect(placeCard({ ...base, stopY: 5 }).top).toBe(0))
})
