'use client'
// Version B: same page with the soft-glow hero (site/HeroSoft.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'

export default function VariantB() {
  const [formOpen, setFormOpen] = useState(false)
  return (
    <>
      <RecruitersSite content={recruitersSite} heroStyle="soft" onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
