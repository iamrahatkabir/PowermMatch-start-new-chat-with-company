// Which chat / SMS messages belong together: same sender, same channel, right after each other within 5 minutes.
// A group sits close together and shows the photo and the "Sent • time" line only on its last message.
import type { ThreadItem } from '@/mock'

export type GroupPlace = { joinsPrev: boolean; joinsNext: boolean }

const MAX_MINUTES = 5

export const isChat = (m?: ThreadItem): m is ThreadItem => !!m && m.type === 'message' && !m.subject && m.channel !== 'note'

/** '22 Mar 11:05' → { day: '22 Mar', minutes: 665 }; null for 'Now' and other texts */
function parse(time = '') {
  const t = /^(.*\S)\s+(\d{1,2}):(\d{2})$/.exec(time)
  return t && { day: t[1], minutes: Number(t[2]) * 60 + Number(t[3]) }
}

function closeInTime(a?: string, b?: string): boolean {
  if (a === b) return true
  const [x, y] = [parse(a), parse(b)]
  return !!x && !!y && x.day === y.day && Math.abs(y.minutes - x.minutes) <= MAX_MINUTES
}

const together = (a?: ThreadItem, b?: ThreadItem) =>
  isChat(a) && isChat(b) && a.dir === b.dir && a.author === b.author && a.channel === b.channel && closeInTime(a.time, b.time)

/** Place of the i-th item in the shown list */
export const groupPlace = (items: ThreadItem[], i: number): GroupPlace => ({
  joinsPrev: together(items[i - 1], items[i]),
  joinsNext: together(items[i], items[i + 1]),
})
