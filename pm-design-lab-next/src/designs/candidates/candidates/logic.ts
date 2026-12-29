import { locationTest, NO_DISTANCE, type Place } from '@/lib/locations'
import type { CandidateFilter, CandidateRow, CandidateSort, CandidateSortField, CandidateStatus } from './types'

/** Rows added each time the list is scrolled to the end */
export const BATCH_SIZE = 25

export const EMPTY_FILTER: CandidateFilter = {
  query: '', towns: [], distance: NO_DISTANCE, jobTitles: [], statuses: [], ratings: [], drivingLicense: false, ownCar: false, notOpened: false,
}

/** Newest first, as in Employees. No field = the order the candidates came in */
export const DEFAULT_SORT: CandidateSort = { field: 'addedAt', direction: 'desc' }

/** Same colours as the candidate steps in Jobs */
export const STATUS_PILL: Record<CandidateStatus, { badge: string; label: string }> = {
  screening: { badge: 'border-info-200 bg-info-50 text-info-700', label: 'Screening' },
  presentation: { badge: 'border-warning-200 bg-warning-50 text-warning-700', label: 'Presentation' },
  interview: { badge: 'border-[#d9d6fe] bg-[#f4f3ff] text-[#5925dc]', label: 'Job Interview' },
  employee: { badge: 'border-success-200 bg-success-50 text-success-700', label: 'Employee' },
}

export const STATUS_OPTIONS = (Object.keys(STATUS_PILL) as CandidateStatus[]).map((value) => ({ value, label: STATUS_PILL[value].label }))

export const RATING_OPTIONS = [
  ...[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: n === 1 ? '1 Star' : `${n} Stars` })),
  { value: '0', label: 'No Rating' },
]

/** The Sort menu */
export const SORT_FIELDS: { value: CandidateSortField; label: string }[] = [
  { value: 'name', label: 'Candidate' },
  { value: 'rating', label: 'Rating' },
  { value: 'jobTitle', label: 'Job Title' },
  { value: 'addedAt', label: 'Added Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: CandidateFilter) =>
  !!f.query.trim() || [f.towns, f.jobTitles, f.statuses, f.ratings].some((list) => list.length > 0)
  || f.drivingLicense || f.ownCar || f.notOpened

const oneOf = (list: string[], value?: string) => !list.length || (!!value && list.includes(value))

/** The search also finds phone numbers typed with spaces or +45 */
export function filterCandidates(candidates: CandidateRow[], f: CandidateFilter, places: Place[] = []) {
  const query = f.query.trim().toLowerCase()
  const digits = /^[+\d\s]+$/.test(query) ? query.replace(/\s/g, '').replace(/^(\+|00)45/, '') : ''
  const near = locationTest(candidates, f.towns, f.distance, places)
  return candidates.filter((c) =>
    (!query
      || [c.name, c.email].some((text) => text?.toLowerCase().includes(query))
      || (!!digits && !!c.phone?.includes(digits)))
    && near(c)
    && oneOf(f.jobTitles, c.jobTitle)
    && oneOf(f.statuses, c.status)
    && oneOf(f.ratings, String(c.rating ?? 0))
    && (!f.drivingLicense || !!c.drivingLicense)
    && (!f.ownCar || !!c.ownCar)
    && (!f.notOpened || !c.opened))
}

/** Status sorts in the order of the Status filter. Missing names, ratings and job titles come last in both directions */
export function sortCandidates(candidates: CandidateRow[], { field, direction }: CandidateSort) {
  if (!field) return candidates
  const collator = new Intl.Collator('da')
  const order = Object.keys(STATUS_PILL)
  const by = (a: CandidateRow, b: CandidateRow) => {
    if (field === 'status') return order.indexOf(a.status) - order.indexOf(b.status)
    if (field === 'rating') return (a.rating ?? 0) - (b.rating ?? 0)
    return collator.compare(a[field] ?? '', b[field] ?? '')
  }
  return [...candidates].sort((a, b) => {
    if (!a[field] !== !b[field]) return a[field] ? -1 : 1
    return direction === 'asc' ? by(a, b) : by(b, a)
  })
}

export const jobTitleOptions = (candidates: CandidateRow[]) =>
  [...new Set(candidates.flatMap((c) => c.jobTitle ?? []))]
    .sort((a, b) => a.localeCompare(b, 'da'))
    .map((value) => ({ value, label: value }))

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-14T08:41 → { date: '14 Dec 2026', time: '08:41' } */
export function formatAdded(iso: string) {
  const [day, time = ''] = iso.split('T')
  const [y, m, d] = day.split('-')
  return { date: `${d} ${MONTHS[Number(m) - 1]} ${y}`, time: time.slice(0, 5) }
}
