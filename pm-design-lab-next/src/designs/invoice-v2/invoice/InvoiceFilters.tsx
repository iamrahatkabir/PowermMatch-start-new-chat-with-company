'use client'
import { Building2, CircleDashed } from 'lucide-react'
import { PmFilterBar, PmSortMenu } from '@/ds'
import { EMPTY_FILTER, SORT_FIELDS, STATUS_OPTIONS } from './logic'
import type { InvoiceFilter, InvoiceSort, InvoiceStatus } from './types'

type Props = {
  value: InvoiceFilter
  onChange: (filter: InvoiceFilter) => void
  /** value = company id */
  companies: { value: string; label: string }[]
  sort: InvoiceSort
  onSortChange: (sort: InvoiceSort) => void
}

/** Invoice filters in the shared filter bar (same as Payroll v3). Everything applies at once. */
export function InvoiceFilters({ value, onChange, companies, sort, onSortChange }: Props) {
  return (
    <PmFilterBar
      searchPlaceholder="Search by company or candidate"
      query={value.query}
      onQueryChange={(query) => onChange({ ...value, query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Company', searchable: true, icon: <Building2 size={20} strokeWidth={1.5} className="text-gray-600" />, options: companies, value: value.companyIds, onChange: (companyIds) => onChange({ ...value, companyIds }) },
        { label: 'Status', icon: <CircleDashed size={20} strokeWidth={1.5} className="text-gray-600" />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => onChange({ ...value, statuses: list as InvoiceStatus[] }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
