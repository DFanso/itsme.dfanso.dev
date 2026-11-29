import type { Box, MapLabel, MapLayout } from './types'

/** Estimated text box. Overpass averages ~0.56em per glyph (0.62em at weight 800). */
export function labelBox(l: MapLabel): Box {
  const w = l.text.length * l.size * (l.weight === 800 ? 0.62 : 0.56)
  const h = l.size * 1.2
  if (l.rotate === -90) {
    // Text reads bottom-to-top from (x, y): it runs "up" the page.
    const y = l.anchor === 'start' ? l.y - w : l.anchor === 'middle' ? l.y - w / 2 : l.y
    return { x: l.x - 0.8 * h, y, w: h, h: w }
  }
  const x = l.anchor === 'start' ? l.x : l.anchor === 'middle' ? l.x - w / 2 : l.x - w
  return { x, y: l.y - 0.8 * h, w, h }
}

function hit(a: Box, b: Box): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
}

/** Every collision between labels, stops and line segments, plus labels outside the drawing. [] = clean. */
export function findOverlaps(layout: MapLayout): string[] {
  const labels: MapLabel[] = [
    ...layout.lineLabels,
    ...layout.ticks,
    layout.today.label,
    ...layout.stops.flatMap((s) => (s.label ? [s.label] : [])),
  ]
  const boxes = labels.map(labelBox)
  const out: string[] = []

  for (let i = 0; i < labels.length; i++) {
    const b = boxes[i]
    if (b.x < 0 || b.y < 0 || b.x + b.w > layout.width || b.y + b.h > layout.height) {
      out.push(`label "${labels[i].text}" is outside the ${layout.width}×${layout.height} drawing`)
    }
    for (let j = i + 1; j < labels.length; j++) {
      if (hit(b, boxes[j])) out.push(`label "${labels[i].text}" overlaps label "${labels[j].text}"`)
    }
    for (const s of layout.stops) {
      if (hit(b, { x: s.x - s.r, y: s.y - s.r, w: 2 * s.r, h: 2 * s.r })) out.push(`label "${labels[i].text}" overlaps stop ${s.id}`)
    }
    for (const seg of layout.segments) {
      if (seg.boxes.some((sb) => hit(b, sb))) out.push(`label "${labels[i].text}" overlaps the ${seg.line} line`)
    }
  }
  return out
}
