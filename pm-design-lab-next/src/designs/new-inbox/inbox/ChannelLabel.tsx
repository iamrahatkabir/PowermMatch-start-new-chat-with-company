// Under a message: which channel it came from, icon + name (Chat, SMS, Email, Note), then a dot before the author / time.
import type { LucideIcon } from 'lucide-react'

export function ChannelLabel({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="flex shrink-0 items-center gap-1 whitespace-nowrap">
      <Icon size={13} className="shrink-0" />{label}
      <span className="ml-0.5">•</span>
    </span>
  )
}
