export type ZenegyStatus = 'created' | 'missing'

/** One candidate's pay in one pay period */
export type PayrollRow = {
  id: string
  candidate: { id: string; name: string; photo?: string; /** Colour behind a cut-out photo */ photoBackground?: string }
  company: string
  zenegyProfile: ZenegyStatus
  /** DKK per hour */
  hourlyRate: number
  workdays: number
  workMinutes: number
  /** DKK */
  supplement: number
  total: number
}

export type PayrollSummary = { candidates: number; hours: number; mileageKm: number; paymentDkk: number }

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type PayrollFilter = { query: string; companies: string[]; /** Candidate ids */ employees: string[]; zenegyProfiles: ZenegyStatus[] }

export type PayrollSortField = 'employee' | 'workdays' | 'hours' | 'supplement' | 'total'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type PayrollSort = { field: PayrollSortField | null; direction: 'asc' | 'desc' }

/** ISO dates (yyyy-mm-dd), both included */
export type PayrollRange = { from: string; to: string }
