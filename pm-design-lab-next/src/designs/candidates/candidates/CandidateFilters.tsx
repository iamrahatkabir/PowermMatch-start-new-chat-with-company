'use client'
import { BriefcaseBusiness, CircleDashed, Star } from 'lucide-react'
import { locationFilters, PmFilterBar, PmSortMenu } from '@/ds'
import type { Place } from '@/lib/locations'
import { EMPTY_FILTER, RATING_OPTIONS, SORT_FIELDS, STATUS_OPTIONS } from './logic'
import type { CandidateFilter, CandidateSort, CandidateStatus } from './types'

type Option = { value: string; label: string }

type Props = {
  value: CandidateFilter
  onChange: (filter: CandidateFilter) => void
  towns: Option[]
  jobTitles: Option[]
  /** Towns that can be searched, also without candidates */
  places: Place[]
  /** A chosen location has a known position, so a distance can be measured from it */
  measurable: boolean
  sort: CandidateSort
  onSortChange: (sort: CandidateSort) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Candidate filters in the shared filter bar. Everything applies at once. */
export function CandidateFilters({ value, onChange, towns, jobTitles, places, measurable, sort, onSortChange }: Props) {
  const set = (change: Partial<CandidateFilter>) => onChange({ ...value, ...change })
  return (
    <PmFilterBar
      searchPlaceholder="Name, email or phone"
      query={value.query}
      onQueryChange={(query) => set({ query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        ...locationFilters({ towns: value.towns, distance: value.distance, onChange: set, options: towns, places, measurable }),
        { label: 'Job Title', searchable: true, icon: <BriefcaseBusiness {...icon} />, options: jobTitles, value: value.jobTitles, onChange: (list) => set({ jobTitles: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => set({ statuses: list as CandidateStatus[] }) },
        { label: 'Rating', icon: <Star {...icon} />, options: RATING_OPTIONS, value: value.ratings, onChange: (list) => set({ ratings: list }) },
      ]}
      quickFilters={[
        { label: 'Driving License', value: value.drivingLicense, onChange: (on) => set({ drivingLicense: on }) },
        { label: 'Has Own Car', value: value.ownCar, onChange: (on) => set({ ownCar: on }) },
        { label: 'Not Opened', value: value.notOpened, onChange: (on) => set({ notOpened: on }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
