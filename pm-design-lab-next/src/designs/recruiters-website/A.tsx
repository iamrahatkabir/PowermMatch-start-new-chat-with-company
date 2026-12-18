'use client'
// Version A: preview wrapper. The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartAgencyDialog } from './site/StartAgencyDialog'
import { useSitePage } from './parts/useSitePage'
import { WhoSwitch } from './parts/WhoSwitch'
import type { WhoLook } from './site/WhoDoesWhat'

export default function VariantA() {
  const [formOpen, setFormOpen] = useState(false)
  const [page, setPage] = useSitePage()
  const [whoLook, setWhoLook] = useState<WhoLook>('cards')
  // ?font=inter shows the page in Inter + Poppins (version D's side-by-side compare loads it that way)
  const font = useSearchParams().get('font') === 'inter' ? 'inter' : 'onest'
  return (
    <>
      <RecruitersSite content={recruitersSite} page={page} onNavigate={setPage} whoLook={whoLook} font={font} onStartAgency={() => setFormOpen(true)} />
      {page === 'how-it-works' && <WhoSwitch value={whoLook} onChange={setWhoLook} />}
      <StartAgencyDialog open={formOpen} onOpenChange={setFormOpen} />
    </>
  )
}
