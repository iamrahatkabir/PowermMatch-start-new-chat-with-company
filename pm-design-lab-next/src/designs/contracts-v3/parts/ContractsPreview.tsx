'use client'
import { useState } from 'react'
import { PmAppShell } from '@/ds'
import { contractList, contractRecruiters } from '@/mock'
import { ContractsPage } from '../contracts/ContractsPage'

// Prototype only: the page with sample contracts inside the lab's header and menu
export function ContractsPreview() {
  const [contracts, setContracts] = useState(contractList)
  return (
    <PmAppShell active="contracts" navCollapsed flush>
      <ContractsPage
        contracts={contracts}
        recruiters={contractRecruiters}
        defaultRecruiterId={contractRecruiters[0].id}
        onSendSigned={(id) => setContracts((list) => list.map((c) => (c.id === id ? { ...c, sentToCandidate: true } : c)))}
      />
    </PmAppShell>
  )
}
