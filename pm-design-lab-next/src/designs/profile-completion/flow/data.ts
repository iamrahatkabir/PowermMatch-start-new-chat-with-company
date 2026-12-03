// Profile Completion and Next Steps — fixed content of the step-by-step profile flow
// (roles, task lists, help texts, benefits, policies). Ported 1:1 from "Profile Creation Step by Step V2.html".
import type { Answers, BenefitInfo, BenefitKey, Question } from './types'

/** Images live in public/profile-completion/ */
export const asset = (path: string) => `/profile-completion/${path}`

export const NOW_Y = new Date().getFullYear()

/** [label, image file in roles/] */
export const ROLES: [string, string][] = [
  ['Carpenter', 'carpenter'], ['Bricklayer', 'bricklayer'], ['Electrician', 'electrician'], ['Plumber', 'plumber'], ['Painter', 'painter'],
  ['Machine operator', 'machine'], ['Warehouse & logistics Manager', 'warehouse'], ['Refrigeration tech', 'refrigeration'],
  ['Earth and Concrete Workers', 'concrete'], ['Blacksmith', 'blacksmith'], ['Ventilation Technician', 'venttech'], ['Welder', 'welder'],
  ['Landscaping Gardener', 'landscaping'], ['Sewer Pipe layer', 'sewer'], ['Ventilation', 'ventilation'], ['Paver', 'paver'],
  ['Industrial Technician', 'industrial'], ['CNC Operator', 'cnc'], ['Warehouse and Logistics Employee', 'warehouse2'],
]

/** Roles with a svendebrev (journeyman certificate); the rest get the "school" question */
export const TRADE: Record<string, string> = {
  Carpenter: 'carpentry', Bricklayer: 'bricklaying', Electrician: 'electrical work', Plumber: 'plumbing', Painter: 'painting', Welder: 'welding',
}

export const ADDR = [
  'Sønder Boulevard 45, 1720 København V', 'Sønder Boulevard 52, 1720 København V', 'Istedgade 98, 1650 København V',
  'Matthæusgade 18, 1666 København V', 'Dybbølsgade 41, 1721 København V', 'Vesterbrogade 112, 1620 København V',
]
export const COMPANIES = ['MT Højgaard', 'NCC Danmark', 'Per Aarsleff', 'Enemærke & Petersen', 'CG Jensen', 'Hoffmann', 'Jorton']
export const SCHOOLS = ['TEC – Technical Education Copenhagen', 'Aarhus Tech', 'EUC Syd', 'Mercantec', 'NEXT Uddannelse København', 'AMU Nordjylland']
export const TASKS = ['Nybyg', 'Renovering', 'Tagarbejde', 'Spjæld & Service', 'Tilbygninger', 'Facade & Beklædning']
export const SUB: Record<string, string[]> = {
  Nybyg: ['Tømrerarbejde på råhus', 'Montering af vinduer og døre', 'Gulvlægning', 'Trapper', 'Gipsvægge og lofter'],
  Renovering: ['Udskiftning af vinduer', 'Gulvrenovering', 'Køkkenmontering', 'Badeværelser', 'Isolering'],
  Tagarbejde: ['Tagspær', 'Tagbeklædning', 'Tagvinduer', 'Undertag', 'Tagrender'],
  'Spjæld & Service': ['Reparationer', 'Vedligehold', 'Døre og låse', 'Mindre opgaver'],
  Tilbygninger: ['Fundament og bjælkelag', 'Vægge og rejsning', 'Kviste', 'Carporte og udhuse'],
  'Facade & Beklædning': ['Træbeklædning', 'Facadeplader', 'Vindskeder og sternbrædder', 'Isolering af facade'],
}
export const COURSES = [
  'First aid', 'Scaffolding', 'Asbestos removal', 'Hot work (Varmt arbejde)', 'Fall protection', 'Forklift certificate',
  'Aerial lift certificate', 'Crane operator certificate', 'Wet room membrane', 'Working environment (AMU)', 'Safety on construction sites',
]
export const LIC: [string, string][] = [
  ['B', 'Car and van'], ['BE', 'Car with large trailer'], ['C1', 'Small truck'], ['C1E', 'Small truck with trailer'], ['C', 'Large truck'], ['CE', 'Large truck with trailer'],
]
export const CAR = ['From day one', 'In a couple of weeks', 'In the long term', 'No company car']
export const DIST: [string, number][] = [['20 min', 20], ['30 min', 30], ['40 min', 40], ['60 min', 60]]

