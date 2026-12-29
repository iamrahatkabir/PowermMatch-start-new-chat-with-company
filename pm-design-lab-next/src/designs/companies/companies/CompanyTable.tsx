'use client'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cx } from '@/lib/cx'
import { CompanyAvatar } from './CompanyAvatar'
import { countOrDash, INVOICE_PILL, STATUS_PILL } from './logic'
import type { CompanyRow } from './types'

type Props = {
  /** The rows loaded so far */
  companies: CompanyRow[]
  /** Every company that matches the filters, also those not loaded yet; ticked by the box in the header */
  allIds: string[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  onView?: (id: string) => void
}

const box = 'border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white'
// Tighter columns when the table is narrow (small desktop, or the menu pinned open)
const cell = 'px-3 @min-[1250px]:px-4'
const head = cx(cell, 'text-left font-medium whitespace-nowrap')
const headNumber = 'px-2 text-center font-medium whitespace-nowrap'
const number = 'px-2 text-center whitespace-nowrap tabular-nums'

function Badge({ badge, label }: { badge: string; label: string }) {
  return <span className={cx('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', badge)}>{label}</span>
}

export function CompanyTable({ companies, allIds, selected, onSelectedChange, onView }: Props) {
  const ticked = new Set(selected)
  const all = allIds.every((id) => ticked.has(id))
  return (
    <div className="@container shrink-0 overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[970px] table-fixed text-sm text-gray-600">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
            <th className="pl-6 text-left font-medium">
              <span className="flex items-center gap-3">
                <Checkbox
                  className={box}
                  aria-label="Select all companies"
                  checked={all}
                  onCheckedChange={(on) => onSelectedChange(on ? allIds : [])}
                />
                Company Name
              </span>
            </th>
            <th className={cx(head, 'w-[136px] @min-[1100px]:w-[160px] @min-[1250px]:w-[184px]')}>Industry</th>
            <th className={cx(head, 'w-[92px] @min-[1100px]:w-[100px] @min-[1250px]:w-[120px]')}>Phone</th>
            <th className={cx(headNumber, 'w-[84px] @min-[1100px]:w-[88px] @min-[1250px]:w-[104px]')}>Active Jobs</th>
            <th className={cx(headNumber, 'w-[84px] @min-[1100px]:w-[88px] @min-[1250px]:w-[104px]')}>Employees</th>
            <th className={cx(headNumber, 'w-[72px] @min-[1100px]:w-[80px] @min-[1250px]:w-[96px]')}>Potential</th>
            <th className={cx(head, 'w-[104px] @min-[1100px]:w-[124px] @min-[1250px]:w-[144px]')}>Address</th>
            <th className={cx(head, 'w-[84px] @min-[1100px]:w-[92px] @min-[1250px]:w-[104px]')}>Invoice</th>
            <th className="w-[104px] @min-[1100px]:w-[116px] pr-3 text-center font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {companies.map((c) => {
            const checked = ticked.has(c.id)
            return (
              <tr key={c.id} className={cx('h-[72px] transition-colors hover:bg-gray-50', checked && 'bg-gray-50')}>
                <td className="pl-6">
                  <div className="flex items-center gap-3 pr-2">
                    <Checkbox className={box} aria-label={`Select ${c.name}`} checked={checked} onCheckedChange={(on) => onSelectedChange(on ? [...selected, c.id] : selected.filter((id) => id !== c.id))} />
                    <CompanyAvatar company={c} />
                    <Button variant="link" className="h-auto min-w-0 shrink justify-start gap-0 p-0 text-left font-medium whitespace-normal text-gray-900" title={c.name} onClick={() => onView?.(c.id)}>
                      <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">{c.name}</span>
                    </Button>
                    {c.online && <span role="img" aria-label="Online" title="Online" className="-ml-1 size-2 shrink-0 rounded-full bg-success-500" />}
                  </div>
                </td>
                <td className={cell}><span className="line-clamp-2 break-words" title={c.industry}>{c.industry || '-'}</span></td>
                <td className={cx(cell, 'whitespace-nowrap')}>{c.phone || '-'}</td>
                <td className={number}>{c.activeJobs.toLocaleString('en-US')}</td>
                <td className={number}>{countOrDash(c.employees)}</td>
                <td className={number}>{countOrDash(c.potential)}</td>
                <td className={cx(cell, 'truncate')} title={c.town}>{c.town || '-'}</td>
                <td className={cell}>{c.invoice ? <Badge {...INVOICE_PILL[c.invoice]} /> : '-'}</td>
                <td className="pr-3 text-center"><Badge {...STATUS_PILL[c.status]} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
