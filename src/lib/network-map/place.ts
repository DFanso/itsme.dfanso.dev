/**
 * Where to put a stop's card inside the map area: to the right of the stop,
 * flipped left near the right edge, clamped inside when neither side fits.
 */
export function placeCard(o: {
  stopX: number
  stopY: number
  areaW: number
  areaH: number
  cardW: number
  cardH: number
  gap?: number
}): { left: number; top: number } {
  const gap = o.gap ?? 18
  let left = o.stopX + gap
  if (left + o.cardW > o.areaW) left = o.stopX - gap - o.cardW
  if (left < 0) left = Math.max(0, o.areaW - o.cardW) // neither side fits: hug the right edge
  const top = Math.min(Math.max(0, o.stopY - 24), Math.max(0, o.areaH - o.cardH))
  return { left, top }
}
