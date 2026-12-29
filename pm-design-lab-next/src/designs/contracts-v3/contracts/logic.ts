import type { AccountType, Contract, ContractFilter, ContractSort, ContractSortField, ContractStatus, ContractTab } from './types'

export const EMPTY_FILTER: ContractFilter = { query: '', accountTypes: [], types: [], statuses: [] }

/** No field = the order the contracts came in */
export const DEFAULT_SORT: ContractSort = { field: null, direction: 'asc' }

/** In the owner's order, used by the Status filter and the sort */
export const STATUS: Record<ContractStatus, { label: string; badge: string }> = {
  'missing-details': { label: 'Missing Details', badge: 'border-error-200 bg-error-50 text-error-700' },
  'not-signed': { label: 'Not Signed', badge: 'border-warning-200 bg-warning-50 text-warning-700' },
  signed: { label: 'Signed', badge: 'border-success-200 bg-success-50 text-success-700' },
  withdrawn: { label: 'Withdrawn', badge: 'border-[#d9d6fe] bg-[#f4f3ff] text-[#5925dc]' },
}

export const STATUS_KEYS = Object.keys(STATUS) as ContractStatus[]
/** Status filter; withdrawn contracts have their own toggle */
export const STATUS_OPTIONS = STATUS_KEYS.filter((s) => s !== 'withdrawn').map((value) => ({ value, label: STATUS[value].label }))

export const ACCOUNT_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'created', label: 'Account Created' },
  { value: 'none', label: 'No Account Yet' },
]

/** The Sort menu (owner's list) */
export const SORT_FIELDS: { value: ContractSortField; label: string }[] = [
  { value: 'createdAt', label: 'Creation Date' },
  { value: 'effectiveAt', label: 'Effective Date' },
  { value: 'status', label: 'Status' },
]

export const isFiltered = (f: ContractFilter) => !!f.query.trim() || f.accountTypes.length > 0 || f.types.length > 0 || f.statuses.length > 0

/** 'none' when the company or the candidate has no account yet (a red ring in the row) */
export const accountType = (c: Contract): AccountType => (c.company.hasPin && c.candidate.hasPin ? 'created' : 'none')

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

/** Withdrawn contracts are hidden unless the toggle is on */
export function filterContracts(contracts: Contract[], f: ContractFilter, tab: ContractTab, showWithdrawn: boolean) {
  return contracts.filter((c) =>
    matchesQuery(c, f.query)
    && (c.status !== 'withdrawn' || showWithdrawn)
    && (tab === 'all' || needsAttention(c))
    && (!f.accountTypes.length || f.accountTypes.includes(accountType(c)))
    && (!f.types.length || f.types.includes(c.type))
    && (!f.statuses.length || f.statuses.includes(c.status)))
}

const compare: Record<ContractSortField, (a: Contract, b: Contract) => number> = {
  createdAt: (a, b) => a.createdAt.localeCompare(b.createdAt),
  effectiveAt: (a, b) => a.effectiveAt.localeCompare(b.effectiveAt),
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
