'use client'
// Version A: the Admin settings screens, merged in from the separate "PowerMatch Design Lab" app.
// The four pages were routes there (/settings/…); here the navigation bar switches between them as views.
import { useState, type ComponentType } from 'react'
import { useSearchParams } from 'next/navigation'
import { PmAppShell } from '@/ds'
import NumbersAndHoursPage from './pages/numbers-hours'
import QueuesAndWrapUpPage from './pages/queues-wrap-up'
import UserManagementPage from './pages/user-management'
import ComplianceDataPage from './pages/compliance-data'

const pages: Record<string, ComponentType> = {
  'numbers-hours': NumbersAndHoursPage,
  'queues-wrap-up': QueuesAndWrapUpPage,
  'user-management': UserManagementPage,
  'compliance-data': ComplianceDataPage,
}

export default function VariantA() {
  // ?view= opens one of the pages directly (the navigation bar on other designs links here)
  const start = useSearchParams().get('view') ?? ''
  const [view, setView] = useState(start in pages ? start : 'numbers-hours')
  const Page = pages[view]
  return (
    <PmAppShell active={view} flush onNav={(key) => {
      if (!(key in pages)) return false
      setView(key)
      return true
    }}>
      <Page key={view} />
    </PmAppShell>
  )
}
