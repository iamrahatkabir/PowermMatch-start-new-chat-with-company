// Time Registration v2. The opening week is empty, like the owner's screenshot; the three weeks before have hours.
import { addDays, format, parseISO } from 'date-fns'
import type { Mood, TimeRange, TimeRow, TimeStatus, TimeSummary } from '@/designs/time-registration-v2/time/types'

type Person = Pick<TimeRow, 'employee' | 'company'>
type Week = { days: (number | null)[]; drivingKm: number | null; mood: Mood | null; status: TimeStatus }

const people: Person[] = [
  { employee: { id: 'e0', name: 'Anna Kristensen' }, company: 'Nordlys Logistik' },
  { employee: { id: 'e1', name: 'Lars Pedersen' }, company: 'DanTrans A/S' },
  { employee: { id: 'e2', name: 'Mads Holm' }, company: 'Byg & Bo ApS' },
  { employee: { id: 'e3', name: 'Annette Black', photo: '/payroll-v3/annette-black.png' }, company: 'Hotel Havnen' },
  // Worst case: long names, big numbers
  { employee: { id: 'e4', name: 'Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen' }, company: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S' },
  { employee: { id: 'e5', name: 'Emil Nielsen' }, company: 'Volt Service' },
  { employee: { id: 'e6', name: 'Rikke Mortensen' }, company: 'DanTrans A/S' },
  { employee: { id: 'e7', name: 'Sofie Lund' }, company: 'Nordlys Logistik' },
  { employee: { id: 'e8', name: 'Jonas Berg' }, company: 'Byg & Bo ApS' },
  { employee: { id: 'e9', name: 'Ida Sørensen' }, company: 'Hotel Havnen' },
]

const christmasWeek: Record<string, Week> = {
  e0: { days: [450, 450, 480, null, null, null, null], drivingKm: 42, mood: 'good', status: 'approved' },
  e1: { days: [570, 600, 555, null, null, 300, null], drivingKm: 318.5, mood: 'okay', status: 'not-signed' },
  e2: { days: [444, 444, null, null, null, null, null], drivingKm: 0, mood: 'good', status: 'approved' },
  e3: { days: [null, null, 360, 480, 480, 480, 360], drivingKm: null, mood: 'bad', status: 'not-signed' },
  e4: { days: [1440, 1435, 1440, 1425, 1440, 1440, 1440], drivingKm: 12480.75, mood: 'bad', status: 'rejected' },
  e5: { days: [480, 570, 240, null, null, null, null], drivingKm: 86, mood: 'good', status: 'not-signed' },
  e6: { days: [465, 465, 465, null, null, null, 390], drivingKm: 204, mood: null, status: 'approved' },
  e8: { days: [444, 400, null, null, null, null, null], drivingKm: 18, mood: 'okay', status: 'rejected' },
}

// An ordinary week: Monday–Friday, everything approved
const normalWeek: Record<string, Week> = Object.fromEntries(people.slice(0, 9).map((p, i) => [
  p.employee.id,
  { days: [450, 450, 480, 450, i % 2 ? 390 : 420, i === 4 ? 720 : null, null], drivingKm: i * 35, mood: i % 3 ? 'good' : 'okay', status: 'approved' },
]))

// By Monday. `total` = minutes of all 653 employees per weekday
const weeks: Record<string, { byEmployee: Record<string, Week>; total: number[] }> = {
  '2026-12-07': { byEmployee: normalWeek, total: [241200, 243600, 239400, 240300, 221700, 18600, 7200] },
  '2026-12-14': { byEmployee: normalWeek, total: [238500, 240900, 241800, 237600, 219000, 19500, 6900] },
  '2026-12-21': { byEmployee: christmasWeek, total: [196200, 188400, 112230, 14700, 13500, 15900, 7800] },
}
const PAY_PER_HOUR = 205

export const defaultTimeRange: TimeRange = { from: '2026-12-28', to: '2027-01-03' }

/** Everyone's hours in the chosen days, added up per weekday. Driving is per week, so a week counts when one of its worked days is inside. */
export function timeInRange({ from, to }: TimeRange): { rows: TimeRow[]; summary: TimeSummary } {
  const chosen = Object.entries(weeks).map(([monday, week]) => ({
    ...week,
    inside: Array.from({ length: 7 }, (_, i) => { const day = format(addDays(parseISO(monday), i), 'yyyy-MM-dd'); return day >= from && day <= to }),
  }))
  const minutes = chosen.reduce((sum, w) => sum + w.total.reduce((n, m, i) => n + (w.inside[i] ? m : 0), 0), 0)
  return {
    rows: people.map((p) => {
      const row: TimeRow = { ...p, days: Array(7).fill(null), drivingKm: null, mood: null, status: 'not-submitted' }
      for (const { byEmployee, inside } of chosen) {
        const week = byEmployee[p.employee.id]
        if (!week?.days.some((m, i) => m != null && inside[i])) continue
        row.days = row.days.map((sum, i) => { const m = week.days[i]; return m != null && inside[i] ? (sum ?? 0) + m : sum })
        if (week.drivingKm != null) row.drivingKm = (row.drivingKm ?? 0) + week.drivingKm
        row.mood = week.mood ?? row.mood
        row.status = week.status
      }
      return row
    }),
    summary: { employees: 653, minutes, payDkk: Math.round((minutes / 60) * PAY_PER_HOUR) },
  }
}
