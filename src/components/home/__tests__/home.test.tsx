// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { HomePage } from '../HomePage'

const MAILTO = 'mailto:leogavin123@outlook.com?subject=Project%20enquiry'

beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({
    matches: false,
    media: q,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    onchange: null,
    dispatchEvent: vi.fn(),
  }))
})
afterEach(cleanup)

describe('home page', () => {
  it('has every section', () => {
    render(<HomePage />)
    for (const text of ["Things I've built", 'Companies I run', 'Education', 'Certifications']) {
      expect(screen.getByRole('heading', { name: text })).toBeTruthy()
    }
  })

  it('links each company by its domain', () => {
    render(<HomePage />)
    for (const domain of ['codexeed.com', 'klexd.com', 'gamexeed.com']) {
      expect(screen.getByRole('link', { name: domain }).getAttribute('href')).toBe(`https://${domain}`)
    }
  })

  it('sends every project enquiry to the mailto with a subject', () => {
    render(<HomePage />)
    const ctas = screen.getAllByRole('link', { name: 'Start a project with us' })
    expect(ctas.length).toBeGreaterThanOrEqual(2)
    for (const a of ctas) expect(a.getAttribute('href')).toBe(MAILTO)
  })

  it('drops the reply-time promise and the removed project', () => {
    const { container } = render(<HomePage />)
    expect(container.textContent).not.toContain('within a day')
    expect(container.textContent).not.toContain('coc-attack-bot')
  })

  it('offers the PDF résumé download', () => {
    render(<HomePage />)
    expect(screen.getByRole('link', { name: 'Download résumé' }).getAttribute('href')).toBe('/resume.pdf')
  })

  it('shows a photo in the hero', () => {
    render(<HomePage />)
    const img = screen.getByRole('img', { name: 'Leo Felcianas working at a laptop' }) as HTMLImageElement
    expect(img.getAttribute('src')).toBeTruthy()
  })

  it('tells visitors where each project link goes', () => {
    render(<HomePage />)
    const kv = screen.getByRole('link', { name: /^kv/ })
    expect(kv.textContent).toContain('github.com/DFanso/key-vault-for-llm')
  })

  it('formats the company role lines and credentials', () => {
    const { container } = render(<HomePage />)
    const text = container.textContent ?? ''
    expect(text).toContain('Co-founder and CTO, since 2025')
    expect(text).toContain('Co-founder and CTO, since 2024')
    expect(text).toContain('Co-founder, since 2026')
    expect(text).toContain('University of Plymouth, 2021 to 2024. First class honours.')
    expect(text).toContain('Aviatrix, 2025. Valid to 2028.')
  })
})
