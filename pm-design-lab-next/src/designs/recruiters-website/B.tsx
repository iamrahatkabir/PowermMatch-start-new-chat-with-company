'use client'
// Version B: same page with the soft-glow hero (site/HeroSoft.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'
import { JourneySwitch, type JourneyStyle } from './parts/JourneySwitch'

export default function VariantB() {
  const [formOpen, setFormOpen] = useState(false)
  const [journey, setJourney] = useState<JourneyStyle>('scroll')
  return (
    <>
      <JourneySwitch value={journey} onChange={setJourney} />
      <RecruitersSite content={recruitersSite} journeyStyle={journey} heroStyle="soft" onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
