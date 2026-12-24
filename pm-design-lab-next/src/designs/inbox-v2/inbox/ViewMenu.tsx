'use client'
// Title of the chat list and its dropdown: pick which conversations to show. Looks like the live product (owner's screenshot):
// a plain list with a check on the chosen one, no counts, groups or highlight.
import { ChevronDown } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMenuFocus } from '@/lib/useMenuFocus'
import { VIEWS, viewOf, type ViewKey } from './conversationViews'

type Props = {
  value: ViewKey
  onChange: (view: ViewKey) => void
}

export function ViewMenu({ value, onChange }: Props) {
  const menuFocus = useMenuFocus()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex min-w-0 items-center gap-1.5 rounded-lg text-base font-semibold text-gray-900 outline-none focus-visible:shadow-focus">
        <span className="truncate">{viewOf(value).label}</span>
        <ChevronDown size={18} className="shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent {...menuFocus} align="start" sideOffset={8} className="w-[224px] rounded-xl border border-gray-200 p-1 shadow-lg ring-0">
        <DropdownMenuRadioGroup value={value} onValueChange={(v) => onChange(v as ViewKey)}>
          {VIEWS.map((v) => (
            <DropdownMenuRadioItem
              key={v.key}
              value={v.key}
              className="rounded-lg py-2.5 pl-3 pr-9 text-sm font-medium leading-5 text-gray-900 focus:bg-gray-50 [&_[data-slot=dropdown-menu-radio-item-indicator]]:right-3 [&_svg]:text-gray-500!"
            >
              <span className="truncate">{v.label}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
