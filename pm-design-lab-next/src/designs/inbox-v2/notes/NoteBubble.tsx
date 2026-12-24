'use client'
// An internal note in the conversation: light yellow bubble on the right, @mentions in blue, text cut to 2 lines + "See more",
// edit + delete icons on hover (left of the bubble; edit turns the bubble into a text box), a Reply link or (when it has replies) a replies row: avatars · "5 replies" · "Last reply 14:31", a line with note icon, time and note type at the bottom, and the author's photo outside on the right (hover: name).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Pencil, Reply, Tag, Trash2 } from 'lucide-react'
import { PmAvatar, PmNoteIcon } from '@/ds'
import type { NoteReply } from '@/mock/inbox-types'
import { cx } from '@/lib/cx'
import { MessageMeta, useOnRight } from '../inbox/MessageRow'
import { EditBox } from './EditBox'
import { ClampedText } from './ClampedText'

type Props = {
  text: string
  /** Names mentioned in the text (written as "@Name"); shown in blue without the @ */
  mentions?: string[]
  author?: string
  authorPhoto?: string
  time?: string
  /** Replies to this note, oldest first. When there are any, the replies row replaces the Reply link. */
  replies?: NoteReply[]
  /** Red "• Unread" after the reply count (you're @mentioned and haven't opened the thread). Clicking it opens the thread, like "N replies". */
  unread?: boolean
  onReply?: () => void
  onOpenReplies?: () => void
  /** Shown as icons on hover when given (pass them only to the note's author). onEdit gets the new text (inline edit). */
  onEdit?: (text: string) => void
  /** When given, the pencil calls this instead of editing inside the bubble (e.g. edit in the composer) */
  onEditClick?: () => void
  onDelete?: () => void
  /** Shown after the time inside the bubble (e.g. the note type tag) */
  meta?: ReactNode
  /** Being edited: the note sits above the edit overlay (z-50), scrolls into view, no hover icons */
  raised?: boolean
  /** Tagged companies / candidates: name → open their profile (their chips become links) */
  links?: Record<string, () => void>
  /** Shown when this note was written on another profile and only tagged here: "Tagged from James Adam · Go to note" */
  origin?: { name: string; onGo: () => void }
  /** Briefly marks the note (after "Go to note") and scrolls it into view */
  highlight?: boolean
  /** Shown inside the bubble at the bottom right, on the replies / Reply row (e.g. the note type badge, version B) */
  corner?: ReactNode
}

export function NoteBubble({ text, mentions = [], author, authorPhoto, time, replies = [], unread, onReply, onOpenReplies, onEdit, onEditClick, onDelete, meta, corner, raised, links, origin, highlight }: Props) {
  const [editing, setEditing] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const right = useOnRight(true) // false = everything left aligned: photo on the left, hover icons on the right
  useEffect(() => { if (raised || highlight) root.current?.scrollIntoView({ block: raised ? 'nearest' : 'center', behavior: 'smooth' }) }, [raised, highlight])
  return (
    <div ref={root} className={cx('group flex max-w-[calc(70%+38px)] flex-col gap-1.5', right ? 'items-end self-end' : 'items-start self-start', editing !== null && 'w-full', raised && 'pointer-events-none relative z-50')}>
      {origin && (
        <div className={cx('flex max-w-[calc(100%-38px)] items-center gap-1.5 text-xs text-gray-500', right ? 'mr-[38px]' : 'ml-[38px]')}>
          <Tag size={12} className="shrink-0" />
          <span className="min-w-0 truncate">Tagged from {origin.name}</span>
          <button type="button" className="flex shrink-0 items-center gap-0.5 whitespace-nowrap font-medium text-info-500 hover:text-info-700" onClick={origin.onGo}>
            Go to note<ArrowUpRight size={12} />
          </button>
        </div>
      )}
      <div className={cx('flex w-full items-end justify-end gap-2.5', !right && 'flex-row-reverse')}>
      <div className={cx('flex min-w-0 flex-1 items-center justify-end gap-2', !right && 'flex-row-reverse')}>
        {editing === null && !raised && (onEdit || onEditClick || onDelete) && (
          <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
            {(onEdit || onEditClick) && (
              <button type="button" className="flex size-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700" title="Edit note" onClick={() => (onEditClick ? onEditClick() : setEditing(text))}>
                <Pencil size={15} />
              </button>
            )}
            {onDelete && (
              <button type="button" className="flex size-7 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-error-500" title="Delete note" onClick={onDelete}>
                <Trash2 size={15} />
              </button>
            )}
          </div>
        )}
      <div className={cx('min-w-0 rounded-2xl bg-brand-bg px-4 py-3 text-sm leading-6 text-gray-900 transition-shadow duration-500', editing !== null && 'w-full', highlight && 'shadow-[0_0_0_2px_var(--color-gray-400)]')}>
        {editing !== null ? (
          <EditBox initial={editing} onCancel={() => setEditing(null)} onSave={(t) => { onEdit?.(t); setEditing(null) }} />
        ) : (
        // Two lines, then "See more"
        <ClampedText text={text} mentions={mentions} links={links} className="whitespace-pre-line [overflow-wrap:anywhere]" />
        )}
        {editing === null && (replies.length > 0 || onReply || corner) && (
          // Bottom row: replies row or Reply link on the left, corner (type badge) on the right; the badge never wraps
          <div className="mt-2 flex items-end gap-3">
            <div className="min-w-0 flex-1">
              {replies.length > 0 ? (
                <RepliesRow replies={replies} unread={unread} onOpen={onOpenReplies} />
              ) : onReply && (
                <button type="button" className="flex items-center gap-1 text-[13px] text-info-500 hover:text-info-700" onClick={onReply}>
                  <Reply size={14} />Reply
                </button>
              )}
            </div>
            {corner && <div className="ml-auto shrink-0">{corner}</div>}
          </div>
        )}
        {editing === null && <MessageMeta out icon={PmNoteIcon} label="Note" sender={author} time={time}>{meta && <span className="ml-0.5 shrink-0">{meta}</span>}</MessageMeta>}
      </div>
      </div>
      <span className="flex shrink-0" title={author}><PmAvatar name={author} src={authorPhoto} size={28} /></span>
      </div>
    </div>
  )
}

// Up to 2 repliers' photos (different people), "+N" for the rest of the replies, count, red "• Unread" (clickable) and last reply time
function RepliesRow({ replies, unread, onOpen }: { replies: NoteReply[]; unread?: boolean; onOpen?: () => void }) {
  const shown = replies.filter((r, i) => replies.findIndex((x) => x.author === r.author) === i).slice(0, 2)
  const more = replies.length - shown.length
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-nowrap">
      <div className="flex items-center gap-1">
        {shown.map((r) => <PmAvatar key={r.id} name={r.author} src={r.authorPhoto} size={20} />)}
        {more > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full border border-gray-200 bg-white text-[10px] font-medium text-gray-700">+{more}</span>
        )}
      </div>
      {/* One button: "5 replies • Unread" (both parts darken together on hover) */}
      <button type="button" className="group/replies flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium" onClick={onOpen}>
        <span className="text-info-500 group-hover/replies:text-info-700">{replies.length} {replies.length === 1 ? 'reply' : 'replies'}</span>
        {unread && <span className="text-error-500 group-hover/replies:text-error-700">• Unread</span>}
      </button>
      <span className="text-[13px] text-gray-500">Last reply {replies[replies.length - 1].time.slice(-5)}</span>
    </div>
  )
}
