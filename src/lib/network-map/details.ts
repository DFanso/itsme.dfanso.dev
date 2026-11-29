import { UNI_LINE, companies, education, graduation } from '../../data/portfolio'
import { formatMonth, formatRange } from '../dates'

export interface StopDetails { id: string; color: string; where: string; title: string; highlights: string[] }

/** Card content for a map stop (role, education entry, or the graduation milestone). */
export function getStopDetails(id: string): StopDetails | undefined {
  for (const c of companies) {
    const r = c.roles.find((x) => x.id === id)
    if (r) return { id, color: c.color, where: `${c.company}, ${formatRange(r.start, r.end, 'card')}`, title: r.title, highlights: r.highlights }
  }
  const e = education.find((x) => x.id === id)
  if (e) return { id, color: UNI_LINE.color, where: `${e.institution}, ${formatRange(e.start, e.end, 'card')}`, title: e.degree, highlights: e.highlights }
  if (id === graduation.id) {
    return { id, color: UNI_LINE.color, where: `${graduation.institution}, ${formatMonth(graduation.date)}`, title: graduation.title, highlights: [...graduation.highlights] }
  }
  return undefined
}
