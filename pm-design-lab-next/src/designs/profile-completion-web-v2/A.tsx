'use client'
// Profile Web View V2 — version A: Desktop full screen · Create profile button. Own copy of the flow (./flow).
import { FullScreenPreview } from './parts/FullScreenPreview'

export default function VariantA() {
  return <FullScreenPreview device="web" source="direct" background="dots" />
}
