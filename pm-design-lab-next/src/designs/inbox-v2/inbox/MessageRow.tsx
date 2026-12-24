'use client'
// The look every item in the conversation shares (owner's reference, 23.12.2026): the sender's photo outside the bubble at
// the bottom (MessageRow), and a small line with the channel icon and time inside the bubble (MessageMeta).
import { createContext, useContext, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'

/** sides = ours on the right, theirs on the left (version A). left = everything on the left, with the sender's name (version B) */
export type MessageAlign = 'sides' | 'left'
export const MessageAlignContext = createContext<MessageAlign>('sides')
/** True when this message sits on the right */
export const useOnRight = (out: boolean) => useContext(MessageAlignContext) === 'sides' && out

/** Bubble colour: ours blue, theirs gray (notes are yellow) */
export const bubbleColor = (out: boolean) => (out ? 'bg-info-200/35' : 'bg-gray-50')

type RowProps = {
  /** Ours: on the right with the photo on the right, unless everything is left aligned */
  out: boolean
  /** The sender's photo or logo, 28px; leave out to keep its space empty (not the last message of a group) */
  avatar?: ReactNode
  className?: string
  children: ReactNode
}

export function MessageRow({ out, avatar, className, children }: RowProps) {
  const right = useOnRight(out)
  return (
    <div className={cx('flex max-w-full items-end gap-2.5', right ? 'flex-row-reverse self-end' : 'self-start', className)}>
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
  /** Who sent it: shown only when everything is left aligned, where the side no longer tells */
  sender?: string
  /** "Sent" before the time (chat, SMS, email) */
  sent?: boolean
  time?: string
  className?: string
  /** After the time, e.g. the note type */
  children?: ReactNode
}

export function MessageMeta({ out, icon: Icon, label, author, sender, sent, time, className, children }: MetaProps) {
  const align = useContext(MessageAlignContext)
  const right = align === 'sides' && out
  const name = author ?? (align === 'left' ? sender : undefined)
  return (
    <div className={cx('mt-1.5 flex items-center gap-1.5 text-xs leading-[18px]', right && 'justify-end', out ? 'text-gray-600' : 'text-gray-500', className)}>
      {Icon && <span className="flex shrink-0" role="img" aria-label={label} title={label}><Icon size={13} /></span>}
      {name && <span className="-mr-0.5 min-w-0 truncate" title={name}>{name}</span>}
      <span className="shrink-0 whitespace-nowrap">{name && '• '}{sent && 'Sent • '}{time}</span>
      {children}
    </div>
  )
}
