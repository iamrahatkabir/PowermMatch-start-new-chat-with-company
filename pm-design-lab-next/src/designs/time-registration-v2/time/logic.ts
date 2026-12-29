import { addDays, differenceInCalendarDays, format, parseISO } from 'date-fns'
import type { TimeFilter, TimeRange, TimeRow, TimeStatus } from './types'

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const EMPTY_FILTER: TimeFilter = { companies: [], employees: [], statuses: [] }

export const STATUS_OPTIONS: { value: TimeStatus; label: string }[] = [
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'not-signed', label: 'Not Signed' },
  { value: 'not-submitted', label: 'Not Submitted' },
]

export const isFiltered = (f: TimeFilter) => f.companies.length > 0 || f.employees.length > 0 || f.statuses.length > 0

export const filterRows = (rows: TimeRow[], f: TimeFilter) =>
  rows.filter((r) =>
    (!f.companies.length || f.companies.includes(r.company))
    && (!f.employees.length || f.employees.includes(r.employee.id))
    && (!f.statuses.length || f.statuses.includes(r.status)))

export const companyOptions = (rows: TimeRow[]) =>
  [...new Set(rows.map((r) => r.company))].sort((a, b) => a.localeCompare(b, 'da')).map((c) => ({ value: c, label: c }))

export const employeeOptions = (rows: TimeRow[]) =>
  rows.map((r) => ({ value: r.employee.id, label: r.employee.name })).sort((a, b) => a.label.localeCompare(b.label, 'da'))

const iso = (d: Date) => format(d, 'yyyy-MM-dd')
const lengthOf = ({ from, to }: TimeRange) => differenceInCalendarDays(parseISO(to), parseISO(from)) + 1

/** The period right before (-1) or after (1) this one, just as long: a week moves a week */
export function moveRange(range: TimeRange, by: 1 | -1): TimeRange {
  const days = lengthOf(range) * by
  return { from: iso(addDays(parseISO(range.from), days)), to: iso(addDays(parseISO(range.to), days)) }
}

/** More than a week, so the weekday columns add up several days */
export const isLongRange = (range: TimeRange) => lengthOf(range) > 7

/** 28 Dec 2026 - 03 Jan 2027, or 28 Dec 2026 for one day */
export function formatRange({ from, to }: TimeRange) {
  const day = (d: string) => format(parseISO(d), 'dd MMM yyyy')
  return from === to ? day(from) : `${day(from)} - ${day(to)}`
}

/** 450 → 7:30 */
export const formatMinutes = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

/** 1874325.5 → 1.874.326; decimals only when asked for */
export const formatNumber = (n: number, decimals = 0) => n.toLocaleString('da-DK', { maximumFractionDigits: decimals })
