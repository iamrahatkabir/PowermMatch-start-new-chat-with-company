'use client'
// The look every item in the conversation shares (owner's reference, 23.12.2026): the sender's photo outside the bubble at
// the bottom (MessageRow), and a small line with the channel and time inside the bubble (MessageMeta).
import { createContext, useContext, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'

/** sides = ours on the right, theirs on the left (version A). left = everything on the left (version B) */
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
  /** Channel icon and name (Chat, SMS, Email, Note). Leave out when the card's title already says it (calls) */
  icon?: LucideIcon
  label?: string
  time?: string
  className?: string
  /** After the time, e.g. the note type */
  children?: ReactNode
}

/** "Chat • 24 Mar 09:12". No sender name and no "Sent" (owner): the photo tells who wrote */
export function MessageMeta({ out, icon: Icon, label, time, className, children }: MetaProps) {
  const right = useOnRight(out)
  return (
    <div className={cx('mt-1.5 flex items-center gap-1.5 text-xs leading-[18px]', right && 'justify-end', out ? 'text-gray-600' : 'text-gray-500', className)}>
      {Icon && <Icon size={13} className="shrink-0" aria-hidden="true" />}
      <span className="shrink-0 whitespace-nowrap">{[label, time].filter(Boolean).join(' • ')}</span>
      {children}
    </div>
  )
}
