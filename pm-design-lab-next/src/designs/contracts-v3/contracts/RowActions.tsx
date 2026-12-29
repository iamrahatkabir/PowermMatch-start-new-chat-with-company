'use client'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cx } from '@/lib/cx'
import type { Contract, ContractActions } from './types'

const Icon = ({ name }: { name: string }) => <img src={`/contracts-v3/${name}.svg`} width={20} height={20} alt="" />

/** Outlined dots (owner: stroke icons only, the Figma's are filled) */
function DotsIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5" aria-hidden>
      {[5, 12, 19].map((y) => <circle key={y} cx={12} cy={y} r={2} />)}
    </svg>
  )
}

/** The status' own button and three dots; the dots swap both for copy link, view, edit and delete. Fills a `relative` cell. */
export function RowActions({ contract: c, onRemind, onFillDetails, onSendSigned, onCopyLink, onView, onEdit, onDelete }: { contract: Contract } & ContractActions) {
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const dots = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector('button')?.focus({ preventScroll: true })
    const outside = (e: PointerEvent) => { if (!panel.current?.contains(e.target as Node)) setOpen(false) }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      requestAnimationFrame(() => dots.current?.focus())
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [open])

  if (open) {
    const actions = [
      ['link', 'Copy Link', onCopyLink],
      ['eye', 'View', onView],
      ['edit', 'Edit', onEdit],
      ['trash', 'Delete', onDelete],
    ] as const
    return (
      <div ref={panel} role="group" aria-label={`Actions for contract ${c.number}`} className="absolute inset-y-0 right-0 flex items-center gap-1 pr-3 @min-[1250px]:pr-4">
        {actions.map(([icon, label, action]) => (
          <Button key={icon} variant="ghost" size="icon-lg" title={label} aria-label={`${label}, contract ${c.number}`} className="hover:bg-gray-100" onClick={() => { setOpen(false); action?.(c.id) }}><Icon name={icon} /></Button>
        ))}
      </div>
    )
  }

  const main = {
    'not-signed': { icon: 'bell', label: 'Send Reminder', tone: 'bg-gray-100 hover:bg-gray-200', run: onRemind },
    'missing-details': { icon: 'edit', label: 'Fill In Details', tone: 'bg-brand hover:bg-brand-dark', run: onFillDetails },
    signed: c.sentToCandidate
      ? { icon: 'send-done', label: 'Sent to Candidate, Send Again', tone: 'bg-success-50 hover:bg-success-200', run: onSendSigned }
      : { icon: 'send', label: 'Send Signed Contract', tone: 'bg-gray-100 hover:bg-gray-200', run: onSendSigned },
    withdrawn: null,
  }[c.status]

  return (
    <div className="flex items-center justify-end gap-2">
      {main && <Button variant="ghost" size="icon" title={main.label} aria-label={`${main.label}, contract ${c.number}`} className={cx('size-10', main.tone)} onClick={() => main.run?.(c.id)}><Icon name={main.icon} /></Button>}
      <Button ref={dots} variant="ghost" size="icon" title="More" aria-label={`More actions for contract ${c.number}`} aria-expanded={false} className="size-10 text-gray-600 hover:bg-gray-100" onClick={() => setOpen(true)}><DotsIcon /></Button>
    </div>
  )
}
