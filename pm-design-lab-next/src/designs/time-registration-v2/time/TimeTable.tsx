import { Frown, Meh, Smile } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cx } from '@/lib/cx'
import { EmployeeAvatar } from './EmployeeAvatar'
import { formatMinutes, formatNumber, WEEKDAYS } from './logic'
import type { Mood, TimeRow } from './types'

const MOODS: Record<Mood, { label: string; Icon: typeof Smile; color: string }> = {
  good: { label: 'Good', Icon: Smile, color: 'text-success-500' },
  okay: { label: 'Okay', Icon: Meh, color: 'text-warning-500' },
  bad: { label: 'Bad', Icon: Frown, color: 'text-error-500' },
}

type Props = {
  rows: TimeRow[]
  /** The period is longer than a week: weekday columns are totals */
  totals?: boolean
  onView?: (employeeId: string) => void
}

export function TimeTable({ rows, totals, onView }: Props) {
  return (
    <div className="shrink-0 overflow-hidden rounded-xl border border-gray-200">
      <table className="w-full table-fixed text-sm text-gray-900">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs text-gray-600">
            <th className="w-[220px] pr-2 pl-6 text-left font-semibold">Employee</th>
            {[...WEEKDAYS, 'Driving', 'Mood', 'Action'].map((h) => <th key={h} title={totals && WEEKDAYS.includes(h) ? `All ${h}s in the period` : undefined} className={cx('px-1 text-center font-semibold whitespace-nowrap', h === 'Driving' && 'w-[104px]')}>{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map(({ employee, company, days, drivingKm, mood }) => {
            const face = mood && MOODS[mood]
            return (
              <tr key={employee.id} className="h-[73px] text-center transition-colors hover:bg-gray-50">
                <td className="pr-2 pl-6 text-left">
                  <div className="flex items-center gap-2.5">
                    <EmployeeAvatar employee={employee} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold" title={employee.name}>{employee.name}</p>
                      <p className="truncate text-gray-600" title={company}>{company}</p>
                    </div>
                  </div>
                </td>
                {WEEKDAYS.map((day, i) => <td key={day} className="px-1 whitespace-nowrap">{days[i] == null ? '-' : formatMinutes(days[i])}</td>)}
                <td className="px-1 whitespace-nowrap">{drivingKm == null ? '-' : `${formatNumber(drivingKm, 1)} km`}</td>
                <td className="px-1">{face ? <span title={face.label}><face.Icon size={20} strokeWidth={1.75} aria-label={face.label} className={`mx-auto ${face.color}`} /></span> : '-'}</td>
                <td className="px-1"><Button variant="outline" className="px-3 text-gray-700" aria-label={`View ${employee.name}`} onClick={() => onView?.(employee.id)}>View</Button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
