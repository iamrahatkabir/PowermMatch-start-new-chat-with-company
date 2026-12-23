'use client'
// PROTOTYPE ONLY: connects the Thread panel (../inbox/email/thread/EmailThreadPanel.jsx) to the fake inbox.
// Finds the open email and its replies, and sends a reply as a new email "RE: <subject>" in the conversation.
import { useMemo, type ReactNode } from 'react'
import { agents, candidateProfile } from '@/mock'
import { useInbox } from '../../inbox/parts/useInbox'
import { fakeDownload } from '../../inbox/parts/fakeDownload'
import { groupReplies } from '../../inbox/email/thread/threads'
import { replySubject } from '../../inbox/email/simple/compose'
import { EmailThreadPanel } from '../../inbox/email/thread/EmailThreadPanel'
import type { Attachment, ThreadItem } from '@/mock'

const me = agents.find((a) => a.id === 'ls')

// disabled = no replies even when the chat is assigned to you (blocked chats, Inbox V2)
export function EmailThreadSide({ primarySend, modEnterNewLine, disabled, disabledMessage }: { disabled?: boolean; primarySend?: boolean; modEnterNewLine?: boolean; disabledMessage?: ReactNode }) {
  const { state, selected, send, update } = useInbox()
  const items = state.threads[selected.id]
  const rootMsg = items.find((m) => m.id === state.emailThreadId)
  const replyMsgs = groupReplies(items).replies[state.emailThreadId!] ?? []

  // Incoming emails have no author photo in the mock → use the conversation's photo
  const photoOf = (m: ThreadItem) => m.authorPhoto ?? (m.dir === 'in' ? selected.photo : undefined)
  const toView = (m: ThreadItem) => ({ ...m, body: m.text, authorPhoto: photoOf(m) })
  // Same object while the same thread is open (the panel scrolls to the top when root changes)
  const root = useMemo(() => rootMsg && toView(rootMsg), [rootMsg, selected.photo]) // eslint-disable-line react-hooks/exhaustive-deps
  const replies = replyMsgs.map(toView)

  function onSend({ body, attachments }: { body: string; attachments: Attachment[] }) {
    const email = selected.email ?? candidateProfile.email
    send(body, 'email', replySubject(rootMsg!.subject!), {
      from: `${me!.name} <las@powermatch.dk>`,
      to: `${selected.name} <${email}>`,
      attachments,
    })
  }

  if (!root) return null
  return (
    <EmailThreadPanel
      root={root}
      replies={replies}
      disabled={disabled || !selected.assignedToMe}
      disabledMessage={disabledMessage}
      primarySend={primarySend}
      modEnterNewLine={modEnterNewLine}
      onClose={() => update((s) => { s.emailThreadId = null })}
      onSend={onSend}
      onDownload={fakeDownload}
    />
  )
}
