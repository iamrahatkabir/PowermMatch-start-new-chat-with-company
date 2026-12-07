'use client'
// Profile Web View V2 — version B: same as A, but "Profile created" is a pop-up (flow/ui/ProfileCreatedWeb.tsx) over the last screen. Own copy of the flow (./flow).
import { FullScreenPreview } from './parts/FullScreenPreview'

export default function VariantB() {
  return <FullScreenPreview device="web" source="direct" background="dots" createdScreen="sheet" />
}
