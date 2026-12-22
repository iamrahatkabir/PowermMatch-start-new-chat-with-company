'use client'
// Top left of the input field: shows the current channel (icon, name, arrow) and opens a menu to switch between them.
import { Check, ChevronDown, type LucideIcon } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMenuFocus } from '@/lib/useMenuFocus'

export type Channel = { key: string; label: string; icon: LucideIcon }

type Props = {
  channels: Channel[]
  value: string
  onChange: (key: string) => void
  /** Shown but can't be switched (e.g. while editing a note) */
  disabled?: boolean
}

export function ChannelPicker({ channels, value, onChange, disabled }: Props) {
  const current = channels.find((c) => c.key === value) ?? channels[0]
  const menuFocus = useMenuFocus()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={disabled}
        aria-label={`Send as ${current.label}`}
        className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-sm font-semibold text-gray-900 outline-none hover:bg-gray-900/5 focus-visible:shadow-focus data-[state=open]:bg-gray-900/5"
      >
        <current.icon size={16} />{current.label}<ChevronDown size={16} />
      </DropdownMenuTrigger>
      <DropdownMenuContent {...menuFocus} side="top" className="w-44">
        {channels.map((c) => (
          <DropdownMenuItem key={c.key} className="gap-2 px-2 py-2 text-gray-900" onSelect={() => onChange(c.key)}>
            <c.icon size={16} className="text-gray-600" />{c.label}
            {c.key === value && <Check size={16} className="ml-auto text-gray-600" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
