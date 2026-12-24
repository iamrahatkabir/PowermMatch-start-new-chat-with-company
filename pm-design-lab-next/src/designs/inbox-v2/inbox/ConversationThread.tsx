'use client'
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { Archive, Check, ChevronDown, Link, Mail, MessageCircle, MessageSquareText, Paperclip, Phone, Reply, X, PhoneMissed, PhoneOutgoing, Send, User, Voicemail, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PmAvatar, PmButton, PmNoteIcon } from '@/ds'
import { agents, candidateProfile } from '@/mock'
import { cx } from '@/lib/cx'
import { newLineShortcut } from '@/lib/newLineShortcut'
import { ActiveFilterBar, ChannelFilter, ClearFilterButton } from './ChannelFilter'
import { emptyText, filterKeyOf, matchesFilter, type FilterKey } from './filterLogic'
import { CallCard } from './CallCard'
import { BlockedComposer } from './BlockedComposer'
import { noteTime } from '../notes/mentions'
import { EmailCard, type EmailCardProps } from './EmailCard'
import { MessageBubble } from './MessageBubble'
import { MessageMeta, MessageRow, bubbleColor } from './MessageRow'
import { groupPlace } from './chatGroups'
import { MoreMenu } from './MoreMenu'
import { useInbox } from '@/designs/inbox/parts/useInbox'
import { EntityAvatar } from '@/designs/inbox/start-chat/ui/EntityAvatar'
import { fakeDownload } from '@/designs/inbox/parts/fakeDownload'
import { groupReplies as groupEmailReplies } from '@/designs/inbox/email/thread/threads'
import type { ThreadItem } from '@/mock'
import type { EmailComposerSlotProps } from '@/designs/inbox/email/types'

export type ConversationThreadProps = {
  emailComponent?: ComponentType<EmailCardProps>
  groupReplies?: boolean
  renderEmailComposer?: (p: EmailComposerSlotProps) => ReactNode
  /** Composer tab open at start (chat · email · sms · note). Default: the conversation's channel. */
  defaultTab?: string
  /** Draws a note (message with channel 'note'). openNoteTab switches the composer to the Note tab. */
  renderNote?: (m: ThreadItem, actions: { openNoteTab: () => void }) => ReactNode
  /** Replaces the Note tab composer. Notes can be saved without being assigned. */
  renderNoteComposer?: (p: { saveNote: (text: string, extra?: Partial<ThreadItem>) => void }) => ReactNode
  /** Replaces the Chat/Email/SMS composer (and the overlay) while the conversation isn't assigned to you. The Note tab stays usable. */
  renderLockedComposer?: (p: { assignToMe: () => void; isEmail: boolean }) => ReactNode
  /** Lifts the whole composer card (tabs + input) above a page overlay (z-50), e.g. while editing a note */
  raiseComposer?: boolean
}

// Email designs can pass their own email component (same props/callbacks as EmailCard).
// groupReplies (emails version A): replies to an email are hidden here; the first email gets `replies`
// and calls onOpenThread, which opens the Thread panel (state.emailThreadId).
const tabs = [
  { key: 'chat', label: 'Chat', icon: MessageCircle },
  { key: 'email', label: 'Email', icon: Mail },
  { key: 'sms', label: 'SMS', icon: MessageSquareText },
  { key: 'note', label: 'Note', icon: PmNoteIcon },
]
const channelIcon: Record<string, LucideIcon> = { chat: MessageCircle, email: Mail, sms: MessageSquareText, call: Phone, missed: Phone, voicemail: Voicemail }
const me = agents.find((a) => a.id === 'ls')!
const sender = { name: me.name, email: 'las@powermatch.dk', phone: '+45 70 20 30 40' }
// Opening a conversation starts at the newest message, with the composer on that conversation's channel
const tabFor: Record<string, string> = { email: 'email', sms: 'sms' }

