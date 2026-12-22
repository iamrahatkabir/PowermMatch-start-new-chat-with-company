// Logic for the channel filter in a conversation (no React). An empty filter shows everything.
import type { ThreadItem } from '@/mock'

export type FilterKey = 'chat' | 'email' | 'sms' | 'note' | 'call' | 'voicemail'

/** Filter options in menu order. plural is used in the empty state ("No emails or SMS in this conversation"). */
export const FILTERS: { key: FilterKey; label: string; plural: string }[] = [
  { key: 'chat', label: 'Chat', plural: 'chats' },
  { key: 'email', label: 'Email', plural: 'emails' },
  { key: 'sms', label: 'SMS', plural: 'SMS' },
  { key: 'note', label: 'Note', plural: 'notes' },
  { key: 'call', label: 'Calls', plural: 'calls' },
  { key: 'voicemail', label: 'Voicemails', plural: 'voicemails' },
]

/** Which filter an item belongs to. Calls also covers missed calls; system lines belong to none. */
export function filterKeyOf(m: ThreadItem): FilterKey | null {
  if (m.type === 'system') return null
  if (m.type === 'voicemail') return 'voicemail'
  if (m.type !== 'message') return 'call'
  return FILTERS.find((f) => f.key === m.channel)?.key ?? 'chat'
}

/** System lines are hidden while filtering. */
export function matchesFilter(m: ThreadItem, filter: FilterKey[]): boolean {
  if (!filter.length) return true
  const key = filterKeyOf(m)
  return key !== null && filter.includes(key)
}

/** Adds or removes a channel, always in menu order */
export function toggleFilter(filter: FilterKey[], key: FilterKey): FilterKey[] {
  return FILTERS.map((f) => f.key).filter((k) => (k === key ? !filter.includes(k) : filter.includes(k)))
}

/** "No chats, emails or SMS in this conversation" */
export function emptyText(filter: FilterKey[]): string {
  const names = FILTERS.filter((f) => filter.includes(f.key)).map((f) => f.plural)
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names.at(-1)}` : names[0]
  return `No ${list} in this conversation`
}
