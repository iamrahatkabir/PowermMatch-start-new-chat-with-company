'use client'
import { Banknote, Building2, CircleDashed } from 'lucide-react'
import { locationFilters, PmFilterBar, PmSortMenu } from '@/ds'
import type { Place } from '@/lib/locations'
import { EMPTY_FILTER, SORT_FIELDS, STATUS_OPTIONS, WAGE_OPTIONS } from './logic'
import type { JobFilter, JobSort, JobStatus } from './types'

type Option = { value: string; label: string }

type Props = {
  value: JobFilter
  onChange: (filter: JobFilter) => void
  towns: Option[]
  companies: Option[]
  /** Towns that can be searched, also without jobs */
  places: Place[]
  /** A chosen location has a known position, so a distance can be measured from it */
  measurable: boolean
  sort: JobSort
  onSortChange: (sort: JobSort) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Job filters in the shared filter bar. Everything applies at once. */
export function JobFilters({ value, onChange, towns, companies, places, measurable, sort, onSortChange }: Props) {
  const set = (change: Partial<JobFilter>) => onChange({ ...value, ...change })
  return (
    <PmFilterBar
      searchPlaceholder="Job title, company or address"
      query={value.query}
      onQueryChange={(query) => set({ query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        ...locationFilters({ towns: value.towns, distance: value.distance, onChange: set, options: towns, places, measurable }),
        { label: 'Hourly Wage', icon: <Banknote {...icon} />, options: WAGE_OPTIONS, value: value.wages, onChange: (list) => set({ wages: list }) },
        { label: 'Company', searchable: true, icon: <Building2 {...icon} />, options: companies, value: value.companies, onChange: (list) => set({ companies: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => set({ statuses: list as JobStatus[] }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
