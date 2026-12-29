export type JobStatus = 'lookingFor' | 'notLooking'
/** Steps a candidate goes through on a job, in the order of the Candidates column */
export type CandidateStage = 'received' | 'screening' | 'presentation' | 'interview' | 'employee'
/** DKK per hour */
export type WageRange = { from: number; to: number }

export type JobRow = {
  id: string
  title: string
  town?: string
  /** Latitude and longitude of the job; not shown, used by the Distance filter */
  position?: [lat: number, lng: number]
  /** Not shown, only searched */
  address?: string
  company: { id: string; name: string }
  /** Not filled in yet = undefined */
  wage?: WageRange
  candidates: Record<CandidateStage, number>
  /** Local date and time, yyyy-mm-ddThh:mm */
  createdAt: string
  status: JobStatus
}

/** A town that can be searched, also when no job is there */
export type Place = { name: string; position: [lat: number, lng: number]; /** Other names it is found by */ aliases?: string[] }

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type JobFilter = {
  query: string
  /** Towns, or any text typed in the Location filter (e.g. a street) */
  towns: string[]
  /** Kilometres around the chosen towns; null = only the towns themselves */
  distance: number | null
  /** Values of WAGE_OPTIONS */
  wages: string[]
  companies: string[]
  statuses: JobStatus[]
}

export type JobSortField = 'title' | 'company' | 'wage' | 'createdAt' | 'status'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type JobSort = { field: JobSortField | null; direction: 'asc' | 'desc' }

export type JobActions = {
  /** The job title, or View Job in the row menu */
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onStatusChange?: (id: string, status: JobStatus) => void
  onOpenCompany?: (companyId: string) => void
}
