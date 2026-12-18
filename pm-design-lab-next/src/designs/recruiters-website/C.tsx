'use client'
// Version C: same page with the spotlight hero (site/HeroSpotlight.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartAgencyDialog } from './site/StartAgencyDialog'
import { useSitePage } from './parts/useSitePage'

export default function VariantC() {
  const [formOpen, setFormOpen] = useState(false)
  const [page, setPage] = useSitePage()
  return (
    <>
      <RecruitersSite content={recruitersSite} page={page} onNavigate={setPage} heroStyle="spotlight" onStartAgency={() => setFormOpen(true)} />
      <StartAgencyDialog open={formOpen} onOpenChange={setFormOpen} />
    </>
  )
}
