export type EmployeeStatus = 'active' | 'inactive'

export type Employee = {
  id: string
  name: string
  photo?: string
  /** Green dot after the name */
  online?: boolean
  /** Company the employee works for */
  company?: string
  jobTitle: string
  email?: string
  phone?: string
  /** Local date and time, yyyy-mm-ddThh:mm */
  addedAt: string
  /** Street and postcode; not shown, only searched */
  address?: string
  town?: string
  status: EmployeeStatus
}

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type EmployeeFilter = { query: string; jobTitles: string[]; statuses: EmployeeStatus[]; towns: string[] }

export type EmployeeSortField = 'name' | 'jobTitle' | 'addedAt' | 'status'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type EmployeeSort = { field: EmployeeSortField | null; direction: 'asc' | 'desc' }
