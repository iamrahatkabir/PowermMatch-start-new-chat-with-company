'use client'
// Version C: same page with the spotlight hero (site/HeroSpotlight.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'

export default function VariantC() {
  const [formOpen, setFormOpen] = useState(false)
  return (
    <>
      <RecruitersSite content={recruitersSite} heroStyle="spotlight" onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
