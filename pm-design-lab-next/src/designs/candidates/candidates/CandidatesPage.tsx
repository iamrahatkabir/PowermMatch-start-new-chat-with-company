'use client'
import { useMemo, useState } from 'react'
import { BriefcaseBusiness, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PmLoadMore } from '@/ds'
import { canMeasure, townOptions, type Place } from '@/lib/locations'
import { CandidateFilters } from './CandidateFilters'
import { CandidateTable } from './CandidateTable'
import { BATCH_SIZE, DEFAULT_SORT, EMPTY_FILTER, filterCandidates, isFiltered, jobTitleOptions, sortCandidates } from './logic'
import type { CandidateFilter, CandidateRow, CandidateSort } from './types'

type Props = {
  candidates: CandidateRow[]
  /** Towns the Location filter can find, also without candidates */
  places?: Place[]
  onExport?: () => void
  onAddCandidate?: () => void
  /** The candidate's name was clicked */
  onView?: (id: string) => void
}

const NO_PLACES: Place[] = []

export function CandidatesPage({ candidates, places = NO_PLACES, onExport, onAddCandidate, onView }: Props) {
  const [filter, setFilter] = useState<CandidateFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<CandidateSort>(DEFAULT_SORT)
  const [selected, setSelected] = useState<string[]>([])
  const [loaded, setLoaded] = useState(BATCH_SIZE)

  const towns = useMemo(() => townOptions(candidates, filter.towns), [candidates, filter.towns])
  const jobTitles = useMemo(() => jobTitleOptions(candidates), [candidates])
  const found = useMemo(() => sortCandidates(filterCandidates(candidates, filter, places), sort), [candidates, filter, places, sort])

  // Rows that disappear must not stay ticked
  const changeFilter = (f: CandidateFilter) => { setFilter(f); setSelected([]); setLoaded(BATCH_SIZE) }
  const changeSort = (s: CandidateSort) => { setSort(s); setLoaded(BATCH_SIZE) }
  const noMatch = isFiltered(filter) && candidates.length > 0
  const measurable = canMeasure(filter.towns, candidates, places)

  return (
    <div className="flex min-h-full flex-col gap-6 bg-white px-8 py-6">
      <div className="flex flex-col gap-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
          <BriefcaseBusiness size={18} strokeWidth={1.5} className="shrink-0 text-gray-500" />
          <ChevronRight size={14} className="shrink-0 text-gray-400" />
          <span aria-current="page" className="rounded-md bg-gray-50 px-2 py-1 font-medium text-gray-700">Candidates</span>
        </nav>
        <header className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="text-2xl font-medium text-gray-900">Candidates ({found.length.toLocaleString('en-US')})</h1>
            <p className="text-sm text-gray-600">All new candidates will be presented here.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="ghost" className="h-10 gap-2 px-4 font-semibold text-gray-600 hover:bg-gray-100" onClick={onExport}><img src="/invoice-v2/export.svg" width={20} height={20} alt="" />Export</Button>
            <Button variant="outline" className="h-10 gap-1.5 border-gray-300 px-3.5 text-gray-700" onClick={onAddCandidate}><img src="/contracts-v3/plus.svg" width={20} height={20} alt="" />Add Candidate</Button>
          </div>
        </header>
      </div>

      <div className="flex flex-col gap-4">
        <CandidateFilters value={filter} onChange={changeFilter} towns={towns} jobTitles={jobTitles} places={places} measurable={measurable} sort={sort} onSortChange={changeSort} />
        {found.length ? (
          <>
            <CandidateTable candidates={found.slice(0, loaded)} allIds={found.map((c) => c.id)} selected={selected} onSelectedChange={setSelected} onView={onView} />
            {loaded < found.length && <PmLoadMore key={loaded} onLoad={() => setLoaded(loaded + BATCH_SIZE)} />}
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">{noMatch ? 'No candidates match your filters' : 'No candidates yet'}</p>
            {noMatch && filter.distance.amount === null && measurable && <p className="-mt-2 text-sm text-gray-600">Add a distance to see candidates near this location</p>}
            {noMatch && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => changeFilter(EMPTY_FILTER)}>Clear Filter</Button>}
          </div>
        )}
      </div>
    </div>
  )
}
