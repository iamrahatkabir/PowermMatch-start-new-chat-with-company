'use client'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'
import type { Recruiter } from './types'

type Props = { recruiters: Recruiter[]; value: string | null; onChange: (id: string | null) => void }

const MAX = 5
const circle = 'relative -ml-1 flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full first:ml-0 outline-none focus-visible:shadow-focus after:absolute after:inset-0 after:rounded-full'
const ring = (on: boolean) => (on ? 'z-10 after:border-4 after:border-brand' : 'after:border-[1.5px] after:border-white')

/** Whose contracts to show. Clicking the chosen one again shows everyone's. */
export function RecruiterFilter({ recruiters, value, onChange }: Props) {
  const menuFocus = useMenuFocus()
  const rest = recruiters.slice(MAX)
  const pick = (id: string) => onChange(id === value ? null : id)
  return (
    <div role="group" aria-label="Recruiter" className="flex items-center">
      {recruiters.slice(0, MAX).map((r) => (
        <button key={r.id} type="button" title={r.name} aria-label={r.name} aria-pressed={r.id === value} className={cx(circle, ring(r.id === value))} onClick={() => pick(r.id)}>
          <img src={r.photo} alt="" className="size-full bg-gray-200 object-cover" />
        </button>
      ))}
      {rest.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="More recruiters" className={cx(circle, ring(rest.some((r) => r.id === value)), 'bg-gray-100 text-xs font-medium text-gray-600')}>+{rest.length}</DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60 border border-gray-200 p-1.5 shadow-lg ring-0" {...menuFocus}>
            {rest.map((r) => (
              <DropdownMenuItem key={r.id} className={cx('gap-2 py-2 text-gray-900', r.id === value && 'bg-gray-100')} onSelect={() => pick(r.id)}>
                <img src={r.photo} alt="" className="size-6 shrink-0 rounded-full object-cover" /><span className="truncate">{r.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}
