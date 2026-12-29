'use client'
import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { formatRange } from './logic'
import type { TimeRange } from './types'

type Draft = { from: string; to?: string }

/** Date Filter: first click = start day, second click = end day, a third click starts over. One day alone works too. */
export function RangePicker({ value, onChange }: { value: TimeRange; onChange: (range: TimeRange) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<Draft | null>(null)
  const change = (o: boolean) => { setOpen(o); setDraft(null) }
  const pick = (date: Date) => {
    const day = format(date, 'yyyy-MM-dd')
    if (!draft || draft.to) setDraft({ from: day })
    else setDraft(day < draft.from ? { from: day, to: draft.from } : { from: draft.from, to: day })
  }
  const shown = draft ?? value
  const range = { from: shown.from, to: shown.to ?? shown.from }

  return (
    <Popover open={open} onOpenChange={change}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="lg" className="gap-1 px-3 text-gray-700">
          <CalendarIcon size={20} strokeWidth={1.5} className="size-5 text-gray-600" /><span className="px-0.5">Date Filter</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto gap-0 p-0">
        <Calendar
          mode="range"
          numberOfMonths={2}
          weekStartsOn={1}
          // A day must not appear in both months, or a range over New Year shows twice
          showOutsideDays={false}
          defaultMonth={parseISO(value.from)}
          selected={{ from: parseISO(range.from), to: parseISO(range.to) }}
          // The calendar's own way of changing a range stretches the old one, so we pick the days ourselves
          onSelect={() => {}}
          onDayClick={pick}
          classNames={{
            range_start: 'relative isolate z-0 rounded-l-(--cell-radius) bg-gray-100 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-gray-100',
            range_middle: 'rounded-none [&_button]:bg-gray-100!',
            range_end: 'relative isolate z-0 rounded-r-(--cell-radius) bg-gray-100 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-gray-100',
          }}
        />
        <div className="flex items-center justify-end gap-2 border-t border-gray-200 px-3 py-2">
          <span className="mr-auto text-sm whitespace-nowrap text-gray-600">{formatRange(range)}</span>
          <Button variant="ghost" size="lg" className="px-3 text-gray-600" onClick={() => change(false)}>Cancel</Button>
          <Button size="lg" className="px-3 font-semibold hover:bg-brand-dark" disabled={!draft} onClick={() => { onChange(range); change(false) }}>Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
