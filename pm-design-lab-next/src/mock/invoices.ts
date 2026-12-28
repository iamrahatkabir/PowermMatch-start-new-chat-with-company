// Invoice v2. Invoices 511-504 are from the owner's Figma (statuses renamed: Overdue is Delayed, Draft is Failed); the candidates and 503-502 (worst case) are made up.
import type { Invoice, InvoiceCompany, InvoiceStatus } from '@/designs/invoice-v2/invoice/types'

// Ids decide the avatar colour (Schjotz green, Knud Erik orange, Huse Jkm pink, as in Figma)
const fyrstenborg: InvoiceCompany = { id: 'c1', name: 'Fyrstenborg Carpenter', logo: '/invoice-v2/fyrstenborg.jpg' }
const thylkjcer: InvoiceCompany = { id: 'c2', name: 'Thylkjcer Aps', logo: '/invoice-v2/thylkjcer.jpg' }
const schjotz: InvoiceCompany = { id: 'c3', name: 'Schjotz Byg Aps' }
const knudErik: InvoiceCompany = { id: 'c4', name: 'Knud Erik Stengaard Aps' }
const huseJkm: InvoiceCompany = { id: 'c5', name: 'Huse Jkm Aps' }
const jkmHuse: InvoiceCompany = { id: 'c6', name: 'Jkm Huse Aps', logo: '/invoice-v2/jkm-huse.jpg' }
const longName: InvoiceCompany = { id: 'c7', name: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S' }

const week25 = { periodFrom: '2024-06-17', periodTo: '2024-06-23', effectiveDate: '2024-06-24', dueDate: '2024-06-24' }
const week24 = { periodFrom: '2024-06-10', periodTo: '2024-06-16', effectiveDate: '2024-06-17', dueDate: '2024-06-17' }

const invoice = (number: number, company: InvoiceCompany, amount: number, status: InvoiceStatus, week: typeof week25, candidates: string[]): Invoice => ({
  id: `inv-${number}`, number, company, amount, status, candidates, ...week,
})

export const invoiceList: Invoice[] = [
  invoice(511, fyrstenborg, 22871.25, 'sent', week25, ['Emil Nielsen']),
  invoice(510, schjotz, 33300, 'failed', week25, ['Lars Pedersen', 'Sofie Lund']),
  invoice(509, thylkjcer, 27337.5, 'sent', week25, ['Anna Kristensen']),
  invoice(508, schjotz, 0, 'sent', week25, ['Lars Pedersen']),
  invoice(507, jkmHuse, 14875, 'sent', week24, ['Robert Fox']),
  invoice(506, knudErik, 17425, 'delayed', week24, ['Devon Lane']),
  invoice(505, schjotz, 9137.5, 'paid', week24, ['Sofie Lund']),
  invoice(504, huseJkm, 15355, 'paid', week24, ['Albert Flores']),
  invoice(503, longName, 1399143.63, 'delayed', week24, ['Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen']),
  invoice(502, fyrstenborg, 18640, 'paid', week24, ['Emil Nielsen', 'Floyd Miles']),
]
