'use client'
import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import type { DateRange } from 'react-day-picker'
import { PmButton } from '@/ds'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { formatRange } from './logic'
import type { PayrollRange } from './types'

const iso = (d: Date) => format(d, 'yyyy-MM-dd')

/** Two-month range calendar with Cancel / Apply */
export function PeriodPicker({ value, onChange }: { value: PayrollRange; onChange: (range: PayrollRange) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<DateRange | undefined>()
  const selected = draft ?? { from: parseISO(value.from), to: parseISO(value.to) }
  const change = (o: boolean) => { setOpen(o); setDraft(undefined) }
  return (
    <Popover open={open} onOpenChange={change}>
      <PopoverTrigger asChild>
        <button type="button" className="flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-gray-300 bg-white px-3.5 text-sm font-medium text-gray-700 outline-none hover:bg-gray-50 focus-visible:shadow-focus data-[state=open]:bg-gray-50">
          <span className="px-0.5">{formatRange(value)}</span>
          <img src="/payroll-v3/chevron-down-dark.svg" width={20} height={20} alt="" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto gap-0 p-0">
        <Calendar
          mode="range"
          numberOfMonths={2}
          weekStartsOn={1}
          defaultMonth={selected.from}
          selected={selected}
          onSelect={setDraft}
          classNames={{
            range_start: 'relative isolate z-0 rounded-l-(--cell-radius) bg-gray-100 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-gray-100',
            range_middle: 'rounded-none [&_button]:bg-gray-100!',
            range_end: 'relative isolate z-0 rounded-r-(--cell-radius) bg-gray-100 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-gray-100',
          }}
        />
        <div className="flex justify-end gap-2 border-t border-gray-200 px-3 py-2">
          <PmButton variant="ghost" size="sm" onClick={() => change(false)}>Cancel</PmButton>
          <PmButton size="sm" disabled={!draft?.from} onClick={() => { if (draft?.from) { onChange({ from: iso(draft.from), to: iso(draft.to ?? draft.from) }); change(false) } }}>Apply</PmButton>
        </div>
      </PopoverContent>
    </Popover>
  )
}
