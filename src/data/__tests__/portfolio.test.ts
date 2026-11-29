import { describe, it, expect } from 'vitest'
import * as data from '../portfolio'
import { LINE_ORDER, companies, education, graduation, profile } from '../portfolio'

const roles = companies.flatMap((c) => c.roles)

describe('portfolio data', () => {
  it('has the nine map lines in order', () =>
    expect(LINE_ORDER).toEqual(['cdx', 'empite', 'klexd', 'codexeed', 'gamexeed', 'fiverr', 'melsta', 'foss', 'uni']))

  it('has eight companies, each on a known line', () => {
    expect(companies).toHaveLength(8)
    companies.forEach((c) => expect(LINE_ORDER).toContain(c.line))
  })

  it('has 16 unique details ids across roles, education and graduation', () => {
    const ids = [...roles.map((r) => r.id), ...education.map((e) => e.id), graduation.id]
    expect(ids).toHaveLength(16)
    expect(new Set(ids).size).toBe(16)
  })

  it('gives every role and education entry 1 to 5 card highlights', () => {
    for (const x of [...roles, ...education]) {
      expect(x.highlights.length, x.id).toBeGreaterThanOrEqual(1)
      expect(x.highlights.length, x.id).toBeLessThanOrEqual(5)
    }
  })

  it('never ends a role before it starts', () => {
    for (const x of [...roles, ...education]) if (x.end) expect(x.start <= x.end, x.id).toBe(true)
  })

  it('marks exactly the five current roles as ongoing', () =>
    expect(roles.filter((r) => r.end === null).map((r) => r.id).sort()).toEqual(
      ['cdx', 'codexeed', 'devops', 'gamexeed', 'klexd'].sort(),
    ))

  it('contains no dropped content', () => {
    const all = JSON.stringify(data)
    expect(all).not.toContain('coc-attack-bot')
    expect(all).not.toContain('within a day')
  })

  it('uses the confirmed profile title and GitHub account', () => {
    expect(profile.title).toBe('Co-founder | Solution Architect')
    expect(profile.github).toBe('https://github.com/DFanso')
  })

  it('branches GameXeed off CodeXeed', () =>
    expect(companies.find((c) => c.line === 'gamexeed')?.branchesFrom).toBe('codexeed'))
})
