import type { CompanyFilter, CompanyInvoice, CompanyRow, CompanySort, CompanySortField, CompanyStatus } from './types'

/** Rows added each time the list is scrolled to the end */
export const BATCH_SIZE = 25

export const EMPTY_FILTER: CompanyFilter = {
  query: '', industries: [], sellers: [], statuses: [], towns: [], hasActiveJobs: false, hasEmployees: false, unpaidInvoice: false,
}

/** Newest first, as in Employees. No field = the order the companies came in */
export const DEFAULT_SORT: CompanySort = { field: 'addedAt', direction: 'desc' }

export const STATUS_PILL: Record<CompanyStatus, { badge: string; label: string }> = {
  lookingFor: { badge: 'border-gray-200 bg-gray-50 text-gray-700', label: 'Looking For' },
  active: { badge: 'border-success-200 bg-success-50 text-success-700', label: 'Active' },
  inactive: { badge: 'border-gray-200 bg-white text-gray-500', label: 'Inactive' },
}

export const INVOICE_PILL: Record<CompanyInvoice, { badge: string; label: string }> = {
  paid: { badge: 'border-success-200 bg-success-50 text-success-700', label: 'Paid' },
  unpaid: { badge: 'border-error-200 bg-error-50 text-error-700', label: 'Unpaid' },
}

export const STATUS_OPTIONS = (Object.keys(STATUS_PILL) as CompanyStatus[]).map((value) => ({ value, label: STATUS_PILL[value].label }))

/** The Sort menu (owner's list) */
export const SORT_FIELDS: { value: CompanySortField; label: string }[] = [
  { value: 'name', label: 'Company Name' },
  { value: 'industry', label: 'Industry' },
  { value: 'addedAt', label: 'Added Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: CompanyFilter) =>
  !!f.query.trim() || [f.industries, f.sellers, f.statuses, f.towns].some((list) => list.length > 0)
  || f.hasActiveJobs || f.hasEmployees || f.unpaidInvoice

const oneOf = (list: string[], value?: string) => !list.length || (!!value && list.includes(value))

/** The search also finds phone numbers typed with spaces or +45 */
export function filterCompanies(companies: CompanyRow[], f: CompanyFilter) {
  const query = f.query.trim().toLowerCase()
  const digits = /^[+\d\s]+$/.test(query) ? query.replace(/\s/g, '').replace(/^(\+|00)45/, '') : ''
  return companies.filter((c) =>
    (!query
      || [c.name, c.email, c.address, c.town].some((text) => text?.toLowerCase().includes(query))
      || (!!digits && !!c.phone?.includes(digits)))
    && oneOf(f.industries, c.industry)
    && oneOf(f.sellers, c.seller)
    && oneOf(f.statuses, c.status)
    && oneOf(f.towns, c.town)
    && (!f.hasActiveJobs || c.activeJobs > 0)
    && (!f.hasEmployees || !!c.employees)
    && (!f.unpaidInvoice || c.invoice === 'unpaid'))
}

/** Status sorts in the order of the Status filter. Companies without an industry come last in both directions */
export function sortCompanies(companies: CompanyRow[], { field, direction }: CompanySort) {
  if (!field) return companies
  const collator = new Intl.Collator('da')
  const order = Object.keys(STATUS_PILL)
  const by = (a: CompanyRow, b: CompanyRow) =>
    field === 'status' ? order.indexOf(a.status) - order.indexOf(b.status) : collator.compare(a[field] ?? '', b[field] ?? '')
  return [...companies].sort((a, b) => {
    if (field === 'industry' && !a.industry !== !b.industry) return a.industry ? -1 : 1
    return direction === 'asc' ? by(a, b) : by(b, a)
  })
}

/** Every value once, A–Z, as filter options */
export function optionsOf(values: (string | undefined)[]) {
  return [...new Set(values.filter((v): v is string => !!v))]
    .sort((a, b) => a.localeCompare(b, 'da'))
    .map((value) => ({ value, label: value }))
}

/** Big numbers get a thousands separator; none or zero shows "-" */
export const countOrDash = (n?: number) => (n ? n.toLocaleString('en-US') : '-')
