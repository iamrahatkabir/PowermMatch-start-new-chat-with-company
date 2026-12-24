// The options in the chat list's dropdown (the live product's, plus Archive): which conversations each one shows.
import type { Conversation } from '@/mock'

export type ViewKey = 'mine' | 'all' | 'unassigned' | 'companies' | 'people' | 'guests' | 'unread' | 'disposition' | 'archive'
type View = { key: ViewKey; label: string; empty: string; match: (c: Conversation, meId: string) => boolean }

export const VIEWS: View[] = [
  { key: 'mine', label: 'My conversations', empty: 'No conversations assigned to you', match: (c, me) => c.assigneeId === me },
  { key: 'all', label: 'All conversations', empty: 'No conversations yet', match: () => true },
  { key: 'unassigned', label: 'Unassigned', empty: 'No unassigned conversations', match: (c) => c.assigneeId === null },
  { key: 'companies', label: 'Companies', empty: 'No conversations with companies', match: (c) => c.kind === 'company' },
  { key: 'people', label: 'Employees & candidates', empty: 'No conversations with employees or candidates', match: (c) => c.kind === 'candidate' || c.kind === 'applicant' },
  { key: 'guests', label: 'Guests', empty: 'No conversations with guests', match: (c) => c.kind === 'unknown' },
  { key: 'unread', label: 'Unread', empty: 'No unread conversations', match: (c) => c.unread > 0 },
  { key: 'disposition', label: 'Needs disposition', empty: 'No conversations need disposition', match: (c) => !!c.needsDisposition },
  { key: 'archive', label: 'Archive', empty: 'No archived conversations', match: (c) => !!c.archived },
]

/** Archived conversations are only in Archive, never in the other views */
export const inView = (key: ViewKey, c: Conversation, meId: string) => (key === 'archive' || !c.archived) && viewOf(key).match(c, meId)

export const viewOf = (key: ViewKey): View => VIEWS.find((v) => v.key === key)!
