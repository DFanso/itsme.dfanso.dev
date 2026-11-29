import { companies, type Role } from '../data/portfolio'
import { formatRange } from './dates'

export interface ResumeRole extends Role {
  period: string
}

export interface ResumeCompany {
  company: string
  color: string
  roles: ResumeRole[]
}

/** Roles that belong on a CV (no video editing or volunteering), newest first per company. */
export function resumeExperience(): ResumeCompany[] {
  return companies
    .map((c) => ({
      company: c.company,
      color: c.color,
      roles: c.roles
        .filter((r) => r.kind !== 'video' && r.kind !== 'volunteer')
        .sort((a, b) => (a.start < b.start ? 1 : a.start > b.start ? -1 : 0))
        .map((r) => ({ ...r, period: formatRange(r.start, r.end, 'resume') })),
    }))
    .filter((c) => c.roles.length > 0)
}

/** '2025' from strings like 'Issued Sep 2025'; '' when there is no year. */
export function resumeYear(s: string): string {
  return s.match(/\d{4}/)?.[0] ?? ''
}
