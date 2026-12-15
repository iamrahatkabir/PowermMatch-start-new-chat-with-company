'use client'
// Version A: preview wrapper. The page itself is site/RecruitersSite.tsx.
import { useState } from 'react'
import { recruitersSite } from '@/mock'
import { RecruitersSite } from './site/RecruitersSite'
import { StartFormPlaceholder } from './parts/StartFormPlaceholder'
import { PlatformSwitch, type PlatformLook } from './parts/PlatformSwitch'

export default function VariantA() {
  const [formOpen, setFormOpen] = useState(false)
  const [platform, setPlatform] = useState<PlatformLook>('motion')
  return (
    <>
      <PlatformSwitch value={platform} onChange={setPlatform} />
      <RecruitersSite content={recruitersSite} platformStyle="scroll" platformMotion={platform === 'motion'} onStartAgency={() => setFormOpen(true)} />
      {formOpen && <StartFormPlaceholder onClose={() => setFormOpen(false)} />}
    </>
  )
}
