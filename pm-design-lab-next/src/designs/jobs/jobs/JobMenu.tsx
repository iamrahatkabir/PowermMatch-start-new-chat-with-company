'use client'
import { CirclePause, CirclePlay, EllipsisVertical, Eye, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMenuFocus } from '@/lib/useMenuFocus'
import type { JobActions, JobRow } from './types'

const item = 'gap-2 py-2.5 pl-2.5 text-gray-900'
const icon = { strokeWidth: 1.5, className: 'size-4 text-gray-600' }

/** Three dots at the end of a row */
export function JobMenu({ job, onView, onEdit, onStatusChange }: { job: JobRow } & JobActions) {
  const menuFocus = useMenuFocus()
  const open = job.status === 'lookingFor'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" title="More" aria-label={`More actions for ${job.title}`} className="size-9 text-gray-600 hover:bg-gray-100"><EllipsisVertical size={20} strokeWidth={1.5} className="size-5" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 border border-gray-200 px-1.5 py-1 shadow-lg ring-0" {...menuFocus}>
        <DropdownMenuItem className={item} onSelect={() => onView?.(job.id)}><Eye {...icon} />View Job</DropdownMenuItem>
        <DropdownMenuItem className={item} onSelect={() => onEdit?.(job.id)}><Pencil {...icon} />Edit Job</DropdownMenuItem>
        <DropdownMenuItem className={item} onSelect={() => onStatusChange?.(job.id, open ? 'notLooking' : 'lookingFor')}>
          {open ? <CirclePause {...icon} /> : <CirclePlay {...icon} />}{open ? 'Set as Not Looking' : 'Set as Looking For'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
