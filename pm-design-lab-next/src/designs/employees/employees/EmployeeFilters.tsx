'use client'
import { BriefcaseBusiness, CircleDashed, MapPin } from 'lucide-react'
import { PmFilterBar, PmSortMenu } from '@/ds'
import { EMPTY_FILTER, SORT_FIELDS, STATUS_OPTIONS } from './logic'
import type { EmployeeFilter, EmployeeSort, EmployeeStatus } from './types'

type Option = { value: string; label: string }

type Props = {
  value: EmployeeFilter
  onChange: (filter: EmployeeFilter) => void
  jobTitles: Option[]
  towns: Option[]
  sort: EmployeeSort
  onSortChange: (sort: EmployeeSort) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Employee filters in the shared filter bar. Everything applies at once. */
export function EmployeeFilters({ value, onChange, jobTitles, towns, sort, onSortChange }: Props) {
  return (
    <PmFilterBar
      searchPlaceholder="Name, email, phone or address"
      query={value.query}
      onQueryChange={(query) => onChange({ ...value, query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Job Title', searchable: true, icon: <BriefcaseBusiness {...icon} />, options: jobTitles, value: value.jobTitles, onChange: (list) => onChange({ ...value, jobTitles: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => onChange({ ...value, statuses: list as EmployeeStatus[] }) },
        { label: 'Town', searchable: true, icon: <MapPin {...icon} />, options: towns, value: value.towns, onChange: (list) => onChange({ ...value, towns: list }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
