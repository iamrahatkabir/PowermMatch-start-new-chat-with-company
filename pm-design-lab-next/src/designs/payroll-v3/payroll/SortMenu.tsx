'use client'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'
import { SORT_FIELDS } from './logic'
import type { PayrollSort } from './types'

type Props = { /** null = not sorted */ value: PayrollSort | null; onChange: (sort: PayrollSort | null) => void }

// The radio circle / arrow on the left replaces shadcn's check mark on the right
const item = 'group/item gap-2 px-2.5 py-2.5 text-gray-900 [&>[data-slot=dropdown-menu-radio-item-indicator]]:hidden'

/** What to sort by, and in which direction. Stays open so both can be chosen; choosing the selected option again turns sorting off. */
export function SortMenu({ value, onChange }: Props) {
  const menuFocus = useMenuFocus()
  const label = SORT_FIELDS.find((f) => f.value === value?.field)?.label ?? 'Sort'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" title="Sort" className="flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 outline-none hover:bg-gray-50 focus-visible:shadow-focus data-[state=open]:bg-gray-50">
          <img src="/payroll-v3/ascending.svg" width={20} height={20} alt={value ? (value.direction === 'asc' ? 'Ascending' : 'Descending') : ''} className={cx(value?.direction === 'desc' && '-scale-y-100')} />
          <span className="px-0.5">{label}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[220px] border border-gray-200 px-1.5 py-1 shadow-lg ring-0" {...menuFocus}>
        <DropdownMenuRadioGroup aria-label="Sort by" value={value?.field ?? ''} onValueChange={(field) => onChange(field === value?.field ? null : { field: field as PayrollSort['field'], direction: value?.direction ?? 'asc' })}>
          {SORT_FIELDS.map((f) => (
            <DropdownMenuRadioItem key={f.value} value={f.value} className={item} onSelect={(e) => e.preventDefault()}>
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white group-data-[state=checked]/item:border-gray-900">
                <span className="hidden size-2.5 rounded-full bg-gray-900 group-data-[state=checked]/item:block" />
              </span>
              {f.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator className="-mx-1.5" />
        <DropdownMenuRadioGroup aria-label="Direction" value={value?.direction ?? ''} onValueChange={(d) => value && onChange({ ...value, direction: d as PayrollSort['direction'] })}>
          {([['asc', 'Ascending', ArrowUp], ['desc', 'Descending', ArrowDown]] as const).map(([key, text, Icon]) => (
            <DropdownMenuRadioItem key={key} value={key} disabled={!value} className={cx(item, 'data-[state=checked]:font-semibold')} onSelect={(e) => e.preventDefault()}>
              <Icon className="size-4 text-gray-600" />{text}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