export const GIFT_CARDS = ['IKEA', 'Elgiganten', 'Matas', 'TUI', 'SuperGavekortet', 'Bauhaus', 'Nordisk Film', 'JYSK'] as const
export type GiftCard = (typeof GIFT_CARDS)[number]
export const GIFTS: Record<GiftCard, string> = {
  IKEA: 'gc-ikea', Elgiganten: 'gc-elgiganten', Matas: 'gc-matas', TUI: 'gc-tui', SuperGavekortet: 'gc-supergavekort', Bauhaus: 'gc-bauhaus', 'Nordisk Film': 'gc-nordiskfilm', JYSK: 'gc-jysk',
}
export const SUBSCRIPTIONS = ['Wolt+', 'TV2 Play', 'Wash World'] as const
export type Subscription = (typeof SUBSCRIPTIONS)[number]
export const SUBS: Record<Subscription, string> = { 'Wolt+': 'wolt', 'TV2 Play': 'tv2', 'Wash World': 'wash' }

const giftCard = (name: string, file: string, img?: string): BenefitInfo => ({
  kind: 'Gift card in PowerShop', title: `${name} gift card`, tagline: 'Swap your PowerPoints for it',
  img: file === 'hm' ? asset('benefits/gc-hm.png') : asset((img ?? `benefits/gc-${file}.png`).replace(/\.(png|jpg)$/, '-t.png')),
  hero: 'contain', heroBg: '#F9FAFB',
  body: `You earn PowerPoints for every hour you work through PowerMatch. Swap them for a ${name} gift card in PowerShop in the app.`,
  points: ['Points on every hour you work', 'Choose between IKEA, Matas, TUI, H&M and more', 'The gift card is sent to you in the app'],
})
const subscription = (key: string, title: string, tagline: string, body: string): BenefitInfo => ({
  kind: 'Free subscription', title, tagline,
  img: asset(key === 'wash' ? 'benefits/sub-wash-cover.jpg' : `benefits/sub-${key}.png`), hero: 'photo', heroBg: '#101828',
  logo: asset(`benefits/logo-${key}.png`), body, points: ['Included as a PowerMatch benefit', 'Activate it in the PowerMatch app'],
})

/** Benefit detail sheet content, by key */
export const BENINFO: Record<BenefitKey, BenefitInfo> = {
  wolt: subscription('wolt', 'Wolt+', 'Free delivery after the shift', 'Get Wolt+ for free and skip the delivery fee on food and groceries.'),
  tv2: subscription('tv2', 'TV2 Play', 'Evenings, sorted', 'Get TV2 Play for free with series, films and live sport.'),
  wash: subscription('wash', 'Wash World', 'A clean vehicle, every week', 'Get a Wash World car wash subscription for free.'),
  ikea: giftCard('IKEA', 'ikea'), elgiganten: giftCard('Elgiganten', 'elgiganten'), matas: giftCard('Matas', 'matas'), tui: giftCard('TUI', 'tui'),
  hm: giftCard('H&M', 'hm'), bauhaus: giftCard('Bauhaus', 'bauhaus'),
  gg1: giftCard('Ticketmaster', '', 'benefits/gg-1.jpg'), gg2: giftCard('Steakhouse', '', 'benefits/gg-2.png'), gg3: giftCard('Oplevelsesgave', '', 'benefits/gg-3.jpg'),
  gg4: giftCard('Fleggaard', '', 'benefits/gg-4.png'), gg5: giftCard("McDonald's", '', 'benefits/gg-5.jpg'), gg7: giftCard('Lalandia', '', 'benefits/gg-7.jpg'),
  gg8: giftCard('Burger restaurant', '', 'benefits/gg-8.jpg'), gg9: giftCard('Magasin', '', 'benefits/gg-9.png'), gg10: giftCard('Romantisk oplevelse', '', 'benefits/gg-10.jpg'),
  wheel: {
    kind: 'Weekly spin', title: 'Spin wheel', tagline: 'Win prizes every week', hero: 'wheel', heroBg: 'linear-gradient(180deg,#FFFFFF 40%,#FEFBE6)',
    body: 'Spin the wheel once a week in the app. You can win PowerPoints, safety boots, a PS5 or a vacation.', points: ['One free spin every week', 'Prizes are added to your account in the app'],
  },
  swipe: {
    kind: 'Pay', title: 'Salary Swipe', tagline: 'Get paid before payday', hero: 'swipe', heroBg: 'linear-gradient(180deg,#FFFFFF 40%,#EEFBF3)',
    body: 'Swipe in the app to get paid for the hours you have already worked, without waiting for payday.', points: ['Only for hours you have already worked', 'Paid out to your account'],
  },
}

