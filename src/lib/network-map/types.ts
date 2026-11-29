import type { LineId } from '../../data/portfolio'
import type { YearMonth } from '../dates'

export interface Box { x: number; y: number; w: number; h: number }

export interface MapLabel {
  text: string
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
  size: number
  weight: 400 | 600 | 800
  rotate?: -90
}

/** A stretch of a line. `end: null` = still running (ends at Today). */
export interface MapRun { start: YearMonth; end: YearMonth | null; dotted: boolean }

export interface MapLineStop { id: string; detailsId: string; date: YearMonth; label: string | null; interchange: boolean }

export interface MapLineData {
  line: LineId
  name: string
  color: string
  ongoing: boolean
  branchesFrom?: LineId
  runs: MapRun[]
  stops: MapLineStop[]
}

export interface MapStop {
  id: string
  detailsId: string
  line: LineId
  x: number
  y: number
  r: number
  interchange: boolean
  label: MapLabel | null
  /** Chronological index, 0 = oldest. Drives the load pulse. */
  order: number
}

export interface MapSegment { line: LineId; color: string; d: string; dotted: boolean; boxes: Box[] }

export interface MapLayout {
  orientation: 'horizontal' | 'vertical'
  width: number
  height: number
  segments: MapSegment[]
  stops: MapStop[]
  lineLabels: MapLabel[]
  ticks: MapLabel[]
  gridlines: { x1: number; y1: number; x2: number; y2: number }[]
  today: { x1: number; y1: number; x2: number; y2: number; label: MapLabel }
}
