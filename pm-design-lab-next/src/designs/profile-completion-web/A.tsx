'use client'
// Profile Completion Web View — version A: Desktop full screen · Create profile button. Same flow as Profile Completion and Next Steps (profile-completion/flow).
import { FullScreenPreview } from '../profile-completion/parts/FullScreenPreview'

export default function VariantA() {
  return <FullScreenPreview device="web" source="direct" background="dots" />
}
