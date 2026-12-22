// Chat list row = the newest item in the conversation: email → its subject, chat / SMS / note → its text, calls → their name.
import type { Conversation, ThreadItem } from '@/mock'

export type RowPreview = Pick<Conversation, 'channel' | 'preview'>

/** Channel (icon) and text of the newest item, or null when there is none (the row keeps its own text). System lines don't count. */
export function latestMessage(thread: ThreadItem[] = []): RowPreview | null {
  const m = thread.findLast((x) => x.type !== 'system')
  if (!m) return null
  if (m.type === 'message') {
    const names = [...(m.mentions ?? []), ...(m.tags ?? []).map((t) => t.name)]
    const text = names.reduce((t, n) => t.replaceAll(`@${n}`, n), m.text ?? '') // notes show names without the @
    return { channel: m.channel ?? 'chat', preview: m.subject || text }
  }
  const label = m.title ?? m.text ?? ''
  if (m.type === 'voicemail') return { channel: 'voicemail', preview: label || 'Voicemail' }
  if (m.type === 'missed') return { channel: 'missed', preview: label || 'Missed call' }
  return { channel: 'call', preview: label || 'Call' }
}
