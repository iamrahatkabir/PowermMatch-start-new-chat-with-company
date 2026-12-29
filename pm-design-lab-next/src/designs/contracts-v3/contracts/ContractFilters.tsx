'use client'
import { Building2, CircleDashed, FileText } from 'lucide-react'
import { PmFilterBar, PmSortMenu } from '@/ds'
import { ACCOUNT_OPTIONS, EMPTY_FILTER, SORT_FIELDS, STATUS_OPTIONS } from './logic'
import type { AccountType, ContractFilter, ContractSort, ContractStatus } from './types'

type Props = {
  value: ContractFilter
  onChange: (filter: ContractFilter) => void
  types: { value: string; label: string }[]
  sort: ContractSort
  onSortChange: (sort: ContractSort) => void
}

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

/** Contract filters in the shared filter bar (same as Payroll v3 and Invoice v2). Everything applies at once. */
export function ContractFilters({ value, onChange, types, sort, onSortChange }: Props) {
  return (
    <PmFilterBar
      searchPlaceholder="Company, candidate, phone or email"
      query={value.query}
      onQueryChange={(query) => onChange({ ...value, query })}
      onClear={() => onChange(EMPTY_FILTER)}
      filters={[
        { label: 'Account Type', icon: <Building2 {...icon} />, options: ACCOUNT_OPTIONS, value: value.accountTypes, onChange: (list) => onChange({ ...value, accountTypes: list as AccountType[] }) },
        { label: 'Contract Type', icon: <FileText {...icon} />, options: types, value: value.types, onChange: (list) => onChange({ ...value, types: list }) },
        { label: 'Status', icon: <CircleDashed {...icon} />, options: STATUS_OPTIONS, value: value.statuses, onChange: (list) => onChange({ ...value, statuses: list as ContractStatus[] }) },
      ]}
      actions={<PmSortMenu fields={SORT_FIELDS} value={sort} onChange={onSortChange} />}
    />
  )
}
