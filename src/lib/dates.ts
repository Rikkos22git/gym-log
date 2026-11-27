/** Today's date as YYYY-MM-DD in local time. */
export function todayISO(): string {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function parse(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const long = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' })
const longYear = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const short = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' })
const weekday = new Intl.DateTimeFormat(undefined, { weekday: 'short' })
const monthYear = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' })

/** "Thursday 27 November" (adds the year when it isn't this year). */
export function formatLong(iso: string): string {
  const d = parse(iso)
  return (d.getFullYear() === new Date().getFullYear() ? long : longYear).format(d)
}

/** "27 Nov". */
export function formatShort(iso: string): string {
  return short.format(parse(iso))
}

export function formatWeekday(iso: string): string {
  return weekday.format(parse(iso))
}

export function formatMonth(iso: string): string {
  return monthYear.format(parse(iso))
}

export function dayOfMonth(iso: string): number {
  return parse(iso).getDate()
}
