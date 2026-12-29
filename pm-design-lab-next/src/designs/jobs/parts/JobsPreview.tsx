import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PmAppShell } from '@/ds'
import { danishPlaces, jobList } from '@/mock'
import { JobsPage } from '../jobs/JobsPage'

// Prototype only: the page with sample jobs inside the lab's header and menu
export function JobsPreview() {
  const router = useRouter()
  const [jobs, setJobs] = useState(jobList)
  return (
    <PmAppShell active="jobs-all" flush>
      <JobsPage
        jobs={jobs}
        places={danishPlaces}
        // There is one sample company profile, so every company opens that one
        onOpenCompany={() => router.push('/d/notes-company-profile')}
        onStatusChange={(id, status) => setJobs((list) => list.map((j) => (j.id === id ? { ...j, status } : j)))}
      />
    </PmAppShell>
  )
}
