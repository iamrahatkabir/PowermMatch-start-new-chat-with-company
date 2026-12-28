'use client'
import { useState } from 'react'
import { PmAppShell } from '@/ds'
import { defaultPayrollRange, payrollPeriods } from '@/mock'
import { PayrollPage } from '../payroll/PayrollPage'

// Prototype only: shows a pay period when the chosen dates cover its first day
export function PayrollPreview() {
  const [range, setRange] = useState(defaultPayrollRange)
  const periods = payrollPeriods.filter((p) => p.from >= range.from && p.from <= range.to)
  const sum = (key: 'candidates' | 'hours' | 'mileageKm' | 'paymentDkk') => periods.reduce((n, p) => n + p.summary[key], 0)
  return (
    <PmAppShell active="payroll" navCollapsed flush>
      <PayrollPage
        range={range}
        onRangeChange={setRange}
        summary={{ candidates: Math.max(0, ...periods.map((p) => p.summary.candidates)), hours: sum('hours'), mileageKm: sum('mileageKm'), paymentDkk: sum('paymentDkk') }}
        rows={periods.flatMap((p) => p.rows)}
      />
    </PmAppShell>
  )
}
