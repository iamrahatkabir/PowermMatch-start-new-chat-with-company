'use client'
// One chat or SMS message in the conversation (Figma: "_Chats", types Chat and SMS). Both look the same;
// the channel badge under the bubble tells them apart. Outgoing = light blue on the right, incoming = gray on the left.
import { Zap, type LucideIcon } from 'lucide-react'
import { PmAvatar } from '@/ds'
import { cx } from '@/lib/cx'
import { ChannelBadge } from './ChannelBadge'
import { href, linkify } from '@/designs/inbox/email/simple/compose'

type Props = {
  text?: string
  dir?: 'in' | 'out'
  /** Channel icon (chat or SMS), same as in the channel dropdown */
  icon: LucideIcon
  channelLabel: string
  time?: string
  /** Outgoing: who sent it. Incoming: leave out, except in company conversations with several contacts */
  author?: string
  authorPhoto?: string
  /** Sent automatically: lightning icon instead of a photo */
  bySystem?: boolean
}

// Bubbles are 320px wide; long messages get the design's max width so they don't become very tall
const LONG_TEXT = 200

export function MessageBubble({ text = '', dir = 'in', icon, channelLabel, time, author, authorPhoto, bySystem }: Props) {
  const out = dir === 'out'
  return (
    <div className={cx('flex max-w-full flex-col gap-1.5', text.length > LONG_TEXT ? 'w-[498px]' : 'w-80', out ? 'items-end self-end' : 'items-start')}>
      <div className={cx('w-full whitespace-pre-line rounded-xl p-3 text-sm text-gray-900 [overflow-wrap:anywhere]', out ? 'rounded-br-[4px] bg-info-25' : 'rounded-bl-[4px] bg-gray-50')}>
        {linkify(text).map((p, i) => (p.link
          ? <a key={i} href={href(p.t)} target="_blank" rel="noopener" className="underline underline-offset-2">{p.t}</a>
          : p.t))}
      </div>
      <div className="flex max-w-full items-center gap-1.5 text-xs text-gray-500">
        <ChannelBadge icon={icon} label={channelLabel} />
        {bySystem ? <Zap size={13} className="shrink-0" /> : author && authorPhoto ? <PmAvatar name={author} src={authorPhoto} size={16} className="shrink-0" /> : null}
        {author && <><span className="min-w-0 truncate">{author}</span><span>•</span></>}
        <span className="shrink-0">{time}</span>
      </div>
    </div>
  )
}
