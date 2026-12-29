'use client'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cx } from '@/lib/cx'
import { EmployeeAvatar } from './EmployeeAvatar'
import { formatAdded, STATUS_PILL } from './logic'
import type { Employee } from './types'

type Props = {
  /** The rows loaded so far */
  employees: Employee[]
  /** Everyone who matches the filters, also those not loaded yet; ticked by the box in the header */
  allIds: string[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  onView?: (id: string) => void
}

const box = 'border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white'
// Tighter columns when the table is narrow (small desktop, or the menu pinned open)
const cell = 'px-3 @min-[1250px]:px-4'
const head = 'px-3 @min-[1250px]:px-4 text-left font-medium whitespace-nowrap'

export function EmployeeTable({ employees, allIds, selected, onSelectedChange, onView }: Props) {
  const ticked = new Set(selected)
  const all = allIds.every((id) => ticked.has(id))
  return (
    <div className="@container shrink-0 overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[1100px] table-fixed text-sm text-gray-600">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
            <th className="pl-6 text-left font-medium">
              <span className="flex items-center gap-3">
                <Checkbox
                  className={box}
                  aria-label="Select all employees"
                  checked={all}
                  onCheckedChange={(on) => onSelectedChange(on ? allIds : [])}
                />
                Employee
              </span>
            </th>
            <th className={cx(head, 'w-[140px] @min-[1250px]:w-[170px]')}>Company</th>
            <th className={cx(head, 'w-[128px] @min-[1250px]:w-[152px]')}>Job Title</th>
            <th className={cx(head, 'w-[180px] @min-[1250px]:w-[210px]')}>Email</th>
            <th className={cx(head, 'w-[100px] @min-[1250px]:w-[116px]')}>Phone</th>
            <th className={cx(head, 'w-[112px] @min-[1250px]:w-[124px]')}>Added Date</th>
            <th className={cx(head, 'w-[108px] @min-[1250px]:w-[124px]')}>Town</th>
            <th className="w-[92px] pr-3 text-center font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {employees.map((e) => {
            const checked = ticked.has(e.id)
            const status = STATUS_PILL[e.status]
            const added = formatAdded(e.addedAt)
            return (
              <tr key={e.id} className={cx('h-[72px] transition-colors hover:bg-gray-50', checked && 'bg-gray-50')}>
                <td className="pl-6">
                  <div className="flex items-center gap-3 pr-2">
                    <Checkbox className={box} aria-label={`Select ${e.name}`} checked={checked} onCheckedChange={(on) => onSelectedChange(on ? [...selected, e.id] : selected.filter((id) => id !== e.id))} />
                    <EmployeeAvatar employee={e} />
                    <Button variant="link" className="h-auto min-w-0 shrink justify-start gap-0 p-0 text-left font-medium whitespace-normal text-gray-900" title={e.name} onClick={() => onView?.(e.id)}>
                      <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">{e.name}</span>
                    </Button>
                    {e.online && <span role="img" aria-label="Online" title="Online" className="-ml-1 size-2 shrink-0 rounded-full bg-success-500" />}
                  </div>
                </td>
                <td className={cell}><span className="line-clamp-2 break-words" title={e.company}>{e.company || '-'}</span></td>
                <td className={cell}><span className="line-clamp-2 break-words" title={e.jobTitle}>{e.jobTitle}</span></td>
                <td className={cx(cell, 'truncate')} title={e.email}>{e.email || '-'}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>{e.phone || '-'}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>
                  <span className="block">{added.date}</span>
                  <span className="block text-gray-500">{added.time}</span>
                </td>
                <td className={cx(cell, 'truncate')} title={e.town}>{e.town || '-'}</td>
                <td className="pr-3 text-center"><span className={cx('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', status.badge)}>{status.label}</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
