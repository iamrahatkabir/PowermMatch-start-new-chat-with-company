// Payroll v3. The first six rows and the totals of 21 May - 20 Jun 2024 are from the owner's Figma.
import type { PayrollRange, PayrollRow, PayrollSummary } from '@/designs/payroll-v3/payroll/types'

type Person = Pick<PayrollRow, 'candidate' | 'company' | 'zenegyProfile' | 'hourlyRate'>

// Ids decide the avatar colour (Devon green, Ronald orange, Albert cyan, Floyd rosé, as in Figma)
const people: Person[] = [
  { candidate: { id: 'p1', name: 'Robert Fox', photo: '/payroll-v3/robert-fox.png', photoBackground: '#d7e3e8' }, company: 'Nordlys Logistik', zenegyProfile: 'created', hourlyRate: 200 },
  { candidate: { id: 'p4', name: 'Devon Lane' }, company: 'DanTrans A/S', zenegyProfile: 'created', hourlyRate: 200 },
  { candidate: { id: 'p5', name: 'Ronald Richards' }, company: 'Byg & Bo ApS', zenegyProfile: 'missing', hourlyRate: 200 },
  { candidate: { id: 'p6', name: 'Albert Flores' }, company: 'Volt Service', zenegyProfile: 'created', hourlyRate: 200 },
  { candidate: { id: 'p2', name: 'Annette Black', photo: '/payroll-v3/annette-black.png' }, company: 'Hotel Havnen', zenegyProfile: 'created', hourlyRate: 200 },
  { candidate: { id: 'p7', name: 'Floyd Miles' }, company: 'Nordlys Logistik', zenegyProfile: 'missing', hourlyRate: 200 },
  // Worst case: long names, big amounts
  { candidate: { id: 'p8', name: 'Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen' }, company: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S', zenegyProfile: 'missing', hourlyRate: 1185.5 },
  { candidate: { id: 'p9', name: 'Sofie Lund' }, company: 'Nordlys Logistik', zenegyProfile: 'created', hourlyRate: 175 },
]

const row = (period: string, i: number, workdays: number, hours: number, supplement: number, total: number): PayrollRow => ({
  ...people[i], id: `${period}-${people[i].candidate.id}`, workdays, workMinutes: Math.round(hours * 60), supplement, total,
})

export const defaultPayrollRange: PayrollRange = { from: '2024-05-21', to: '2024-06-20' }

export const payrollPeriods: { from: string; to: string; summary: PayrollSummary; rows: PayrollRow[] }[] = [
  {
    from: '2024-04-21', to: '2024-05-20',
    summary: { candidates: 118, hours: 1190, mileageKm: 498, paymentDkk: 361420 },
    rows: [row('apr', 0, 18, 133.5, 180, 26880), row('apr', 1, 20, 148, 0, 29600), row('apr', 3, 9, 66.25, 95.5, 13345.5)],
  },
  {
    ...defaultPayrollRange,
    summary: { candidates: 124, hours: 1254, mileageKm: 562, paymentDkk: 387138 },
    rows: [
      row('may', 0, 4, 160, 231, 25865), row('may', 1, 12, 160, 231, 4872), row('may', 2, 17, 160, 231, 4872),
      row('may', 3, 22, 160, 231, 4872), row('may', 4, 7, 160, 231, 4872), row('may', 5, 26, 160, 231, 4872),
      row('may', 6, 31, 248.75, 104250.5, 1399143.63), row('may', 7, 0, 0, 0, 0),
    ],
  },
]
