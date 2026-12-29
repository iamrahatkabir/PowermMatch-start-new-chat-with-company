'use client'
import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cx } from '@/lib/cx'
import { CandidateAvatar } from './CandidateAvatar'
import { formatAdded, STATUS_PILL } from './logic'
import type { CandidateRow } from './types'

type Props = {
  /** The rows loaded so far */
  candidates: CandidateRow[]
  /** Everyone who matches the filters, also those not loaded yet; ticked by the box in the header */
  allIds: string[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  onView?: (id: string) => void
}

const box = 'border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white'
// Tighter columns when the table is narrow (small desktop, or the menu pinned open)
const cell = 'px-2 @min-[1100px]:px-3 @min-[1250px]:px-4'
const head = cx(cell, 'text-left font-medium whitespace-nowrap')

function Stars({ rating = 0 }: { rating?: number }) {
  return (
    <span role="img" aria-label={rating ? `${rating} of 5 stars` : 'No rating'} title={rating ? `${rating} of 5` : 'No rating'} className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className={cx('shrink-0', i <= rating ? 'fill-warning-500 text-warning-500' : 'fill-gray-200 text-gray-200')} />)}
    </span>
  )
}

export function CandidateTable({ candidates, allIds, selected, onSelectedChange, onView }: Props) {
  const ticked = new Set(selected)
  const all = allIds.every((id) => ticked.has(id))
  return (
    <div className="@container shrink-0 overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[970px] table-fixed text-sm text-gray-600">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
            <th className="pl-6 text-left font-medium">
              <span className="flex items-center gap-3">
                <Checkbox className={box} aria-label="Select all candidates" checked={all} onCheckedChange={(on) => onSelectedChange(on ? allIds : [])} />
                Candidate
              </span>
            </th>
            <th className={cx(head, 'w-[104px] @min-[1100px]:w-[116px] @min-[1250px]:w-[132px]')}>Rating</th>
            <th className={cx(head, 'w-[108px] @min-[1100px]:w-[128px] @min-[1250px]:w-[152px]')}>Job Title</th>
            <th className={cx(head, 'w-[136px] @min-[1100px]:w-[176px] @min-[1250px]:w-[216px]')}>Email</th>
            <th className={cx(head, 'w-[82px] @min-[1100px]:w-[96px] @min-[1250px]:w-[116px]')}>Phone</th>
            <th className={cx(head, 'w-[100px] @min-[1100px]:w-[112px] @min-[1250px]:w-[124px]')}>Added Date</th>
            <th className={cx(head, 'w-[92px] @min-[1100px]:w-[108px] @min-[1250px]:w-[128px]')}>Location</th>
            <th className={cx(head, 'w-[112px] @min-[1100px]:w-[120px] @min-[1250px]:w-[132px]')}>Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {candidates.map((c) => {
            const checked = ticked.has(c.id)
            const status = STATUS_PILL[c.status]
            const added = formatAdded(c.addedAt)
            const name = c.name || 'No Name'
            return (
              <tr key={c.id} title={c.opened ? undefined : 'Not opened'} className={cx('h-[72px] transition-colors', c.opened ? 'hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100', checked && 'bg-gray-100')}>
                <td className="pl-6">
                  <div className="flex items-center gap-3 pr-2">
                    <Checkbox className={box} aria-label={`Select ${name}`} checked={checked} onCheckedChange={(on) => onSelectedChange(on ? [...selected, c.id] : selected.filter((id) => id !== c.id))} />
                    <CandidateAvatar candidate={c} />
                    <Button variant="link" className={cx('h-auto min-w-0 shrink justify-start gap-0 p-0 text-left font-medium whitespace-normal', c.name ? 'text-gray-900' : 'text-gray-500')} title={name} onClick={() => onView?.(c.id)}>
                      <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">{name}</span>
                    </Button>
                    {c.online && <span role="img" aria-label="Online" title="Online" className="-ml-1 size-2 shrink-0 rounded-full bg-success-500" />}
                  </div>
                </td>
                <td className={cell}><Stars rating={c.rating} /></td>
                <td className={cell}><span className="line-clamp-2 break-words" title={c.jobTitle}>{c.jobTitle || '-'}</span></td>
                <td className={cx(cell, 'truncate')} title={c.email}>{c.email || '-'}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>{c.phone || '-'}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>
                  <span className="block">{added.date}</span>
                  <span className="block text-gray-500">{added.time}</span>
                </td>
                <td className={cx(cell, 'truncate')} title={c.town}>{c.town || '-'}</td>
                <td className={cell}><span className={cx('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', status.badge)}>{status.label}</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
