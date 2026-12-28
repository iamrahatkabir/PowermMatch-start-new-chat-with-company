import { format, isSameYear, parseISO } from 'date-fns'
import type { PayrollFilter, PayrollRange, PayrollRow, PayrollSort } from './types'

export const EMPTY_FILTER: PayrollFilter = { company: '', candidateId: '', zenegyProfile: '' }

export const SORT_OPTIONS: { value: PayrollSort; label: string }[] = [
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'total-desc', label: 'Highest Total' },
  { value: 'total-asc', label: 'Lowest Total' },
]

export const isFiltered = (f: PayrollFilter) => !!(f.company || f.candidateId || f.zenegyProfile)

export const filterRows = (rows: PayrollRow[], f: PayrollFilter) => rows.filter((r) =>
  (!f.company || r.company === f.company)
  && (!f.candidateId || r.candidate.id === f.candidateId)
  && (!f.zenegyProfile || r.zenegyProfile === f.zenegyProfile))

export function sortRows(rows: PayrollRow[], sort: PayrollSort | null) {
  if (!sort) return rows
  const [key, direction] = sort.split('-')
  const by = key === 'name'
    ? (a: PayrollRow, b: PayrollRow) => a.candidate.name.localeCompare(b.candidate.name, 'da')
    : (a: PayrollRow, b: PayrollRow) => a.total - b.total
  return [...rows].sort((a, b) => (direction === 'asc' ? by(a, b) : by(b, a)))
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
