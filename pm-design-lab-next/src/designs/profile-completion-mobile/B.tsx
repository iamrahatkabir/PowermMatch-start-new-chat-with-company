'use client'
// Profile Completion Mobile View — version B: same flow as A, but "Profile created" is a pop-over
// (profile-completion/flow/ui/ProfileCreatedSheet.tsx) over the last screen.
import { FullScreenPreview } from '../profile-completion/parts/FullScreenPreview'

export default function VariantB() {
  return <FullScreenPreview device="mobile" source="direct" background="dots" createdScreen="sheet" />
}
