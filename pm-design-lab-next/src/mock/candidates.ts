// Candidates (Jobs → Candidates). The first rows are written by hand and include the worst cases; the rest are generated
// from the lists below, always the same.
import type { CandidateRow } from '@/designs/candidates/candidates/types'
import { danishPlaces } from './places'

const at = (name: string) => ({ town: name, position: danishPlaces.find((p) => p.name === name)!.position })

const first: CandidateRow[] = [
  { id: 'ca1', name: 'Simone Thorsen', jobTitle: 'Carpenter', email: 'simone.thorsen@example.dk', phone: '28437843', addedAt: '2026-12-29T11:14', drivingLicense: true, status: 'screening' },
  { id: 'ca2', name: 'Robert Fox', photo: '/payroll-v3/robert-fox.png', online: true, rating: 4, email: 'robert.fox@example.dk', phone: '24242444', ...at('København'), address: 'Nørregade 4, 1165', addedAt: '2026-12-28T12:19', drivingLicense: true, ownCar: true, opened: true, status: 'screening' },
  // Signed up without a name
  { id: 'ca3', photo: '/payroll-v3/annette-black.png', jobTitle: 'Carpenter', email: 'annette97@example.dk', phone: '27632547', addedAt: '2026-12-28T07:05', opened: true, status: 'screening' },
  { id: 'ca4', name: 'Zara Kjeldsen', online: true, rating: 2, jobTitle: 'Carpenter', email: 'zara.kjeldsen@example.dk', phone: '23534343', addedAt: '2026-12-28T05:10', opened: true, status: 'presentation' },
  // Worst case: long everything
  { id: 'ca5', name: 'Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen', online: true, rating: 5, jobTitle: 'Refrigeration and Air Conditioning Technician', email: 'maximiliane.alexandra.von.hohenberg-christoffersen@example.dk', phone: '31224455', ...at('Nykøbing Falster'), address: 'Christian den Niendes Gade 104, 4800', addedAt: '2026-12-28T05:06', drivingLicense: true, ownCar: true, status: 'interview' },
  // The photo is missing on the server: initials show instead
  { id: 'ca6', name: 'Emil Nielsen', photo: '/avatars/missing.png', email: 'emil.nielsen@example.dk', phone: '23424242', addedAt: '2026-12-28T05:05', status: 'screening' },
  { id: 'ca7', name: 'Anna Kristensen', online: true, rating: 3, jobTitle: 'Carpenter', email: 'anna.kristensen@example.dk', phone: '25995555', ...at('Odense'), address: 'Vestergade 12, 5000', addedAt: '2026-12-14T08:41', drivingLicense: true, opened: true, status: 'employee' },
  // Only an added date
  { id: 'ca8', name: 'Bo', addedAt: '2026-12-10T10:58', status: 'screening' },
]

const FIRST_NAMES = ['Lars', 'Freja', 'Jonas', 'Ida', 'Peter', 'Rikke', 'Mikkel', 'Clara', 'Søren', 'Maja', 'Anders', 'Camilla', 'Rasmus', 'Louise', 'Frederik', 'Nanna', 'Kasper']
const LAST_NAMES = ['Pedersen', 'Andersen', 'Berg', 'Sørensen', 'Madsen', 'Mortensen', 'Dahl', 'Winther', 'Østergaard', 'Holm', 'Jørgensen', 'Kjær', 'Lind']
const JOB_TITLES = ['Carpenter', undefined, 'Electrician', 'Bricklayer', 'Building Painter', 'Plumber', undefined, 'Warehouse Worker']
const TOWNS: [town: string | undefined, postcode: string][] = [['København', '1050'], [undefined, ''], ['Odense', '5000'], ['Aarhus', '8000'], ['Roskilde', '4000'], ['Vejle', '7100'], ['Aalborg', '9000'], ['Køge', '4600'], ['Virum', '2830']]
const RATINGS = [undefined, 3, undefined, 4, 5, undefined, 2, 1, undefined, 4]
const STATUSES = ['screening', 'screening', 'employee', 'screening', 'presentation', 'screening', 'interview'] as const

const TOTAL = 312
const START = Date.UTC(2026, 11, 9, 14, 5)
const plain = (s: string) => s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa')

const generated: CandidateRow[] = Array.from({ length: TOTAL - first.length }, (_, i) => {
  const firstName = FIRST_NAMES[(i * 3) % FIRST_NAMES.length]
  const lastName = LAST_NAMES[(i * 5 + 4) % LAST_NAMES.length]
  const [town, postcode] = TOWNS[(i * 4) % TOWNS.length]
  const status = STATUSES[i % STATUSES.length]
  return {
    id: `ca${first.length + 1 + i}`,
    name: `${firstName} ${lastName}`,
    online: i % 6 === 1,
    rating: RATINGS[(i * 3) % RATINGS.length],
    jobTitle: JOB_TITLES[(i * 3) % JOB_TITLES.length],
    email: `${plain(firstName)}.${plain(lastName)}${i + 1}@example.dk`,
    phone: i % 11 === 4 ? undefined : String(20000000 + ((i * 7919137) % 79999999)),
    ...(town ? { ...at(town), address: `Skovvej ${(i % 90) + 1}, ${postcode}` } : {}),
    // About 9 hours apart, newest first
    addedAt: new Date(START - i * 9.7 * 3600000).toISOString().slice(0, 16),
    drivingLicense: i % 3 !== 0,
    ownCar: i % 3 === 1,
    opened: status !== 'screening' || i % 4 !== 0,
    status,
  }
})

export const candidateList: CandidateRow[] = [...first, ...generated]
