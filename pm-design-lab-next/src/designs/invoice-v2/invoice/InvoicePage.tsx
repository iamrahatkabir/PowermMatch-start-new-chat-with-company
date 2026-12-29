'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { InvoiceFilters } from './InvoiceFilters'
import { InvoiceTable } from './InvoiceTable'
import { companyOptions, DEFAULT_SORT, EMPTY_FILTER, filterInvoices, isFiltered, sortInvoices } from './logic'
import type { Invoice, InvoiceFilter, InvoiceSort } from './types'

type Props = {
  invoices: Invoice[]
  onExport?: () => void
  onNewInvoice?: () => void
  onView?: (id: string) => void
  /** The three dots on a row */
  onMore?: (id: string) => void
}

export function InvoicePage({ invoices, onExport, onNewInvoice, onView, onMore }: Props) {
  const [filter, setFilter] = useState<InvoiceFilter>(EMPTY_FILTER)
  const [sort, setSort] = useState<InvoiceSort>(DEFAULT_SORT)
  const [selected, setSelected] = useState<string[]>([])

  const shown = sortInvoices(filterInvoices(invoices, filter), sort)
  // Rows that disappear must not stay ticked
  const changeFilter = (f: InvoiceFilter) => { setFilter(f); setSelected([]) }

  return (
    <div className="flex min-h-full flex-col gap-6 bg-white px-8 py-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-medium text-gray-900">Invoice</h1>
          <p className="text-sm text-gray-600">All the invoices are listed here.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Button variant="ghost" className="h-10 gap-2 px-4 font-semibold text-gray-600 hover:bg-gray-100" onClick={onExport}><img src="/invoice-v2/export.svg" width={20} height={20} alt="" />Export</Button>
          <Button className="h-10 gap-2 px-4 font-semibold hover:bg-brand-dark" onClick={onNewInvoice}><img src="/invoice-v2/plus.svg" width={20} height={20} alt="" />New Invoice</Button>
        </div>
      </header>

      <div className="flex flex-col gap-2">
        <InvoiceFilters value={filter} onChange={changeFilter} companies={companyOptions(invoices)} sort={sort} onSortChange={setSort} />
        {shown.length ? (
          <InvoiceTable invoices={shown} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} onView={onView} onMore={onMore} />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">{isFiltered(filter) ? 'No invoices match your filters' : 'No invoices yet'}</p>
            {isFiltered(filter) && <Button variant="outline" size="lg" className="px-3 text-gray-700" onClick={() => changeFilter(EMPTY_FILTER)}>Clear Filter</Button>}
          </div>
        )}
      </div>
    </div>
  )
}
