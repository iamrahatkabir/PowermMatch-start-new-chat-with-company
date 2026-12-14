'use client'
// Version C: same page with the spotlight hero (site/HeroSpotlight.tsx). The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'
import { JourneySwitch, type JourneyStyle } from './parts/JourneySwitch'

export default function VariantC() {
  const [formOpen, setFormOpen] = useState(false)
  const [journey, setJourney] = useState<JourneyStyle>('scroll')
  return (
    <>
      <JourneySwitch value={journey} onChange={setJourney} />
      <RecruitersSite content={recruitersSite} journeyStyle={journey} heroStyle="spotlight" onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
