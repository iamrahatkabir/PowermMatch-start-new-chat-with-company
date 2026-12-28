export type InvoiceStatus = 'sent' | 'paid' | 'delayed' | 'failed'

export type InvoiceCompany = { id: string; name: string; logo?: string }

export type Invoice = {
  id: string
  number: number
  company: InvoiceCompany
  /** Names of the candidates on the invoice; not shown, only searched */
  candidates: string[]
  /** DKK */
  amount: number
  status: InvoiceStatus
  /** ISO dates (yyyy-mm-dd) */
  periodFrom: string
  periodTo: string
  effectiveDate: string
  dueDate: string
}

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type InvoiceFilter = { query: string; companyIds: string[]; statuses: InvoiceStatus[] }

/** 'number' is only set by the Invoice No. table header, it is not in the Sort menu */
export type InvoiceSortField = 'number' | 'company' | 'effectiveDate' | 'amount'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type InvoiceSort = { field: InvoiceSortField | null; direction: 'asc' | 'desc' }
