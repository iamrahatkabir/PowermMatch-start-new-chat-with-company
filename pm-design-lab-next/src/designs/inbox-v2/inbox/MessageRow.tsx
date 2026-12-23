// The look every item in the conversation shares (owner's reference, 23.12.2026): the sender's photo outside the bubble at
// the bottom (MessageRow), and a small line with the channel icon and time inside the bubble (MessageMeta).
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'

/** Bubble colour: ours blue, theirs gray (notes are yellow) */
export const bubbleColor = (out: boolean) => (out ? 'bg-info-200/35' : 'bg-gray-50')

type RowProps = {
  /** Ours: on the right, photo on the right */
  out: boolean
  /** The sender's photo or logo, 28px; leave out to keep its space empty (not the last message of a group) */
  avatar?: ReactNode
  className?: string
  children: ReactNode
}

export function MessageRow({ out, avatar, className, children }: RowProps) {
  return (
    <div className={cx('flex max-w-full items-end gap-2.5', out ? 'flex-row-reverse self-end' : 'self-start', className)}>
      <div className="w-7 shrink-0">{avatar}</div>
      {children}
    </div>
  )
}

type MetaProps = {
  out: boolean
  /** Channel icon; its name shows on hover. Leave out when the card already shows it (calls) */
  icon?: LucideIcon
  label?: string
  /** Name before the time (company conversations have several contacts) */
  author?: string
  /** "Sent" before the time (chat, SMS, email) */
  sent?: boolean
  time?: string
  className?: string
  /** After the time, e.g. the note type */
  children?: ReactNode
}

export function MessageMeta({ out, icon: Icon, label, author, sent, time, className, children }: MetaProps) {
  return (
    <div className={cx('mt-1.5 flex items-center gap-1.5 text-xs leading-[18px]', out ? 'justify-end text-gray-600' : 'text-gray-500', className)}>
      {Icon && <span className="flex shrink-0" role="img" aria-label={label} title={label}><Icon size={13} /></span>}
      {author && <><span className="min-w-0 truncate">{author}</span><span>•</span></>}
      <span className="shrink-0 whitespace-nowrap">{sent && 'Sent • '}{time}</span>
      {children}
    </div>
  )
}