/** Suggested hourly pay range (DKK) */
export const RANGE = { low: 225, sug: 255, max: 290 }

/** The 12 sections: [breadcrumb label, card header] */
export const SECT: [string, string][] = [
  ['Role', 'Choose a role'], ['Location', 'Location'], ['Education', 'Education'], ['Experience', 'Work experience'], ['Requirements', 'Requirements'],
  ['Pay', 'Hourly pay'], ['Photo', 'Profile photo'], ['Video', 'Video introduction'], ['Anything else', 'Anything else?'], ['Contact', 'Contact info'],
  ['Confirm', 'Confirm phone'], ['Review', 'Review'],
]
/** Question → section index */
export const SEC: Partial<Record<Question, number>> = {
  role: 0, reqTitle: 0, reqPhone: 0, reqDone: 0, address: 1, dist: 1, company: 3, from: 3, current: 3, to: 3, tasks: 3, subtasks: 3,
  svend: 2, svendYear: 2, school: 2, courses: 2, prefTasks: 4, avoidTasks: 4, lic: 4, licTypes: 4, car: 4, pay: 5, payPref: 5,
  photo: 6, video: 7, notes: 8, name: 9, phone: 9, code: 10, gdpr: 11, review: 11,
}
/** Questions that are edited together from the review (after editing one, the flow returns to review when the group ends) */
const G: Partial<Record<Question, string>> = {
  address: 'loc', dist: 'loc', company: 'exp', from: 'exp', current: 'exp', to: 'exp', tasks: 'exp', subtasks: 'exp',
  svend: 'edu', svendYear: 'edu', school: 'edu', prefTasks: 'tp', avoidTasks: 'tp', lic: 'lic', licTypes: 'lic', pay: 'pay', payPref: 'pay', phone: 'contact', code: 'contact',
}
export const group = (q: Question): string => G[q] ?? q

/** "What is this?" help per question: [title, body] */
export const WHY: Partial<Record<Question, [string, string]>> = {
  role: ['Why we ask for a role', 'The role tells us which jobs to match you with. Pick the trade you work in. You can add more later.'],
  reqTitle: ['Missing job title', 'Tell us the job you do. We will let you know when we start matching that job.'],
  reqPhone: ['Why your number?', 'We send you one SMS when we add the job title. Nothing else.'],
  address: ['Why we ask where you live', 'We use your address to find jobs close to you. Companies only see the area, not your street.'],
  dist: ['Travel time', 'Pick how long you are willing to travel each way. We only show jobs within this time.'],
  company: ['Your last job', 'Write the company you worked for most recently. Companies want to see where you have worked.'],
  from: ['Start year', 'Pick the year you started. An estimate is fine.'],
  current: ['Still working there?', 'Tell us if this is your current job, so we know your experience is up to date.'],
  to: ['End year', 'Pick the year you stopped. An estimate is fine.'],
  tasks: ['Why we ask for tasks', 'Tasks tell companies what kind of work you know. Pick all that fit.'],
  subtasks: ['Why we ask for details', 'The more precise you are, the better jobs we can match you with. This is optional.'],
  svend: ['Svendebrev', 'A svendebrev is your journeyman certificate. Many companies ask for it. It is fine if you are unskilled or still in training.'],
  svendYear: ['Year', 'Pick the year. An estimate is fine.'],
  school: ['Education', 'Tell us where you learned your trade, for example vocational school or an apprenticeship.'],
  courses: ['Courses', 'Some jobs require certificates like first aid or scaffolding. Pick the ones you have.'],
  prefTasks: ['Preferred tasks', 'Tell us what you like to work with most. We use it to rank your matches.'],
  avoidTasks: ['Tasks to avoid', 'Tell us what you do not want to work with, so we do not match you with those jobs.'],
  lic: ["Driver's license", 'Some jobs require driving to and between sites.'],
  licTypes: ['License types', 'Pick every license type you have, so we match you correctly.'],
  car: ['Company car', 'Some companies offer a company car. Tell us if you want one and when.'],
  payPref: ['Preferred pay', 'The hourly pay you are aiming for, before tax. Companies see it as your wish.'],
  pay: ['Lowest pay', 'We only show jobs that pay at least this much.'],
  photo: ['Profile photo', 'A clear photo of your face helps companies recognise you and builds trust.'],
  video: ['Video introduction', 'A short video shows companies who you are before they call you.'],
  notes: ['Notes', 'Write anything that helps us find the right job, for example dates you are away or tools you own.'],
  gdpr: ['Your data', 'We need your consent to store your profile and share it with companies you are matched with. Tap the links to read the terms and the privacy policy.'],
  name: ['Your name', 'Companies see your name when you are matched.'],
  phone: ['Your phone number', 'We send a code to confirm it. Recruiters use it to call you about jobs.'],
  code: ['The code', 'Enter the 4 digits we sent by SMS. Wait a minute and press "Resend code" if it did not arrive.'],
}

