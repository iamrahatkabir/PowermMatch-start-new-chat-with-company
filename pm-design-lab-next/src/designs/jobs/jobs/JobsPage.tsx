'use client'
import { useMemo, useState } from 'react'
import { BriefcaseBusiness, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PmLoadMore } from '@/ds'
import { canMeasure, townOptions, type Place } from '@/lib/locations'
import { JobFilters } from './JobFilters'
import { JobTable } from './JobTable'
import { BATCH_SIZE, companyOptions, DEFAULT_SORT, EMPTY_FILTER, filterJobs, isFiltered, sortJobs } from './logic'
import type { JobActions, JobFilter, JobRow, JobSort } from './types'

type Props = {
  jobs: JobRow[]
  /** Towns the Location filter can find, also without jobs */
  places?: Place[]
  onExport?: () => void
  onAddJob?: () => void
} & JobActions

const NO_PLACES: Place[] = []

export function JobsPage({ jobs, places = NO_PLACES, onExport, onAddJob, ...actions }: Props) {
  const [filter, setFilter] = useState<JobFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<JobSort>(DEFAULT_SORT)
  const [loaded, setLoaded] = useState(BATCH_SIZE)

  const towns = useMemo(() => townOptions(jobs, filter.towns), [jobs, filter.towns])
  const companies = useMemo(() => companyOptions(jobs), [jobs])
  const found = useMemo(() => sortJobs(filterJobs(jobs, filter, places), sort), [jobs, filter, places, sort])

  const changeFilter = (f: JobFilter) => { setFilter(f); setLoaded(BATCH_SIZE) }
  const changeSort = (s: JobSort) => { setSort(s); setLoaded(BATCH_SIZE) }
  const noMatch = isFiltered(filter) && jobs.length > 0

  return (
    <div className="flex min-h-full flex-col gap-6 bg-white px-8 py-6">
      <div className="flex flex-col gap-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
          <BriefcaseBusiness size={18} strokeWidth={1.5} className="shrink-0 text-gray-500" />
          <ChevronRight size={14} className="shrink-0 text-gray-400" />
          <span aria-current="page" className="rounded-md bg-gray-50 px-2 py-1 font-medium text-gray-700">Jobs</span>
        </nav>
        <header className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="text-2xl font-medium text-gray-900">Jobs ({found.length.toLocaleString('en-US')})</h1>
            <p className="text-sm text-gray-600">All jobs are listed here.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="ghost" className="h-10 gap-2 px-4 font-semibold text-gray-600 hover:bg-gray-100" onClick={onExport}><img src="/invoice-v2/export.svg" width={20} height={20} alt="" />Export</Button>
            <Button variant="outline" className="h-10 gap-1.5 border-gray-300 px-3.5 text-gray-700" onClick={onAddJob}><img src="/contracts-v3/plus.svg" width={20} height={20} alt="" />Add Job</Button>
          </div>
        </header>
      </div>

      <div className="flex flex-col gap-4">
        <JobFilters value={filter} onChange={changeFilter} towns={towns} companies={companies} places={places} measurable={canMeasure(filter.towns, jobs, places)} sort={sort} onSortChange={changeSort} />
        {found.length ? (
          <>
            <JobTable jobs={found.slice(0, loaded)} {...actions} />
            {loaded < found.length && <PmLoadMore key={loaded} onLoad={() => setLoaded(loaded + BATCH_SIZE)} />}
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">{noMatch ? 'No jobs match your filters' : 'No jobs yet'}</p>
            {noMatch && filter.distance.amount === null && canMeasure(filter.towns, jobs, places) && <p className="-mt-2 text-sm text-gray-600">Add a distance to see jobs near this location</p>}
            {noMatch && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => changeFilter(EMPTY_FILTER)}>Clear Filter</Button>}
          </div>
        )}
      </div>
    </div>
  )
}
