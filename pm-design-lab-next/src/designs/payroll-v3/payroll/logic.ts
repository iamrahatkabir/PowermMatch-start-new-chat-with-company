import { format, isSameYear, parseISO } from 'date-fns'
import type { PayrollFilter, PayrollRange, PayrollRow, PayrollSort, PayrollSortField, ZenegyStatus } from './types'

export const EMPTY_FILTER: PayrollFilter = { query: '', companies: [], employees: [], zenegyProfiles: [] }

export const ZENEGY_OPTIONS: { value: ZenegyStatus; label: string }[] = [
  { value: 'created', label: 'Created' },
  { value: 'missing', label: 'Not Created' },
]

// Options as in the live product (owner's screenshot)
export const SORT_FIELDS: { value: PayrollSortField; label: string }[] = [
  { value: 'employee', label: 'Employees' },
  { value: 'workdays', label: 'Working days' },
  { value: 'hours', label: 'Working hours' },
  { value: 'supplement', label: 'Supplement' },
  { value: 'total', label: 'Salary to be paid' },
]

export const isFiltered = (f: PayrollFilter) => !!f.query.trim() || f.companies.length > 0 || f.employees.length > 0 || f.zenegyProfiles.length > 0

export function filterRows(rows: PayrollRow[], f: PayrollFilter) {
  const query = f.query.trim().toLowerCase()
  return rows.filter((r) =>
    (!query || r.candidate.name.toLowerCase().includes(query))
    && (!f.companies.length || f.companies.includes(r.company))
    && (!f.employees.length || f.employees.includes(r.candidate.id))
    && (!f.zenegyProfiles.length || f.zenegyProfiles.includes(r.zenegyProfile)))
}

export const DEFAULT_SORT: PayrollSort = { field: null, direction: 'asc' }

const compare: Record<PayrollSortField, (a: PayrollRow, b: PayrollRow) => number> = {
  employee: (a, b) => a.candidate.name.localeCompare(b.candidate.name, 'da'),
  workdays: (a, b) => a.workdays - b.workdays,
  hours: (a, b) => a.workMinutes - b.workMinutes,
  supplement: (a, b) => a.supplement - b.supplement,
  total: (a, b) => a.total - b.total,
}

/** No field = the order the rows came in */
export function sortRows(rows: PayrollRow[], sort: PayrollSort) {
  if (!sort.field) return rows
  const by = compare[sort.field]
  return [...rows].sort((a, b) => (sort.direction === 'asc' ? by(a, b) : by(b, a)))
}

/** 25865 → 25.865,00 */
export const formatAmount = (n: number) => n.toLocaleString('da-DK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 9600 minutes → 160:00 */
export const formatMinutes = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

/** 21 May - 20 Jun 2024 */
export function formatRange({ from, to }: PayrollRange) {
  const [a, b] = [parseISO(from), parseISO(to)]
  return `${format(a, isSameYear(a, b) ? 'd MMM' : 'd MMM yyyy')} - ${format(b, 'd MMM yyyy')}`
}
