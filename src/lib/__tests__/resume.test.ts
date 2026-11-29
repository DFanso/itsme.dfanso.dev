import { describe, expect, it } from 'vitest'
import { resumeExperience, resumeYear } from '../resume'

describe('resumeExperience', () => {
  const exp = resumeExperience()

  it('keeps company order and drops companies with nothing left to show', () => {
    expect(exp.map((c) => c.company)).toEqual([
      'CD Extreme OPC',
      'Empite',
      'KlexD',
      'CodeXeed',
      'GameXeed',
      'Fiverr',
      'Melstasoft',
    ])
  })

  it('leaves out video and volunteer roles', () => {
    const ids = exp.flatMap((c) => c.roles.map((r) => r.id))
    expect(ids).not.toContain('fiverr-video')
    expect(ids.some((id) => id.startsWith('foss'))).toBe(false)
  })

  it('lists roles newest first with résumé-style periods', () => {
    const empite = exp.find((c) => c.company === 'Empite')!
    expect(empite.roles.map((r) => r.id)).toEqual(['devops', 'assoc', 'intern'])
    expect(empite.roles[0].period).toBe('Aug 2025 – Present')
    expect(empite.color).toBe('#f2a900')
  })
})

describe('resumeYear', () => {
  it('pulls the year out of LinkedIn-style date strings', () => {
    expect(resumeYear('Issued Sep 2025')).toBe('2025')
    expect(resumeYear('Expires Sep 2028')).toBe('2028')
    expect(resumeYear('')).toBe('')
  })
})
