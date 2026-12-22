'use client'
// New inbox — version A: the channel (Chat, SMS, Email, Note) shows as a gray badge under each message. The prototype is parts/NotesInbox.tsx.
import { NotesInbox } from './parts/NotesInbox'

export default function VariantA() {
  return <NotesInbox channelStyle="badge" />
}
