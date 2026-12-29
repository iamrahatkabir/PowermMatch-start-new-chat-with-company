'use client'
import { useMemo, useRef, useState } from 'react'
import { ChevronRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NotesPagination } from '@/designs/notes-profile/notes/NotesPagination'
import { EmployeeFilters } from './EmployeeFilters'
import { EmployeeTable } from './EmployeeTable'
import { DEFAULT_FILTER, DEFAULT_SORT, EMPTY_FILTER, filterEmployees, isFiltered, optionsOf, PAGE_SIZE, sortEmployees } from './logic'
import type { Employee, EmployeeFilter, EmployeeSort } from './types'

type Props = {
  employees: Employee[]
  onExport?: () => void
  onAddEmployee?: () => void
  /** The employee's name was clicked */
  onView?: (id: string) => void
}

export function EmployeesPage({ employees, onExport, onAddEmployee, onView }: Props) {
  const [filter, setFilter] = useState<EmployeeFilter>(DEFAULT_FILTER)
  const [sort, setSort] = useState<EmployeeSort>(DEFAULT_SORT)
  const [selected, setSelected] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const top = useRef<HTMLDivElement>(null)

  const jobTitles = useMemo(() => optionsOf(employees.map((e) => e.jobTitle)), [employees])
  const towns = useMemo(() => optionsOf(employees.map((e) => e.town)), [employees])
  const found = useMemo(() => sortEmployees(filterEmployees(employees, filter), sort), [employees, filter, sort])

  // Rows that disappear must not stay ticked
  const changeFilter = (f: EmployeeFilter) => { setFilter(f); setSelected([]); setPage(1) }
  const changeSort = (s: EmployeeSort) => { setSort(s); setPage(1) }
  const changePage = (p: number) => { setPage(p); top.current?.scrollIntoView() }

  return (
    <div ref={top} className="flex min-h-full flex-col gap-6 bg-white px-8 py-6">
      <div className="flex flex-col gap-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
          <Users size={18} strokeWidth={1.5} className="shrink-0 text-gray-500" />
          <ChevronRight size={14} className="shrink-0 text-gray-400" />
          <span aria-current="page" className="rounded-md bg-gray-50 px-2 py-1 font-medium text-gray-700">Employees</span>
        </nav>
        <header className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="text-2xl font-medium text-gray-900">Employees ({found.length.toLocaleString('en-US')})</h1>
            <p className="text-sm text-gray-600">All employees under the team will be presented here.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="ghost" className="h-10 gap-2 px-4 font-semibold text-gray-600 hover:bg-gray-100" onClick={onExport}><img src="/invoice-v2/export.svg" width={20} height={20} alt="" />Export</Button>
            <Button variant="outline" className="h-10 gap-1.5 border-gray-300 px-3.5 text-gray-700" onClick={onAddEmployee}><img src="/contracts-v3/plus.svg" width={20} height={20} alt="" />Add Employee</Button>
          </div>
        </header>
      </div>

      <div className="flex flex-col gap-4">
        <EmployeeFilters value={filter} onChange={changeFilter} jobTitles={jobTitles} towns={towns} sort={sort} onSortChange={changeSort} />
        {found.length ? (
          <>
            <EmployeeTable employees={found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} selected={selected} onSelectedChange={setSelected} onView={onView} />
            <NotesPagination page={page} total={found.length} pageSize={PAGE_SIZE} onPageChange={changePage} />
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">{isFiltered(filter) && employees.length ? 'No employees match your filters' : 'No employees yet'}</p>
            {isFiltered(filter) && employees.length > 0 && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => changeFilter(EMPTY_FILTER)}>Clear Filter</Button>}
          </div>
        )}
      </div>
    </div>
  )
}
