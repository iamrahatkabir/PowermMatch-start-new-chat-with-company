import { useRouter } from 'next/navigation'
import { PmAppShell } from '@/ds'
import { candidateList, danishPlaces } from '@/mock'
import { CandidatesPage } from '../candidates/CandidatesPage'

// Prototype only: the page with sample candidates inside the lab's header and menu
export function CandidatesPreview() {
  const router = useRouter()
  return (
    <PmAppShell active="jobs-applicants" flush>
      {/* There is one sample profile, so every candidate opens that one */}
      <CandidatesPage candidates={candidateList} places={danishPlaces} onView={() => router.push('/d/notes-candidate-profile')} />
    </PmAppShell>
  )
}
