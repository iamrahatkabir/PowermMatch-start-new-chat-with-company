'use client'
// New inbox — version B: same as A, but the channel shows as only icon and text, no badge. The prototype is parts/NotesInbox.tsx.
import { NotesInbox } from './parts/NotesInbox'

export default function VariantB() {
  return <NotesInbox channelStyle="plain" />
}
