import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FocusEvent } from 'react'
import { getStopDetails } from '../../lib/network-map/details'
import { layoutHorizontal } from '../../lib/network-map/layout-horizontal'
import { layoutVertical } from '../../lib/network-map/layout-vertical'
import { buildMapLines } from '../../lib/network-map/lines'
import { DRAW } from '../../lib/network-map/motion'
import { placeCard } from '../../lib/network-map/place'
import type { MapStop } from '../../lib/network-map/types'
import { useToday } from '../../lib/useToday'
import { MapSvg } from './MapSvg'
import { StopCard } from './StopCard'

const HINT = 'Tap any stop to see what I did there'
const HINT_GAP = 14
const CARD_ID = 'stop-card'

type HintState = 'waiting' | 'show' | 'done'

/** The career map: wide (horizontal) and phone (vertical) drawings, one open stop card, the hint chip. */
export function NetworkMap() {
  const today = useToday()
  const lines = useMemo(() => buildMapLines(), [])
  const horizontal = useMemo(() => layoutHorizontal(lines, today), [lines, today])
  const vertical = useMemo(() => layoutVertical(lines, today), [lines, today])

  const wrapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<SVGGElement | null>(null)

  const [active, setActive] = useState<MapStop | null>(null)
  const [cardPos, setCardPos] = useState<{ left: number; top: number } | null>(null)
  const [pulse, setPulse] = useState(false)
  const [hint, setHint] = useState<HintState>('waiting')
  const [hintPos, setHintPos] = useState<{ left: number; top: number } | null>(null)

  // Motion preference decides the pulse and how the hint arrives. Client only.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    setPulse(!reduce)
    if (reduce) {
      setHint((h) => (h === 'waiting' ? 'show' : h))
      return
    }
    const t = window.setTimeout(() => setHint((h) => (h === 'waiting' ? 'show' : h)), DRAW.hintMs)
    return () => window.clearTimeout(t)
  }, [])

  /**
   * `restoreFocus`: Esc, the close button and re-activating the stop hand focus
   * back to the stop (without scrolling: on phones the card is a fixed sheet
   * and the stop may be far up the page). Clicking or tabbing elsewhere leaves
   * focus where the visitor put it.
   */
  const close = useCallback((restoreFocus: boolean) => {
    setActive(null)
    setCardPos(null)
    const el = anchorRef.current
    anchorRef.current = null
    if (restoreFocus) el?.focus({ preventScroll: true })
  }, [])

  const onStop = useCallback(
    (stop: MapStop, el: SVGGElement) => {
      setHint('done')
      if (active?.id === stop.id) {
        close(true)
        return
      }
      anchorRef.current = el
      setCardPos(null)
      setActive(stop)
    },
    [active, close],
  )

  // Esc and clicks outside the card close it. Stop clicks are handled by the stops themselves.
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true)
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (cardRef.current?.contains(t) || t?.closest?.('[data-stop]')) return
      close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [active, close])

  const placeOpenCard = useCallback(() => {
    const wrap = wrapRef.current, card = cardRef.current, el = anchorRef.current
    if (!wrap || !card || !el) return
    const w = wrap.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    setCardPos(
      placeCard({
        stopX: r.left + r.width / 2 - w.left,
        stopY: r.top + r.height / 2 - w.top,
        areaW: w.width,
        areaH: w.height,
        cardW: card.offsetWidth,
        cardH: card.offsetHeight,
      }),
    )
  }, [])

  const placeHint = useCallback(() => {
    const wrap = wrapRef.current, chip = hintRef.current
    const target = wrap?.querySelector('.map-h [data-stop="intern"]')
    if (!wrap || !chip || !target) return
    const w = wrap.getBoundingClientRect()
    const r = target.getBoundingClientRect()
    setHintPos({
      left: r.left - w.left - chip.offsetWidth - HINT_GAP,
      top: r.top + r.height / 2 - w.top - chip.offsetHeight / 2,
    })
  }, [])

  useLayoutEffect(() => {
    if (active) placeOpenCard()
  }, [active, today, placeOpenCard])

  // Opening moves focus into the card so keyboard and screen-reader users land
  // on its content. Wait until it is positioned: until then it is
  // visibility:hidden, and browsers silently refuse to focus hidden elements.
  const focusedFor = useRef<string | null>(null)
  useLayoutEffect(() => {
    if (!active) {
      focusedFor.current = null
      return
    }
    if (cardPos && focusedFor.current !== active.id) {
      focusedFor.current = active.id
      cardRef.current?.focus({ preventScroll: true })
    }
  }, [active, cardPos])

  // Tabbing past the card closes it. A null relatedTarget (window blur, a click
  // on nothing focusable) is left to the outside-click handler.
  const onCardBlur = useCallback(
    (e: FocusEvent<HTMLDivElement>) => {
      const to = e.relatedTarget as Element | null
      if (!to || e.currentTarget.contains(to) || to.closest('[data-stop]')) return
      close(false)
    },
    [close],
  )

  useLayoutEffect(() => {
    if (hint === 'show') placeHint()
  }, [hint, today, placeHint])

  useEffect(() => {
    const onResize = () => {
      if (active) placeOpenCard()
      if (hint === 'show') placeHint()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active, hint, placeOpenCard, placeHint])

  const details = active ? getStopDetails(active.detailsId) : undefined
  const cardStyle: CSSProperties = cardPos ? { left: cardPos.left, top: cardPos.top } : { left: 0, top: 0, visibility: 'hidden' }

  return (
    <div className="mapwrap" ref={wrapRef}>
      <p className="map-caption">{HINT}</p>
      <MapSvg className="map map-h" layout={horizontal} activeId={active?.id ?? null} cardId={CARD_ID} pulse={pulse} onStop={onStop} />
      <MapSvg className="map map-v" layout={vertical} activeId={active?.id ?? null} cardId={CARD_ID} pulse={pulse} onStop={onStop} />
      {hint !== 'done' && (
        <div
          ref={hintRef}
          className={hint === 'show' ? 'hint show' : 'hint'}
          aria-hidden="true"
          style={hintPos ? { left: hintPos.left, top: hintPos.top } : undefined}
        >
          {HINT}
        </div>
      )}
      {details && (
        <StopCard ref={cardRef} id={CARD_ID} details={details} style={cardStyle} onClose={() => close(true)} onBlur={onCardBlur} />
      )}
    </div>
  )
}
