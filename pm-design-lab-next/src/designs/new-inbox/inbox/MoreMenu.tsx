'use client'
// 3-dot menu in the conversation header (Figma 13050:53639): Mark as follow up · Block contract.
import { Ban, Ellipsis, Star } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'

type Props = {
  /** Marked as follow up: filled yellow star, and the item removes the mark */
  followUp?: boolean
  onFollowUpChange: (followUp: boolean) => void
  /** Not in the Figma yet what happens after this; without it the menu only closes */
  onBlock?: () => void
}

const item = 'mx-1.5 my-px gap-2 rounded-md px-2.5 py-[9px] text-sm leading-5'

export function MoreMenu({ followUp, onFollowUpChange, onBlock }: Props) {
  const menuFocus = useMenuFocus()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="More"
        title="More"
        className="flex size-8 items-center justify-center rounded-lg outline-none hover:bg-gray-50 focus-visible:shadow-focus data-[state=open]:bg-gray-50"
      >
        <Ellipsis size={18} />
      </DropdownMenuTrigger>
      <DropdownMenuContent {...menuFocus} align="end" sideOffset={2} className="w-48 rounded-xl border border-gray-200 px-0 py-1 shadow-lg ring-0">
        <DropdownMenuItem className={cx(item, 'text-gray-900 focus:bg-gray-50')} onSelect={() => onFollowUpChange(!followUp)}>
          <Star size={16} className={followUp ? 'fill-warning-500 text-warning-500!' : undefined} />
          {followUp ? 'Remove follow up' : 'Mark as follow up'}
        </DropdownMenuItem>
        <DropdownMenuSeparator className="m-0 bg-gray-200" />
        <DropdownMenuItem variant="destructive" className={cx(item, 'data-[variant=destructive]:focus:bg-error-50')} onSelect={() => onBlock?.()}>
          <Ban size={16} />Block contract
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
