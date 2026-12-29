export type Mood = 'good' | 'okay' | 'bad'
export type TimeStatus = 'approved' | 'rejected' | 'not-signed' | 'not-submitted'

/** First and last day, 'yyyy-MM-dd' */
export type TimeRange = { from: string; to: string }

/** One employee in the chosen period */
export type TimeRow = {
  employee: { id: string; name: string; photo?: string; photoBackground?: string }
  company: string
  /** Minutes worked per weekday, Monday–Sunday; a longer period adds up all its Mondays, etc. null = nothing registered */
  days: (number | null)[]
  drivingKm: number | null
  /** Latest in the period */
  mood: Mood | null
  /** Latest in the period; not-submitted = no hours sent in */
  status: TimeStatus
}

/** Totals of the whole period */
export type TimeSummary = { employees: number; minutes: number; payDkk: number }

export type TimeFilter = { companies: string[]; /** Employee ids */ employees: string[]; statuses: TimeStatus[] }
