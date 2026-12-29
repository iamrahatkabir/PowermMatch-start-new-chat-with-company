'use client'
import { useState, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

/** One filter: a list with checkboxes, or with `single` a check on the right. Several choices mean "any of these", an empty list means not filtered. */
export type PmFilter = {
  label: string
  icon: ReactNode
  options: { value: string; label: string }[]
  value: string[]
  onChange: (value: string[]) => void
  /** Only one choice at a time: no checkboxes, a check icon on the right, and the list closes after choosing */
  single?: boolean
  /** Search field on top of the list */
  searchable?: boolean
  searchPlaceholder?: string
  /** More choices for the searched text that are not in the list, e.g. any distance or any town; shown after the list's own matches */
  searchOptions?: (text: string) => { value: string; label: string }[]
  /** Switch above the list between two kinds of choices, e.g. Kilometers / Minutes */
  modes?: { options: { value: string; label: string }[]; value: string; onChange: (mode: string) => void }
}

/** On/off filter: a plain checkbox on its own row under the others */
export type PmQuickFilter = { label: string; value: boolean; onChange: (on: boolean) => void }

type Props = {
  /** Search field; leave out all three for a bar without one */
  query?: string
  onQueryChange?: (query: string) => void
  searchPlaceholder?: string
  filters: PmFilter[]
  quickFilters?: PmQuickFilter[]
  /** Clear filter: empty the search field and all filters */
  onClear: () => void
  /** Right side, e.g. PmSortMenu */
  actions?: ReactNode
}

// shadcn makes icons 16px unless told otherwise
const button = 'gap-1 px-3 text-gray-700 [&_svg]:size-5!'

/** Search (optional), checkbox filters and Clear filter, with the chosen filters as chips below. Everything applies at once. */
export function PmFilterBar({ query = '', onQueryChange, searchPlaceholder, filters, quickFilters = [], onClear, actions }: Props) {
  const anyChosen = filters.some((f) => f.value.length > 0)
  const anyOn = quickFilters.some((f) => f.value)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        {/* The search field gets smaller first; then the last buttons go to a second line */}
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {onQueryChange && (
            <Input
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="h-9 w-auto max-w-80 min-w-0 grow basis-44 border-gray-200 bg-white px-3 text-sm text-gray-900 placeholder:text-gray-600 [&::-webkit-search-cancel-button]:hidden"
            />
          )}
          {filters.map((f) => <FilterMenu key={f.label} {...f} />)}
          {(anyChosen || anyOn || !!query.trim()) && (
            <Button type="button" variant="ghost" size="lg" className={`${button} bg-gray-50 hover:bg-gray-100`} onClick={onClear}>
              <img src="/brand/filters/x-close.svg" width={20} height={20} alt="" /><span className="px-0.5">Clear filter</span>
            </Button>
          )}
        </div>
        {actions}
      </div>

      {quickFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-1.5">
          {quickFilters.map((f) => (
            <label key={f.label} className="flex cursor-pointer items-center gap-2 text-sm font-medium whitespace-nowrap text-gray-700 select-none">
              <Checkbox checked={f.value} onCheckedChange={(on) => f.onChange(on === true)} className="border-gray-300 bg-white data-checked:border-gray-600 data-checked:bg-gray-600 data-checked:text-white" />
              {f.label}
            </label>
          ))}
        </div>
      )}

      {anyChosen && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {filters.map((f) => <Chips key={f.label} {...f} />)}
        </div>
      )}
    </div>
  )
}

/** Button (dashed border while the filter is applied) with the list. Checkboxes stay open while ticking; a single choice closes. */
function FilterMenu({ label, icon, options, value, onChange, single, searchable, searchPlaceholder = 'Search', searchOptions, modes }: PmFilter) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  // Matched here, not by Command: it misses choices that change while typing
  const text = search.trim().toLowerCase()
  const extra = (text && searchOptions?.(search)) || []
  const shown = [...options.filter((o) => o.label.toLowerCase().includes(text)), ...extra]
    .filter((o, i, all) => all.findIndex((x) => x.value === o.value) === i)
  const toggle = (open: boolean) => { setOpen(open); setSearch('') }
  const choose = (v: string, on: boolean) => {
    if (single) {
      onChange(on ? [] : [v])
      toggle(false)
    } else onChange(on ? value.filter((x) => x !== v) : [...value, v])
  }
  return (
    <Popover open={open} onOpenChange={toggle}>
      <PopoverTrigger asChild>
        <Button type="button" variant="outline" size="lg" className={`${button} ${value.length ? 'border-dashed border-gray-300' : ''}`}>
          {icon}<span className="px-0.5">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className={`${searchable ? 'w-[320px]' : 'w-auto max-w-[320px] min-w-[186px]'} border border-gray-200 p-0 shadow-lg ring-0`}>
        <Command defaultValue={single ? value[0] : undefined} tabIndex={searchable ? -1 : 0} className="p-0 outline-none [&_[data-slot=input-group]]:border-gray-200 [&_[data-slot=input-group]]:bg-white" shouldFilter={false}>
          {searchable && <CommandInput placeholder={searchPlaceholder} value={search} onValueChange={setSearch} />}
          {modes && (
            // Enter and the arrow keys are for the switch here, not for the list
            <div className="px-1.5 pt-1.5 pb-1" onKeyDown={(e) => e.stopPropagation()}>
              <Tabs value={modes.value} onValueChange={(mode) => { setSearch(''); modes.onChange(mode) }}>
                <TabsList aria-label={`${label} in`} className="w-full bg-gray-100">
                  {modes.options.map((m) => <TabsTrigger key={m.value} value={m.value} className="text-gray-600 data-active:text-gray-900">{m.label}</TabsTrigger>)}
                </TabsList>
              </Tabs>
            </div>
          )}
          <CommandList className="px-1.5 py-1">
            <CommandEmpty>No results</CommandEmpty>
            {shown.map((o) => {
              const on = value.includes(o.value)
              return (
                <CommandItem key={o.value} value={o.value} aria-checked={on} className="my-0.5 rounded-md py-2.5 pr-2.5 text-gray-900 [&>svg]:hidden" onSelect={() => choose(o.value, on)}>
                  {!single && <Checkbox checked={on} tabIndex={-1} aria-hidden className="pointer-events-none border-gray-300 bg-white data-checked:border-gray-600! data-checked:bg-gray-600! data-checked:text-white! [&_svg]:text-white!" />}
                  <span className="min-w-0 truncate" title={o.label}>{o.label}</span>
                  {/* In a span: the row hides its own check, which is a direct svg */}
                  {single && on && <span className="ml-auto shrink-0"><Check className="size-4 text-gray-600" /></span>}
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
        <Button type="button" variant="ghost" aria-label={`Remove ${text}`} className="size-4 rounded-[3px] p-0 hover:bg-gray-200" onClick={() => onChange(value.filter((x) => x !== v))}>
          <img src="/brand/filters/x-close-small.svg" width={12} height={12} alt="" />
        </Button>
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
            <Button type="button" variant="ghost" className="h-[22px] rounded-md bg-gray-50 px-1.5 text-xs text-gray-600 hover:bg-gray-100">+{value.length - 2}</Button>
          </HoverCardTrigger>
          <HoverCardContent align="start" className="flex w-auto max-w-[320px] flex-wrap gap-1 p-2 text-xs font-medium text-gray-600">{value.slice(2).map(chip)}</HoverCardContent>
        </HoverCard>
      )}
    </div>
  )
}
