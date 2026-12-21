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
  /** Calculator basis (owner, 14.12.2026): fee per hour × hours a day × days a month × the recruiter's share.
   *  Not shown on the site as a formula. */
  calc: {
    /** DKK per hour worked */
    hourlyFee: number
    hoursPerDay: number
    daysPerMonth: number
    /** % of the hourly fee the recruiter gets (PowerMatch keeps the rest) */
    recruiterShare: number
  }
  /** Illustrative DKK per hour, only used in the mock platform dashboard */
  previewSharePerHour: number
}

/** A worker in the platform preview */
export type PreviewWorker = { name: string; trade: Trade; client: string; hoursThisWeek: number; status: 'working' | 'starting' | 'interview' }

/** A job in the platform preview */
export type PreviewJob = { title: string; trade: Trade; client: string; city: string; positions: number; filled: number }

/** One message in the inbox preview (version A platform section) */
export type PreviewMessage = { from: 'them' | 'you' | 'system'; text: string; time: string }

/** A conversation in the inbox preview */
export type PreviewConversation = { name: string; company?: string; kind: 'company' | 'employee'; preview: string; time: string; unread?: number; messages?: PreviewMessage[] }

export type Founder = { name: string; /** e.g. Las Sabir */ fullName?: string; role: string; quote: string; story: string[]; linkedinUrl?: string; /** YouTube embed link (or a video file) for Watch {name}'s Story */ videoUrl?: string }

/** `label` is a short tag above the title, e.g. The Problem or a year */
export type ProofMilestone = { label: string; title: string; text: string }

/** Public review rating shown in the hero */
export type TrustRating = {
  score: string
  reviews: string
  url: string
}

/** How to reach PowerMatch, from powermatch.io/contact (owner, 18.12.2026) */
export type ContactInfo = {
  email: string
  /** As shown, e.g. "+45 32 22 34 24" */
  phone: string
  addressLines: string[]
  /** e.g. "Usually replies within 1–2 hours" */
  replyTime: string
}

/** The site's pages. The header only links to pages, never scrolls to a section (owner, 18.12.2026) */
export type SitePage = 'home' | 'how-it-works' | 'about' | 'contact'

export type RecruitersSiteContent = {
  trustRating: TrustRating
  model: BusinessModel
  /** Companies our own agency works with (hero logo strip) */
  clientLogos: string[]
  clientsLine: string
  journey: JourneyStep[]
  /** Big number above the Proven first stats (total revenue) */
  proofRevenue?: SiteStat
  proofStats: SiteStat[]
  proofMilestones: ProofMilestone[]
  founder: Founder
  workers: PreviewWorker[]
  jobs: PreviewJob[]
  /** Inbox preview in version A's platform section; the first conversation with messages is shown open */
  conversations: PreviewConversation[]
  faqs: Faq[]
  /** Countries recruiters can build an agency in */
  markets: string[]
  contact: ContactInfo
  /** Workers on site at a client (How It Works money journey): photo URLs shown overlapping, the rest as "+N" */
  workersOnSite: { photos: string[]; total: number }
  /** Client shown in the How It Works money journey (round logo + name) */
  flowClient: { name: string; logo: string }
}
