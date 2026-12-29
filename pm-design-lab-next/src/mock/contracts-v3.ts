// Contracts v3. The first rows are from the owner's Figma; account types, contact details, recruiter names and the rest are made up.
import type { Contract, ContractParty, ContractStatus, Recruiter } from '@/designs/contracts-v3/contracts/types'

export const contractRecruiters: Recruiter[] = ['Mette Jensen', 'Freja Holm', 'Mikkel Dahl', 'Jonas Mbeki', 'Clara Winther']
  .map((name, i) => ({ id: `r${i + 1}`, name, photo: `/contracts-v3/recruiter-${i + 1}.png` }))

const co = {
  fyrstenborg: { id: 'c1', name: 'Fyrstenborg Carpenter', photo: '/invoice-v2/fyrstenborg.jpg', hasPin: false },
  schjotz: { id: 'c2', name: 'Schjotz Byg Aps', tone: 'green', hasPin: false },
  thylkjcer: { id: 'c3', name: 'Thylkjcer Aps', photo: '/invoice-v2/thylkjcer.jpg', hasPin: true },
  jkm: { id: 'c4', name: 'Jkm Huse Aps', photo: '/invoice-v2/jkm-huse.jpg', hasPin: true },
  huse: { id: 'c5', name: 'Huse Jkm Aps', tone: 'pink', hasPin: true },
  long: { id: 'c6', name: 'Skandinavisk Lager- og Distributionscenter Storkøbenhavn A/S', tone: 'orange', hasPin: false },
} satisfies Record<string, ContractParty>

const ca = {
  aprod: { id: 'p1', name: 'Apród Endre', tone: 'gray', hasPin: true },
  hajdu: { id: 'p2', name: 'Hajdú Szilveszter', photo: '/contracts-v3/hajdu.png', hasPin: false },
  novak: { id: 'p3', name: 'Novák Balázs', tone: 'orange', hasPin: false },
  kiraly: { id: 'p4', name: 'Király Vince', tone: 'purple', hasPin: true },
  balogh: { id: 'p5', name: 'Balogh Imre', photo: '/contracts-v3/balogh.png', hasPin: false },
  kende: { id: 'p6', name: 'Kende Attila', tone: 'rose', hasPin: true },
  emil: { id: 'p7', name: 'Emil Nielsen', tone: 'green', hasPin: true },
  long: { id: 'p8', name: 'Maximiliane Alexandra Frederikke von Hohenberg-Christoffersen', tone: 'purple', hasPin: true },
} satisfies Record<string, ContractParty>

const CONTACTS: Record<string, string> = { c1: 'Peter Fyrstenborg', c2: 'Anders Schjotz', c3: 'Line Thylkjcer', c4: 'Jens Mortensen', c5: 'Hanne Juhl', c6: 'Birgitte Storm' }

const DI = 'Employment contract (DI)'
const DI_DA = 'Ansættelseskontrakt (DI)'
const ENDED = 'Ansættelse afsluttet'
const DISMISSAL = 'Dismissal'

type Row = [number: number, company: keyof typeof co, candidate: keyof typeof ca, type: string, day: string, status: ContractStatus, sent?: boolean]

const build = (recruiterId: string, rows: Row[]): Contract[] => rows.map(([number, company, candidate, type, day, status, sent], i) => {
  const person = ca[candidate]
  return {
    id: `con-${number}`, number, recruiterId, type, status,
    company: co[company], candidate: person,
    accountType: company === 'fyrstenborg' ? 'private' : 'company',
    contactPerson: CONTACTS[co[company].id],
    phone: `+45 20 11 40 0${person.id.slice(1)}`,
    email: `${candidate}@example.dk`,
    // One a day, newest first
    createdAt: `${new Date(Date.UTC(2024, 5, 14 - i)).toISOString().slice(0, 10)}T09:00`,
    effectiveAt: `2024-06-${day}T07:00`,
    sentToCandidate: sent,
  }
})

export const contractList: Contract[] = [
  // 12 signed, 8 not signed, 4 missing details, 2 withdrawn, as in the Figma
  ...build('r1', [
    [877, 'fyrstenborg', 'aprod', DI, '18', 'not-signed'],
    [740, 'schjotz', 'hajdu', DI, '17', 'not-signed'],
    [196, 'thylkjcer', 'novak', DI_DA, '17', 'missing-details'],
    [177, 'schjotz', 'kiraly', DI, '17', 'missing-details'],
    [536, 'jkm', 'balogh', ENDED, '19', 'signed'],
    [883, 'huse', 'kende', DI, '17', 'signed'],
    [178, 'thylkjcer', 'emil', DISMISSAL, '17', 'signed', true],
    [179, 'jkm', 'aprod', DISMISSAL, '17', 'signed'],
    [104512, 'long', 'long', 'Employment contract (DI), fixed term with extended trial period', '16', 'missing-details'],
    [871, 'huse', 'hajdu', DI, '16', 'withdrawn'],
    [866, 'fyrstenborg', 'kiraly', DI, '16', 'not-signed'],
    [861, 'jkm', 'novak', DI_DA, '15', 'not-signed'],
    [858, 'schjotz', 'emil', DI, '15', 'signed', true],
    [852, 'thylkjcer', 'balogh', DI, '14', 'signed'],
    [847, 'huse', 'aprod', DI, '14', 'not-signed'],
    [843, 'fyrstenborg', 'kende', ENDED, '13', 'signed', true],
    [839, 'schjotz', 'novak', DI, '13', 'missing-details'],
    [834, 'jkm', 'hajdu', DI, '12', 'signed'],
    [828, 'thylkjcer', 'kiraly', DI_DA, '12', 'not-signed'],
    [821, 'huse', 'emil', DI, '11', 'signed', true],
    [815, 'schjotz', 'balogh', DI, '11', 'withdrawn'],
    [809, 'fyrstenborg', 'novak', DI, '10', 'not-signed'],
    [802, 'jkm', 'kende', DI, '10', 'signed'],
    [796, 'thylkjcer', 'aprod', DISMISSAL, '07', 'signed', true],
    [790, 'huse', 'kiraly', DI, '06', 'not-signed'],
    [783, 'schjotz', 'hajdu', DI, '05', 'signed'],
  ]),
  ...build('r2', [
    [880, 'jkm', 'emil', DI, '18', 'not-signed'],
    [879, 'long', 'kende', DI_DA, '18', 'signed'],
    [875, 'huse', 'long', DI, '17', 'withdrawn'],
  ]),
  ...build('r3', [
    [874, 'thylkjcer', 'kiraly', DI, '17', 'missing-details'],
    [870, 'fyrstenborg', 'balogh', ENDED, '16', 'signed', true],
  ]),
  ...build('r4', [[868, 'schjotz', 'aprod', DI, '16', 'signed']]),
]
