'use client'
import { PmAppShell } from '@/ds'
import { employeeList } from '@/mock'
import { EmployeesPage } from '../employees/EmployeesPage'

// Prototype only: the page with sample employees inside the lab's header and menu
export function EmployeesPreview() {
  return (
    <PmAppShell active="candidates" flush>
      <EmployeesPage employees={employeeList} />
    </PmAppShell>
  )
}
