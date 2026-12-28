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

/** Empty string = not filtered */
export type PayrollFilter = { company: string; candidateId: string; zenegyProfile: '' | ZenegyStatus }

export type PayrollSort = 'name-asc' | 'name-desc' | 'total-desc' | 'total-asc'

/** ISO dates (yyyy-mm-dd), both included */
export type PayrollRange = { from: string; to: string }
