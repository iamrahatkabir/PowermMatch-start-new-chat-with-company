export type ContractStatus = 'not-signed' | 'missing-details' | 'signed' | 'withdrawn'
export type AccountType = 'company' | 'private'
export type AvatarTone = 'gray' | 'green' | 'orange' | 'purple' | 'pink' | 'rose'

/** A company or a candidate. hasPin false = has not created a PIN yet (red ring) */
export type ContractParty = { id: string; name: string; photo?: string; tone?: AvatarTone; hasPin: boolean }

export type Recruiter = { id: string; name: string; photo: string }

export type Contract = {
  id: string
  number: number
  recruiterId: string
  company: ContractParty
  accountType: AccountType
  candidate: ContractParty
  /** Not shown, only searched */
  contactPerson: string
  phone: string
  email: string
  /** Name of the contract template */
  type: string
  /** ISO date and time (yyyy-mm-ddThh:mm); createdAt is not shown, only sorted by */
  createdAt: string
  effectiveAt: string
  status: ContractStatus
  /** The signed contract has been sent to the candidate */
  sentToCandidate?: boolean
}

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type ContractFilter = { query: string; accountTypes: AccountType[]; types: string[]; statuses: ContractStatus[] }

export type ContractTab = 'all' | 'attention'

export type ContractSortField = 'createdAt' | 'effectiveAt' | 'status'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type ContractSort = { field: ContractSortField | null; direction: 'asc' | 'desc' }

export type ContractActions = {
  onOpenCompany?: (companyId: string) => void
  onOpenCandidate?: (candidateId: string) => void
  onOpenApplicant?: (candidateId: string) => void
  /** Bell: remind the candidate to sign */
  onRemind?: (id: string) => void
  /** Yellow pencil: fill in the missing details */
  onFillDetails?: (id: string) => void
  /** Send the signed contract to the candidate */
  onSendSigned?: (id: string) => void
  onCopyLink?: (id: string) => void
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}
