// Profile Completion and Next Steps — all state and behaviour of the step-by-step profile flow.
// One hook drives both screens (mobile and desktop) so they always show the same step.
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import {
  A0, ADDR, asset, BENINFO, CAR, COMPANIES, COURSES, DEMO, DIST, FAQ, GIFTS, group, HOW, LIC, NOW_Y, POLICY, RANGE, ROLES, SCHOOLS, SEC, SECT,
  SUB, SUBS, TASKS, TRADE, WELCOME_STEPS, WHY, type GiftCard, type Subscription,
} from './data'
import { startPointOf } from './liveJobs'
import { checkAddress, cityOf, digits, eduQuestion, initials, nextQuestion, toggle } from './flow'
import type {
  Answers, BenefitInfo, BenefitKey, ExitView, Option, Permission, PrimaryAction, Question, Reward, SourceKey, StepView,
} from './types'

type State = {
  src: SourceKey | null
  exit: boolean
  exitSeen: boolean
  won: boolean
  wonShown: boolean
  linkSent: boolean
  exitPhone: boolean
  q: Question
  a: Answers
  hist: { q: Question; a: Answers }[]
  picked: string | null
  ret: string | null
  faq: number
  help: 'q' | 'how' | null
  cam: Permission
  mic: Permission
  perm: { kind: 'camera' | 'mic'; for: 'photo' | 'video' } | null
  vstage: 'prep' | 'test' | null
  loc: 'ask' | 'getting' | 'ok' | 'denied' | null
  ben: BenefitKey | null
  policy: 'terms' | 'privacy' | null
  gdprNudge: number
}

const INITIAL: State = {
  src: null, exit: false, exitSeen: false, won: false, wonShown: false, linkSent: false, exitPhone: false,
  q: 'welcome', a: { ...A0 }, hist: [], picked: null, ret: null, faq: 0, help: null, cam: null, mic: null, perm: null, vstage: null,
  loc: null, ben: null, policy: null, gdprNudge: 0,
}

type ChoiceKey = 'dist' | 'curCurrent' | 'svend' | 'lic' | 'car'
type ListKey = 'curTasks' | 'courses' | 'prefTasks' | 'avoidTasks' | 'licTypes'
type TextKey = 'reqTitle' | 'reqPhone' | 'address' | 'curCompany' | 'school' | 'name' | 'phone'
type YearKey = 'curFrom' | 'curTo' | 'svendYear'

function patchOf<K extends keyof Answers>(k: K, v: Answers[K]): Partial<Answers> {
  const p: Partial<Answers> = {}
  p[k] = v
  return p
}

export type FlowOptions = {
  /** Where the candidate came from; the lab can switch it with `setSource` */
  source?: SourceKey
  giftCard?: GiftCard
  subscription?: Subscription
}

export type Crumb = { label: string; current: boolean; done: boolean }
export type HelpModal = { kind: 'text'; title: string; body: string } | { kind: 'how'; steps: typeof HOW }

export type ProfileFlow = {
  q: Question
  view: StepView
  primary: PrimaryAction
  /** Card header (desktop) and its shorter mobile version */
  header: string
  headerMobile: string
  /** Second header line, only on the welcome step */
  headerSub: string | null
  isWelcome: boolean
  isDone: boolean
  /** Role step: "How it works" button and the help cards under the question on mobile */
  isFirst: boolean
  showProgress: boolean
  stepLabel: string
  pct: string
  canBack: boolean
  /** Desktop body uses the full card width (role, review, welcome, done); otherwise max 560px */
  wideBody: boolean
  crumbs: Crumb[]
  faq: { q: string; a: string; open: boolean; onClick: () => void }[]
  media: { title: string; sub: string; web: string } | null
  onMediaAllow: () => void
  onMediaDeny: () => void
  locationAsk: boolean
  onLocationAllow: () => void
  onLocationDeny: () => void
  help: HelpModal | null
  /** "What is this?" next to the question title */
  onHelp: () => void
  onOpenHow: () => void
  onCloseHelp: () => void
  benefit: BenefitInfo | null
  onBenefit: (key: BenefitKey) => void
  onCloseBenefit: () => void
  policy: (typeof POLICY)['terms'] | null
  onClosePolicy: () => void
  onAcceptPolicy: () => void
  exit: ExitView | null
  /** Desktop: the mouse leaves the page at the top → "before you go" popup (once) */
  onExitIntent: (e: MouseEvent<HTMLElement>) => void
  onShowExit: () => void
  source: SourceKey
  setSource: (k: SourceKey) => void
  onBack: () => void
  onRestart: () => void
  onDemo: () => void
}

