import { useId, type CSSProperties, type Ref } from 'react'
import type { StopDetails } from '../../lib/network-map/details'

interface Props {
  details: StopDetails
  style: CSSProperties
  onClose: () => void
  ref?: Ref<HTMLDivElement>
}

/** What Leo did at one stop. Beside the stop on wide screens, a bottom sheet on phones (CSS). */
export function StopCard({ details, style, onClose, ref }: Props) {
  const titleId = useId()
  return (
    <div ref={ref} className="pop" role="dialog" aria-labelledby={titleId} style={style}>
      <div className="pop-bar" style={{ background: details.color }} />
      <button type="button" className="pop-close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <p className="pop-where">{details.where}</p>
      <h3 id={titleId}>{details.title}</h3>
      <ul>
        {details.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </div>
  )
}
