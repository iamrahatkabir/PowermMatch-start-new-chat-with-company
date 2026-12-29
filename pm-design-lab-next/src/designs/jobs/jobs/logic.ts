import { locationTest, NO_DISTANCE, type Place } from '@/lib/locations'
import type { CandidateStage, JobFilter, JobRow, JobSort, JobSortField, JobStatus, WageRange } from './types'

/** Rows added each time the list is scrolled to the end */
export const BATCH_SIZE = 25

export const EMPTY_FILTER: JobFilter = { query: '', towns: [], distance: NO_DISTANCE, wages: [], companies: [], statuses: [] }

/** Newest first, as in Employees and Companies. No field = the order the jobs came in */
export const DEFAULT_SORT: JobSort = { field: 'createdAt', direction: 'desc' }

export const STATUS_PILL: Record<JobStatus, { badge: string; label: string }> = {
  lookingFor: { badge: 'border-gray-200 bg-gray-50 text-gray-700', label: 'Looking For' },
  notLooking: { badge: 'border-warning-200 bg-warning-50 text-warning-700', label: 'Not Looking' },
}

/** Colours and order from the live product, names from the owner */
export const STAGES: { key: CandidateStage; label: string; badge: string }[] = [
  { key: 'received', label: 'Application Received', badge: 'border-gray-200 bg-gray-50 text-gray-700' },
  { key: 'screening', label: 'Telephone Screening', badge: 'border-info-200 bg-info-50 text-info-700' },
  { key: 'presentation', label: 'Presentation', badge: 'border-warning-200 bg-warning-50 text-warning-700' },
  { key: 'interview', label: 'Job Interview', badge: 'border-[#d9d6fe] bg-[#f4f3ff] text-[#5925dc]' },
  { key: 'employee', label: 'Employee', badge: 'border-success-200 bg-success-50 text-success-700' },
]

export const STATUS_OPTIONS = (Object.keys(STATUS_PILL) as JobStatus[]).map((value) => ({ value, label: STATUS_PILL[value].label }))

const WAGES: (WageRange & { value: string; label: string })[] = [
  { value: 'under-150', label: 'Under 150 DKK', from: 1, to: 149 },
  { value: '150-199', label: '150-199 DKK', from: 150, to: 199 },
  { value: '200-249', label: '200-249 DKK', from: 200, to: 249 },
  { value: '250-299', label: '250-299 DKK', from: 250, to: 299 },
  { value: 'from-300', label: '300 DKK and Over', from: 300, to: Infinity },
]
export const WAGE_OPTIONS = WAGES.map(({ value, label }) => ({ value, label }))

/** The Sort menu */
export const SORT_FIELDS: { value: JobSortField; label: string }[] = [
  { value: 'title', label: 'Job Title' },
  { value: 'company', label: 'Company' },
  { value: 'wage', label: 'Hourly Wage' },
  { value: 'createdAt', label: 'Created Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: JobFilter) =>
  !!f.query.trim() || [f.towns, f.wages, f.companies, f.statuses].some((list) => list.length > 0)

/** A job matches a wage group when any part of its range is inside it */
export function filterJobs(jobs: JobRow[], f: JobFilter, places: Place[] = []) {
  const query = f.query.trim().toLowerCase()
  const wages = WAGES.filter((w) => f.wages.includes(w.value))
  const near = locationTest(jobs, f.towns, f.distance, places)
  return jobs.filter((j) =>
    (!query || [j.title, j.company.name, j.town, j.address].some((text) => text?.toLowerCase().includes(query)))
    && near(j)
    && (!wages.length || wages.some((w) => !!j.wage && j.wage.from <= w.to && j.wage.to >= w.from))
    && (!f.companies.length || f.companies.includes(j.company.id))
    && (!f.statuses.length || f.statuses.includes(j.status)))
}

/** Status sorts in the order of the Status filter. Jobs without a wage come last in both directions */
export function sortJobs(jobs: JobRow[], { field, direction }: JobSort) {
  if (!field) return jobs
  const collator = new Intl.Collator('da')
  const order = Object.keys(STATUS_PILL)
  const by = (a: JobRow, b: JobRow) => {
    if (field === 'status') return order.indexOf(a.status) - order.indexOf(b.status)
    if (field === 'wage') return (a.wage?.from ?? 0) - (b.wage?.from ?? 0) || (a.wage?.to ?? 0) - (b.wage?.to ?? 0)
    if (field === 'company') return collator.compare(a.company.name, b.company.name)
    return collator.compare(a[field], b[field])
  }
  return [...jobs].sort((a, b) => {
    if (field === 'wage' && !a.wage !== !b.wage) return a.wage ? -1 : 1
    return direction === 'asc' ? by(a, b) : by(b, a)
  })
}

const byLabel = (a: { label: string }, b: { label: string }) => a.label.localeCompare(b.label, 'da')

export const companyOptions = (jobs: JobRow[]) =>
  [...new Map(jobs.map((j) => [j.company.id, j.company.name]))].map(([value, label]) => ({ value, label })).sort(byLabel)

export const formatWage = (w?: WageRange) => (!w ? '-' : w.from === w.to ? `${w.from}` : `${w.from}-${w.to}`)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-14T08:41 → 14 Dec 2026 */
export function formatCreated(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-')
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`
}
