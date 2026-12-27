// Local-midnight date helpers for the consultation dialog. The validation
// rules live here so the component stays readable and the rules are testable:
// a preferred date must fall tomorrow or later, on a weekday (Mon–Fri), and
// within the next 90 days.

const DAY = 86400000

export function startOfToday(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function parseISODate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null
  const [y, m, d] = str.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null
  return dt
}

export function toISODate(dt) {
  const y = dt.getFullYear()
  const m = String(dt.getMonth() + 1).padStart(2, '0')
  const d = String(dt.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isWeekend(dt) {
  const day = dt.getDay()
  return day === 0 || day === 6
}

export function daysAhead(dt, now = new Date()) {
  return Math.round((dt.getTime() - startOfToday(now).getTime()) / DAY)
}

export function minBookableDate(now = new Date()) {
  const t = startOfToday(now)
  return toISODate(new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1))
}

export function formatLongDate(dt) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dt)
  } catch {
    return dt.toDateString()
  }
}

export function validateConsultDate(value, now = new Date()) {
  const dt = parseISODate(value)
  if (!dt) return 'Choose a preferred date.'
  const ahead = daysAhead(dt, now)
  if (ahead < 1) return 'Choose a date from tomorrow onward.'
  if (isWeekend(dt)) return 'Chambers sits Monday to Friday — choose a weekday.'
  if (ahead > 90) return 'Choose a date within the next 90 days.'
  return ''
}
