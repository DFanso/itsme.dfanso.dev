import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react'
import { getStopDetails } from '../../lib/network-map/details'
import { drawDelay, ringDelay } from '../../lib/network-map/motion'
import type { MapLabel, MapLayout, MapStop } from '../../lib/network-map/types'

interface Props {
  layout: MapLayout
  activeId: string | null
  /** id of the stop card, referenced by the open stop's aria-controls */
  cardId: string
  pulse: boolean
  onStop: (stop: MapStop, el: SVGGElement) => void
  className: string
}

function Label({ l, fill }: { l: MapLabel; fill: string }) {
  return (
    <text
      x={l.x}
      y={l.y}
      textAnchor={l.anchor}
      fontSize={l.size}
      fontWeight={l.weight}
      fill={fill}
      transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
    >
      {l.text}
    </text>
  )
}

/** One orientation of the career map. Pure drawing; NetworkMap owns the state. */
export function MapSvg({ layout, activeId, cardId, pulse, onStop, className }: Props) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label="Career map: each line is a company, each stop a role"
    >
      <g stroke="var(--rule)" strokeWidth={1}>
        {layout.gridlines.map((g, i) => (
          <line key={i} {...g} />
        ))}
      </g>
      <g>
        {layout.ticks.map((t) => (
          <Label key={t.text} l={t} fill="var(--muted)" />
        ))}
      </g>
      <line {...omitLabel(layout.today)} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="3 4" />
      <Label l={layout.today.label} fill="var(--ink)" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {layout.segments.map((s, i) => (
          <path
            key={i}
            className={s.dotted ? 'seg seg-dotted' : 'seg'}
            d={s.d}
            stroke={s.color}
            strokeWidth={s.dotted ? 6 : 8}
            strokeDasharray={s.dotted ? '1 14' : undefined}
            // Solid runs draw in via stroke-dashoffset (app.css); pathLength=1 makes that length-independent.
            pathLength={s.dotted ? undefined : 1}
            style={{ '--dd': `${drawDelay(layout, s).toFixed(2)}s` } as CSSProperties}
          />
        ))}
      </g>

      <g>
        {layout.lineLabels.map((l) => (
          <Label key={l.text} l={l} fill="var(--ink)" />
        ))}
        {layout.stops.map((s) => s.label && <Label key={s.id} l={s.label} fill="var(--ink)" />)}
      </g>

      <g>
        {layout.stops.map((s) => {
          const d = getStopDetails(s.detailsId)
          const active = s.id === activeId
          const activate = (e: MouseEvent<SVGGElement> | KeyboardEvent<SVGGElement>) => onStop(s, e.currentTarget)
          return (
            <g
              key={s.id}
              className={active ? 'stop is-active' : 'stop'}
              role="button"
              tabIndex={0}
              data-stop={s.id}
              aria-label={d ? `${d.title}, ${d.where}` : s.id}
              aria-expanded={active}
              aria-controls={active ? cardId : undefined}
              onClick={activate}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  activate(e)
                }
              }}
            >
              <circle cx={s.x} cy={s.y} r={18} fill="transparent" />
              {pulse && (
                <circle
                  className="ring"
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  style={{ '--d': `${ringDelay(layout, s).toFixed(2)}s` } as CSSProperties}
                />
              )}
              <circle
                className="dot"
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={active ? 'var(--ink)' : 'var(--paper)'}
                stroke="var(--ink)"
                strokeWidth={3}
              />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function omitLabel({ x1, y1, x2, y2 }: MapLayout['today']) {
  return { x1, y1, x2, y2 }
}
