// Dummy job matches for the "Jobs for You" screen (shown after "Matching jobs for you" in Profile Completion Mobile View).

export type JobMatch = {
  id: string
  title: string
  company: string
  city: string
  /** DKK per hour */
  salary: [number, number]
  task: string
  /** travel time from the candidate's address */
  distanceMin: number
  /** match score, 0–100 */
  match: number
  /** the company has sent an offer */
  offer: boolean
}

export const JOB_MATCHES: JobMatch[] = [
  { id: 'm1', title: 'Carpenter', company: 'MT Højgaard', city: 'Copenhagen', salary: [190, 200], task: 'Gulvreparation, Renovering', distanceMin: 20, match: 97, offer: true },
  { id: 'm2', title: 'Carpenter', company: 'NCC Danmark', city: 'Frederiksberg', salary: [195, 210], task: 'Montering af vinduer og døre', distanceMin: 15, match: 95, offer: true },
  { id: 'm3', title: 'Carpenter for new-build apartments and townhouses', company: 'Enemærke & Petersen', city: 'Valby', salary: [200, 215], task: 'Tømrerarbejde på råhus, Gipsvægge og lofter, Trapper', distanceMin: 25, match: 93, offer: false },
  { id: 'm4', title: 'Carpenter', company: 'Raunstrup', city: 'Hvidovre', salary: [190, 205], task: 'Tagarbejde', distanceMin: 30, match: 91, offer: true },
  { id: 'm5', title: 'Roof carpenter', company: 'Dansk Tagteknik', city: 'Glostrup', salary: [205, 220], task: 'Tagarbejde, Isolering', distanceMin: 35, match: 89, offer: false },
  { id: 'm6', title: 'Carpenter', company: 'Bygma Partner', city: 'Lyngby', salary: [185, 195], task: 'Køkkenmontering', distanceMin: 28, match: 87, offer: false },
  { id: 'm7', title: 'Carpenter', company: 'Hoffmann', city: 'Roskilde', salary: [195, 210], task: 'Renovering, Udskiftning af vinduer', distanceMin: 40, match: 85, offer: true },
  { id: 'm8', title: 'Service carpenter', company: 'Boligselskabet AKB', city: 'Amager', salary: [180, 195], task: 'Spjæld & Service', distanceMin: 22, match: 82, offer: false },
  { id: 'm9', title: 'Carpenter', company: 'CG Jensen', city: 'Taastrup', salary: [190, 200], task: 'Facade & Beklædning', distanceMin: 45, match: 80, offer: false },
  { id: 'm10', title: 'Carpenter', company: 'Lind & Risør', city: 'Ballerup', salary: [195, 205], task: 'Tilbygninger, Gulvlægning', distanceMin: 38, match: 78, offer: false },
]

export const salaryLabel = ([a, b]: [number, number]) => `DKK ${a}-${b}`
export const distanceLabel = (min: number) => `${min} minutes`

/** Search by job title, company, city or task (case-insensitive) */
export const searchMatches = (list: JobMatch[], q: string) => {
  const t = q.trim().toLowerCase()
  if (!t) return list
  return list.filter((j) => [j.title, j.company, j.city, j.task].some((v) => v.toLowerCase().includes(t)))
}
