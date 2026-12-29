'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { companyOptions, EMPTY_FILTER, employeeOptions, filterRows, formatNumber, formatRange, isFiltered, isLongRange, moveRange } from './logic'
import { TimeFilters } from './TimeFilters'
import { TimeTable } from './TimeTable'
import type { TimeFilter, TimeRange, TimeRow, TimeSummary } from './types'

type Props = {
  range: TimeRange
  onRangeChange: (range: TimeRange) => void
  /** Totals of the whole period (filters don't change them) */
  summary: TimeSummary
  rows: TimeRow[]
  onAddHours?: () => void
  onView?: (employeeId: string) => void
}

export function TimePage({ range, onRangeChange, summary, rows, onAddHours, onView }: Props) {
  const [filter, setFilter] = useState<TimeFilter>(EMPTY_FILTER)
  const shown = filterRows(rows, filter)
  const metrics = [
    ['Employees', formatNumber(summary.employees)],
    ['Total Hours', formatNumber(summary.minutes / 60, 1)],
    ['Pay', `DKK ${formatNumber(summary.payDkk)}`],
  ]

  return (
    <div className="flex min-h-full flex-col gap-6 bg-white px-8 py-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-semibold text-gray-900">Time Registration</h1>
          <p className="text-sm text-gray-600">See hours and driving for your employees here.</p>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Previous period" className="text-gray-700" onClick={() => onRangeChange(moveRange(range, -1))}><ChevronLeft className="size-5" /></Button>
            {/* Fixed width, so the arrows stay put while stepping */}
            <span className="w-[204px] text-center text-sm font-semibold whitespace-nowrap text-gray-900" aria-live="polite">{formatRange(range)}</span>
            <Button variant="ghost" size="icon" aria-label="Next period" className="text-gray-700" onClick={() => onRangeChange(moveRange(range, 1))}><ChevronRight className="size-5" /></Button>
          </div>
          <Button className="h-10 gap-2 px-4 font-semibold hover:bg-brand-dark" onClick={onAddHours}><Plus className="size-5" />Add Hours</Button>
        </div>
      </header>

      <dl className="flex gap-6 border-y border-gray-200 py-4">
        {metrics.map(([label, value], i) => (
          <div key={label} className={i ? 'min-w-0 flex-1 border-l border-gray-200 pl-6' : 'min-w-0 flex-1'}>
            <dt className="text-xs text-gray-800">{label}</dt>
            <dd className="mt-2 truncate text-2xl font-semibold text-gray-900" title={value}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2">
        <TimeFilters value={filter} onChange={setFilter} companies={companyOptions(rows)} employees={employeeOptions(rows)} range={range} onRangeChange={onRangeChange} />
        {shown.length ? (
          <TimeTable rows={shown} totals={isLongRange(range)} onView={onView} />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-semibold text-gray-900">{isFiltered(filter) ? 'No employees match your filters' : 'No employees yet'}</p>
            {isFiltered(filter) && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => setFilter(EMPTY_FILTER)}>Clear Filter</Button>}
          </div>
        )}
      </div>
    </div>
  )
}
