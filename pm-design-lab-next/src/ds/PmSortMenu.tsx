'use client'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'

/** field null = not sorted; the direction is kept for when a field is chosen */
export type PmSort<F extends string> = { field: F | null; direction: 'asc' | 'desc' }

type Props<F extends string> = { fields: { value: F; label: string }[]; value: PmSort<F>; onChange: (sort: PmSort<F>) => void }

const item = 'gap-2 py-2.5 pl-2.5 text-gray-900'

/** What to sort by, and in which direction. Stays open so both can be chosen; tapping the checked field unchecks it. */
export function PmSortMenu<F extends string>({ fields, value, onChange }: Props<F>) {
  const menuFocus = useMenuFocus()
  const label = fields.find((f) => f.value === value.field)?.label
  // The direction only shows on the button once there is a field to sort by
  const falling = !!label && value.direction === 'desc'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="lg" title="Sort" className="gap-1 px-3 text-gray-700">
          <img src="/brand/filters/ascending.svg" width={20} height={20} alt={label ? (falling ? 'Descending' : 'Ascending') : ''} className={cx(falling && '-scale-y-100')} />
          <span className="px-0.5">{label ?? 'Sort'}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[220px] border border-gray-200 px-1.5 py-1 shadow-lg ring-0" {...menuFocus}>
        <DropdownMenuRadioGroup aria-label="Sort by" value={value.field ?? ''} onValueChange={(field) => onChange({ ...value, field: field === value.field ? null : (field as F) })}>
          {fields.map((f) => (
            <DropdownMenuRadioItem key={f.value} value={f.value} className={item} onSelect={(e) => e.preventDefault()}>{f.label}</DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator className="-mx-1.5" />
        <DropdownMenuRadioGroup aria-label="Direction" value={value.direction} onValueChange={(d) => onChange({ ...value, direction: d as PmSort<F>['direction'] })}>
          {([['asc', 'Ascending', ArrowUp], ['desc', 'Descending', ArrowDown]] as const).map(([key, text, Icon]) => (
            <DropdownMenuRadioItem key={key} value={key} className={item} onSelect={(e) => e.preventDefault()}>
              <Icon className="size-4 text-gray-600" />{text}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
