'use client'
// Inbox V2, version C: same as A, opened on a chat that is already blocked. The prototype is parts/NotesInbox.tsx.
import { NotesInbox } from './parts/NotesInbox'

export default function VariantC() {
  return <NotesInbox startBlocked />
}
