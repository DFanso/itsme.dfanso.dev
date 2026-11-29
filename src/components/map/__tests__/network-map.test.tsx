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

  it('moves focus into the card when it opens, and points the stop at it', () => {
    const { container } = render(<NetworkMap />)
    const s = stop(container, 'cdx')
    s.focus()
    fireEvent.keyDown(s, { key: 'Enter' })
    const card = screen.getByRole('dialog')
    expect(card.contains(document.activeElement)).toBe(true)
    expect(s.getAttribute('aria-controls')).toBe(card.id)
  })

  it('focuses the card only once it is visible (browsers refuse to focus hidden elements)', () => {
    const seen: string[] = []
    const real = HTMLElement.prototype.focus
    const spy = vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (this: HTMLElement, opts) {
      if (this.getAttribute('role') === 'dialog') seen.push(this.style.visibility || 'visible')
      real.call(this, opts)
    })
    const { container } = render(<NetworkMap />)
    fireEvent.click(stop(container, 'devops'))
    spy.mockRestore()
    expect(seen).toEqual(['visible'])
  })

  it('returns focus to the stop without scrolling the page', () => {
    const { container } = render(<NetworkMap />)
    const s = stop(container, 'devops')
    fireEvent.click(s)
    const spy = vi.spyOn(s, 'focus')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(spy).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('leaves focus where the visitor went when they close it by clicking elsewhere', () => {
    const { container } = render(<NetworkMap />)
    const outside = document.body.appendChild(document.createElement('button'))
    fireEvent.click(stop(container, 'devops'))
    outside.focus()
    fireEvent.click(outside)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(outside)
    outside.remove()
  })

  it('closes when keyboard focus moves on past the card', () => {
    const { container } = render(<NetworkMap />)
    const next = document.body.appendChild(document.createElement('a'))
    next.href = '#next'
    const s = stop(container, 'klexd')
    s.focus()
    fireEvent.keyDown(s, { key: 'Enter' })
    act(() => next.focus())
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(next)
    next.remove()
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
    act(() => vi.advanceTimersByTime(2900))
    expect(container.querySelector('.hint.show')).toBeNull() // still drawing
    act(() => vi.advanceTimersByTime(100))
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
