'use client'
import { useState, type ReactNode } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

/** One checkbox filter. Several choices mean "any of these", an empty list means not filtered. */
export type PmFilter = {
  label: string
  icon: ReactNode
  options: { value: string; label: string }[]
  value: string[]
  onChange: (value: string[]) => void
  /** Search field on top of the list */
  searchable?: boolean
}

type Props = {
  /** Search field; leave out all three for a bar without one */
  query?: string
  onQueryChange?: (query: string) => void
  searchPlaceholder?: string
  filters: PmFilter[]
  /** Clear filter: empty the search field and all filters */
  onClear: () => void
  /** Right side, e.g. PmSortMenu */
  actions?: ReactNode
}

const button = 'flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-gray-700 outline-none focus-visible:shadow-focus'

/** Search (optional), checkbox filters and Clear filter, with the chosen filters as chips below. Everything applies at once. */
export function PmFilterBar({ query = '', onQueryChange, searchPlaceholder, filters, onClear, actions }: Props) {
  const anyChosen = filters.some((f) => f.value.length > 0)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {onQueryChange && (
            <input
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="h-9 w-80 min-w-0 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none placeholder:text-gray-600 focus:shadow-focus [&::-webkit-search-cancel-button]:hidden"
            />
          )}
          {filters.map((f) => <CheckboxFilter key={f.label} {...f} />)}
          {(anyChosen || !!query.trim()) && (
            <button type="button" className={`${button} bg-gray-50 hover:bg-gray-100`} onClick={onClear}>
              <img src="/brand/filters/x-close.svg" width={20} height={20} alt="" /><span className="px-0.5">Clear filter</span>
            </button>
          )}
        </div>
        {actions}
      </div>

      {anyChosen && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {filters.map((f) => <Chips key={f.label} {...f} />)}
        </div>
      )}
    </div>
  )
}

/** Button (dashed border while the filter is applied) with a checkbox list that stays open while ticking. */
function CheckboxFilter({ label, icon, options, value, onChange, searchable }: PmFilter) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" className={`${button} border ${value.length ? 'border-dashed border-gray-300' : 'border-gray-200'} bg-white hover:bg-gray-50 data-[state=open]:bg-gray-50`}>
          {icon}<span className="px-0.5">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className={`${searchable ? 'w-[320px]' : 'w-auto max-w-[320px] min-w-[186px]'} border border-gray-200 p-0 shadow-lg ring-0`}>
        <Command tabIndex={searchable ? -1 : 0} className="p-0 outline-none [&_[data-slot=input-group]]:border-gray-200 [&_[data-slot=input-group]]:bg-white" filter={(_, search, keywords) => (keywords?.join(' ').toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0)}>
          {searchable && <CommandInput placeholder="Search" />}
          <CommandList className="px-1.5 py-1">
            <CommandEmpty>No results</CommandEmpty>
            {options.map((o) => {
              const on = value.includes(o.value)
              return (
                <CommandItem key={o.value} value={o.value} keywords={[o.label]} aria-checked={on} className="my-0.5 rounded-md py-2.5 pr-2.5 text-gray-900 [&>svg]:hidden" onSelect={() => onChange(on ? value.filter((v) => v !== o.value) : [...value, o.value])}>
                  <Checkbox checked={on} tabIndex={-1} aria-hidden className="pointer-events-none border-gray-300 bg-white data-checked:border-gray-600! data-checked:bg-gray-600! data-checked:text-white! [&_svg]:text-white!" />
                  <span className="min-w-0 truncate" title={o.label}>{o.label}</span>
                </CommandItem>
              )
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

/** "Company: Nordlys × Volt × +1"; hovering +1 shows the rest */
function Chips({ label, options, value, onChange }: PmFilter) {
  if (!value.length) return null
  const chip = (v: string) => {
    const text = options.find((o) => o.value === v)?.label ?? v
    return (
      <span key={v} className="flex max-w-60 min-w-0 items-center gap-0.5 rounded-md bg-gray-50 py-0.5 pr-[3px] pl-1.5">
        <span className="truncate" title={text}>{text}</span>
        <button type="button" aria-label={`Remove ${text}`} className="shrink-0 rounded-[3px] p-0.5 outline-none hover:bg-gray-200 focus-visible:shadow-focus" onClick={() => onChange(value.filter((x) => x !== v))}>
          <img src="/brand/filters/x-close-small.svg" width={12} height={12} alt="" />
        </button>
      </span>
    )
  }
  return (
    <div className="flex min-w-0 items-center gap-1 text-xs font-medium text-gray-600">
      <span className="shrink-0">{label}:</span>
      {value.slice(0, 2).map(chip)}
      {value.length > 2 && (
        <HoverCard openDelay={100} closeDelay={150}>
          <HoverCardTrigger asChild>
            <button type="button" className="shrink-0 rounded-md bg-gray-50 px-1.5 py-0.5 outline-none hover:bg-gray-100 focus-visible:shadow-focus">+{value.length - 2}</button>
          </HoverCardTrigger>
          <HoverCardContent align="start" className="flex w-auto max-w-[320px] flex-wrap gap-1 p-2 text-xs font-medium text-gray-600">{value.slice(2).map(chip)}</HoverCardContent>
        </HoverCard>
      )}
    </div>
  )
}
