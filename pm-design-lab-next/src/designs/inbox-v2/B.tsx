'use client'
// Inbox V2, version B: same as A, but every message is on the left, with the sender's name. The prototype is parts/NotesInbox.tsx.
import { NotesInbox } from './parts/NotesInbox'

export default function VariantB() {
  return <NotesInbox align="left" />
}