export const HOW = [
  { n: 1, t: 'Create your profile', d: 'Tell us your trade, experience and pay.' },
  { n: 2, t: 'Get matched', d: 'Our algorithm matches you with jobs near you, usually within minutes.' },
  { n: 3, t: 'Start working', d: 'Talk with companies and get hired. It is free for you.' },
]
export const FAQ: [string, string][] = [
  ['Can I change my answers later?', 'Yes, you can edit everything from your profile.'],
  ['Who can see my profile?', 'Only companies you are matched with and our recruiters.'],
  ['Do I have to answer everything?', 'No. Questions with "Skip for now" are optional.'],
]

export const WELCOME_STEPS = [
  { n: 1, img: asset('welcome/step-1-v2.png'), t: 'Answer a few questions', d: 'One at a time. About 2 minutes.' },
  { n: 2, img: asset('welcome/step-2-v3.png'), t: 'Get matched', d: 'We present you to companies near you.' },
  { n: 3, img: asset('welcome/step-3.png'), t: 'Work and enjoy benefits', d: 'Collect points on every hour you work.' },
]

export const A0: Answers = {
  role: null, reqTitle: '', reqPhone: '', address: '', dist: null, worked: null, curCompany: '', curFrom: '', curCurrent: null, curTo: '',
  curTasks: [], curSub: [], exps: [], svend: null, svendYear: '', school: '', eduNone: false, courses: [], prefTasks: [], avoidTasks: [],
  lic: null, licTypes: [], car: null, rate: '', ratePref: '', calc: false, photo: false, video: false, notes: '', gdpr: false, name: '', phone: '', code: '',
}
/** "Fill demo data": a finished profile, opens on the review step */
export const DEMO: Partial<Answers> = {
  role: 'Carpenter', address: ADDR[1], dist: 30, worked: true,
  exps: [
    { company: 'MT Højgaard', from: '2020', to: '', current: true, tasks: ['Renovering', 'Facade & Beklædning'], subtasks: [] },
    { company: 'NCC Danmark', from: '2016', to: '2020', current: false, tasks: ['Nybyg'], subtasks: [] },
  ],
  svend: 'yes', svendYear: '2016', courses: ['First aid', 'Scaffolding'], lic: true, licTypes: ['B'], car: 'From day one',
  rate: '255', ratePref: '275', photo: false, video: false, // skipped, so "Jobs for You" shows the upload prompt
  name: 'Rahat Kabir', phone: '22 45 67 89', code: '2536',
}

export const POLICY = {
  terms: {
    title: 'Terms of use', updated: 'Updated 1 January 2026',
    sections: [
      { h: 'What PowerMatch does', t: 'PowerMatch matches you with companies looking for people with your skills. Using PowerMatch is free for you.' },
      { h: 'Your profile', t: 'You are responsible for the information in your profile being correct. You can change or delete it at any time.' },
      { h: 'Contact from companies', t: 'Companies you are matched with can see your profile and contact you about jobs through PowerMatch.' },
      { h: 'Benefits and points', t: 'Points, gift cards and subscriptions follow the rules shown in the app. They cannot be exchanged for cash.' },
      { h: 'Ending your account', t: 'You can delete your account in the app. We may close accounts that break these terms.' },
    ],
  },
  privacy: {
    title: 'Privacy policy', updated: 'Updated 1 January 2026',
    sections: [
      { h: 'What we collect', t: 'Your name, phone number, address, education, work experience, pay wishes, and your photo and video if you add them.' },
      { h: 'Why we use it', t: 'To match you with relevant jobs, present your profile to companies and contact you about your matches.' },
      { h: 'Who can see it', t: 'Only companies you are matched with and our recruiters. Companies see your area, not your street address.' },
      { h: 'Where it is stored', t: 'Your data is stored securely on servers in the EU and is never sold.' },
      { h: 'Your rights', t: 'Under GDPR you can see, correct, export or delete your data at any time. Write to privacy@powermatch.dk.' },
    ],
  },
}
