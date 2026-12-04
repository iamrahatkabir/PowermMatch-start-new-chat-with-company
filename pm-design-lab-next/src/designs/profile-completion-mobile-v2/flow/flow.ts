// Profile Completion and Next Steps — plain helpers: step order and small text utilities
import { TRADE } from './data'
import type { Answers, Question } from './types'

export const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
export const digits = (v: string) => String(v || '').replace(/\D/g, '')
/** Initials of up to 2 words ("MT Højgaard" → "MH") */
export const initials = (n: string) =>
  String(n || '').replace('–', '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/** Education question for the role: svendebrev for trades, school otherwise */
export const eduQuestion = (a: Answers): Question => (a.role && TRADE[a.role] ? 'svend' : 'school')

/** The question that follows `q`, given the answers so far */
export function nextQuestion(q: Question, a: Answers): Question {
  switch (q) {
    case 'welcome': return 'role'
    case 'role': return a.role === '__req' ? 'reqTitle' : 'address'
    case 'reqTitle': return 'reqPhone'
    case 'reqPhone': return 'reqDone'
    case 'address': return 'dist'
    case 'dist': return eduQuestion(a)
    case 'company': return a.worked === false && !a.curCompany.trim() ? 'prefTasks' : 'from'
    case 'prefTasks': return 'avoidTasks'
    case 'avoidTasks': return 'lic'
    case 'from': return a.exps.length ? 'to' : 'current'
    case 'current': return a.curCurrent ? 'tasks' : 'to'
    case 'to': return 'tasks'
    case 'tasks': return 'subtasks'
    case 'subtasks': return 'company'
    case 'svend': return a.svend === 'no' ? 'courses' : 'svendYear'
    case 'svendYear':
    case 'school': return 'courses'
    case 'courses': return 'company'
    case 'lic': return a.lic ? 'licTypes' : 'payPref'
    case 'licTypes': return 'car'
    case 'car': return 'payPref'
    case 'payPref': return 'pay'
    case 'pay': return 'photo'
    case 'photo': return 'video'
    case 'video': return 'notes'
    case 'notes': return 'name'
    case 'name': return 'phone'
    case 'phone': return 'code'
    case 'code': return 'review'
    case 'review': return 'done'
    default: return q
  }
}

/** Address check: street name, house number and 4-digit postal code */
export function checkAddress(v: string) {
  const hasStreet = /[A-Za-zÆØÅæøåÄÖÜäöüé]{2,}/.test(v)
  const hasNo = /(^|[\s,])\d{1,3}[A-Za-z]?(?=[\s,]|$)/.test(v)
  const hasZip = /(^|[\s,])\d{4}(?=[\s,]|$)/.test(v)
  const ok = hasStreet && hasNo && hasZip
  const words = v.match(/[A-Za-zÆØÅæøåÄÖÜäöüé]{2,}/g) ?? []
  const zip = +((v.match(/(^|[\s,])(\d{4})(?=[\s,]|$)/) ?? [])[2] ?? 0)
  const odd = (w: string) => /[^aeiouyæøåäöüé\s]{5,}/i.test(w) || !/[aeiouyæøåäöüé]/i.test(w) || /(.)\1\1/i.test(w)
  return {
    ok,
    checks: [{ label: 'Street name', ok: hasStreet }, { label: 'House number', ok: hasNo }, { label: 'Postal code', ok: hasZip }],
    looksOdd: words.some(odd) || zip < 1000 || zip > 9990,
  }
}

/** Danish city names shown in English where English uses another name */
const CITY_EN: Record<string, string> = { 'København': 'Copenhagen', 'Kobenhavn': 'Copenhagen', 'Århus': 'Aarhus', 'Helsingør': 'Helsingør' }

/**
 * City from a Danish address ("Sønder Boulevard 52, 1720 København V" → "Copenhagen"):
 * the words after the 4-digit postal code, without the district letters (V, K, Ø, NV, C …).
 * Empty string when there is no postal code + city.
 */
export function cityOf(address: string) {
  const m = address.match(/(?:^|[\s,])\d{4}\s+([^,]+)/)
  if (!m) return ''
  const city = m[1].trim().replace(/\s+(?:[A-ZÆØÅ]{1,2})$/, '').trim()
  return CITY_EN[city] ?? city
}
