// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NetworkMap } from '../NetworkMap'

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((q: string) => ({
    matches: reduce && q.includes('prefers-reduced-motion'),
    media: q,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    onchange: null,
    dispatchEvent: vi.fn(),
  }))
}

const stop = (c: HTMLElement, id: string) => c.querySelector(`.map-h [data-stop="${id}"]`) as SVGGElement

beforeEach(() => mockReducedMotion(false))
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('NetworkMap', () => {
  it('renders all 17 stops as buttons on the desktop map', () => {
    const { container } = render(<NetworkMap />)
    expect(container.querySelectorAll('.map-h [data-stop][role="button"]')).toHaveLength(17)
  })

  it('opens a card with what was done in that role', () => {
    const { container } = render(<NetworkMap />)
    fireEvent.click(stop(container, 'devops'))
    const card = screen.getByRole('dialog')
    expect(card.textContent).toContain('DevOps Engineer')
    expect(card.textContent).toContain('Moved a compliance-heavy app from Azure to AWS in one week')
  })

  it('closes on Escape and returns focus to the stop', () => {
    const { container } = render(<NetworkMap />)
    const s = stop(container, 'devops')
    s.focus()
    fireEvent.click(s)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(s)
  })

  it('opens from the keyboard', () => {
    const { container } = render(<NetworkMap />)
    const s = stop(container, 'cdx')
    s.focus()
    fireEvent.keyDown(s, { key: 'Enter' })
    expect(screen.getByRole('dialog').textContent).toContain('Senior Software Engineer')
  })

  it('closes when the same stop is activated again', () => {
    const { container } = render(<NetworkMap />)
    fireEvent.click(stop(container, 'klexd'))
    fireEvent.click(stop(container, 'klexd'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens the Fiverr role card from the end-of-line stop', () => {
    const { container } = render(<NetworkMap />)
    fireEvent.click(stop(container, 'fiverr-swe-end'))
    expect(screen.getByRole('dialog').textContent).toContain('Web and mobile apps for clients, requirements to deployment')
  })

  it('pulses the stops once on load', () => {
    const { container } = render(<NetworkMap />)
    expect(container.querySelectorAll('.map-h .ring')).toHaveLength(17)
  })

  it('skips the pulse for reduced motion', () => {
    mockReducedMotion(true)
    const { container } = render(<NetworkMap />)
    expect(container.querySelectorAll('.ring')).toHaveLength(0)
  })

  it('shows the hint until the first stop is opened', () => {
    vi.useFakeTimers()
    const { container } = render(<NetworkMap />)
    act(() => vi.advanceTimersByTime(2100))
    expect(container.querySelector('.hint.show')?.textContent).toBe('Tap any stop to see what I did there')
    fireEvent.click(stop(container, 'intern'))
    expect(container.querySelector('.hint.show')).toBeNull()
  })

  it('shows the hint immediately for reduced motion', () => {
    mockReducedMotion(true)
    const { container } = render(<NetworkMap />)
    expect(container.querySelector('.hint.show')).not.toBeNull()
  })
})
