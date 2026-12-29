'use client'
import { Building2, CircleDashed, User } from 'lucide-react'
import { PmFilterBar } from '@/ds'
import { EMPTY_FILTER, STATUS_OPTIONS } from './logic'
import { RangePicker } from './RangePicker'
import type { TimeFilter, TimeRange, TimeStatus } from './types'

type Option = { value: string; label: string }

type Props = {
  value: TimeFilter
  onChange: (filter: TimeFilter) => void
  companies: Option[]
  /** value = employee id */
  employees: Option[]
  range: TimeRange
  onRangeChange: (range: TimeRange) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Time Registration's filters in the shared filter bar (same as Payroll v3). Everything applies at once. */
export function TimeFilters({ value, onChange, companies, employees, range, onRangeChange }: Props) {
  return (
    <PmFilterBar
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Company', searchable: true, icon: <Building2 {...icon} />, options: companies, value: value.companies, onChange: (list) => onChange({ ...value, companies: list }) },
        { label: 'Employee', searchable: true, icon: <User {...icon} />, options: employees, value: value.employees, onChange: (list) => onChange({ ...value, employees: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => onChange({ ...value, statuses: list as TimeStatus[] }) },
      ]}
      actions={<RangePicker value={range} onChange={onRangeChange} />}
    />
  )
}
