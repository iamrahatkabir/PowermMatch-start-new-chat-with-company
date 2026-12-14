// Data shapes for the powermatch.io website (external recruiter platform). Everything the page shows comes in through these.

export type Trade = 'carpenter' | 'electrician' | 'plumber' | 'painter' | 'bricklayer' | 'other'

export type SiteStat = { value: string; label: string }

/** One step of the journey from new recruiter to agency owner */
export type JourneyStep = {
  phase: string
  title: string
  text: string
  /** What the recruiter does in this step */
  you: string[]
  /** What the platform does in this step */
  platform: string[]
}

export type Faq = { question: string; answer: string; topic: 'Experience' | 'Risk & Cost' | 'Earnings' | 'Operations' | 'Getting Started' }

/**
 * How the agency earns. The exact logic is NOT shown on the site (it differs by industry), only ranges and estimates.
 */
export type BusinessModel = {
  /** Share of PowerMatch's hourly fee the recruiter keeps, in %, depends on the industry */
  shareMin: number
  shareMax: number
  /** Monthly earnings of full-time recruiters in our own agency, DKK */
  teamEarningsMin: number
  teamEarningsMax: number
  /** Hidden estimate basis for the calculator: recruiter earnings per active worker per month, DKK (low / high) */
  perWorkerLow: number
  perWorkerHigh: number
  /** Illustrative DKK per hour, only used in the mock platform dashboard */
  previewSharePerHour: number
}

/** A worker in the platform preview */
export type PreviewWorker = { name: string; trade: Trade; client: string; hoursThisWeek: number; status: 'working' | 'starting' | 'interview' }

/** A job in the platform preview */
export type PreviewJob = { title: string; trade: Trade; client: string; city: string; positions: number; filled: number }

export type Founder = { name: string; role: string; quote: string; story: string[]; linkedinUrl?: string }

/** `label` is a short tag above the title, e.g. The Problem or a year */
export type ProofMilestone = { label: string; title: string; text: string }

/** Public review rating shown in the hero */
export type TrustRating = {
  score: string
  reviews: string
  url: string
}

export type RecruitersSiteContent = {
  trustRating: TrustRating
  model: BusinessModel
  /** Companies our own agency works with (hero logo strip) */
  clientLogos: string[]
  clientsLine: string
  journey: JourneyStep[]
  proofStats: SiteStat[]
  proofMilestones: ProofMilestone[]
  founder: Founder
  workers: PreviewWorker[]
  jobs: PreviewJob[]
  faqs: Faq[]
  /** Countries recruiters can build an agency in */
  markets: string[]
}
