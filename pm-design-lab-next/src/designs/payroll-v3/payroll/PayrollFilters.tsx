'use client'
import { useState, type ReactNode } from 'react'
import { Building2, IdCard } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { EMPTY_FILTER, isFiltered, ZENEGY_OPTIONS } from './logic'
import { SortMenu } from './SortMenu'
import type { PayrollFilter, PayrollSort, ZenegyStatus } from './types'

type Option<T extends string = string> = { value: T; label: string }

type Props = {
  value: PayrollFilter
  onChange: (filter: PayrollFilter) => void
  companies: string[]
  /** value = candidate id */
  employees: Option[]
  sort: PayrollSort
  onSortChange: (sort: PayrollSort) => void
}

const button = 'flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-gray-700 outline-none focus-visible:shadow-focus'

/** Search, checkbox filters, Clear filter and sort, with the chosen filters as chips below. Everything applies at once. */
export function PayrollFilters({ value, onChange, companies, employees, sort, onSortChange }: Props) {
  const companyOptions = companies.map((c) => ({ value: c, label: c }))
  const setCompanies = (list: string[]) => onChange({ ...value, companies: list })
  const setEmployees = (list: string[]) => onChange({ ...value, employees: list })
  const setProfiles = (zenegyProfiles: ZenegyStatus[]) => onChange({ ...value, zenegyProfiles })

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <input
            type="search"
            aria-label="Search candidates"
            placeholder="Search candidates"
            value={value.query}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            className="h-9 w-80 min-w-0 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none placeholder:text-gray-600 focus:shadow-focus [&::-webkit-search-cancel-button]:hidden"
          />
          <CheckboxFilter searchable label="Company" icon={<Building2 size={20} strokeWidth={1.5} className="text-gray-600" />} options={companyOptions} value={value.companies} onChange={setCompanies} />
          <CheckboxFilter searchable label="Employee" icon={<img src="/payroll-v3/user.svg" width={20} height={20} alt="" />} options={employees} value={value.employees} onChange={setEmployees} />
          <CheckboxFilter label="Zenegy Profile" icon={<IdCard size={20} strokeWidth={1.5} className="text-gray-600" />} options={ZENEGY_OPTIONS} value={value.zenegyProfiles} onChange={setProfiles} />
          {isFiltered(value) && (
            <button type="button" className={`${button} bg-gray-50 hover:bg-gray-100`} onClick={() => onChange(EMPTY_FILTER)}>
              <img src="/payroll-v3/x-close.svg" width={20} height={20} alt="" /><span className="px-0.5">Clear filter</span>
            </button>
          )}
        </div>
        <SortMenu value={sort} onChange={onSortChange} />
      </div>

      {(value.companies.length > 0 || value.employees.length > 0 || value.zenegyProfiles.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Chips label="Company" options={companyOptions} value={value.companies} onChange={setCompanies} />
          <Chips label="Employee" options={employees} value={value.employees} onChange={setEmployees} />
          <Chips label="Zenegy Profile" options={ZENEGY_OPTIONS} value={value.zenegyProfiles} onChange={setProfiles} />
        </div>
      )}
    </div>
  )
}

type FilterProps<T extends string> = { label: string; options: Option<T>[]; value: T[]; onChange: (value: T[]) => void }

/** Button (dashed border while the filter is applied) with a checkbox list that stays open while ticking. */
function CheckboxFilter<T extends string>({ label, icon, options, value, onChange, searchable }: FilterProps<T> & { icon: ReactNode; /** search field on top of the list */ searchable?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" className={`${button} border ${value.length ? 'border-dashed border-gray-300' : 'border-gray-200'} bg-white hover:bg-gray-50 data-[state=open]:bg-gray-50`}>
          {icon}<span className="px-0.5">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className={`${searchable ? 'w-[320px]' : 'w-auto max-w-[320px] min-w-[186px]'} border border-gray-200 p-0 shadow-lg ring-0`}>
        <Command className="p-0 [&_[data-slot=input-group]]:border-gray-200 [&_[data-slot=input-group]]:bg-white" filter={(_, search, keywords) => (keywords?.join(' ').toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0)}>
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
function Chips<T extends string>({ label, options, value, onChange }: FilterProps<T>) {
  if (!value.length) return null
  const chip = (v: T) => {
    const text = options.find((o) => o.value === v)?.label ?? v
    return (
      <span key={v} className="flex max-w-60 min-w-0 items-center gap-0.5 rounded-md bg-gray-50 py-0.5 pr-[3px] pl-1.5">
        <span className="truncate" title={text}>{text}</span>
        <button type="button" aria-label={`Remove ${text}`} className="shrink-0 rounded-[3px] p-0.5 outline-none hover:bg-gray-200 focus-visible:shadow-focus" onClick={() => onChange(value.filter((x) => x !== v))}>
          <img src="/payroll-v3/x-close-small.svg" width={12} height={12} alt="" />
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
