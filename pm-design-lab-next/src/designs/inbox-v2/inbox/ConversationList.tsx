'use client'
// Inbox V2's own copy of inbox/parts/ConversationList, with a working dropdown (ViewMenu).
import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpNarrowWide, Building2, Mail, MessageCircle, MessageSquareText, Phone, PhoneMissed, Plus, Star, User, UserPlus, Voicemail } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PmNoteIcon } from '@/ds'
import { agents, CONVERSATION_KIND } from '@/mock'
import type { Conversation } from '@/mock'
import { cx } from '@/lib/cx'
import { companyById, useInbox } from '@/designs/inbox/parts/useInbox'
import { EntityAvatar } from '@/designs/inbox/start-chat/ui/EntityAvatar'
import { ViewMenu } from './ViewMenu'
import { inView, viewOf, type ViewKey } from './conversationViews'

const me = agents.find((a) => a.id === 'ls')!

const kindIcon: Record<string, LucideIcon> = { candidate: User, applicant: UserPlus, company: Building2 }
const channelIcon: Record<string, LucideIcon> = { call: Phone, missed: PhoneMissed, email: Mail, chat: MessageCircle, sms: MessageSquareText, voicemail: Voicemail, note: PmNoteIcon }

// menu = the "Start new conversation" menu (node), shown while state.menuOpen
// rowPreview = optional: icon + text for a row (e.g. the newest message); null keeps the conversation's own channel and preview
export function ConversationList({ menu, rowPreview }: { menu?: ReactNode; rowPreview?: (c: Conversation) => Pick<Conversation, 'channel' | 'preview'> | null }) {
  const { state, select, update } = useInbox()
  const [view, setView] = useState<ViewKey>('all')
  // The chat you opened from this view stays in it until you open another one, also when it no longer fits (e.g. now read)
  const [keptId, setKeptId] = useState<string | null>(null)
  const shown = state.conversations.filter((c) => inView(view, c, me.id) || c.id === keptId)
  const changeView = (v: ViewKey) => { setView(v); setKeptId(null) }

  // A chat opened from somewhere else (new conversation, Go to note) that isn't in this view: show all
  const selectedShown = shown.some((c) => c.id === state.selectedId)
  useEffect(() => { if (!selectedShown) changeView('all') }, [state.selectedId]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && update((s) => { s.menuOpen = false })
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [update])

  return (
    <section className="relative flex w-80 shrink-0 flex-col border-r border-gray-200">
      <div className="flex h-16 shrink-0 items-center gap-0.5 border-b border-gray-200 pl-4 pr-2.5">
        <ViewMenu value={view} onChange={changeView} />
        <button type="button" className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-50" title="Sort"><ArrowUpNarrowWide size={18} /></button>
        <button
          type="button"
          className={cx('flex size-8 shrink-0 items-center justify-center rounded-lg text-gray-700', state.menuOpen ? 'bg-gray-100' : 'hover:bg-gray-50')}
          title="Start new conversation"
          onClick={() => update((s) => { s.menuOpen = !s.menuOpen })}
        >
          <Plus size={18} />
        </button>
      </div>

      {state.menuOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => update((s) => { s.menuOpen = false })} />
          {menu}
        </>
      )}

      {!shown.length && (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center text-sm text-gray-500">
          <p>{viewOf(view).empty}</p>
          {view !== 'all' && <button type="button" className="font-medium text-gray-900 underline underline-offset-2" onClick={() => changeView('all')}>Show all conversations</button>}
        </div>
      )}
      <ul className={cx('overflow-y-auto', shown.length > 0 && 'flex-1')}>
        {shown.map((c) => {
          const KindIcon = kindIcon[c.kind]
          const { channel, preview } = rowPreview?.(c) ?? c
          const ChannelIcon = channelIcon[channel]
          return (
            <li
              key={c.id}
              className={cx('flex cursor-pointer gap-3 px-4 py-3.5', c.id === state.selectedId ? 'bg-gray-50' : 'hover:bg-gray-25')}
              onClick={() => { setKeptId(c.id); select(c.id) }}
            >
              <EntityAvatar
                type={c.kind === 'company' ? 'company' : 'person'}
                name={c.name}
                photo={c.photo}
                logo={companyById(c.companyId)?.logo}
                className={c.state && 'ring-3 ring-success-200'}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className={cx('truncate text-sm text-gray-900', c.unread && 'font-semibold')}>{c.name}</span>
                  {CONVERSATION_KIND[c.kind as keyof typeof CONVERSATION_KIND] && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-gray-200 px-1.5 text-[11px] leading-[18px] text-gray-600">
                      <KindIcon size={11} />{CONVERSATION_KIND[c.kind as keyof typeof CONVERSATION_KIND].label}
                    </span>
                  )}
                  <span className={cx('ml-auto shrink-0 text-xs', c.state === 'waiting' ? 'font-medium text-warning-500' : 'text-gray-500')}>
                    {c.state === 'waiting' ? 'Waiting…' : c.time}
                  </span>
                </span>
                <span className={cx('mt-1 flex items-center gap-1.5 text-[13px]', c.callback ? 'text-error-700' : 'text-gray-600')}>
                  {ChannelIcon && <ChannelIcon size={14} className={cx('shrink-0', channel === 'missed' && 'text-error-500')} />}
                  <span className="truncate">{c.callback ? 'Missed call • Callback requested' : preview}</span>
                  {c.starred && <Star size={14} className="ml-auto shrink-0 fill-warning-500 text-warning-500" />}
                  {!!c.unread && <span className={cx('shrink-0 rounded-full bg-error-50 px-1.5 text-xs font-medium leading-5 text-error-500', !c.starred && 'ml-auto')}>{c.unread}</span>}
                </span>
                {c.state && (
                  <button
                    type="button"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-success-200 bg-success-50 px-2.5 py-1 text-xs font-semibold text-success-700 hover:bg-success-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Phone size={13} />Pick up
                  </button>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
