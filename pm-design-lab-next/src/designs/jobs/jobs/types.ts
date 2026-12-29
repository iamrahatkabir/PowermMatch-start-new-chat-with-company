import type { Distance, Located } from '@/lib/locations'

export type JobStatus = 'lookingFor' | 'notLooking'
/** Steps a candidate goes through on a job, in the order of the Candidates column */
export type CandidateStage = 'received' | 'screening' | 'presentation' | 'interview' | 'employee'
/** DKK per hour */
export type WageRange = { from: number; to: number }

export type JobRow = Located & {
  id: string
  title: string
  company: { id: string; name: string }
  /** Not filled in yet = undefined */
  wage?: WageRange
  candidates: Record<CandidateStage, number>
  /** Local date and time, yyyy-mm-ddThh:mm */
  createdAt: string
  status: JobStatus
}

/** Empty = not filtered. Several choices in one filter mean "any of these" */
export type JobFilter = {
  query: string
  /** Towns, or any text typed in the Location filter (e.g. a street) */
  towns: string[]
  /** Kilometres or minutes around the chosen towns */
  distance: Distance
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
