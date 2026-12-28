'use client'
import { useState } from 'react'
import { PmButton } from '@/ds'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMenuFocus } from '@/lib/useMenuFocus'
import { FilterSelect } from './FilterSelect'
import { EMPTY_FILTER, filterRows, isFiltered, SORT_OPTIONS, sortRows } from './logic'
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
  // What is chosen in the dropdowns; the table follows after Search
  const [draft, setDraft] = useState<PayrollFilter>(EMPTY_FILTER)
  const [applied, setApplied] = useState<PayrollFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<PayrollSort | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const menuFocus = useMenuFocus()

  const shown = sortRows(filterRows(rows, applied), sort)
  const companies = [...new Set(rows.map((r) => r.company))].sort((a, b) => a.localeCompare(b, 'da'))
  const candidates = [...new Map(rows.map((r) => [r.candidate.id, r.candidate.name]))].sort((a, b) => a[1].localeCompare(b[1], 'da'))

  const search = (filter: PayrollFilter) => { setDraft(filter); setApplied(filter); setSelected([]) }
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
        <PeriodPicker value={range} onChange={(r) => { onRangeChange(r); search(EMPTY_FILTER) }} />
      </header>

      <dl className="flex gap-6 border-y border-gray-200 py-4">
        {metrics.map(([label, value], i) => (
          <div key={label} className={i ? 'min-w-0 flex-1 border-l border-gray-200 pl-6' : 'min-w-0 flex-1'}>
            <dt className="text-xs text-gray-800">{label}</dt>
            <dd className="mt-2 truncate text-2xl font-medium text-gray-900" title={value}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end gap-3">
        <FilterSelect label="Company" placeholder="Select company" value={draft.company} onChange={(company) => setDraft({ ...draft, company })} options={companies.map((c) => ({ value: c, label: c }))} />
        <FilterSelect label="Candidate" placeholder="Select candidate" value={draft.candidateId} onChange={(candidateId) => setDraft({ ...draft, candidateId })} options={candidates.map(([value, label]) => ({ value, label }))} />
        <FilterSelect
          label="Zenegy Profile" placeholder="Select option" value={draft.zenegyProfile}
          onChange={(v) => setDraft({ ...draft, zenegyProfile: v as PayrollFilter['zenegyProfile'] })}
          options={[{ value: 'created', label: 'Created' }, { value: 'missing', label: 'Not Created' }]}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" aria-label="Sort" title="Sort" className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gray-300 bg-white outline-none hover:bg-gray-50 focus-visible:shadow-focus data-[state=open]:bg-gray-50">
              <img src="/payroll-v3/arrow-swap.svg" width={20} height={20} alt="" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44" {...menuFocus}>
            {SORT_OPTIONS.map((o) => (
              <DropdownMenuCheckboxItem key={o.value} checked={sort === o.value} onCheckedChange={(on) => setSort(on ? o.value : null)} className="py-2">{o.label}</DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <PmButton className="h-10 shrink-0" onClick={() => search(draft)}>Search</PmButton>
      </div>

      {shown.length ? (
        <PayrollTable rows={shown} selected={selected} onSelectedChange={setSelected} />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
          <p className="text-sm font-medium text-gray-900">{isFiltered(applied) ? 'No candidates match your search' : 'No payroll in this period'}</p>
          {isFiltered(applied) && <PmButton variant="secondary" size="sm" onClick={() => search(EMPTY_FILTER)}>Clear Search</PmButton>}
        </div>
      )}
    </div>
  )
}
