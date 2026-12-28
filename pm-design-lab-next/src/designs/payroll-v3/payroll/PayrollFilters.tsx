'use client'
import { Building2, IdCard } from 'lucide-react'
import { PmFilterBar, PmSortMenu } from '@/ds'
import { EMPTY_FILTER, SORT_FIELDS, ZENEGY_OPTIONS } from './logic'
import type { PayrollFilter, PayrollSort, ZenegyStatus } from './types'

type Props = {
  value: PayrollFilter
  onChange: (filter: PayrollFilter) => void
  companies: string[]
  /** value = candidate id */
  employees: { value: string; label: string }[]
  sort: PayrollSort
  onSortChange: (sort: PayrollSort) => void
}

/** Payroll's filters in the shared filter bar. Everything applies at once. */
export function PayrollFilters({ value, onChange, companies, employees, sort, onSortChange }: Props) {
  return (
    <PmFilterBar
      searchPlaceholder="Search candidates"
      query={value.query}
      onQueryChange={(query) => onChange({ ...value, query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Company', searchable: true, icon: <Building2 size={20} strokeWidth={1.5} className="text-gray-600" />, options: companies.map((c) => ({ value: c, label: c })), value: value.companies, onChange: (list) => onChange({ ...value, companies: list }) },
        { label: 'Employee', searchable: true, icon: <img src="/payroll-v3/user.svg" width={20} height={20} alt="" />, options: employees, value: value.employees, onChange: (list) => onChange({ ...value, employees: list }) },
        { label: 'Zenegy Profile', icon: <IdCard size={20} strokeWidth={1.5} className="text-gray-600" />, options: ZENEGY_OPTIONS, value: value.zenegyProfiles, onChange: (list) => onChange({ ...value, zenegyProfiles: list as ZenegyStatus[] }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
