'use client'
// Version B: same page with the soft-glow hero (site/HeroSoft.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartAgencyDialog } from './site/StartAgencyDialog'
import { useSitePage } from './parts/useSitePage'

export default function VariantB() {
  const [formOpen, setFormOpen] = useState(false)
  const [page, setPage] = useSitePage()
  return (
    <>
      <RecruitersSite content={recruitersSite} page={page} onNavigate={setPage} heroStyle="soft" onStartAgency={() => setFormOpen(true)} />
      <StartAgencyDialog open={formOpen} onOpenChange={setFormOpen} />
    </>
  )
}
