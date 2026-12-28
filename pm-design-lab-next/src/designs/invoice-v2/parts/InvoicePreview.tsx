'use client'
import { PmAppShell } from '@/ds'
import { invoiceList } from '@/mock'
import { InvoicePage } from '../invoice/InvoicePage'

// Prototype only: the page with sample invoices inside the lab's header and menu
export function InvoicePreview() {
  return (
    <PmAppShell active="invoicing" navCollapsed flush>
      <InvoicePage invoices={invoiceList} />
    </PmAppShell>
  )
}
