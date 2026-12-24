'use client'
// Prototype for Inbox V2: plugs the notes UI (notes/, AI sets the note type after posting) and Emails version A into the
// prototype inbox, with this design's own input field (inbox/).
import { useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { agents, allChannelsThread, clientCompanies, contactDirectory, emailThreadSamples, noteColleagues, taggableEntities } from '@/mock'
import type { NoteTag, ThreadItem } from '@/mock'
import type { InboxState } from '@/designs/inbox/parts/useInbox'
import { InboxProvider, useCreateInbox, useInbox } from '@/designs/inbox/parts/useInbox'
import { AssignFirstMessage } from '../inbox/AssignFirstMessage'
import { BlockedReply } from '../inbox/BlockedComposer'
import { InboxLayout } from '../inbox/InboxLayout'
import { MessageAlignContext, type MessageAlign } from '../inbox/MessageRow'
import { EmailThreadSide } from '@/designs/emails/parts/EmailThreadSide'
import { StartChatSections } from '@/designs/inbox/start-chat/StartChatSections'
import { NoteBubble } from '../notes/NoteBubble'
import { NoteComposer } from '../notes/NoteComposer'
import { NoteThreadPanel } from '../notes/NoteThreadPanel'
import { AssignToJoin } from '../notes/AssignToJoin'
import { mentionsIn, noteTime, tagsIn } from '../notes/mentions'
import { profileUrl } from '../notes/profileUrl'
import { newNoteId, sharedNotes } from '../notes/sharedNotes'
import { NoteTypeTag } from '../notes/NoteTypeTag'
import { EditingBar } from '../notes/EditingBar'
import { guessNoteType } from '../notes/noteTypes'

const me = agents.find((a) => a.id === 'ls')!
let replyId = 0
// Email Thread panel that works like the main input: Send turns primary once there is text, Cmd/Ctrl+Enter = new line.
// Not assigned to you: a message instead of the reply box
// (blocked chats too)
function EmailThread() {
  const blocked = useInbox().selected.blocked
  return <EmailThreadSide primarySend modEnterNewLine disabled={blocked} disabledMessage={blocked ? <BlockedReply /> : <AssignFirstMessage />} />
}

/** align: 'sides' = version A, 'left' = version B (every message on the left, with the sender's name) */
export function NotesInbox({ align = 'sides' }: { align?: MessageAlign }) {
  const inbox = useCreateInbox({
    selectedId: 'cv-james',
    menuOpen: false,
    init: (s) => {
      // James Adam has every channel in one conversation (chat, notes, voicemail, SMS, email); the others keep only their emails
      for (const id of Object.keys(s.threads)) s.threads[id] = s.threads[id].filter((m) => m.subject)
      s.threads['cv-dianne'].push(...structuredClone(emailThreadSamples)) // sample email replies, as in Emails version A
      s.threads['cv-james'] = structuredClone(allChannelsThread)
      // Two messages in a row from the same agent, to show how they group
      const at = s.threads['cv-james'].findIndex((m) => m.id === 'm7')
      s.threads['cv-james'].splice(at + 1, 0, { ...structuredClone(s.threads['cv-james'][at]), id: 'm7b', time: '22 Mar 11:35', text: 'If not, just send me a time that suits you better.' })
      const james = s.conversations.find((c) => c.id === 'cv-james')
      if (james) { james.assigneeId = null; james.callback = null }
      // Sample chats for Archive
      const archived = [
        { id: 'cv-esther', kind: 'candidate', name: 'Esther Howard', channel: 'chat', preview: 'Thank you for your help', time: '3 w' },
        { id: 'cv-robert', kind: 'applicant', name: 'Robert Fox', channel: 'sms', preview: 'I have found another job', time: '5 w' },
      ] as const
      for (const c of archived) {
        s.conversations.push({ ...c, unread: 0, archived: true, assignedToMe: true, assigneeId: me.id })
        s.threads[c.id] = [{ id: `${c.id}-1`, type: 'message', dir: 'in', channel: c.channel, author: c.name, time: '28 Nov 10:12', text: c.preview }]
      }
      // For the chat list's dropdown: who has which chat, and some that need disposition
      for (const c of s.conversations) {
        if (c.assignedToMe) c.assigneeId = me.id
        if (['cv-jenny', 'cv-eleanor', 'cv-unknown'].includes(c.id)) c.assigneeId = null
        if (['cv-courtney', 'cv-guy'].includes(c.id)) c.needsDisposition = true
      }
    },
  })
  // Re-render on every inbox change (e.g. opening an email thread closes the note thread below)
  useSyncExternalStore(inbox.subscribe, inbox.getVersion, inbox.getVersion)
  // Tagged notes saved earlier (here or on a profile page) come back into their conversations
  useEffect(() => {
    inbox.update((s) => {
      for (const stored of sharedNotes.get()) {
        if (Object.values(s.threads).some((t) => t.some((x) => x.id === stored.id))) continue
        const n: ThreadItem = structuredClone(stored)
        s.threads[n.originId!] = [...(s.threads[n.originId!] ?? []), n]
        syncTags(s, n)
      }
    })
    // ?note=<id> (Go to note from a profile page): open the note's origin conversation and mark the note
    const noteParam = new URLSearchParams(window.location.search).get('note')
    const target = noteParam && Object.values(inbox.state.threads).flat().find((x) => x.id === noteParam)
    if (target && target.originId && inbox.state.conversations.some((c) => c.id === target.originId)) {
      inbox.select(target.originId)
      setTimeout(() => setFocusNoteId(target.id), 300)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  // Shares a note with the profile designs when it tags someone (or was shared before): Reno Power ApS. etc. show it too
  const publish = (id: string) => {
    const n = Object.values(inbox.state.threads).flat().find((x) => x.id === id)
    if (!n || !(n.tags?.length || sharedNotes.has(id))) return
    const createdAt = sharedNotes.get().find((x) => x.id === id)?.createdAt ?? new Date().toISOString().slice(0, 16)
    sharedNotes.upsert({ ...n, createdAt })
  }
  // Tagging: a note lives in its origin conversation and in every tagged company / candidate / applicant
  // conversation (the same object, so edits, type changes and replies show everywhere).
  const [focusNoteId, setFocusNoteId] = useState<string | null>(null) // "Go to note": scroll to it and mark it
  useEffect(() => {
    if (!focusNoteId) return
    const t = setTimeout(() => setFocusNoteId(null), 2000)
    return () => clearTimeout(t)
  }, [focusNoteId])
  // Everyone that can be tagged: companies, candidates and applicants with a conversation, plus the profile designs'
  // own (Jonas)
  const fromConversations: NoteTag[] = inbox.state.conversations
    .filter((c) => c.kind !== 'unknown')
    .map((c) => ({ id: c.id, name: c.name, kind: c.kind as NoteTag['kind'], photo: c.photo }))
  const allEntities: NoteTag[] = [...fromConversations, ...taggableEntities.filter((e) => !fromConversations.some((c) => c.id === e.id))]
  const convName = (id: string) => allEntities.find((e) => e.id === id)?.name ?? ''
  // Go to note: the origin conversation, or the profile page when it was written on a profile
  const goToOrigin = (m: ThreadItem) => {
    const id = m.originId!
    if (inbox.state.conversations.some((c) => c.id === id)) { openProfile(id); setFocusNoteId(m.id); return }
    const e = allEntities.find((x) => x.id === id)
    if (e) router.push(profileUrl(e.kind))
  }
  const entities = allEntities.filter((e) => e.id !== inbox.state.selectedId) // the @ list never offers the profile you're on
  // Tags in a text: read against everyone (an edit made on a tagged profile keeps that profile's own tag), never the origin
  const readTags = (text: string, originId: string) => tagsIn(text, allEntities).filter((t) => t.id !== originId)
  const openProfile = (id: string) => { setThreadNoteId(null); inbox.select(id) }
  // Tag chips open the profile page: company → Company profile notes, candidate / applicant → Applicant/Candidate profile notes
  const router = useRouter()
  const tagLinks = (m: ThreadItem) => Object.fromEntries((m.tags ?? []).map((t) => [t.name, () => router.push(profileUrl(t.kind))]))
  const chips = (m: ThreadItem) => [...(m.mentions ?? []), ...(m.tags ?? []).map((t) => t.name)]
  const [draft, setDraft] = useState('')
  // Editing a note happens in the composer: its text moves into the input, the rest of the screen gets an overlay
  const [editId, setEditId] = useState<string | null>(null)
  const [editText, setEditText] = useState('')
  const [composerFocus, setComposerFocus] = useState(0)
  const cancelEdit = () => { setEditId(null); setEditText('') }
  // Note whose Thread panel is open (id in the open conversation) + a counter to focus its Reply box
  const [threadNoteId, setThreadNoteId] = useState<string | null>(null)
  const [threadFocus, setThreadFocus] = useState(0)

  const openThread = (m: ThreadItem, focus: boolean) => {
    setThreadNoteId(m.id)
    inbox.update((s) => { s.emailThreadId = null })
    if (m.unread) inbox.update(() => { m.unread = false }) // opening the thread marks it read
    if (focus) setThreadFocus((k) => k + 1)
  }
  // One Thread panel at a time: opening an email thread closes the note thread (and openThread does the reverse)
  const emailThreadId = inbox.state.emailThreadId
  useEffect(() => { if (emailThreadId) setThreadNoteId(null) }, [emailThreadId])
  // Read on every InboxLayout render, so it always sees the current store state
  const findNote = (): ThreadItem | undefined =>
    threadNoteId ? inbox.state.threads[inbox.state.selectedId]?.find((m) => m.id === threadNoteId) : undefined

  // Blocked chat: notes can only be read (no reply, edit, delete or type change)
  const isBlocked = () => !!inbox.selected.blocked

  // Note type badge (under the note and in its Thread panel). Only the author can change it (fixes an AI mistake)
  const typeBadge = (m: ThreadItem, onYellow?: boolean) => (
    <NoteTypeTag
      onYellow={onYellow}
      type={m.noteType}
      detecting={m.noteTypeBy === 'ai' && !m.noteType}
      onChange={m.author !== me.name || isBlocked() ? undefined : (t) => { inbox.update(() => { m.noteType = t; m.noteTypeBy = 'agent' }); publish(m.id) }}
    />
  )

  return (
    <MessageAlignContext.Provider value={align}>
    <InboxProvider store={inbox}>
      <InboxLayout
        defaultTab="chat"
        // Emails version A: replies live in a Thread panel on the right
        groupReplies
        threadPanel={EmailThread}
        raiseComposer={!!editId}
        // Context bar name → the notes profile designs (company → company profile, candidate / applicant → applicant profile)
        profileHref={(kind) => kind === 'unknown' ? undefined : profileUrl(kind)}
        menu={
          <StartChatSections
            companies={clientCompanies}
            candidates={contactDirectory.candidates}
            applicants={contactDirectory.applicants}
            onSelectContact={inbox.startWithContact}
            onSelectPerson={inbox.startWithPerson}
          />
        }
        renderNote={(m, { openNoteTab }) => (
          <NoteBubble
            text={m.text ?? ''}
            mentions={chips(m)}
            links={tagLinks(m)}
            highlight={m.id === focusNoteId}
            origin={m.originId && m.originId !== inbox.state.selectedId ? { name: convName(m.originId), onGo: () => goToOrigin(m) } : undefined}
            author={m.author}
            authorPhoto={m.authorPhoto}
            time={m.time}
            replies={m.noteReplies}
            unread={m.unread}
            onReply={m.canReply === false || isBlocked() ? undefined : () => openThread(m, true)}
            onOpenReplies={() => openThread(m, false)}
            // Only the note's author can edit or delete it
            raised={m.id === editId}
            onEditClick={m.author !== me.name || isBlocked() ? undefined : () => { openNoteTab(); setEditId(m.id); setEditText(m.text ?? ''); setComposerFocus((k) => k + 1) }}
            meta={typeBadge(m, true)}
            onDelete={m.author !== me.name || isBlocked() ? undefined : () => {
              // Deleting removes it from the origin and every tagged conversation
              inbox.update((s) => { for (const id of Object.keys(s.threads)) s.threads[id] = s.threads[id].filter((x) => x.id !== m.id) })
              sharedNotes.remove(m.id)
              if (threadNoteId === m.id) setThreadNoteId(null)
              if (editId === m.id) cancelEdit()
            }}
          />
        )}
        renderNoteComposer={({ saveNote }) => (
          <>
          {/* Edit mode: overlay over everything except the composer card (tabs + input, lifted via raiseComposer) and the
              note being edited. Portaled to <body> so it isn't trapped inside the lifted card. Click it to cancel. */}
          {editId && createPortal(<div className="fixed inset-0 z-40 bg-gray-900/70" onClick={cancelEdit} />, document.body)}
          <div>
          <NoteComposer
            value={editId ? editText : draft}
            onChange={editId ? setEditText : setDraft}
            colleagues={noteColleagues}
            entities={entities}
            focusKey={composerFocus}
            header={editId && <EditingBar onCancel={cancelEdit} />}
            saveLabel={editId ? 'Save changes' : undefined}
            onEscape={editId ? cancelEdit : undefined}
            onSave={(text, mentions) => {
              if (editId) {
                inbox.update((s) => {
                  const n = s.threads[s.selectedId]?.find((x) => x.id === editId)
                  if (n) { n.originId ??= s.selectedId; n.text = text; n.mentions = mentions; n.tags = readTags(text, n.originId); syncTags(s, n) }
                })
                publish(editId)
                cancelEdit()
                return
              }
              const id = newNoteId('note')
              const origin = inbox.state.selectedId
              const tagged = { tags: readTags(text, origin), originId: origin }
              saveNote(text, { id, mentions, ...tagged, time: noteTime(), noteType: null, noteTypeBy: 'ai' })
              // Fake AI: the type appears a moment after posting
              setTimeout(() => {
                inbox.update((s) => {
                  const n = Object.values(s.threads).flat().find((x) => x.id === id)
                  if (n && !n.noteType) n.noteType = guessNoteType(text)
                })
                publish(id)
              }, 1500)
              // Copy the new note into every tagged conversation
              inbox.update((s) => { const n = s.threads[origin]?.find((x) => x.id === id); if (n) syncTags(s, n) })
              publish(id)
              setDraft('')
            }}
          />
          </div>
          </>
        )}
        renderLockedComposer={({ assignToMe, isEmail }) => <AssignToJoin onAssign={assignToMe} withSubject={isEmail} />}
        renderSidePanel={() => {
          const note = findNote()
          if (!note) return null
          return (
            <NoteThreadPanel
              key={note.id}
              note={{ text: note.text ?? '', mentions: chips(note), author: note.author, authorPhoto: note.authorPhoto, time: note.time }}
              noteLinks={tagLinks(note)}
              replies={note.noteReplies ?? []}
              colleagues={noteColleagues}
              focusKey={threadFocus}
              disabledMessage={isBlocked() ? <BlockedReply /> : undefined}
              onClose={() => setThreadNoteId(null)}
              currentUser={me.name}
              noteMeta={typeBadge(note)}
              onEditReply={(id, text) => inbox.update(() => {
                const r = note.noteReplies?.find((x) => x.id === id)
                if (r) { r.text = text; r.mentions = mentionsIn(text, noteColleagues.map((c) => c.name)) }
              })}
              onDeleteReply={(id) => inbox.update(() => { note.noteReplies = note.noteReplies?.filter((x) => x.id !== id) })}
              onSendReply={(text, mentions, quote) =>
                inbox.update(() => {
                  note.noteReplies = [...(note.noteReplies ?? []), { id: `reply-${++replyId}`, author: me.name, authorPhoto: me.photo, time: noteTime(), text, mentions, quote }]
                })
              }
            />
          )
        }}
      />
    </InboxProvider>
    </MessageAlignContext.Provider>
  )
}

// Puts the note in its origin conversation and every tagged one, and takes it out of conversations no longer tagged
function syncTags(s: InboxState, note: ThreadItem) {
  const keep = new Set([note.originId, ...(note.tags ?? []).map((t) => t.id)])
  for (const t of note.tags ?? []) s.threads[t.id] ??= []
  for (const id of Object.keys(s.threads)) {
    const has = s.threads[id].some((x) => x.id === note.id)
    if (keep.has(id) && !has) s.threads[id] = [...s.threads[id], note]
    if (!keep.has(id) && has) s.threads[id] = s.threads[id].filter((x) => x.id !== note.id)
  }
}
