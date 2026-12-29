'use client'
import { CircleDashed, MapPin, UserRound } from 'lucide-react'
import { PmFilterBar, PmSortMenu } from '@/ds'
import { EMPTY_FILTER, SORT_FIELDS, STATUS_OPTIONS } from './logic'
import type { CompanyFilter, CompanySort, CompanyStatus } from './types'

type Option = { value: string; label: string }

type Props = {
  value: CompanyFilter
  onChange: (filter: CompanyFilter) => void
  industries: Option[]
  sellers: Option[]
  towns: Option[]
  sort: CompanySort
  onSortChange: (sort: CompanySort) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Company filters in the shared filter bar. Everything applies at once. */
export function CompanyFilters({ value, onChange, industries, sellers, towns, sort, onSortChange }: Props) {
  const set = (change: Partial<CompanyFilter>) => onChange({ ...value, ...change })
  return (
    <PmFilterBar
      searchPlaceholder="Name, email, phone or address"
      query={value.query}
      onQueryChange={(query) => set({ query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Industry', searchable: true, icon: <img src="/brand/filters/industry.svg" width={20} height={20} alt="" />, options: industries, value: value.industries, onChange: (list) => set({ industries: list }) },
        { label: 'Seller', searchable: true, icon: <UserRound {...icon} />, options: sellers, value: value.sellers, onChange: (list) => set({ sellers: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => set({ statuses: list as CompanyStatus[] }) },
        { label: 'Address', searchable: true, icon: <MapPin {...icon} />, options: towns, value: value.towns, onChange: (list) => set({ towns: list }) },
      ]}
      quickFilters={[
        { label: 'Active Jobs', value: value.hasActiveJobs, onChange: (on) => set({ hasActiveJobs: on }) },
        { label: 'Has Employee', value: value.hasEmployees, onChange: (on) => set({ hasEmployees: on }) },
        { label: 'Unpaid Invoice', value: value.unpaidInvoice, onChange: (on) => set({ unpaidInvoice: on }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
