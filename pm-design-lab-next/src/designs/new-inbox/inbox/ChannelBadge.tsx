'use client'
// Under a message: which channel it came from, icon + name (Chat, SMS, Email, Note).
// Two looks, set once for the whole design with ChannelStyleContext: 'badge' (version A, gray badge) or 'plain' (version B, only icon and text).
import { createContext, useContext } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'

export type ChannelStyle = 'badge' | 'plain'
export const ChannelStyleContext = createContext<ChannelStyle>('badge')

export function ChannelBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  const badge = useContext(ChannelStyleContext) === 'badge'
  return (
    <span className={cx('flex shrink-0 items-center gap-1 whitespace-nowrap', badge && 'rounded-md bg-gray-100 px-1.5 py-0.5 text-[11px] leading-4 text-gray-600')}>
      <Icon size={badge ? 12 : 13} className="shrink-0" />{label}
      {!badge && <span className="ml-0.5">•</span>}
    </span>
  )
}
