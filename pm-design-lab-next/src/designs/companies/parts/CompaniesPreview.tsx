import { PmAppShell } from '@/ds'
import { companyList } from '@/mock'
import { CompaniesPage } from '../companies/CompaniesPage'

// Prototype only: the page with sample companies inside the lab's header and menu
export function CompaniesPreview() {
  return (
    <PmAppShell active="companies" flush>
      <CompaniesPage companies={companyList} />
    </PmAppShell>
  )
}
