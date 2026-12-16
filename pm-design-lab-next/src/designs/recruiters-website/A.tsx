'use client'
// Version A: preview wrapper. The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'

export default function VariantA() {
  const [formOpen, setFormOpen] = useState(false)
  // ?font=inter shows the page in Inter + Poppins (version D's side-by-side compare loads it that way)
  const font = useSearchParams().get('font') === 'inter' ? 'inter' : 'onest'
  return (
    <>
      <RecruitersSite content={recruitersSite} font={font} onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
