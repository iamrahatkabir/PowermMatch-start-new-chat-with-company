'use client'
// Version A: preview wrapper. The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'

export default function VariantA() {
  const [formOpen, setFormOpen] = useState(false)
  return (
    <>
      <RecruitersSite content={recruitersSite} platformStyle="scroll" onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
