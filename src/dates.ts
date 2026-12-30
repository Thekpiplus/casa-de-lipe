const DAY_MS = 24 * 60 * 60 * 1000
/** Thailand is UTC+7 all year. */
const RESORT_OFFSET_MS = 7 * 60 * 60 * 1000

const isoOf = (ms: number) => new Date(ms).toISOString().slice(0, 10)

/** Today's date at the resort (YYYY-MM-DD), whatever time zone the visitor is in. */
export function resortToday(now = Date.now()) {
  return isoOf(now + RESORT_OFFSET_MS)
}

export function addDays(iso: string, days: number) {
  return isoOf(Date.parse(`${iso}T00:00:00Z`) + days * DAY_MS)
}

export function isISODate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const ms = Date.parse(`${value}T00:00:00Z`)
  return !Number.isNaN(ms) && isoOf(ms) === value
}
