// Profile Completion and Next Steps — data shapes for the step-by-step profile flow

export type Question =
  | 'welcome' | 'role' | 'reqTitle' | 'reqPhone' | 'reqDone' | 'address' | 'dist'
  | 'company' | 'from' | 'current' | 'to' | 'tasks' | 'subtasks'
  | 'svend' | 'svendYear' | 'school' | 'courses' | 'prefTasks' | 'avoidTasks'
  | 'lic' | 'licTypes' | 'car' | 'payPref' | 'pay' | 'photo' | 'video' | 'notes'
  | 'gdpr' | 'name' | 'phone' | 'code' | 'review' | 'done'

export type Experience = { company: string; from: string; to: string; current: boolean | null; tasks: string[]; subtasks: string[] }

/** Everything the candidate answers. `cur*` = the job being entered right now; `exps` = jobs already added. */
export type Answers = {
  role: string | null // role label, or '__req' = "Can't find your job title?"
  reqTitle: string
  reqPhone: string
  address: string
  dist: number | null // minutes, one way
  worked: boolean | null
  curCompany: string
  curFrom: string
  curCurrent: boolean | null
  curTo: string
  curTasks: string[]
  curSub: string[] // 'Task|Subtask'
  exps: Experience[]
  svend: 'yes' | 'learning' | 'no' | null
  svendYear: string
  school: string
  eduNone: boolean
  courses: string[]
  prefTasks: string[]
  avoidTasks: string[]
  lic: boolean | null
  licTypes: string[]
  car: string | null
  rate: string // lowest pay, DKK/hour
  ratePref: string // preferred pay, DKK/hour
  calc: boolean // ratePref came from "Calculate salary"
  photo: boolean
  video: boolean
  notes: string
  gdpr: boolean
  name: string
  phone: string
  code: string
}

/** Where the candidate came from (changes the welcome / exit texts) */
export type SourceKey = 'direct' | 'spin' | 'gift' | 'sub'

export type Reward = { title: string; phrase: string; plural: boolean; kind: string; img: string; size: number; big: number }

export type BenefitKey =
  | 'wolt' | 'tv2' | 'wash' | 'ikea' | 'elgiganten' | 'matas' | 'tui' | 'hm' | 'bauhaus'
  | 'gg1' | 'gg2' | 'gg3' | 'gg4' | 'gg5' | 'gg7' | 'gg8' | 'gg9' | 'gg10' | 'wheel' | 'swipe'

export type BenefitInfo = {
  kind: string
  title: string
  tagline: string
  body: string
  points: string[]
  heroBg: string
  /** contain = product image centered · photo = cover photo · wheel / swipe = animation */
  hero: 'contain' | 'photo' | 'wheel' | 'swipe'
  img?: string
  logo?: string
}

export type Option = { label: string; on: boolean; onClick: () => void }

export type InputView = {
  label: string
  value: string
  placeholder: string
  inputMode: 'text' | 'tel'
  prefix?: string
  onChange: (v: string) => void
  onEnter: () => void
  /** address only: what is still missing */
  checks?: { label: string; ok: boolean }[]
  /** address only: looks complete but unusual */
  warn?: boolean
  suggestions: { label: string; initial: string; onClick: () => void }[]
}

export type PayView = {
  label: string
  showCalc: boolean
  rate: string
  onRate: (v: string) => void
  onCalc: () => void
  idle: boolean
  idleText: string
  sug: boolean
  sugText: string
  inRange: boolean
  inText: string
  low: boolean
  lowText: string
  high: boolean
  highText: string
  useLabel: string
  onUse: () => void
}

export type Permission = 'granted' | 'denied' | null

export type VideoView = {
  stage: 'idle' | 'prep' | 'test' | 'has'
  onRecord: () => void
  perms: { label: string; kind: 'cam' | 'mic'; status: Permission }[]
  deniedTitle: string | null
  fix: string[]
  onAsk: () => void
  askLabel: string
  onStart: () => void
  onNoSound: () => void
  onAgain: () => void
  tips: string[]
}

export type GdprView = { on: boolean; err: boolean; shake: number; onToggle: () => void; onTerms: () => void; onPrivacy: () => void }

/** What the question area shows for the current step. Only the parts that apply are set. */
export type StepView = {
  title: string
  sub: string
  hasHelp: boolean
  welcome?: { reward: Reward | null; benTitle: string; steps: { n: number; img: string; t: string; d: string }[] }
  tiles?: { label: string; img: string; on: boolean; onClick: () => void }[]
  onRequestTile?: () => void
  added?: { title: string; initial: string; sub: string }[]
  choice?: Option[]
  multi?: Option[]
  groups?: { title: string; opts: Option[] }[]
  input?: InputView
  year?: { list: string[]; value: string; onChange: (v: string) => void; /** default "Year" */ label?: string }
  pay?: PayView
  photo?: { has: boolean; initials: string; camDenied: boolean; onTake: () => void; onUpload: () => void; onRemove: () => void }
  video?: VideoView
  notes?: { value: string; onChange: (v: string) => void; count: string }
  code?: { value: string; onChange: (v: string) => void; onResend: () => void; onChangeNumber: () => void }
  review?: { title: string; value: string; onEdit: () => void }[]
  gdpr?: GdprView
  reqDoneText?: string
  done?: { chip: string; title: string; text: string; phone: string; reward: Reward | null; firstName: string; points: number
    /** skipped during the flow → "Jobs for You" asks for them */
    missing: { photo: boolean; video: boolean; experience: boolean; courses: boolean; tasks: boolean }
    /** for the photo / video pages opened from Jobs for You */
    initials: string; role: string
    /** city from the candidate's address ("Copenhagen"), '' if unknown → the matching map says "Live jobs in <city>" */
    city: string
    /** where the matching map starts (city, else postal-code area), null → default tour */
    start: { lat: number; lon: number } | null
    /** the role they look for ("Carpenter" + image key "carpenter"): the matching map only shows jobs for it; null → mixed trades */
    job: { title: string; key: string } | null }
  alt?: { label: string; onClick: () => void; muted: boolean; loading: boolean; pin: boolean; found: boolean; denied: boolean }
}

export type PrimaryAction = { show: boolean; label: string; arrow: boolean; disabled: boolean; tone: 'brand' | 'muted' | 'disabled'; onClick: () => void }

export type ExitView = {
  ask: boolean
  sent: boolean
  spin: boolean
  won: boolean
  onWon: () => void
  reward: Reward | null
  title: string
  body: string
  needPhone: boolean
  phone: string
  onPhone: (v: string) => void
  onFinish: () => void
  onClose: () => void
  onSend: () => void
  sendDisabled: boolean
  phoneLabel: string
  sentText: string
}
