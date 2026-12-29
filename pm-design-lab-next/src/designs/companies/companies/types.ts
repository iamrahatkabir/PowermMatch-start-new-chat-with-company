export type CompanyStatus = 'lookingFor' | 'active' | 'inactive'
export type CompanyInvoice = 'paid' | 'unpaid'

export type CompanyRow = {
  id: string
  name: string
  logo?: string
  /** Green dot after the name */
  online?: boolean
  industry?: string
  phone?: string
  activeJobs: number
  /** Employees working there now */
  employees?: number
  potential?: number
  /** Town, shown in the Address column */
  town?: string
  /** Street and postcode; not shown, only searched */
  address?: string
  /** Not shown, only searched */
  email?: string
  /** PowerMatch agent; not shown, only filtered */
  seller?: string
  /** No invoice yet = undefined */
  invoice?: CompanyInvoice
  /** Local date and time, yyyy-mm-ddThh:mm; not shown, only sorted */
  addedAt: string
  status: CompanyStatus
}

/** Empty = not filtered. Several choices in one filter mean "any of these"; the on/off filters all have to match */
export type CompanyFilter = {
  query: string
  industries: string[]
  sellers: string[]
  statuses: CompanyStatus[]
  towns: string[]
  hasActiveJobs: boolean
  hasEmployees: boolean
  unpaidInvoice: boolean
}

export type CompanySortField = 'name' | 'industry' | 'addedAt' | 'status'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type CompanySort = { field: CompanySortField | null; direction: 'asc' | 'desc' }
