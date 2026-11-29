import { describe, it, expect } from 'vitest'
import { getStopDetails } from '../details'

describe('getStopDetails', () => {
  it('describes a current role', () => {
    const d = getStopDetails('devops')!
    expect(d).toMatchObject({ id: 'devops', where: 'Empite, Aug 2025 to today', title: 'DevOps Engineer', color: '#f2a900' })
    expect(d.highlights).toHaveLength(5)
  })

  it('describes an education entry', () =>
    expect(getStopDetails('uni')).toMatchObject({
      where: 'University of Plymouth, Jun 2021 to Dec 2024',
      title: 'BSc in Computer Software Engineering',
      color: '#8a8d8f',
    }))

  it('describes the graduation milestone with a single month', () =>
    expect(getStopDetails('grad')).toMatchObject({ where: 'University of Plymouth, Dec 2024', title: 'First class honours' }))

  it('returns undefined for unknown ids', () => expect(getStopDetails('nope')).toBeUndefined())
})
