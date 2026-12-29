import type { Employee, EmployeeFilter, EmployeeSort, EmployeeSortField, EmployeeStatus } from './types'

/** Rows added each time the list is scrolled to the end */
export const BATCH_SIZE = 25

export const EMPTY_FILTER: EmployeeFilter = { query: '', jobTitles: [], statuses: [], towns: [] }
/** The page opens on active employees */
export const DEFAULT_FILTER: EmployeeFilter = { ...EMPTY_FILTER, statuses: ['active'] }

/** Newest first. No field = the order the employees came in */
export const DEFAULT_SORT: EmployeeSort = { field: 'addedAt', direction: 'desc' }

export const STATUS_PILL: Record<EmployeeStatus, { badge: string; label: string }> = {
  active: { badge: 'border-success-200 bg-success-50 text-success-700', label: 'Active' },
  inactive: { badge: 'border-gray-200 bg-gray-50 text-gray-700', label: 'Inactive' },
}

export const STATUS_OPTIONS = (Object.keys(STATUS_PILL) as EmployeeStatus[]).map((value) => ({ value, label: STATUS_PILL[value].label }))

/** The Sort menu (owner's list) */
export const SORT_FIELDS: { value: EmployeeSortField; label: string }[] = [
  { value: 'name', label: 'Employee' },
  { value: 'jobTitle', label: 'Job Title' },
  { value: 'addedAt', label: 'Added Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: EmployeeFilter) => !!f.query.trim() || f.jobTitles.length > 0 || f.statuses.length > 0 || f.towns.length > 0

/** The search also finds phone numbers typed with spaces or +45 */
export function filterEmployees(employees: Employee[], f: EmployeeFilter) {
  const query = f.query.trim().toLowerCase()
  const digits = /^[+\d\s]+$/.test(query) ? query.replace(/\s/g, '').replace(/^(\+|00)45/, '') : ''
  return employees.filter((e) =>
    (!query
      || [e.name, e.email, e.address, e.town].some((text) => text?.toLowerCase().includes(query))
      || (!!digits && !!e.phone?.includes(digits)))
    && (!f.jobTitles.length || f.jobTitles.includes(e.jobTitle))
    && (!f.statuses.length || f.statuses.includes(e.status))
    && (!f.towns.length || (!!e.town && f.towns.includes(e.town))))
}

/** Status sorts in the order of the Status filter (Active, Inactive) */
export function sortEmployees(employees: Employee[], { field, direction }: EmployeeSort) {
  if (!field) return employees
  const collator = new Intl.Collator('da')
  const order = Object.keys(STATUS_PILL)
  const by = (a: Employee, b: Employee) =>
    field === 'status' ? order.indexOf(a.status) - order.indexOf(b.status) : collator.compare(a[field], b[field])
  return [...employees].sort((a, b) => (direction === 'asc' ? by(a, b) : by(b, a)))
}

/** Every value once, A–Z, as filter options */
export function optionsOf(values: (string | undefined)[]) {
  return [...new Set(values.filter((v): v is string => !!v))]
    .sort((a, b) => a.localeCompare(b, 'da'))
    .map((value) => ({ value, label: value }))
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-14T08:41 → { date: '14 Dec 2026', time: '08:41' } */
export function formatAdded(iso: string) {
  const [day, time = ''] = iso.split('T')
  const [y, m, d] = day.split('-')
  return { date: `${d} ${MONTHS[Number(m) - 1]} ${y}`, time: time.slice(0, 5) }
}
