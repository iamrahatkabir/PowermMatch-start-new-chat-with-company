'use client'
import { useId, useState } from 'react'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cx } from '@/lib/cx'

type Option = { value: string; label: string }
type Props = { label: string; placeholder: string; value: string; onChange: (value: string) => void; options: Option[] }

/** Dropdown with a label. Long lists get a search field; choosing the selected option again clears it. */
export function FilterSelect({ label, placeholder, value, onChange, options }: Props) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const current = options.find((o) => o.value === value)
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button id={id} type="button" className="flex h-10 w-full items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 text-left text-sm text-gray-900 outline-none focus-visible:shadow-focus data-[state=open]:shadow-focus">
            <span className="min-w-0 flex-1 truncate" title={current?.label}>{current?.label ?? placeholder}</span>
            <img src="/payroll-v3/chevron-down.svg" width={20} height={20} alt="" className={cx('shrink-0 transition-transform', open && 'rotate-180')} />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-(--radix-popover-trigger-width) p-0">
          <Command>
            {options.length > 5 && <CommandInput placeholder="Search" />}
            <CommandList className="p-1">
              <CommandEmpty>No results</CommandEmpty>
              {options.map((o) => (
                <CommandItem key={o.value} value={`${o.label} ${o.value}`} data-checked={o.value === value} className="py-2" onSelect={() => { onChange(o.value === value ? '' : o.value); setOpen(false) }}>
                  <span className="min-w-0 truncate" title={o.label}>{o.label}</span>
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}
