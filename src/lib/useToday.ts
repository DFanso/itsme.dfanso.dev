import { useEffect, useState } from 'react'
import { currentYearMonth, type YearMonth } from './dates'

/**
 * The map's "Today". Prerendered HTML is frozen at build time, so the first
 * render uses the build month (matching the server HTML, no hydration
 * mismatch) and the real month takes over once the page is running.
 */
export function useToday(): YearMonth {
  const [today, setToday] = useState<YearMonth>(__BUILD_MONTH__)
  useEffect(() => setToday(currentYearMonth()), [])
  return today
}
