'use client'
// Profile Completion Mobile View V2 — version B: same flow as A, but "Profile created" is a pop-over
// (flow/ui/ProfileCreatedSheet.tsx) over the last screen.
import { FullScreenPreview } from './parts/FullScreenPreview'

export default function VariantB() {
  return <FullScreenPreview device="mobile" source="direct" background="dots" createdScreen="sheet" />
}
