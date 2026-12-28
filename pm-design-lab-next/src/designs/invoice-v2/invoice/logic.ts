import type { Invoice, InvoiceFilter, InvoiceSort, InvoiceSortField, InvoiceStatus } from './types'

export const EMPTY_FILTER: InvoiceFilter = { query: '', companyIds: [], statuses: [] }

/** No field = the order the invoices came in (newest first) */
export const DEFAULT_SORT: InvoiceSort = { field: null, direction: 'asc' }

export const STATUS_PILL: Record<InvoiceStatus, { badge: string; label: string }> = {
  sent: { badge: 'border-info-200 bg-info-50 text-info-700', label: 'Sent' },
  paid: { badge: 'border-success-200 bg-success-50 text-success-700', label: 'Paid' },
  delayed: { badge: 'border-warning-200 bg-warning-50 text-warning-700', label: 'Delayed' },
  failed: { badge: 'border-error-200 bg-error-50 text-error-700', label: 'Failed' },
}

export const STATUS_OPTIONS = (Object.keys(STATUS_PILL) as InvoiceStatus[]).map((value) => ({ value, label: STATUS_PILL[value].label }))

/** The Sort menu (owner's list) */
export const SORT_FIELDS: { value: InvoiceSortField; label: string }[] = [
  { value: 'company', label: 'Company Name' },
  { value: 'effectiveDate', label: 'Effective Date' },
  { value: 'amount', label: 'Amount' },
]

export const isFiltered = (f: InvoiceFilter) => !!f.query.trim() || f.companyIds.length > 0 || f.statuses.length > 0

export function filterInvoices(invoices: Invoice[], f: InvoiceFilter) {
  const query = f.query.trim().toLowerCase()
  return invoices.filter((i) =>
    (!query || [i.company.name, ...i.candidates].some((name) => name.toLowerCase().includes(query)))
    && (!f.companyIds.length || f.companyIds.includes(i.company.id))
    && (!f.statuses.length || f.statuses.includes(i.status)))
}

const compare: Record<InvoiceSortField, (a: Invoice, b: Invoice) => number> = {
  number: (a, b) => a.number - b.number,
  company: (a, b) => a.company.name.localeCompare(b.company.name, 'da'),
  amount: (a, b) => a.amount - b.amount,
  effectiveDate: (a, b) => a.effectiveDate.localeCompare(b.effectiveDate),
}

export function sortInvoices(invoices: Invoice[], { field, direction }: InvoiceSort) {
  if (!field) return invoices
  const by = compare[field]
  return [...invoices].sort((a, b) => (direction === 'asc' ? by(a, b) : by(b, a)))
}

/** Every company once, A–Z */
export function companyOptions(invoices: Invoice[]) {
  return [...new Map(invoices.map((i) => [i.company.id, i.company.name]))]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label, 'da'))
}

/** 22871.25 → DKK 22,871.25 */
export const formatAmount = (n: number) => `DKK ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** 2024-06-17 → 17-06-2024 */
export const formatDate = (iso: string) => iso.split('-').reverse().join('-')
