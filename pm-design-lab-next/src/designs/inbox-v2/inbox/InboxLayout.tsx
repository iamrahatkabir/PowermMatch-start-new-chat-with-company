'use client'
import type { ComponentType, ReactNode } from 'react'
import { PmAppShell } from '@/ds'
import { useInbox } from '@/designs/inbox/parts/useInbox'
import { ConversationList } from '@/designs/inbox/parts/ConversationList'
import { ConversationThread, type ConversationThreadProps } from './ConversationThread'
import { latestMessage } from './latestMessage'
import { CandidatePanel } from '@/designs/inbox/parts/CandidatePanel'
import { CompanyPanel } from '@/designs/inbox/parts/CompanyPanel'
import { NotificationSettingsView } from '@/designs/inbox/parts/NotificationSettingsView'
import type { ConversationKind } from '@/mock/inbox-types'
import type { EmailComposerSlotProps } from '@/designs/inbox/email/types'
import type { EmailCardProps } from './EmailCard'

export type InboxLayoutProps = {
  navCollapsed?: boolean
  emailComponent?: ComponentType<EmailCardProps>
  groupReplies?: boolean
  threadPanel?: ComponentType
  menu?: ReactNode
  renderEmailComposer?: (p: EmailComposerSlotProps) => ReactNode
  defaultTab?: string
  renderNote?: ConversationThreadProps['renderNote']
  renderNoteComposer?: ConversationThreadProps['renderNoteComposer']
  renderLockedComposer?: ConversationThreadProps['renderLockedComposer']
  raiseComposer?: boolean
  /** Called on every render; return a node to show it instead of the contact panel, or null for the normal panel. */
  renderSidePanel?: () => ReactNode
  /** Link for the name in the context bar (company / candidate / applicant profile); none = plain name */
  profileHref?: (kind: ConversationKind) => string | undefined
}

// The full inbox. Variants pass their "Start new conversation" menu in the `menu` prop (a node).
// Email designs can swap the Email tab's composer through the renderEmailComposer prop (see ConversationThread).
// Nav: Inbox → All shows conversations, Inbox → Notification settings shows settings.
// Emails version A: groupReplies hides email replies in the conversation; threadPanel (a component) is shown instead of
// the contact panel while an email thread is open (state.emailThreadId).
const views = ['inbox-all', 'inbox-notifications']

export function InboxLayout({ navCollapsed = true, emailComponent, groupReplies, threadPanel: ThreadPanel, menu, renderEmailComposer, defaultTab, renderNote, renderNoteComposer, renderLockedComposer, renderSidePanel, raiseComposer, profileHref }: InboxLayoutProps) {
  const { state, selected, update } = useInbox()
  const side = renderSidePanel?.()
  const onNav = (key: string) => views.includes(key) && update((s) => { s.view = key })

  return (
    <PmAppShell active={state.view} flush navCollapsed={navCollapsed} onNav={onNav}>
      {state.view === 'inbox-notifications' ? (
        <NotificationSettingsView />
      ) : (
        <div className="no-scrollbars flex h-full bg-white">
          {/* Rows show the newest message; a call that is ringing right now keeps its own row; a blocked chat says Blocked */}
          <ConversationList menu={menu} rowPreview={(c) => (c.blocked ? { channel: 'blocked', preview: 'Blocked' } : c.state === 'waiting' ? null : latestMessage(state.threads[c.id]))} />
          <ConversationThread {...(emailComponent ? { emailComponent } : {})} groupReplies={groupReplies} renderEmailComposer={renderEmailComposer} defaultTab={defaultTab} renderNote={renderNote} renderNoteComposer={renderNoteComposer} renderLockedComposer={renderLockedComposer} raiseComposer={raiseComposer} />
          {side ? side : ThreadPanel && state.emailThreadId ? <ThreadPanel /> : selected.kind === 'company' ? <CompanyPanel profileHref={profileHref?.('company')} /> : <CandidatePanel profileHref={profileHref?.(selected.kind)} />}
        </div>
      )}
    </PmAppShell>
  )
}
