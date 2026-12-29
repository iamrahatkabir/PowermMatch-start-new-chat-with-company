import type { Distance, Located } from '@/lib/locations'

export type CandidateStatus = 'screening' | 'presentation' | 'interview' | 'employee'

export type CandidateRow = Located & {
  id: string
  /** Can be missing: some sign up without one */
  name?: string
  photo?: string
  /** Green dot after the name */
  online?: boolean
  /** Stars, 1-5; not rated yet = undefined */
  rating?: number
  jobTitle?: string
  email?: string
  phone?: string
  /** Local date and time, yyyy-mm-ddThh:mm */
  addedAt: string
  drivingLicense?: boolean
  ownCar?: boolean
  /** Someone has looked at the profile; the row is gray until then */
  opened?: boolean
  status: CandidateStatus
}

/** Empty = not filtered. Several choices in one filter mean "any of these"; the on/off filters all have to match */
export type CandidateFilter = {
  query: string
  /** Towns, or any text typed in the Location filter (e.g. a street) */
  towns: string[]
  /** Kilometres or minutes around the chosen towns */
  distance: Distance
  jobTitles: string[]
  statuses: CandidateStatus[]
  /** '1'-'5', or '0' for no rating */
  ratings: string[]
  drivingLicense: boolean
  ownCar: boolean
  notOpened: boolean
}

export type CandidateSortField = 'name' | 'rating' | 'jobTitle' | 'addedAt' | 'status'
/** field null = not sorted; the direction is kept for when a field is chosen */
export type CandidateSort = { field: CandidateSortField | null; direction: 'asc' | 'desc' }
