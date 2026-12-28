'use client'
import { Checkbox } from '@/components/ui/checkbox'
import { cx } from '@/lib/cx'
import { CandidateAvatar } from './CandidateAvatar'
import { formatAmount, formatMinutes } from './logic'
import type { PayrollRow } from './types'

type Props = { rows: PayrollRow[]; selected: string[]; onSelectedChange: (ids: string[]) => void }

const box = 'border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white'

export function PayrollTable({ rows, selected, onSelectedChange }: Props) {
  const all = rows.every((r) => selected.includes(r.id))
  return (
    <div className="shrink-0 overflow-hidden rounded-xl border border-gray-200">
      <table className="w-full table-fixed text-sm text-gray-900">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs text-gray-600">
            <th className="w-[248px] px-6 text-left font-medium">
              <span className="flex items-center gap-4">
                <Checkbox className={box} aria-label="Select all candidates" checked={all} onCheckedChange={(on) => onSelectedChange(on ? rows.map((r) => r.id) : [])} />
                Candidate Name
              </span>
            </th>
            {['Workdays', 'Working Hours', 'Supplement', 'Total'].map((h) => <th key={h} className="px-4 text-right font-medium whitespace-nowrap">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map((r) => {
            const checked = selected.includes(r.id)
            return (
              <tr key={r.id} className={cx('h-[72px] transition-colors hover:bg-gray-50', checked && 'bg-gray-50')}>
                <td className="px-6">
                  <div className="flex items-center gap-4">
                    <Checkbox className={box} aria-label={`Select ${r.candidate.name}`} checked={checked} onCheckedChange={(on) => onSelectedChange(on ? [...selected, r.id] : selected.filter((id) => id !== r.id))} />
                    <CandidateAvatar candidate={r.candidate} />
                    <div className="min-w-0">
                      <p className="truncate font-medium" title={r.candidate.name}>{r.candidate.name}</p>
                      <p className="truncate text-gray-400">DKK {r.hourlyRate.toLocaleString('da-DK')}/hour</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 text-right">{r.workdays}</td>
                <td className="px-4 text-right">{formatMinutes(r.workMinutes)}</td>
                <td className="px-4 text-right">{formatAmount(r.supplement)}</td>
                <td className="px-4 text-right">{formatAmount(r.total)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
