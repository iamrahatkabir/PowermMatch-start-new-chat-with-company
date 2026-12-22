'use client'
// Channel filter for a conversation: ChannelFilter = icon button in the header with a menu (tick one or more),
// ActiveFilterBar = thin bar under the header while a filter is on: a removable chip per channel and Clear filter.
import { ListFilter, Mail, MessageCircle, MessageSquareText, Phone, Voicemail, X, type LucideIcon } from 'lucide-react'
import { PmNoteIcon } from '@/ds'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'
import { FILTERS, toggleFilter, type FilterKey } from './filterLogic'

const icons: Record<FilterKey, LucideIcon> = { chat: MessageCircle, email: Mail, sms: MessageSquareText, note: PmNoteIcon, call: Phone, voicemail: Voicemail }

type Props = {
  /** Channels shown; empty = everything */
  value: FilterKey[]
  onChange: (value: FilterKey[]) => void
}

export function ChannelFilter({ value, onChange }: Props) {
  const menuFocus = useMenuFocus()
  return (
    // Not modal, so Clear filter works with one click while the menu is open
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Filter channels"
        title="Filter channels"
        className={cx('flex size-8 items-center justify-center rounded-lg outline-none focus-visible:shadow-focus data-[state=open]:bg-gray-50', value.length ? 'bg-gray-100 text-gray-900' : 'hover:bg-gray-50')}
      >
        <ListFilter size={18} />
      </DropdownMenuTrigger>
      <DropdownMenuContent {...menuFocus} align="end" className="w-44">
        {FILTERS.map((f) => {
          const Icon = icons[f.key]
          return (
            <DropdownMenuCheckboxItem
              key={f.key}
              checked={value.includes(f.key)}
              className="gap-2 py-2 pl-2 text-gray-900"
              // Stays open, so several channels can be ticked
              onSelect={(e) => e.preventDefault()}
              onCheckedChange={() => onChange(toggleFilter(value, f.key))}
            >
              <Icon size={16} className="text-gray-600" />{f.label}
            </DropdownMenuCheckboxItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ActiveFilterBar({ value, onChange }: Props) {
  if (!value.length) return null
  return (
    // px-5 = same as the conversation header, so the first chip lines up with the avatar
    <div className="flex shrink-0 items-start gap-3 border-b border-gray-200 bg-gray-50 px-5 py-2">
      <div role="group" aria-label="Channels shown" className="flex min-w-0 flex-1 flex-wrap gap-2">
        {FILTERS.filter((f) => value.includes(f.key)).map((f) => (
          <span key={f.key} className="inline-flex h-6 shrink-0 items-center gap-0.5 rounded-md border border-gray-200 bg-white pl-2 pr-0.5 text-xs font-medium text-gray-700">
            {f.label}
            <button type="button" aria-label={`Remove ${f.label}`} className="flex size-5 items-center justify-center rounded text-gray-400 outline-none hover:bg-gray-100 hover:text-gray-600 focus-visible:shadow-focus" onClick={() => onChange(toggleFilter(value, f.key))}>
              <X size={12} />
            </button>
          </span>
        ))}
      </div>
      <ClearFilterButton onClick={() => onChange([])} className="text-xs leading-6" />
    </div>
  )
}

export function ClearFilterButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" className={cx('shrink-0 whitespace-nowrap rounded font-medium text-info-700 outline-none hover:underline focus-visible:shadow-focus', className)} onClick={onClick}>
      Clear filter
    </button>
  )
}
