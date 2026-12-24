'use client'
// One chat or SMS message in the conversation. Outgoing = blue on the right with "Sent", incoming = gray on the left.
// Messages in a row from the same sender form a group: close together, photo and time only on the last one.
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'
import { href, linkify } from '@/designs/inbox/email/simple/compose'
import { MessageMeta, MessageRow, bubbleColor, useOnRight } from './MessageRow'

type Props = {
  text?: string
  dir?: 'in' | 'out'
  /** Channel icon (chat or SMS), same as in the input tabs; its name shows on hover */
  icon: LucideIcon
  channelLabel: string
  time?: string
  /** Name before the time: only in company conversations, which can have several contacts */
  author?: string
  /** Who sent it (shown when everything is left aligned) */
  sender?: string
  /** The sender's photo or logo, 28px */
  avatar: ReactNode
  /** Same sender as the message above / below */
  joinsPrev?: boolean
  joinsNext?: boolean
}

export function MessageBubble({ text = '', dir = 'in', icon, channelLabel, time, author, sender, avatar, joinsPrev, joinsNext }: Props) {
  const out = dir === 'out'
  const right = useOnRight(out)
  return (
    // The conversation has a 24px gap; inside a group it becomes 6px
    <MessageRow out={out} avatar={!joinsNext && avatar} className={cx(joinsPrev && '-mt-[18px]')}>
      <div
        className={cx(
          'min-w-0 max-w-[460px] rounded-2xl px-4 py-3 text-sm text-gray-900',
          bubbleColor(out),
          joinsPrev && (right ? 'rounded-tr-none' : 'rounded-tl-none'),
          joinsNext && (right ? 'rounded-br-none' : 'rounded-bl-none'),
        )}
      >
        <p className="whitespace-pre-line [overflow-wrap:anywhere]">
          {linkify(text).map((p, i) => (p.link
            ? <a key={i} href={href(p.t)} target="_blank" rel="noopener" className="underline underline-offset-2">{p.t}</a>
            : p.t))}
        </p>
        {!joinsNext && <MessageMeta out={out} icon={icon} label={channelLabel} author={author} sender={sender} sent={out} time={time} />}
      </div>
    </MessageRow>
  )
}
