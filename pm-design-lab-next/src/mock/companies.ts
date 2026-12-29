// Companies (Team → Companies). The first rows are written by hand and include the worst cases; the rest are
// generated from the lists below, always the same.
import type { CompanyRow } from '@/designs/companies/companies/types'

const CONSTRUCTION = 'Construction and civil engineering'

const first: CompanyRow[] = [
  // Only a name, phone and town
  { id: 'co1', name: 'Ølstykke Tagservice', phone: '20114509', activeJobs: 0, town: 'Ølstykke', addedAt: '2026-12-28T15:12', status: 'lookingFor' },
  { id: 'co2', name: 'Thisted Totalbyg ApS', online: true, industry: CONSTRUCTION, phone: '20238484', activeJobs: 1, employees: 1, town: 'Thisted', address: 'Storegade 14, 7700', email: 'kontakt@thistedtotalbyg.example', seller: 'Patrick Andre', addedAt: '2026-12-28T10:40', status: 'lookingFor' },
  { id: 'co3', name: 'Såby Snedkeri ApS', online: true, industry: CONSTRUCTION, phone: '20492438', activeJobs: 1, town: 'Kirke Såby', address: 'Hovedgaden 3, 4060', email: 'info@saabysnedkeri.example', seller: 'Las Sabir', addedAt: '2026-12-23T09:05', status: 'lookingFor' },
  { id: 'co4', name: 'Bøgh & Søn', activeJobs: 1, town: 'København', addedAt: '2026-12-22T14:31', status: 'lookingFor' },
  // Worst case: long everything, big numbers
  { id: 'co5', name: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S', online: true, industry: 'Transport, warehousing, logistics and refrigerated distribution', phone: '20224455', activeJobs: 1248, employees: 12480, potential: 10350, town: 'Frederiksberg Kommune', address: 'Christian den Niendes Gade 104, 2000', email: 'administration@skandinavisk-lager-og-distributionscenter.example', seller: 'Maximiliane von Hohenberg-Christoffersen', invoice: 'unpaid', addedAt: '2026-12-21T11:20', status: 'active' },
  { id: 'co6', name: 'Fyrstenborg Carpenter', logo: '/invoice-v2/fyrstenborg.jpg', industry: CONSTRUCTION, phone: '20318616', activeJobs: 3, employees: 8, potential: 4, town: 'København', address: 'Nørregade 4, 1165', seller: 'Patrick Andre', invoice: 'paid', addedAt: '2026-12-18T08:47', status: 'active' },
  // The logo is missing on the server: initials show instead
  { id: 'co7', name: 'Reno Power ApS', logo: '/mock/missing-logo.png', online: true, activeJobs: 1, town: 'Virum', seller: 'Las Sabir', addedAt: '2026-12-17T13:02', status: 'lookingFor' },
  { id: 'co8', name: 'Thylkjcer Aps', logo: '/invoice-v2/thylkjcer.jpg', industry: 'Installation', phone: '20558615', activeJobs: 0, employees: 2, town: 'Lynge', address: 'Skovvej 21, 3540', seller: 'Patrick Andre', invoice: 'unpaid', addedAt: '2026-12-15T16:25', status: 'inactive' },
]

const PREFIXES = ['Nordlys', 'Havnens', 'Vestjysk', 'Fjord', 'Kronborg', 'Skovens', 'Lindholm', 'Østkystens', 'Bakkegård', 'Dahl & Berg', 'Midtby']
const TRADES: [name: string, industry: string | undefined][] = [
  ['Tømrer', CONSTRUCTION], ['El-service', 'Installation'], ['Logistik', 'Transport and logistics'], ['Malerfirma', CONSTRUCTION],
  ['Murer', undefined], ['VVS', 'Installation'], ['Hotel', 'Hotel and restaurant'],
]
const FORMS = ['ApS', 'A/S', 'I/S']
const TOWNS = [['København', '1050'], ['Odense', '5000'], ['Aarhus', '8000'], ['Roskilde', '4000'], ['Virum', '2830'], ['Vejle', '7100'], ['Aalborg', '9000'], ['Køge', '4600']]
const STREETS = ['Vestergade', 'Nørregade', 'Algade', 'Skovvej', 'Parkvej']
const SELLERS = ['Patrick Andre', 'Las Sabir', undefined, 'Mette Kjær', 'Jonas Winther']

const TOTAL = 231
const START = Date.UTC(2026, 11, 14, 14, 5)

// 11 × 7 × 3 = 231 different names; the ones made here are the first 223
const generated: CompanyRow[] = Array.from({ length: TOTAL - first.length }, (_, i) => {
  const [trade, industry] = TRADES[i % TRADES.length]
  const [town, postcode] = TOWNS[(i * 3) % TOWNS.length]
  const status = i % 4 === 1 ? 'active' : i % 13 === 6 ? 'inactive' : 'lookingFor'
  const active = status === 'active'
  return {
    id: `co${first.length + 1 + i}`,
    name: `${PREFIXES[i % PREFIXES.length]} ${trade} ${FORMS[i % FORMS.length]}`,
    online: i % 5 === 2,
    industry,
    phone: i % 9 === 4 ? undefined : String(20000000 + ((i * 7919137) % 79999999)),
    activeJobs: status === 'inactive' ? 0 : i % 4,
    employees: active ? (i % 23) + 1 : undefined,
    potential: active && i % 3 === 0 ? (i % 7) + 1 : undefined,
    town,
    address: `${STREETS[i % STREETS.length]} ${(i % 90) + 1}, ${postcode}`,
    seller: SELLERS[i % SELLERS.length],
    invoice: active ? (i % 3 === 0 ? 'unpaid' : 'paid') : undefined,
    // About 29 hours apart, newest first
    addedAt: new Date(START - i * 29.3 * 3600000).toISOString().slice(0, 16),
    status,
  }
})

export const companyList: CompanyRow[] = [...first, ...generated]
