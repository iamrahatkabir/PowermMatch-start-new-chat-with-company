import type { AccountType, Contract, ContractFilter, ContractSort, ContractSortField, ContractStatus, ContractTab } from './types'

export const EMPTY_FILTER: ContractFilter = { query: '', accountTypes: [], types: [], statuses: [] }

/** No field = the order the contracts came in */
export const DEFAULT_SORT: ContractSort = { field: null, direction: 'asc' }

export const STATUS: Record<ContractStatus, { label: string; badge: string }> = {
  signed: { label: 'Signed', badge: 'border-success-200 bg-success-50 text-success-700' },
  'not-signed': { label: 'Not Signed', badge: 'border-warning-200 bg-warning-50 text-warning-700' },
  'missing-details': { label: 'Missing Details', badge: 'border-error-200 bg-error-50 text-error-700' },
  withdrawn: { label: 'Withdrawn', badge: 'border-[#d9d6fe] bg-[#f4f3ff] text-[#5925dc]' },
}

export const STATUS_KEYS = Object.keys(STATUS) as ContractStatus[]
export const STATUS_OPTIONS = STATUS_KEYS.map((value) => ({ value, label: STATUS[value].label }))

export const ACCOUNT_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'company', label: 'Company' },
  { value: 'private', label: 'Private' },
]

/** The Sort menu (owner's list) */
export const SORT_FIELDS: { value: ContractSortField; label: string }[] = [
  { value: 'createdAt', label: 'Creation Date' },
  { value: 'effectiveAt', label: 'Effective Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: ContractFilter) => !!f.query.trim() || f.accountTypes.length > 0 || f.types.length > 0 || f.statuses.length > 0

export const needsAttention = (c: Contract) => c.status === 'not-signed' || c.status === 'missing-details'

export const countByStatus = (contracts: Contract[], status: ContractStatus) => contracts.filter((c) => c.status === status).length

/** Every contract type in use once, A–Z */
export const typeOptions = (contracts: Contract[]) =>
  [...new Set(contracts.map((c) => c.type))].sort((a, b) => a.localeCompare(b, 'da')).map((t) => ({ value: t, label: t }))

const digits = (s: string) => s.replace(/\D/g, '')

function matchesQuery(c: Contract, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  if ([c.company.name, c.contactPerson, c.candidate.name, c.email].some((s) => s.toLowerCase().includes(q))) return true
  // Phone numbers match with or without spaces and +
  return /^[\d\s+()-]+$/.test(q) && digits(q).length > 0 && digits(c.phone).includes(digits(q))
}

/** Withdrawn contracts are hidden unless the toggle is on or the Status filter asks for them */
export function filterContracts(contracts: Contract[], f: ContractFilter, tab: ContractTab, showWithdrawn: boolean) {
  return contracts.filter((c) =>
    matchesQuery(c, f.query)
    && (c.status !== 'withdrawn' || showWithdrawn || f.statuses.includes('withdrawn'))
    && (tab === 'all' || needsAttention(c))
    && (!f.accountTypes.length || f.accountTypes.includes(c.accountType))
    && (!f.types.length || f.types.includes(c.type))
    && (!f.statuses.length || f.statuses.includes(c.status)))
}

const compare: Record<ContractSortField, (a: Contract, b: Contract) => number> = {
  createdAt: (a, b) => a.createdAt.localeCompare(b.createdAt),
  effectiveAt: (a, b) => a.effectiveAt.localeCompare(b.effectiveAt),
  // Same order as the totals on top
  status: (a, b) => STATUS_KEYS.indexOf(a.status) - STATUS_KEYS.indexOf(b.status),
}

export function sortContracts(contracts: Contract[], { field, direction }: ContractSort) {
  if (!field) return contracts
  const by = compare[field]
  return [...contracts].sort((a, b) => (direction === 'asc' ? by(a, b) : by(b, a)))
}

/** 2024-06-18T07:00 → 18/06/2024 07:00 */
export function formatDateTime(iso: string) {
  const [date, time] = iso.split('T')
  return `${date.split('-').reverse().join('/')} ${time}`
}
