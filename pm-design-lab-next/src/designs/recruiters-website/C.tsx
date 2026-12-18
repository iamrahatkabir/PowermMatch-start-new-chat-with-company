'use client'
// Version C: same page with the spotlight hero (site/HeroSpotlight.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartAgencyDialog } from './site/StartAgencyDialog'
import { useSitePage } from './parts/useSitePage'
import { WhoSwitch } from './parts/WhoSwitch'
import type { WhoLook } from './site/WhoDoesWhat'

export default function VariantC() {
  const [formOpen, setFormOpen] = useState(false)
  const [page, setPage] = useSitePage()
  const [whoLook, setWhoLook] = useState<WhoLook>('cards')
  return (
    <>
      <RecruitersSite content={recruitersSite} page={page} onNavigate={setPage} whoLook={whoLook} heroStyle="spotlight" onStartAgency={() => setFormOpen(true)} />
      {page === 'how-it-works' && <WhoSwitch value={whoLook} onChange={setWhoLook} />}
      <StartAgencyDialog open={formOpen} onOpenChange={setFormOpen} />
    </>
  )
}
