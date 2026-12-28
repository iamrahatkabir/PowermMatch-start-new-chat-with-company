'use client'
import { Eye } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { cx } from '@/lib/cx'
import { CompanyAvatar } from './CompanyAvatar'
import { formatAmount, formatDate, STATUS_PILL } from './logic'
import type { Invoice, InvoiceSort } from './types'

type Props = {
  invoices: Invoice[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  sort: InvoiceSort
  onSortChange: (sort: InvoiceSort) => void
  onView?: (id: string) => void
  onMore?: (id: string) => void
}

const box = 'border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white'
const iconButton = 'flex size-10 shrink-0 items-center justify-center rounded-lg text-gray-600 outline-none hover:bg-gray-100 focus-visible:shadow-focus'
// Tighter columns on small desktops (1280px), Figma's widths from 1400px
const cell = 'px-4 min-[1400px]:px-5'
const head = 'px-4 min-[1400px]:px-5 text-left font-medium whitespace-nowrap'

/** Outlined dots (owner: stroke icons only; Lucide's dots are so small they look filled) */
function DotsIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      {[5, 12, 19].map((y) => <circle key={y} cx={12} cy={y} r={2} />)}
    </svg>
  )
}

export function InvoiceTable({ invoices, selected, onSelectedChange, sort, onSortChange, onView, onMore }: Props) {
  const all = invoices.every((i) => selected.includes(i.id))
  // Without a chosen sort the list is newest first, so the arrow points down
  const byNumber = !sort.field || sort.field === 'number'
  const rising = sort.field === 'number' && sort.direction === 'asc'
  return (
    <div className="shrink-0 overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[1100px] table-fixed text-sm text-gray-600">
        <thead>
          <tr className="h-11 border-b border-gray-200 bg-gray-50 text-xs">
            <th className="w-[142px] pl-6 min-[1400px]:w-[150px] text-left font-medium" aria-sort={byNumber ? (rising ? 'ascending' : 'descending') : undefined}>
              <span className="flex items-center gap-3">
                <Checkbox className={box} aria-label="Select all invoices" checked={all} onCheckedChange={(on) => onSelectedChange(on ? invoices.map((i) => i.id) : [])} />
                <button type="button" className="flex items-center gap-1 rounded-sm whitespace-nowrap outline-none hover:text-gray-900 focus-visible:shadow-focus" onClick={() => onSortChange({ field: 'number', direction: byNumber && !rising ? 'asc' : 'desc' })}>
                  Invoice No.
                  <img src="/invoice-v2/arrow-down.svg" width={16} height={16} alt="" className={cx(!byNumber && 'opacity-40', rising && 'rotate-180')} />
                </button>
              </span>
            </th>
            <th className={head}>Company Name</th>
            <th className={cx(head, 'w-[156px] min-[1400px]:w-[200px]')}>Amount</th>
            <th className={cx(head, 'w-[204px] min-[1400px]:w-[214px]')}>Period</th>
            <th className="w-[92px] text-center min-[1400px]:w-[100px] font-medium">Status</th>
            <th className={cx(head, 'w-[114px] min-[1400px]:w-[140px]')}>Effective Date</th>
            <th className={cx(head, 'w-[114px] min-[1400px]:w-[140px]')}>Due Date</th>
            <th className="w-[116px] px-3 min-[1400px]:w-[120px] min-[1400px]:px-4 text-left font-medium">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {invoices.map((i) => {
            const checked = selected.includes(i.id)
            const status = STATUS_PILL[i.status]
            return (
              <tr key={i.id} className={cx('h-[72px] transition-colors hover:bg-gray-50', checked && 'bg-gray-50')}>
                <td className="pl-6">
                  <label className="flex items-center gap-3 font-medium text-gray-900">
                    <Checkbox className={box} aria-label={`Select invoice ${i.number}`} checked={checked} onCheckedChange={(on) => onSelectedChange(on ? [...selected, i.id] : selected.filter((id) => id !== i.id))} />
                    {i.number}
                  </label>
                </td>
                <td className={cell}>
                  <div className="flex items-center gap-3">
                    <CompanyAvatar company={i.company} />
                    <span className="line-clamp-2 min-w-0 break-words" title={i.company.name}>{i.company.name}</span>
                  </div>
                </td>
                <td className={cx(cell, 'truncate')} title={formatAmount(i.amount)}>{formatAmount(i.amount)}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>{formatDate(i.periodFrom)} - {formatDate(i.periodTo)}</td>
                <td className="text-center"><span className={cx('inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', status.badge)}>{status.label}</span></td>
                <td className={cx(cell, 'whitespace-nowrap')}>{formatDate(i.effectiveDate)}</td>
                <td className={cx(cell, 'whitespace-nowrap')}>{formatDate(i.dueDate)}</td>
                <td className="px-3 min-[1400px]:px-4">
                  <div className="flex items-center gap-2">
                    <button type="button" title="View" aria-label={`View invoice ${i.number}`} className={iconButton} onClick={() => onView?.(i.id)}><Eye size={20} strokeWidth={1.5} /></button>
                    <button type="button" title="More" aria-label={`More actions for invoice ${i.number}`} className={iconButton} onClick={() => onMore?.(i.id)}><DotsIcon /></button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