export function ConversationThread({ emailComponent: EmailComponent = EmailCard, groupReplies, renderEmailComposer, defaultTab, renderNote, renderNoteComposer, renderLockedComposer, raiseComposer }: ConversationThreadProps) {
  const { state, selected, company, currentContact, send, call, assignToMe, update } = useInbox()
  const assignee = selected.assigneeId === null ? null : agents.find((a) => a.id === (selected.assigneeId ?? 'pa'))!
  const thread = state.threads[selected.id]
  const isCompany = selected.kind === 'company'
  const groups = groupReplies ? groupEmailReplies(thread) : null
  // Incoming emails have no author photo in the mock → use the conversation's photo for reply avatars
  const withPhoto = (r: ThreadItem): ThreadItem => ({ ...r, authorPhoto: r.authorPhoto ?? (r.dir === 'in' ? selected.photo : undefined) })
  const threadProps = (m: ThreadItem) => (groups ? { replies: (groups.replies[m.id] ?? []).map(withPhoto) } : {})
  const phone = isCompany ? currentContact?.phone : candidateProfile.phone
  const recipient = (isCompany ? currentContact?.name : selected.name)?.split(' ')[0]

  // Photo next to a message, email or call: our agent, the PowerMatch mark for automatic messages, or the contact. Hover shows the name
  const avatarOf = (m: ThreadItem) => (
    <span className="flex" title={m.bySystem ? 'Sent automatically' : m.author}>
      {m.bySystem ? (
        <span className="flex size-7 items-center justify-center rounded-full border border-gray-200 bg-white"><img src="/brand/logo-symbol.svg" alt="PowerMatch" className="size-4 object-contain" /></span>
      ) : m.dir === 'out' ? (
        <PmAvatar name={m.author} src={m.authorPhoto} size={28} />
      ) : (
        <EntityAvatar type={isCompany ? 'contact' : 'person'} name={m.author ?? selected.name} photo={m.authorPhoto ?? selected.photo} size={28} />
      )}
    </span>
  )

  const [tab, setTab] = useState(() => defaultTab ?? tabFor[selected.channel] ?? 'chat')
  // Channel filter: only these channels are shown (empty = everything)
  const [filter, setFilter] = useState<FilterKey[]>([])
  const visible = thread.filter((m) => !groups?.isReply.has(m.id) && matchesFilter(m, filter))
  // The recording that plays (one at a time)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [subject, setSubject] = useState('')
  const [replyTo, setReplyTo] = useState<ThreadItem | null>(null) // email being replied to
  const textarea = useRef<HTMLTextAreaElement>(null)
  const replySubject = replyTo && `RE: ${replyTo.subject!.replace(/^(re:\s*)+/i, '')}`
  const scroller = useRef<HTMLDivElement>(null)

  const isEmail = tab === 'email'
  // Not assigned + a locked-composer slot: Chat/Email/SMS show it, the Note tab works as normal
  const locked = !selected.assignedToMe && !!renderLockedComposer
  const canSend = draft.trim() && (!isEmail || replyTo || subject.trim())

  // Focus the textarea after the render that opened the reply
  const focusNext = useRef(false)
  useEffect(() => {
    if (!focusNext.current) return
    focusNext.current = false
    textarea.current?.focus()
  })
  function startReply(email: ThreadItem) {
    setReplyTo(email)
    setTab('email')
    focusNext.current = true
  }

  // Email designs can replace the Email tab's composer (renderEmailComposer prop). It gets
  // to / sender / replyTo / lastEmail (newest email in the thread) / disabled and calls sendEmail({ subject, body, attachments }) and cancelReply().
  const lastEmail = thread.findLast((m) => m.subject) ?? null
  const to = {
    name: isCompany ? currentContact?.name : selected.name,
    email: isCompany ? company?.email : selected.email ?? candidateProfile.email,
  }
  function sendEmail({ subject: s, body, attachments = [] }: Parameters<EmailComposerSlotProps['sendEmail']>[0]) {
    send(body, 'email', s, {
      from: `${sender.name} <${sender.email}>`,
      to: `${to.name} <${to.email}>`,
      attachments,
    })
    setReplyTo(null)
  }

  // Prototype: a retried bounced email "sends" for a moment, then goes through
  function retry(m: ThreadItem) {
    update(() => {
      m.failed = undefined
      m.sending = true
    })
    setTimeout(() => update(() => { m.sending = false }), 1200)
  }

  // Blocking (or unblocking) adds a divider to the conversation; the input is replaced while blocked
  function setBlocked(blocked: boolean) {
    setFilter([]) // a channel filter hides dividers
    setReplyTo(null)
    update((s) => {
      selected.blocked = blocked
      if (blocked) { selected.callback = null; selected.state = undefined } // no more callback alert or ringing call
      s.threads[selected.id].push({ id: `block-${Date.now()}`, type: 'system', text: `${me.name} ${blocked ? 'blocked' : 'unblocked'} this chat • ${noteTime()}` })
    })
  }

  function submit() {
    if (!canSend) return
    send(draft.trim(), tab, isEmail ? replySubject ?? subject.trim() : undefined)
    setDraft('')
    setSubject('')
    setReplyTo(null)
  }

  // New message → scroll smoothly to the bottom (not on first render, like a non-immediate watch)
  const lastLength = useRef(thread.length)
  useEffect(() => {
    if (lastLength.current === thread.length) return
    const added = thread.length > lastLength.current ? thread.at(-1) : undefined
    lastLength.current = thread.length
    // Something new in a hidden channel: add that channel to the filter, so it can be seen
    const key = added && filterKeyOf(added)
    if (key) setFilter((f) => (f.length && !f.includes(key) ? [...f, key] : f))
    scroller.current?.scrollTo({ top: scroller.current!.scrollHeight, behavior: 'smooth' })
  }, [thread.length])
  // Filter changed → newest message that matches
  useEffect(() => {
    setPlayingId(null)
    scroller.current?.scrollTo({ top: scroller.current!.scrollHeight })
  }, [filter])
  // Conversation changed (and on mount) → composer on its channel, start at the newest message
  const lastSelectedId = useRef<string | null>(null)
  useEffect(() => {
    if (lastSelectedId.current !== null) {
      setTab(defaultTab ?? tabFor[selected.channel] ?? 'chat')
      setReplyTo(null)
      setFilter([])
      setPlayingId(null)
      lastLength.current = thread.length // another conversation, not a new message
    }
    lastSelectedId.current = selected.id
    scroller.current?.scrollTo({ top: scroller.current!.scrollHeight })
  }, [selected.id]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      {/* Header: company conversations always carry the company's name */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-gray-200 px-5">
        <EntityAvatar type={isCompany ? 'company' : 'person'} name={selected.name} photo={selected.photo} logo={company?.logo} size={36} />
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-gray-900">{selected.name}</div>
          <div className="text-xs text-gray-500">{phone}</div>
        </div>
        <button type="button" className="ml-auto flex items-center gap-2 rounded-lg border border-gray-200 py-1.5 pl-1.5 pr-2.5 text-sm text-gray-900 hover:bg-gray-50">
          {assignee ? (
            <><span className="flex size-6 items-center justify-center rounded-full bg-gray-100 text-[10px] font-semibold text-gray-600">{assignee.initials}</span>{assignee.name}</>
          ) : (
            <><User size={16} className="ml-1 text-gray-400" /><span className="text-gray-400">Unassigned</span></>
          )}
          <ChevronDown size={16} className="text-gray-500" />
        </button>
        <div className="flex items-center gap-1 text-gray-600">
          <ChannelFilter value={filter} onChange={setFilter} />
          {/* Follow up = the yellow star on the conversation's row in the chat list */}
          <MoreMenu followUp={selected.starred} onFollowUpChange={(v) => update(() => { selected.starred = v })} blocked={selected.blocked} onBlockedChange={setBlocked} />
          <button type="button" className="flex size-8 items-center justify-center rounded-lg hover:bg-gray-50 disabled:pointer-events-none disabled:text-gray-300" title="Call" disabled={selected.blocked} onClick={() => call()}><Phone size={18} /></button>
          <button type="button" className="flex size-8 items-center justify-center rounded-lg hover:bg-gray-50" title="Archive"><Archive size={18} /></button>
        </div>
      </div>

      {/* Callback requested: stays until a recruiter calls, chats, texts or emails (not notes) */}
      {selected.callback && (
        <div className="flex shrink-0 items-center gap-2 border-b border-brand-light bg-brand-bg px-6 py-2.5 text-sm">
          <PhoneMissed size={16} className="text-error-500" />
          <span className="font-medium text-gray-900">Callback requested</span>
          <span className="text-gray-600">• Missed call at {selected.callback.missedAt}</span>
        </div>
      )}

      <ActiveFilterBar value={filter} onChange={setFilter} />

      {/* Messages */}
      <div ref={scroller} className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
        {filter.length > 0 && !visible.length && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-gray-500">
            <p>{emptyText(filter)}</p>
            <ClearFilterButton onClick={() => setFilter([])} />
          </div>
        )}
        {visible.map((m, i) => {
          if (m.type === 'system') {
            return (
              <div key={m.id} className="flex items-center gap-3 text-xs text-gray-400">
                <span className="h-px flex-1 bg-gray-200" />{m.text}<span className="h-px flex-1 bg-gray-200" />
              </div>
            )
          }

          if (m.type === 'missed' || m.type === 'event') {
            const out = m.dir === 'out'
            return (
              <MessageRow key={m.id} out={out} avatar={avatarOf(m)}>
                <div className={cx('min-w-0 rounded-2xl px-4 py-3 text-sm text-gray-900', bubbleColor(out))}>
                  <div className="flex items-center gap-2">
                    {m.type === 'missed' ? <PhoneMissed size={18} className="shrink-0 text-error-500" /> : <PhoneOutgoing size={18} className="shrink-0 text-gray-600" />}
                    {m.text}
                  </div>
                  <MessageMeta out={out} sender={m.author ?? selected.name} time={m.time} />
                </div>
              </MessageRow>
            )
          }

          if (m.type === 'message' && m.channel === 'note' && renderNote) {
            return <div key={m.id} className="flex flex-col">{renderNote(m, { openNoteTab: () => setTab('note') })}</div>
          }

          // Chat and SMS. Company conversations also name the contact who wrote
          if (m.type === 'message' && !m.subject) {
            return (
              <MessageBubble
                key={m.id}
                text={m.text}
                dir={m.dir}
                icon={channelIcon[m.channel!] ?? MessageCircle}
                channelLabel={tabs.find((t) => t.key === m.channel)?.label ?? 'Chat'}
                time={m.time}
                author={m.dir !== 'out' && isCompany ? m.author : undefined}
                sender={m.author ?? selected.name}
                avatar={avatarOf(m)}
                {...groupPlace(visible, i)}
              />
            )
          }

          // Emails are full width minus a 48px gap on the opposite side
          if (m.type === 'message') {
            const out = m.dir === 'out'
            return (
              <MessageRow key={m.id} out={out} avatar={avatarOf(m)} className="w-[calc(100%-48px)]">
                <div className="min-w-0 flex-1">
                  <EmailComponent
                    subject={m.subject!}
                    body={m.text}
                    dir={m.dir}
                    from={m.from}
                    to={m.to}
                    quoted={m.quoted}
                    attachments={m.attachments}
                    failed={m.failed}
                    sending={m.sending}
                    {...threadProps(m)}
                    onOpenThread={() => update((s) => { s.emailThreadId = m.id })}
                    onReply={() => startReply(m)}
                    onDownload={fakeDownload}
                    onRetry={() => retry(m)}
                    canReply={!selected.blocked}
                    footer={<MessageMeta out={out} icon={Mail} label="Email" author={!out && isCompany ? m.author : undefined} sender={m.author ?? selected.name} sent={out} time={m.time} />}
                  />
                </div>
              </MessageRow>
            )
          }

          // Calls and voicemails. A call without a direction counts as outbound
          return (
            <CallCard
              key={m.id}
              kind={m.type === 'voicemail' ? 'voicemail' : m.dir === 'in' ? 'inbound' : 'outbound'}
              duration={m.duration ?? '00:00'}
              position={m.position}
              summary={m.summary}
              time={m.time}
              author={m.author}
              authorPhoto={m.authorPhoto ?? (m.dir === 'in' ? selected.photo : undefined)}
              avatar={avatarOf(m)}
              transcript={m.transcript}
              playing={playingId === m.id}
              onPlayingChange={(on) => setPlayingId(on ? m.id : null)}
            />
          )
        })}
      </div>

      {/* Composer */}
      <div className="shrink-0 px-6 pb-6">
        {selected.blocked ? <BlockedComposer /> : <div className={cx('relative rounded-2xl border border-gray-200 bg-white', raiseComposer && 'z-50')}>
          {/* While lifted (editing), tabs are visible but can't be switched */}
          <div className={cx('flex gap-1 border-b border-gray-100 px-3', raiseComposer && 'pointer-events-none')}>
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                className={cx(
                  'flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13px]',
                  locked && t.key !== 'note'
                    ? t.key === tab ? 'border-gray-400 font-medium text-gray-500' : 'border-transparent text-gray-400'
                    : t.key === tab ? 'border-gray-900 font-medium text-gray-900' : cx('border-transparent', locked ? 'text-gray-700' : 'text-gray-500'),
                )}
                onClick={() => setTab(t.key)}
              >
                <t.icon size={15} />{t.label}
              </button>
            ))}
          </div>
          {locked && tab !== 'note' ? (
            renderLockedComposer!({ assignToMe, isEmail })
          ) : tab === 'note' && renderNoteComposer ? (
            renderNoteComposer({ saveNote: (text, extra) => send(text, 'note', undefined, extra) })
          ) : isEmail && renderEmailComposer ? (
            renderEmailComposer({
              to,
              sender,
              replyTo,
              lastEmail,
              disabled: !selected.assignedToMe,
              sendEmail,
              cancelReply: () => setReplyTo(null),
            })
          ) : (
            <>
              {/* Replying: fixed "RE:" subject with a reply icon; ✕ goes back to a new email */}
              {isEmail && replyTo ? (
                <div className="mx-4 mt-2 flex items-center gap-2 border-b border-gray-200 py-2.5 text-sm text-gray-500">
                  <Reply size={16} className="shrink-0" />
                  <span className="min-w-0 flex-1 truncate">{replySubject}</span>
                  <button type="button" className="flex size-6 items-center justify-center rounded-md hover:bg-gray-100" title="Cancel reply" onClick={() => setReplyTo(null)}><X size={16} /></button>
                </div>
              ) : isEmail ? (
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={!selected.assignedToMe}
                  placeholder="Subject"
                  className="mx-4 mt-2 block w-[calc(100%-2rem)] border-b border-gray-200 bg-transparent py-2.5 text-sm text-gray-900 outline-none disabled:opacity-40"
                />
              ) : null}
              <textarea
                ref={textarea}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={isEmail ? 4 : 3}
                disabled={!selected.assignedToMe}
                placeholder={isEmail ? 'Write description here' : `Write a message to ${recipient}`}
                className="block w-full resize-none bg-transparent px-4 py-3 text-sm text-gray-900 outline-none disabled:opacity-40"
                onKeyDown={(e) => {
                  // Cmd/Ctrl+Enter = new line. Enter alone sends in chat/SMS; email keeps Enter for new lines
                  if (newLineShortcut(e)) return
                  if (e.key !== 'Enter' || e.shiftKey || e.altKey || isEmail) return
                  e.preventDefault()
                  submit()
                }}
              />
              <div className={cx('flex items-center gap-2 px-3 pb-3 text-gray-500', !selected.assignedToMe && 'opacity-40')}>
                <button type="button" className="flex size-8 items-center justify-center rounded-lg hover:bg-gray-50" title="Attach file"><Paperclip size={16} /></button>
                <button type="button" className="flex size-8 items-center justify-center rounded-lg hover:bg-gray-50" title="Templates"><Zap size={16} /></button>
                {isEmail && <button type="button" className="flex size-8 items-center justify-center rounded-lg hover:bg-gray-50" title="Insert link"><Link size={16} /></button>}
                <PmButton size="sm" variant="secondary" className="ml-auto"><Check size={15} />Wrap-up</PmButton>
                <PmButton size="sm" variant={canSend ? 'primary' : 'secondary'} disabled={!canSend} onClick={submit}>Send <Send size={14} /></PmButton>
              </div>
            </>
          )}

          {!selected.assignedToMe && !renderLockedComposer && !(tab === 'note' && renderNoteComposer) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/40">
              <PmButton size="lg" onClick={() => assignToMe()}>Assign to me</PmButton>
              <p className="text-sm text-gray-700">Click the button to assign this conversation to yourself.</p>
            </div>
          )}
        </div>}
      </div>
    </section>
  )
}
