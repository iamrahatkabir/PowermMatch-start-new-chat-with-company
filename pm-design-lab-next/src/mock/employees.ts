// Employees. 776 active (the number in the owner's screenshot) and 48 inactive. The first rows are written by hand
// and include the worst cases; the rest are generated from the lists below, always the same.
import type { Employee } from '@/designs/employees/employees/types'

const first: Employee[] = [
  { id: 'e1', name: 'Anna Kristensen', online: true, company: 'Nordlys Logistik', jobTitle: 'Carpenter', email: 'anna.kristensen@example.dk', phone: '85995555', addedAt: '2026-12-14T08:41', address: 'Vestergade 12, 5000', town: 'Odense', status: 'active' },
  { id: 'e2', name: 'Robert Fox', photo: '/payroll-v3/robert-fox.png', company: 'Nordlys Logistik', jobTitle: 'Carpenter', email: 'robert.fox@example.dk', phone: '23423423', addedAt: '2026-12-10T10:58', address: 'Nørregade 4, 5000', town: 'Odense', status: 'active' },
  { id: 'e3', name: 'Mads Holm', online: true, company: 'Byg & Bo ApS', jobTitle: 'Carpenter', email: 'mads.holm@example.dk', phone: '46654747', addedAt: '2026-12-07T13:11', address: 'Skibhusvej 88, 5000', town: 'Odense', status: 'active' },
  // No company or phone yet
  { id: 'e4', name: 'Sofie Lund', jobTitle: 'Building Painter', email: 'sofie.lund@example.dk', addedAt: '2026-12-03T12:44', address: 'Hovedgaden 21, 3460', town: 'Birkerød', status: 'active' },
  // Worst case: long everything
  { id: 'e5', name: 'Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen', online: true, company: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S', jobTitle: 'Refrigeration and Air Conditioning Technician', email: 'maximiliane.alexandra.von.hohenberg-christoffersen@example.dk', phone: '31224455', addedAt: '2026-12-03T12:42', address: 'Christian den Niendes Gade 104, 4800', town: 'Nykøbing Falster', status: 'active' },
  // The photo is missing on the server: initials show instead
  { id: 'e6', name: 'Emil Nielsen', photo: '/avatars/missing.png', jobTitle: 'Electrician', email: 'emil.nielsen@example.dk', addedAt: '2026-12-03T12:40', address: 'Søndergade 9, 7100', town: 'Vejle', status: 'active' },
  { id: 'e7', name: 'Annette Black', photo: '/payroll-v3/annette-black.png', company: 'Hotel Havnen', jobTitle: 'Service Assistant', email: 'annette.black@example.dk', phone: '51882031', addedAt: '2026-12-02T09:15', address: 'Havnegade 2, 1058', town: 'København K', status: 'active' },
  // Only a name and a job title
  { id: 'e8', name: 'Bo', jobTitle: 'Plumber', addedAt: '2026-12-01T16:20', status: 'active' },
]

const FIRST_NAMES = ['Lars', 'Freja', 'Jonas', 'Ida', 'Peter', 'Rikke', 'Mikkel', 'Clara', 'Søren', 'Maja', 'Anders', 'Camilla', 'Rasmus', 'Louise', 'Frederik', 'Nanna', 'Kasper']
const LAST_NAMES = ['Pedersen', 'Andersen', 'Berg', 'Sørensen', 'Madsen', 'Mortensen', 'Dahl', 'Winther', 'Østergaard', 'Holm', 'Jørgensen', 'Kjær', 'Lind']
const JOB_TITLES = ['Carpenter', 'Building Painter', 'Electrician', 'Bricklayer', 'Plumber', 'Warehouse Worker', 'Truck Driver C+E']
const COMPANIES = ['Nordlys Logistik', 'DanTrans A/S', undefined, 'Byg & Bo ApS', 'Volt Service', 'Hotel Havnen', 'Schjotz Byg Aps', undefined, 'Reno Power ApS']
const TOWNS = [['Odense', '5000'], ['Birkerød', '3460'], ['Aarhus', '8000'], ['Roskilde', '4000'], ['Vejle', '7100'], ['Esbjerg', '6700'], ['Aalborg', '9000'], ['Køge', '4600']]
const STREETS = ['Vestergade', 'Nørregade', 'Algade', 'Skovvej', 'Parkvej']

const TOTAL = 824
const INACTIVE = 48
const START = Date.UTC(2026, 11, 1, 14, 5)
const plain = (s: string) => s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa')

const generated: Employee[] = Array.from({ length: TOTAL - first.length }, (_, i) => {
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length]
  const lastName = LAST_NAMES[(i * 5 + 2) % LAST_NAMES.length]
  const [town, postcode] = TOWNS[(i * 3) % TOWNS.length]
  return {
    id: `e${first.length + 1 + i}`,
    name: `${firstName} ${lastName}`,
    online: i % 6 === 1,
    company: COMPANIES[(i * 2) % COMPANIES.length],
    jobTitle: JOB_TITLES[(i * 4 + 1) % JOB_TITLES.length],
    email: `${plain(firstName)}.${plain(lastName)}${i + 1}@example.dk`,
    phone: i % 11 === 4 ? undefined : String(20000000 + ((i * 7919137) % 79999999)),
    // About 11 hours apart, newest first
    addedAt: new Date(START - i * 11.3 * 3600000).toISOString().slice(0, 16),
    address: `${STREETS[i % STREETS.length]} ${(i % 90) + 1}, ${postcode}`,
    town,
    status: i % 17 === 5 && Math.floor(i / 17) < INACTIVE ? 'inactive' : 'active',
  }
})

export const employeeList: Employee[] = [...first, ...generated]