export function useProfileFlow(opts: FlowOptions = {}): ProfileFlow {
  const [s, setS] = useState<State>(INITIAL)
  const set = (p: Partial<State> | ((st: State) => Partial<State>)) => setS((prev) => ({ ...prev, ...(typeof p === 'function' ? p(prev) : p) }))
  const setA = (p: Partial<Answers>) => setS((prev) => ({ ...prev, a: { ...prev.a, ...p } }))
  const locTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (locTimer.current) clearTimeout(locTimer.current) }, [])

  const a = s.a
  const q = s.q
  const giftCard = opts.giftCard ?? 'IKEA'
  const subscription = opts.subscription ?? 'Wolt+'
  const srcKey: SourceKey = s.src ?? opts.source ?? 'direct'

  // ---- actions -------------------------------------------------------------
  const answer = (patch?: Partial<Answers>) => {
    const e: Answers = { ...a, ...(patch ?? {}) }
    let side = e
    if (q === 'subtasks') {
      side = {
        ...e,
        exps: [...e.exps, { company: e.curCompany, from: e.curFrom, to: e.curCurrent ? '' : e.curTo, current: e.curCurrent, tasks: e.curTasks, subtasks: e.curSub }],
        curCompany: '', curFrom: '', curCurrent: false, curTo: e.curFrom, curTasks: [], curSub: [],
      }
    }
    if (q === 'school' && patch?.school) side = { ...side, eduNone: false }
    if (q === 'payPref' && !side.rate && +side.ratePref) side = { ...side, rate: String(Math.max(0, +side.ratePref - 20)) }
    let n = nextQuestion(q, side)
    let ret = s.ret
    if (ret && group(n) !== ret) { n = 'review'; ret = null }
    set({ q: n, a: side, hist: [...s.hist, { q, a: e }], picked: null, ret })
  }
  const pick = (key: string, patch: Partial<Answers>) => set((st) => ({ picked: key, a: { ...st.a, ...patch } }))
  const back = () => {
    if (!s.hist.length) return
    const h = s.hist[s.hist.length - 1]
    set({ q: h.q, a: h.a, hist: s.hist.slice(0, -1), picked: null, ret: null })
  }
  const edit = (to: Question, patch?: Partial<Answers>) =>
    set({ q: to, a: { ...a, ...(patch ?? {}) }, hist: [...s.hist, { q: 'review', a }], picked: null, ret: group(to) })
  const restart = () => set({ exit: false, exitSeen: false, linkSent: false, q: 'welcome', a: { ...A0 }, hist: [], picked: null, ret: null })
  const demo = () => set({ q: 'review', a: { ...A0, ...DEMO }, hist: [], picked: null, ret: null })

  const takePhoto = () => {
    if (s.cam === 'granted') return setA({ photo: true })
    set({ perm: { kind: 'camera', for: 'photo' } })
  }
  const askMedia = () => {
    const cam = s.cam === 'denied' ? null : s.cam
    const mic = s.mic === 'denied' ? null : s.mic
    if (cam !== 'granted') return set({ cam, mic, perm: { kind: 'camera', for: 'video' } })
    if (mic !== 'granted') return set({ cam, mic, perm: { kind: 'mic', for: 'video' } })
    set({ vstage: 'test' })
  }
  const mediaAllow = () => {
    const p = s.perm
    if (!p) return
    if (p.kind === 'camera') {
      if (p.for === 'photo') return set((st) => ({ cam: 'granted', perm: null, a: { ...st.a, photo: true } }))
      if (s.mic !== 'granted') return set({ cam: 'granted', perm: { kind: 'mic', for: 'video' } })
      return set({ cam: 'granted', perm: null, vstage: 'test' })
    }
    set({ mic: 'granted', perm: null, vstage: 'test' })
  }
  const mediaDeny = () => {
    const p = s.perm
    if (!p) return
    set(p.kind === 'camera' ? { cam: 'denied', perm: null } : { mic: 'denied', perm: null })
  }
  const nudgeGdpr = () => {
    set((st) => ({ gdprNudge: st.gdprNudge + 1 }))
    try { navigator.vibrate?.([40, 50, 40]) } catch { /* not supported */ }
    // Scroll every screen's question area down to the consent box
    setTimeout(() => document.querySelectorAll('[data-gdpr]').forEach((el) => {
      let p = el.parentElement
      while (p && !(p.scrollHeight > p.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(p).overflowY))) p = p.parentElement
      p?.scrollTo({ top: p.scrollHeight, behavior: 'smooth' })
    }), 30)
  }

  // ---- reward from where the candidate came from -------------------------------
  const reward = (): Reward | null => {
    if (srcKey === 'spin' || (srcKey === 'direct' && s.won))
      return { title: '1000 points', phrase: '1000 points', plural: true, kind: 'PowerPoints', img: asset('benefits/rw-coin.png'), size: 46, big: 88 }
    if (srcKey === 'gift')
      return { title: `${giftCard} gift card`, phrase: `${giftCard} gift card`, plural: false, kind: 'PowerShop gift card', img: asset(`benefits/${GIFTS[giftCard] ?? 'gc-ikea'}.png`), size: 60, big: 112 }
    if (srcKey === 'sub')
      return { title: `Free ${subscription}`, phrase: `free ${subscription}`, plural: false, kind: 'Free subscription', img: asset(`benefits/logo-${SUBS[subscription] ?? 'wolt'}.png`), size: 44, big: 80 }
    return null
  }
  const r = reward()

  // ---- the current question ----------------------------------------------------
  const role = a.role && a.role !== '__req' ? a.role : 'Carpenter'
  const lc = role.toLowerCase()
  const co = a.curCompany || 'this company'
  const view: StepView = { title: '', sub: '', hasHelp: false }
  const noop = () => {}
  let primary: PrimaryAction = { show: true, label: 'Continue', arrow: true, disabled: false, tone: 'brand', onClick: () => answer() }
  const cont = (ok: boolean, label?: string) => {
    primary = { show: true, label: label ?? 'Continue', arrow: !label, disabled: !ok, tone: ok ? 'brand' : 'disabled', onClick: ok ? () => answer() : noop }
  }
  const skip = () => { primary = { show: true, label: 'Skip for now', arrow: false, disabled: false, tone: 'muted', onClick: () => answer() } }
  const choice = <K extends ChoiceKey>(key: K, list: [string, Answers[K]][]) => {
    view.choice = list.map(([label, v]): Option => ({
      label, on: s.picked !== null ? s.picked === `${key}:${label}` : a[key] === v, onClick: () => pick(`${key}:${label}`, patchOf(key, v)),
    }))
    cont(a[key] !== null && a[key] !== undefined)
  }
  const multi = (key: ListKey, list: string[], labels?: string[]) => {
    view.multi = list.map((v, i): Option => ({ label: labels ? labels[i] : v, on: a[key].includes(v), onClick: () => setA(patchOf(key, toggle(a[key], v))) }))
  }
  const text = (key: TextKey, label: string, placeholder: string, ok: boolean, o: { sugg?: string[]; prefix?: string; tel?: boolean } = {}) => {
    const qv = a[key].trim().toLowerCase()
    view.input = {
      label, value: a[key], placeholder, inputMode: o.tel ? 'tel' : 'text', prefix: o.prefix,
      onChange: (v) => { setA(patchOf(key, v)); if (key === 'address' && s.loc) set({ loc: null }) },
      onEnter: () => { if (ok) answer() },
      suggestions: (o.sugg ?? [])
        .filter((x) => qv.length >= 1 && x.toLowerCase().includes(qv) && x.toLowerCase() !== qv)
        .slice(0, 5)
        .map((x) => ({ label: x, initial: initials(x), onClick: () => setA(patchOf(key, x)) })),
    }
    cont(ok)
  }
  const years = (key: YearKey, list: string[]) => {
    view.year = { list, value: a[key], onChange: (v) => { if (v) pick(`${key}:${v}`, patchOf(key, v)) } }
    cont(/^\d{4}$/.test(a[key]))
  }
  const plainAlt = (label: string, onClick: () => void): StepView['alt'] => ({ label, onClick, muted: false, loading: false, pin: false, found: false, denied: false })
  const PAST = Array.from({ length: NOW_Y - 1964 }, (_, i) => String(NOW_Y - i))
  const gdprView = (err: boolean): StepView['gdpr'] => ({
    on: a.gdpr, err, shake: err ? s.gdprNudge : 0, onToggle: () => setA({ gdpr: !a.gdpr }),
    onTerms: () => set({ policy: 'terms' }), onPrivacy: () => set({ policy: 'privacy' }),
  })

  switch (q) {
    case 'welcome':
      view.title = r ? `Your ${r.phrase} ${r.plural ? 'are' : 'is'} waiting` : 'Find a job and get benefits on top'
      view.sub = r ? `Create your profile to keep ${r.plural ? 'them' : 'it'}. It takes about 2 minutes.` : 'PowerMatch is free for you.'
      view.welcome = { reward: r, benTitle: r ? 'You also get' : 'Your benefits', steps: WELCOME_STEPS }
      primary.label = 'Get started'
      break
    case 'role':
      view.title = 'Select your role'
      view.sub = 'Choose the trade you work in. You can change this later.'
      view.tiles = ROLES.map(([label, img]) => ({
        label, img: asset(`roles/${img}.png`), on: s.picked !== null ? s.picked === `role:${label}` : a.role === label, onClick: () => pick(`role:${label}`, { role: label }),
      }))
      view.onRequestTile = () => pick('role:__req', { role: '__req' })
      cont(!!a.role)
      break
    case 'reqTitle':
      view.title = 'Which job title are you missing?'
      view.sub = 'We let you know when we start with it.'
      text('reqTitle', 'Job title', 'e.g. Glazier', a.reqTitle.trim().length > 1)
      break
    case 'reqPhone':
      view.title = 'Where can we text you?'
      view.sub = `We send one SMS when ${a.reqTitle || 'the job title'} is added.`
      text('reqPhone', 'Phone', '12 34 56 78', digits(a.reqPhone).length >= 8, { prefix: '+45', tel: true })
      if (digits(a.reqPhone).length >= 8) primary.label = 'Send request'
      primary.arrow = false
      break
    case 'reqDone':
      view.reqDoneText = `We text +45 ${a.reqPhone} when we start with ${a.reqTitle}.`
      primary = { show: true, label: 'Close', arrow: false, disabled: false, tone: 'brand', onClick: restart }
      break
    case 'address': {
      const v = a.address
      const chk = checkAddress(v)
      view.title = 'Where do you live?'
      view.sub = 'Street name, house number and postal code. We use it to find jobs close to you.'
      text('address', 'Address', 'e.g. Istedgade 98, 1650 København V', chk.ok, { sugg: ADDR })
      if (view.input) {
        view.input.warn = chk.ok && !ADDR.includes(v) && chk.looksOdd
        view.input.checks = v.trim().length > 0 && !chk.ok ? chk.checks : undefined
      }
      const busy = s.loc === 'getting' || s.loc === 'ask'
      view.alt = {
        label: busy ? 'Getting your location…' : s.loc === 'denied' ? 'Try again' : 'Use my location',
        onClick: busy ? noop : () => set({ loc: 'ask' }),
        muted: busy, loading: busy, pin: !busy, found: s.loc === 'ok' && a.address === ADDR[1], denied: s.loc === 'denied',
      }
      break
    }
    case 'dist':
      view.title = 'How far can you travel to work?'
      view.sub = 'Count the time from home, one way.'
      choice('dist', DIST)
      break
    case 'company':
      view.title = a.exps.length ? 'Where did you work before that?' : 'Where was your last job?'
      view.sub = a.exps.length ? '' : 'Start with your newest job.'
      text('curCompany', 'Company', 'Enter company name', a.curCompany.trim().length > 1, { sugg: COMPANIES })
      if (!a.exps.length) {
        view.alt = plainAlt("I don't have any experience yet", () => answer({ worked: false, curCompany: '' }))
      } else {
        view.added = a.exps.map((e) => ({ title: e.company, initial: initials(e.company), sub: `${e.from} - ${e.current ? 'Now' : e.to}` }))
        view.alt = plainAlt("I didn't work anywhere before that", () => answer({ worked: false, curCompany: '' }))
        if (!a.curCompany.trim()) primary = { show: true, label: 'Continue', arrow: true, disabled: false, tone: 'brand', onClick: () => answer({ worked: false, curCompany: '' }) }
      }
      break
    case 'from':
      view.title = `When did you start at ${co}?`
      years('curFrom', PAST)
      break
    case 'current':
      view.title = `Do you still work at ${co}?`
      choice('curCurrent', [['Yes, I still work there', true], ['No, I have stopped', false]])
      break
    case 'to':
      view.title = `When did you stop at ${co}?`
      if (a.exps.length && a.curTo) view.sub = `We filled in ${a.curTo}, the year you started at ${a.exps[a.exps.length - 1].company}. Change it if it is not right.`
      years('curTo', PAST.filter((y) => !a.curFrom || +y >= +a.curFrom))
      break
    case 'tasks':
      view.title = `What did you work with at ${co}?`
      view.sub = 'Pick all that fit.'
      multi('curTasks', TASKS)
      cont(a.curTasks.length > 0)
      break
    case 'subtasks':
      view.title = `Which of these did you do at ${co}?`
      view.sub = 'Pick all that fit.'
      view.groups = a.curTasks.map((tk) => ({
        title: tk,
        opts: (SUB[tk] ?? []).map((st): Option => {
          const k = `${tk}|${st}`
          return { label: st, on: a.curSub.includes(k), onClick: () => setA({ curSub: toggle(a.curSub, k) }) }
        }),
      }))
      if (a.curSub.length) cont(true)
      else skip()
      break
    case 'svend':
      view.title = 'Do you have a svendebrev?'
      view.sub = `Tell us if you are trained in ${a.role ? TRADE[a.role] : ''}.`
      choice('svend', [['Ja, jeg har svendebrev', 'yes'], ['Jeg er i lære nu', 'learning'], ['Nej, jeg er ufaglært', 'no']])
      break
    case 'svendYear':
      if (a.svend === 'learning') {
        view.title = 'What year do you expect to finish?'
        years('svendYear', Array.from({ length: 6 }, (_, i) => String(NOW_Y + i)))
      } else {
        view.title = 'What year did you get your svendebrev?'
        years('svendYear', PAST)
      }
      break
    case 'school':
      view.title = 'Where did you learn your trade?'
      view.sub = 'For example vocational school or an apprenticeship.'
      text('school', 'School', 'Enter school name', a.school.trim().length > 1, { sugg: SCHOOLS })
      view.alt = plainAlt("I don't have any education", () => answer({ eduNone: true, school: '' }))
      break
    case 'courses':
      view.title = 'Do you have any of these courses?'
      view.sub = 'Pick all you have.'
      multi('courses', COURSES)
      if (a.courses.length) cont(true)
      else skip()
      break
    case 'prefTasks':
      view.title = 'Which tasks would you prefer to work with?'
      view.sub = 'Pick all you like. You can skip this.'
      // a task is either preferred or avoided: picking it here removes it from "avoid"
      view.multi = TASKS.map((v): Option => ({ label: v, on: a.prefTasks.includes(v),
        onClick: () => setA({ prefTasks: toggle(a.prefTasks, v), avoidTasks: a.avoidTasks.filter((x) => x !== v) }) }))
      if (a.prefTasks.length) cont(true)
      else skip()
      break
    case 'avoidTasks':
      view.title = 'Are there tasks you do not want to work with?'
      view.sub = 'We will not match you with jobs that are mainly these. You can skip this.'
      // always all tasks (even when every task was picked as preferred); picking one removes it from "preferred"
      view.multi = TASKS.map((v): Option => ({ label: v, on: a.avoidTasks.includes(v),
        onClick: () => setA({ avoidTasks: toggle(a.avoidTasks, v), prefTasks: a.prefTasks.filter((x) => x !== v) }) }))
      if (a.avoidTasks.length) cont(true)
      else skip()
      break
    case 'lic':
      view.title = "Do you have a driver's license?"
      choice('lic', [['Yes, I have one', true], ['No', false]])
      break
    case 'licTypes':
      view.title = 'Which license do you have?'
      view.sub = 'Pick all that fit.'
      multi('licTypes', LIC.map((x) => x[0]), LIC.map((x) => `${x[0]} · ${x[1]}`))
      cont(a.licTypes.length > 0)
      break
    case 'car':
      view.title = 'Do you want a company car?'
      choice('car', CAR.map((c): [string, string] => [c, c]))
      break
    case 'payPref': {
      const v = +a.ratePref
      const loc = (a.address.split(',')[1] ?? '').trim() || 'you'
      const st = !v ? null : v > RANGE.max ? 'high' : v < RANGE.low ? 'low' : a.calc && v === RANGE.sug ? 'sug' : 'in'
      view.title = 'What hourly pay do you want?'
      view.sub = 'Before tax. This is the pay you are aiming for.'
      view.pay = {
        label: 'Preferred pay', showCalc: true, rate: a.ratePref,
        onRate: (x) => setA({ ratePref: digits(x).slice(0, 4), calc: false }),
        onCalc: () => setA({ ratePref: String(RANGE.sug), calc: true }),
        idle: !v, idleText: 'Not sure? Press "Calculate salary" and we suggest a rate.',
        sug: st === 'sug', sugText: `We suggest ${RANGE.sug} DKK/hour, based on 128 similar ${lc} jobs near ${loc}.`,
        inRange: st === 'in', inText: `Good. Most similar jobs pay ${RANGE.low}–${RANGE.max} DKK/hour.`,
        low: st === 'low', lowText: `Lower than most similar jobs (${RANGE.low}–${RANGE.max} DKK/hour). You could ask for more.`,
        high: st === 'high', highText: `We have no matching jobs above ${RANGE.max} DKK/hour for your role near ${loc}. Lower it to get matches.`,
        useLabel: `Use ${RANGE.sug} DKK/hour`, onUse: () => setA({ ratePref: String(RANGE.sug), calc: true }),
      }
      cont(v > 0)
      break
    }
    case 'pay': {
      const pf = +a.ratePref || 0
      const v = +a.rate
      const over = v > 0 && v > pf
      view.title = 'What is the lowest pay you will accept?'
      view.sub = 'We only show you jobs that pay at least this.'
      view.pay = {
        label: 'Lowest pay', showCalc: false, rate: a.rate, onRate: (x) => setA({ rate: digits(x).slice(0, 4) }), onCalc: noop,
        idle: !v, idleText: `Your preferred pay is ${pf} DKK/hour.`,
        sug: false, sugText: '',
        inRange: v > 0 && !over && v >= RANGE.low, inText: `Your range: ${v}–${pf} DKK/hour. Companies see both.`,
        low: v > 0 && !over && v < RANGE.low, lowText: `Your range: ${v}–${pf} DKK/hour. Lower than most similar jobs, so you get more matches.`,
        high: over, highText: `This is higher than your preferred pay of ${pf} DKK/hour.`,
        useLabel: `Use ${Math.max(0, pf - 20)} DKK/hour`, onUse: () => setA({ rate: String(Math.max(0, pf - 20)) }),
      }
      cont(v > 0 && !over)
      break
    }
    case 'photo':
      view.title = 'Add a profile photo'
      view.sub = 'A clear photo of your face helps companies recognise you.'
      view.photo = {
        has: a.photo, initials: initials(a.name) || 'LS', camDenied: !a.photo && s.cam === 'denied',
        onTake: takePhoto, onUpload: () => setA({ photo: true }), onRemove: () => setA({ photo: false }),
      }
      if (a.photo) cont(true)
      else skip()
      break
    case 'video': {
      view.title = 'Record a short video'
      view.sub = 'Profiles with a video are contacted more often.'
      const den = s.cam === 'denied' ? 'cam' : s.mic === 'denied' ? 'mic' : null
      const what = den === 'mic' ? 'Microphone' : 'Camera'
      view.video = {
        stage: a.video ? 'has' : s.vstage ?? 'idle',
        onRecord: () => set({ vstage: s.cam === 'granted' && s.mic === 'granted' ? 'test' : 'prep' }),
        perms: [{ label: 'Camera', kind: 'cam', status: s.cam }, { label: 'Microphone', kind: 'mic', status: s.mic }],
        deniedTitle: den ? (den === 'mic' ? 'Microphone is blocked, so companies cannot hear you' : 'Camera is blocked, so we cannot record') : null,
        fix: [`iPhone: Settings → Safari → ${what} → Allow`, `Android/Chrome: tap the lock icon next to the address → ${what} → Allow`],
        onAsk: askMedia, askLabel: den ? 'Try again' : 'Allow camera and microphone',
        onStart: () => set((st) => ({ vstage: null, a: { ...st.a, video: true } })),
        onNoSound: () => set({ mic: 'denied', vstage: 'prep' }),
        onAgain: () => set((st) => ({ vstage: st.cam === 'granted' && st.mic === 'granted' ? 'test' : 'prep', a: { ...st.a, video: false } })),
        tips: ['Your name and where you live', `Your experience as ${lc}`, 'What work you are looking for'],
      }
      if (a.video) cont(true)
      else skip()
      break
    }
    case 'notes':
      view.title = 'Is there anything we need to know?'
      view.sub = 'For example dates you are away, tools you own or the kind of work you prefer. This is optional.'
      view.notes = { value: a.notes, onChange: (v) => setA({ notes: v.slice(0, 500) }), count: `${a.notes.length} / 500` }
      if (a.notes.trim()) cont(true)
      else skip()
      break
    case 'gdpr':
      view.title = 'Accept our terms'
      view.sub = 'Tick the box to continue. Tap a link if you want to read it.'
      view.gdpr = gdprView(false)
      cont(a.gdpr)
      break
    case 'name':
      view.title = 'What is your name?'
      text('name', 'Full name', 'First and last name', a.name.trim().length > 1)
      break
    case 'phone':
      view.title = 'What is your phone number?'
      view.sub = 'We send you a code by SMS.'
      text('phone', 'Phone', '12 34 56 78', digits(a.phone).length >= 8, { prefix: '+45', tel: true })
      break
    case 'code':
      view.title = 'Enter the code'
      view.sub = `We sent a code by SMS to +45 ${a.phone}.`
      view.code = { value: a.code, onChange: (v) => setA({ code: digits(v).slice(0, 4) }), onResend: () => setA({ code: '' }), onChangeNumber: back }
      cont(a.code.length === 4)
      break
    case 'review': {
      view.title = 'Check your answers'
      view.sub = 'Press Edit to change something.'
      const svendLabel = { yes: `Svendebrev ${a.svendYear}`, learning: `In training, finishing ${a.svendYear}`, no: 'Ufaglært' }
      const edu = a.role && TRADE[a.role] ? (a.svend ? svendLabel[a.svend] : '—') : a.eduNone ? 'No education' : a.school || '—'
      const distLabel = a.dist ? ` · ${(DIST.find((d) => d[1] === a.dist)?.[0] ?? '').toLowerCase()}` : ''
      const rows: [string, string, () => void][] = [
        ['Role', role, () => edit('role')],
        ['Location', (a.address || '—') + distLabel, () => edit('address')],
        ['Education', edu, () => edit(eduQuestion(a))],
        ['Courses', a.courses.join(', ') || 'None', () => edit('courses')],
        ['Experience', a.exps.length ? a.exps.map((e) => `${e.company} (${e.from}–${e.current ? 'now' : e.to})`).join(', ') : 'No experience',
          () => edit('company', { exps: [], worked: null, curCompany: '', curFrom: '', curCurrent: null, curTo: '', curTasks: [], curSub: [] })],
        ['Task preferences', (a.prefTasks.length ? `Prefer: ${a.prefTasks.join(', ')}` : 'No preference') + (a.avoidTasks.length ? ` · Avoid: ${a.avoidTasks.join(', ')}` : ''), () => edit('prefTasks')],
        ['Requirements', (a.lic ? `License: ${a.licTypes.join(', ')}` : "No driver's license") + (a.lic && a.car ? ` · Company car: ${a.car}` : ''), () => edit('lic')],
        ['Pay', a.ratePref ? `Preferred ${a.ratePref} DKK/hour · lowest ${a.rate || '—'} DKK/hour` : '—', () => edit('payPref')],
        ['Photo', a.photo ? 'Photo added' : 'No photo', () => edit('photo')],
        ['Video', a.video ? 'Intro video · 0:42' : 'No video', () => edit('video')],
        ['Anything else', a.notes || '—', () => edit('notes')],
        ['Name', a.name || '—', () => edit('name')],
        ['Phone', `+45 ${a.phone}`, () => edit('phone', { code: '' })],
      ]
      view.review = rows.map(([title, value, onEdit]) => ({ title, value, onEdit }))
      view.gdpr = gdprView(s.gdprNudge > 0 && !a.gdpr)
      cont(true, 'Create profile')
      if (!a.gdpr) primary.onClick = nudgeGdpr
      break
    }
    case 'done':
      view.done = { chip: 'Profile created', title: 'Companies can now find you', text: 'See who is interested and message them in the app.', phone: `+45 ${a.phone || '22 45 67 89'}`, reward: r, firstName: a.name.trim().split(/\s+/)[0] ?? '', points: 1000, missing: { photo: !a.photo, video: !a.video, experience: !a.exps.length, courses: !a.courses.length, tasks: !a.prefTasks.length }, initials: initials(a.name) || 'LS', role: lc, city: cityOf(a.address), start: startPointOf(cityOf(a.address), a.address),
        job: a.role ? { title: a.role, key: ROLES.find(([n]) => n === a.role)?.[1] ?? 'carpenter' } : null }
      primary = { show: true, label: 'Download the app', arrow: false, disabled: false, tone: 'brand', onClick: noop }
      break
  }
  view.hasHelp = !!WHY[q]

  // ---- chrome around the question ---------------------------------------------------
  const sec = SEC[q]
  const inSec = sec !== undefined
  const isDone = q === 'done'
  const header = q === 'welcome' ? view.title : q.startsWith('req') ? 'Request a job title' : isDone ? 'Profile created' : SECT[sec ?? 0][1]
  const pctOf = (x: number) => `${Math.round(((x) + 1) / SECT.length * 100)}%`
  const cs = inSec && sec === 10 ? 9 : sec
  const crumbList = SECT.map(([l], i) => ({ label: l === 'Anything else' ? 'Notes' : l, i })).filter((x) => x.i !== 10)

  // ---- "before you go" popup ------------------------------------------------------------
  const phoneOk = digits(a.phone).length >= 8
  const spin = srcKey === 'direct' && !s.wonShown
  const closeExit = () => set((st) => ({ exit: false, wonShown: st.won }))
  const exitView: ExitView | null = s.exit ? {
    ask: !s.linkSent, sent: s.linkSent, spin, won: s.won, onWon: () => set({ won: true }), reward: r,
    title: spin ? (s.won ? 'You won 1000 points' : 'Wait, spin the wheel before you go') : r ? `Your ${r.phrase} ${r.plural ? 'are' : 'is'} waiting` : 'Finish your profile',
    body: spin && !s.won
      ? 'Everyone who creates a profile gets a free spin.'
      : `Finish your profile to keep ${r?.plural ? 'them' : 'it'}. You are ${pctOf(sec ?? 0)} done, so it only takes a minute.`,
    needPhone: !phoneOk || s.exitPhone, phone: a.phone,
    onPhone: (v) => set((st) => ({ exitPhone: true, a: { ...st.a, phone: v } })),
    onFinish: closeExit, onClose: closeExit, onSend: phoneOk ? () => set({ linkSent: true }) : noop, sendDisabled: !phoneOk,
    phoneLabel: `+45 ${a.phone}`,
    sentText: `Your answers are saved${r ? ` and your ${r.phrase} ${r.plural ? 'are' : 'is'} reserved` : ''}. Open the link within 7 days to continue where you left off.`,
  } : null

  const helpTexts = WHY[q]
  return {
    q, view, primary, header,
    headerMobile: header === 'Find a job and get benefits on top' ? 'Find a job and get benefits' : header,
    headerSub: q === 'welcome' && view.sub ? view.sub : null,
    isWelcome: q === 'welcome', isDone, isFirst: q === 'role',
    showProgress: !isDone && inSec, stepLabel: inSec ? `STEP ${(sec ?? 0) + 1} OF ${SECT.length}` : '',
    pct: isDone ? '100%' : pctOf(inSec ? sec ?? 0 : 0),
    canBack: s.hist.length > 0 && !isDone && q !== 'reqDone',
    wideBody: q === 'role' || q === 'review' || q === 'welcome' || isDone,
    crumbs: crumbList.map((x) => ({ label: x.label, current: inSec && x.i === cs, done: isDone || (inSec && cs !== undefined && x.i < cs) })),
    faq: FAQ.map(([fq, fa], i) => ({ q: fq, a: fa, open: s.faq === i, onClick: () => set({ faq: s.faq === i ? -1 : i }) })),
    media: s.perm ? {
      title: s.perm.kind === 'mic' ? '"PowerMatch" Would Like to Access the Microphone' : '"PowerMatch" Would Like to Access the Camera',
      sub: s.perm.kind === 'mic' ? 'So companies can hear you in your video introduction.' : s.perm.for === 'photo' ? 'To take your profile photo.' : 'To record your video introduction.',
      web: s.perm.kind === 'mic' ? 'Use your microphones' : 'Use your cameras',
    } : null,
    onMediaAllow: mediaAllow, onMediaDeny: mediaDeny,
    locationAsk: s.loc === 'ask',
    onLocationAllow: () => {
      set({ loc: 'getting' })
      if (locTimer.current) clearTimeout(locTimer.current)
      locTimer.current = setTimeout(() => set((st) => ({ loc: 'ok', a: { ...st.a, address: ADDR[1] } })), 1200)
    },
    onLocationDeny: () => set({ loc: 'denied' }),
    help: s.help === 'how' ? { kind: 'how', steps: HOW } : s.help === 'q' && helpTexts ? { kind: 'text', title: helpTexts[0], body: helpTexts[1] } : null,
    onHelp: () => set({ help: 'q' }),
    onOpenHow: () => set({ help: 'how' }),
    onCloseHelp: () => set({ help: null }),
    benefit: s.ben ? BENINFO[s.ben] : null,
    onBenefit: (key) => set({ ben: key }),
    onCloseBenefit: () => set({ ben: null }),
    policy: s.policy ? POLICY[s.policy] : null,
    onClosePolicy: () => set({ policy: null }),
    onAcceptPolicy: () => set((st) => ({ policy: null, a: { ...st.a, gdpr: true } })),
    exit: exitView,
    onExitIntent: (e) => {
      if (s.exitSeen || s.exit || ['welcome', 'done', 'reqDone'].includes(q)) return
      const rect = e.currentTarget.getBoundingClientRect()
      if (e.clientY > rect.top + 4) return
      set({ exit: true, exitSeen: true, linkSent: false })
    },
    onShowExit: () => set({ exit: true, exitSeen: true, linkSent: false }),
    source: srcKey,
    setSource: (k) => set({ src: k, won: false, wonShown: false, exitSeen: false, exit: false }),
    onBack: back, onRestart: restart, onDemo: demo,
  }
}

