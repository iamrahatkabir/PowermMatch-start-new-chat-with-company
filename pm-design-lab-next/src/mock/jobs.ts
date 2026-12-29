// Jobs (Jobs → Jobs). The first rows are written by hand and include the worst cases; the rest are generated from the
// lists below, always the same. Companies come from the company list.
import type { JobRow } from '@/designs/jobs/jobs/types'
import { companyList } from './companies'

const none = { received: 0, screening: 0, presentation: 0, interview: 0, employee: 0 }
const company = (i: number) => ({ id: companyList[i].id, name: companyList[i].name })

const TOWNS: [town: string, postcode: string, position: [number, number]][] = [
  ['København', '1050', [55.676, 12.568]], ['Odense', '5000', [55.404, 10.402]], ['Aarhus', '8000', [56.163, 10.204]],
  ['Roskilde', '4000', [55.642, 12.08]], ['Virum', '2830', [55.796, 12.473]], ['Vejle', '7100', [55.709, 9.536]],
  ['Aalborg', '9000', [57.048, 9.919]], ['Køge', '4600', [55.458, 12.182]], ['Herning', '7400', [56.139, 8.974]],
  ['Kolding', '6000', [55.49, 9.472]], ['Fredericia', '7000', [55.566, 9.753]],
]
const at = (name: string) => {
  const [town, , position] = TOWNS.find(([t]) => t === name)!
  return { town, position }
}

const first: JobRow[] = [
  { id: 'jo1', title: 'Building Painter', ...at('Herning'), company: company(0), wage: { from: 185, to: 195 }, candidates: none, createdAt: '2026-12-29T09:12', status: 'lookingFor' },
  { id: 'jo2', title: 'Carpenter', ...at('Kolding'), company: company(2), wage: { from: 123, to: 234 }, candidates: none, createdAt: '2026-12-29T08:30', status: 'lookingFor' },
  { id: 'jo3', title: 'Carpenter with a permanent partner for residential projects in Odense', ...at('Odense'), address: 'Vestergade 12, 5000', company: company(1), wage: { from: 200, to: 220 }, candidates: { ...none, received: 2, employee: 1 }, createdAt: '2026-12-22T14:05', status: 'lookingFor' },
  // Worst case: long everything, big numbers
  { id: 'jo4', title: 'Refrigeration and air conditioning technician for a large renovation project with company car, tools and accommodation included', town: 'Frederiksberg Kommune', position: [55.678, 12.532], address: 'Christian den Niendes Gade 104, 2000', company: company(4), wage: { from: 1050, to: 1250 }, candidates: { received: 1248, screening: 312, presentation: 128, interview: 100, employee: 104 }, createdAt: '2026-12-17T11:48', status: 'lookingFor' },
  { id: 'jo5', title: 'Carpenter for new construction and renovation in Fredericia', ...at('Fredericia'), company: company(5), wage: { from: 150, to: 200 }, candidates: { ...none, presentation: 2 }, createdAt: '2026-12-04T10:20', status: 'lookingFor' },
  // No town and no wage yet
  { id: 'jo6', title: 'Electrician', company: company(6), candidates: none, createdAt: '2026-12-03T16:41', status: 'notLooking' },
  // One wage instead of a range
  { id: 'jo7', title: 'Plumber', ...at('Virum'), company: company(7), wage: { from: 235, to: 235 }, candidates: { ...none, screening: 3, interview: 1 }, createdAt: '2026-12-03T09:15', status: 'lookingFor' },
]

const TITLES = [
  'Carpenter', 'Building painter for {town} - company car and fun working environment', 'Electrician', 'Bricklayer',
  'Carpenter for new construction and residential projects in {town}', 'Plumber', 'Warehouse Worker',
  'Electrician with company car for housing projects in {town}', 'Truck Driver C+E',
]
const WAGES = [[150, 200], [200, 250], [200, 300], [140, 149], [185, 195], [300, 400], [220, 260]]

const TOTAL = 164
const START = Date.UTC(2026, 11, 2, 14, 5)

const generated: JobRow[] = Array.from({ length: TOTAL - first.length }, (_, i) => {
  const [town, postcode, position] = TOWNS[(i * 3) % TOWNS.length]
  const [from, to] = WAGES[i % WAGES.length]
  const closed = i % 6 === 4
  return {
    id: `jo${first.length + 1 + i}`,
    title: TITLES[i % TITLES.length].replace('{town}', town),
    town,
    position,
    address: `Nørregade ${(i % 90) + 1}, ${postcode}`,
    company: company((i * 5) % 60),
    wage: i % 11 === 9 ? undefined : { from, to },
    candidates: { received: (i * 7) % 5, screening: i % 3, presentation: i % 4 === 1 ? 2 : 0, interview: i % 7 === 3 ? 1 : 0, employee: closed ? 1 : 0 },
    // About 27 hours apart, newest first
    createdAt: new Date(START - i * 27.4 * 3600000).toISOString().slice(0, 16),
    status: closed ? 'notLooking' : 'lookingFor',
  }
})

export const jobList: JobRow[] = [...first, ...generated]
