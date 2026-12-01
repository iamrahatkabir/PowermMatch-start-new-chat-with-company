'use client'
// Profile Completion Mobile View — version A: Phone full screen · Create profile button. Same flow as Profile Completion and Next Steps (profile-completion/flow).
import { FullScreenPreview } from '../profile-completion/parts/FullScreenPreview'

export default function VariantA() {
  return <FullScreenPreview device="mobile" source="direct" background="dots" />
}
