'use client'
import { useState } from 'react'
import { PmButton } from '@/ds'
import { DEFAULT_SORT, EMPTY_FILTER, filterRows, isFiltered, sortRows } from './logic'
import { PayrollFilters } from './PayrollFilters'
import { PayrollTable } from './PayrollTable'
import { PeriodPicker } from './PeriodPicker'
import type { PayrollFilter, PayrollRange, PayrollRow, PayrollSort, PayrollSummary } from './types'

type Props = {
  range: PayrollRange
  onRangeChange: (range: PayrollRange) => void
  /** Totals of the whole period (filters don't change them) */
  summary: PayrollSummary
  rows: PayrollRow[]
}

export function PayrollPage({ range, onRangeChange, summary, rows }: Props) {
  const [filter, setFilter] = useState<PayrollFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<PayrollSort>(DEFAULT_SORT)
  const [selected, setSelected] = useState<string[]>([])

  const shown = sortRows(filterRows(rows, filter), sort)
  const companies = [...new Set(rows.map((r) => r.company))].sort((a, b) => a.localeCompare(b, 'da'))
  const employees = [...new Map(rows.map((r) => [r.candidate.id, r.candidate.name]))].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label, 'da'))
  // Rows that disappear must not stay ticked
  const changeFilter = (f: PayrollFilter) => { setFilter(f); setSelected([]) }

  const metrics = [
    ['Candidates', `${summary.candidates}`],
    ['Total Hours', `${summary.hours} h`],
    ['Total Mileage', `${summary.mileageKm} km`],
    ['Total Payment', `${summary.paymentDkk} DKK`],
  ]

  return (
    <div className="flex min-h-full flex-col gap-6 bg-white p-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-medium text-gray-900">Payroll</h1>
          <p className="text-sm text-gray-600">Module for candidate’s monthly payment.</p>
        </div>
        <PeriodPicker value={range} onChange={(r) => { onRangeChange(r); changeFilter(EMPTY_FILTER) }} />
      </header>

      <dl className="flex gap-6 border-y border-gray-200 py-4">
        {metrics.map(([label, value], i) => (
          <div key={label} className={i ? 'min-w-0 flex-1 border-l border-gray-200 pl-6' : 'min-w-0 flex-1'}>
            <dt className="text-xs text-gray-800">{label}</dt>
            <dd className="mt-2 truncate text-2xl font-medium text-gray-900" title={value}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2">
        <PayrollFilters value={filter} onChange={changeFilter} companies={companies} employees={employees} sort={sort} onSortChange={setSort} />
        {shown.length ? (
          <PayrollTable rows={shown} selected={selected} onSelectedChange={setSelected} />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">{isFiltered(filter) ? 'No candidates match your filters' : 'No payroll in this period'}</p>
            {isFiltered(filter) && <PmButton variant="secondary" size="sm" onClick={() => changeFilter(EMPTY_FILTER)}>Clear Filter</PmButton>}
          </div>
        )}
      </div>
    </div>
  )
}
