'use client'
// Phone number with its country code in one field: a flag + code picker on the left (shadcn Popover + Command, searchable),
// the number on the right. Controlled: country + phone in, onCountryChange / onPhoneChange out.
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AU, CA, DE, DK, GB, IE, NO, SE, US } from 'country-flag-icons/react/3x2'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { cx } from '@/lib/cx'
import { COUNTRIES, countryByCode, type CountryCode } from './applyForm'
import { onest, SITE_FONT_STYLE } from './siteFont'

type Props = {
  id: string
  country: CountryCode
  phone: string
  onCountryChange: (country: CountryCode) => void
  onPhoneChange: (phone: string) => void
  invalid?: boolean
  describedBy?: string
}

/** Only the flags of our markets are loaded (one per COUNTRIES entry) */
const FLAGS = { AU, CA, DE, DK, GB, IE, NO, SE, US } satisfies Record<CountryCode, unknown>

export function Flag({ code, className }: { code: CountryCode; className?: string }) {
  const Svg = FLAGS[code]
  return <Svg aria-hidden className={cx('h-3.5 w-5 shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(16,24,40,0.12)]', className)} />
}

export function PhoneField({ id, country, phone, onCountryChange, onPhoneChange, invalid, describedBy }: Props) {
  const [open, setOpen] = useState(false)
  const current = countryByCode(country)
  return (
    <div className={cx(
      'flex h-11 w-full min-w-0 items-stretch rounded-lg border bg-white shadow-xs transition-colors focus-within:shadow-focus',
      invalid ? 'border-error-500' : 'border-gray-300 focus-within:border-gray-400',
    )}>
      {/* modal: the list gets its own scroll lock, so the wheel scrolls the list (not the page or the pop-up) */}
      <Popover modal open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button type="button" aria-label={`Country code: ${current.name} ${current.dial}`} aria-expanded={open}
            className="flex shrink-0 items-center gap-1.5 rounded-l-lg border-r border-gray-200 pl-3 pr-2 text-base text-gray-900 outline-none hover:bg-gray-50 focus-visible:bg-gray-50">
            <Flag code={country} />
            <span className="tabular-nums">{current.dial}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>
        </PopoverTrigger>
        {/* the list renders outside the pop-up, so it sets the site font itself */}
        <PopoverContent data-lenis-prevent align="start" sideOffset={6} style={SITE_FONT_STYLE}
          className={`${onest.variable} w-72 rounded-xl border border-gray-200 bg-white p-0 font-sans text-gray-900 shadow-lg ring-0`}>
          <Command className="rounded-xl bg-white">
            <CommandInput placeholder="Search country" />
            <CommandList className="max-h-64 p-1">
              <CommandEmpty className="py-6 text-center text-sm text-gray-500">No country found</CommandEmpty>
              {COUNTRIES.map((c) => (
                <CommandItem key={c.code} value={`${c.name} ${c.dial}`} data-checked={c.code === country}
                  onSelect={() => { onCountryChange(c.code); setOpen(false); document.getElementById(id)?.focus() }}
                  className="h-10 gap-2.5 rounded-lg px-2.5 text-sm text-gray-700 data-[selected=true]:bg-gray-50 data-[selected=true]:text-gray-900">
                  <Flag code={c.code} />
                  <span className="min-w-0 flex-1 truncate">{c.name}</span>
                  <span className="shrink-0 tabular-nums text-gray-500">{c.dial}</span>
                </CommandItem>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <input id={id} type="tel" autoComplete="tel-national" inputMode="tel" placeholder="12 34 56 78" value={phone}
        onChange={(e) => onPhoneChange(e.target.value)} aria-invalid={invalid} aria-describedby={describedBy}
        className="min-w-0 flex-1 rounded-r-lg bg-transparent px-3 text-base text-gray-900 outline-none placeholder:text-gray-400" />
    </div>
  )
}
