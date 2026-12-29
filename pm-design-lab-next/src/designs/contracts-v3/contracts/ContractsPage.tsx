'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PmToggle } from '@/ds'
import { ContractFilters } from './ContractFilters'
import { ContractStats } from './ContractStats'
import { ContractTable } from './ContractTable'
import { DEFAULT_SORT, EMPTY_FILTER, filterContracts, isFiltered, needsAttention, sortContracts, typeOptions } from './logic'
import { RecruiterFilter } from './RecruiterFilter'
import type { Contract, ContractActions, ContractFilter, ContractSort, ContractTab, Recruiter } from './types'

type Props = {
  contracts: Contract[]
  recruiters: Recruiter[]
  /** Whose contracts show first; leave out for everyone's */
  defaultRecruiterId?: string
  onAddContract?: () => void
} & ContractActions

const tabClass = 'h-8 flex-none rounded-none border-0 px-2 pt-0 pb-3 font-normal after:bottom-[-1px]!'

export function ContractsPage({ contracts, recruiters, defaultRecruiterId, onAddContract, ...actions }: Props) {
  const [recruiterId, setRecruiterId] = useState<string | null>(defaultRecruiterId ?? null)
  const [filter, setFilter] = useState<ContractFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<ContractSort>(DEFAULT_SORT)
  const [tab, setTab] = useState<ContractTab>('all')
  const [showWithdrawn, setShowWithdrawn] = useState(false)

  const own = recruiterId ? contracts.filter((c) => c.recruiterId === recruiterId) : contracts
  const attention = own.filter(needsAttention).length
  const shown = sortContracts(filterContracts(own, filter, tab, showWithdrawn), sort)
  const emptyText = isFiltered(filter) ? 'No contracts match your filters' : tab === 'attention' ? 'No contracts need attention' : 'No contracts yet'

  return (
    // The soft yellow fade at the top is from the Figma
    <div className="flex min-h-full flex-col gap-6 bg-white bg-[linear-gradient(to_bottom,rgb(248_233_101/0.2),transparent_117px)] bg-no-repeat px-8 py-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-medium text-gray-900">Contracts</h1>
          <p className="text-sm text-gray-600">All the contracts with the candidate are listed here.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <RecruiterFilter recruiters={recruiters} value={recruiterId} onChange={setRecruiterId} />
          <Button variant="outline" className="h-10 gap-1.5 border-gray-300 px-3.5 text-gray-700" onClick={onAddContract}><img src="/contracts-v3/plus.svg" width={20} height={20} alt="" />Add Contract</Button>
        </div>
      </header>

      <ContractStats contracts={own} />

      <ContractFilters value={filter} onChange={setFilter} types={typeOptions(contracts)} sort={sort} onSortChange={setSort} />

      <div className="flex items-start justify-between gap-4 border-b border-gray-200">
        <Tabs value={tab} onValueChange={(v) => setTab(v as ContractTab)}>
          <TabsList variant="line" className="h-8! gap-3 p-0">
            <TabsTrigger value="all" className={tabClass}>All Contracts</TabsTrigger>
            <TabsTrigger value="attention" className={`${tabClass} text-[#dc6803]! after:bg-[#dc6803]`}>
              Needs Attention
              {attention > 0 && <span className="rounded-full border border-[#dc6803] bg-warning-50 px-2 text-xs font-medium">{attention}</span>}
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex shrink-0 items-center gap-2 text-sm text-gray-600">
          <PmToggle checked={showWithdrawn} onChange={setShowWithdrawn} label="Show Withdrawn" />
          <span aria-hidden className="cursor-pointer" onClick={() => setShowWithdrawn(!showWithdrawn)}>Show Withdrawn</span>
        </div>
      </div>

      {shown.length ? (
        <ContractTable contracts={shown} {...actions} />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
          <p className="text-sm font-medium text-gray-900">{emptyText}</p>
          {isFiltered(filter) && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => setFilter(EMPTY_FILTER)}>Clear Filter</Button>}
        </div>
      )}
    </div>
  )
}
