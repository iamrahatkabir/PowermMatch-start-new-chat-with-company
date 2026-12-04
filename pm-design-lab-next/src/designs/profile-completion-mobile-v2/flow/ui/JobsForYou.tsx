'use client'
// "Jobs for You" (Profile Completion Mobile View, shown after "Matching jobs for you").
// Built from the owner's screenshot of the product: header, search + filter + sort, job match cards, "See more matches".
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/lib/cx'
import { ArrowDownUp, BadgeCheck, BriefcaseBusiness, Download, Mail, Menu, MessageSquare, Radar, Search, SlidersHorizontal, UserRoundPen } from 'lucide-react'
import { APP_PROMPT_SECONDS, AppBenefitsSheet } from './AppBenefitsSheet'
import { UploadStep } from './UploadStep'
import { Checklist, FIRST_PROMPT_SECONDS, REPROMPT_SECONDS, UPLOAD_ITEMS, UPLOAD_POINTS, UploadPrompt, type Missing, type UploadItem } from './UploadPrompt'
import { asset } from '../data'
import { distanceLabel, JOB_MATCHES, salaryLabel, searchMatches, type JobMatch } from '../matches'

/** What the matching found: jobs · no jobs because details are missing · no jobs right now (we notify them) */
export type JobsResult = 'matches' | 'missing' | 'none'

type Props = {
  /** default 'matches'. 'missing': the list is replaced by the checklist of missing details (once all are added, the jobs show);
   *  'none': "We are still matching you" + we send an SMS and email when a match is ready */
  result?: JobsResult
  /** candidate's phone ("+45 22 45 67 89"), shown on the 'none' screen */
  phone?: string
  /** All matches, best first (default: dummy carpenter matches) */
  matches?: JobMatch[]
  /** How many cards to show before "See more matches" */
  pageSize?: number
  logo: string
  /** photo / video / work experience skipped in the flow → PowerPoints pop-up (see the timing below) */
  missing?: Missing
  /** shown in the photo circle on the photo page */
  initials?: string
  /** candidate's trade, lower case (video tips) */
  role?: string
  /** logo on the photo / video pages (same as the profile flow) */
  stepLogo?: string
  onOpenJob?: (job: JobMatch) => void
  onFilter?: () => void
  onSort?: () => void
  onMenu?: () => void
  /** "Download the app" in the app benefits pop-up (App Store / Google Play) */
  onDownloadApp?: () => void
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="truncate text-base font-medium text-gray-900" title={value}>{value}</span>
    </div>
  )
}

/** Short "Complete your details" banner on top of the list while something from the profile flow is still missing.
 *  The button opens the PowerPoints checklist pop-up. */
function CompleteDetails({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-[#FCE7A2] py-2.5 pr-2.5 pl-2.5"
      style={{ background: 'linear-gradient(100deg, #FEF7C3 0%, #FFF4E0 55%, #FFE9D6 100%)' }}>
      <img src={asset('benefits/coin-star.png')} alt="" className="size-8 flex-none object-contain" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm leading-5 font-semibold text-gray-900">Complete your details</span>
        <span className="truncate text-xs leading-[18px] text-gray-600">Get hired 20% more often</span>
      </span>
      <button onClick={onOpen}
        className="h-8 flex-none cursor-pointer rounded-lg border-0 bg-gray-900 px-2.5 text-[13px] font-semibold whitespace-nowrap text-white hover:bg-gray-800">Complete details</button>
    </div>
  )
}

/** No jobs because details are missing: what is missing, as the same checklist as the PowerPoints pop-up */
function MissingDetails({ asked, added, onAdd }: { asked: UploadItem[]; added: UploadItem[]; onAdd: (k: UploadItem) => void }) {
  const left = asked.filter((k) => !added.includes(k)).length
  return (
    <div className="mt-4 flex flex-col">
      <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50 px-5 py-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700"><UserRoundPen size={26} /></span>
        <span className="mt-4 text-lg leading-7 font-semibold text-gray-900 text-balance">Add a few details to see jobs</span>
        <span className="mt-1 max-w-[300px] text-sm text-gray-600 text-pretty">Companies need to know a bit more about you before we can match you with jobs.</span>
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-3">
        <span className="text-xs font-semibold tracking-[0.06em] whitespace-nowrap text-gray-500 uppercase">{left} {left === 1 ? 'detail' : 'details'} missing</span>
        <span className="truncate text-xs font-medium text-[#DC6803]">+{UPLOAD_POINTS} PP each</span>
      </div>
      <Checklist asked={asked} added={added} onAdd={onAdd} className="mt-3" />
    </div>
  )
}

/** No jobs right now: we keep matching and send an SMS and email when a match is ready */
function StillMatching({ phone }: { phone?: string }) {
  return (
    <div className="mt-4 flex flex-col">
      <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50 px-5 py-7 text-center">
        <span className="relative flex size-14 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-brand" style={{ animation: 'pmRing 1.8s ease-out infinite' }} />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-brand text-gray-900"><Radar size={26} /></span>
        </span>
        <span className="mt-5 text-lg leading-7 font-semibold text-gray-900 text-balance">We are still matching you</span>
        <span className="mt-1 max-w-[300px] text-sm text-gray-600 text-pretty">There are no jobs that fit you right now. We keep looking every day and let you know as soon as we find one.</span>
      </div>
      <span className="mt-6 text-xs font-semibold tracking-[0.06em] text-gray-500 uppercase">We will notify you by</span>
      <div className="mt-3 flex flex-col divide-y divide-gray-200 rounded-2xl border border-gray-200">
        <div className="flex items-center gap-3 p-4">
          <span className="flex size-10 flex-none items-center justify-center rounded-full bg-gray-100 text-gray-700"><MessageSquare size={20} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="text-base font-medium text-gray-900">SMS</span>
            <span className="truncate text-sm text-gray-500">{phone ? `To ${phone}` : 'To your phone number'}</span>
          </span>
        </div>
        <div className="flex items-center gap-3 p-4">
          <span className="flex size-10 flex-none items-center justify-center rounded-full bg-gray-100 text-gray-700"><Mail size={20} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="text-base font-medium text-gray-900">Email</span>
            <span className="truncate text-sm text-gray-500">To the email on your profile</span>
          </span>
        </div>
      </div>
    </div>
  )
}

/** Soft green arcs on the right of the match bar (as in the product design) */
const ARCS = {
  backgroundImage: 'radial-gradient(circle at 115% 300%, #D9F9E4 0 118px, #E9FCF0 118px 136px, #DCFAE6 136px 172px, #E9FCF0 172px 190px, #E1FBEA 190px 232px, transparent 232px)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, #000 30%)',
  maskImage: 'linear-gradient(to right, transparent, #000 30%)',
}

function MatchCard({ job, onOpen }: { job: JobMatch; onOpen?: () => void }) {
  return (
    <button onClick={onOpen} className="relative flex w-full cursor-pointer flex-col rounded-xl border border-gray-200 bg-white p-4 text-left hover:border-gray-300">
      {job.offer && (
        <span className="absolute top-3 right-3 rounded-full border border-[#ABEFC6] bg-[#ECFDF3] px-2 py-px text-xs leading-[18px] font-medium whitespace-nowrap text-[#067647]">Offer</span>
      )}
      <div className={cx('flex items-center gap-3', job.offer && 'pr-14')}>
        <span className="flex size-10 flex-none items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-700"><BriefcaseBusiness size={20} /></span>
        <span className="line-clamp-2 min-w-0 flex-1 text-[17px] leading-6 font-medium text-gray-900">{job.title}</span>
      </div>

      {/* match score bar */}
      <div className="relative mt-6 flex h-9 items-center gap-2 overflow-hidden rounded-lg bg-[#ECFDF3] px-3">
        <span className="pointer-events-none absolute inset-y-0 right-0 w-[60%]" style={ARCS} aria-hidden />
        <BadgeCheck size={20} className="relative flex-none fill-[#17B26A] text-white" />
        <span className="relative text-[15px] leading-[22px] font-medium whitespace-nowrap text-gray-900">{job.match}% Match</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
        <Field label="City" value={job.city} />
        <Field label="Salary" value={salaryLabel(job.salary)} />
        <Field label="Task" value={job.task} />
        <Field label="Distance" value={distanceLabel(job.distanceMin)} />
      </div>
    </button>
  )
}

export function JobsForYou({ result = 'matches', phone, matches = JOB_MATCHES, pageSize = 5, logo, missing, initials = 'LS', role, stepLogo, onOpenJob, onFilter, onSort, onMenu, onDownloadApp }: Props) {
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(pageSize)
  const found = searchMatches(matches, q)
  const list = found.slice(0, shown)

  // Pop-ups, one at a time:
  // 1. "Download the app" (benefits): once, APP_PROMPT_SECONDS after landing (also any time from the sticky button)
  // 2. photo/video upload: FIRST_PROMPT_SECONDS after the benefits pop-up is closed, then every REPROMPT_SECONDS
  //    while photo/video is still missing
  const [asked] = useState<UploadItem[]>(() => {
    const skipped = UPLOAD_ITEMS.filter((k) => missing?.[k])
    // 'missing' needs something to ask for even if the demo answers are complete
    return result === 'missing' && !skipped.length ? UPLOAD_ITEMS : skipped
  })
  const [added, setAdded] = useState<UploadItem[]>([])
  const [promptOpen, setPromptOpen] = useState(false)
  const prompted = useRef(false)
  // the upload pop-up's buttons open the same photo / video page as the profile flow
  const [uploading, setUploading] = useState<UploadItem | null>(null)
  const [appOpen, setAppOpen] = useState(false)
  const appShown = useRef(false)
  const [landedAt] = useState(() => Date.now())
  const [appClosedAt, setAppClosedAt] = useState<number | null>(null)
  const openApp = () => { appShown.current = true; setAppOpen(true) }
  const closeApp = () => { setAppOpen(false); setAppClosedAt((t) => t ?? Date.now()) }

  useEffect(() => {
    if (appShown.current || appOpen || promptOpen || uploading) return
    const t = setTimeout(openApp, Math.max(0, landedAt + APP_PROMPT_SECONDS * 1000 - Date.now()))
    return () => clearTimeout(t)
  }, [appOpen, promptOpen, uploading, landedAt])

  const stillMissing = asked.some((k) => !added.includes(k))
  // no jobs because of missing details → once everything is added, the jobs show
  const view: JobsResult = result === 'missing' && !stillMissing ? 'matches' : result
  useEffect(() => {
    if (view === 'missing') return // the checklist is already on the page
    if (promptOpen || uploading || appOpen || !stillMissing || appClosedAt === null) return
    const wait = prompted.current ? REPROMPT_SECONDS * 1000 : Math.max(0, appClosedAt + FIRST_PROMPT_SECONDS * 1000 - Date.now())
    const t = setTimeout(() => { prompted.current = true; setPromptOpen(true) }, wait)
    return () => clearTimeout(t)
  }, [view, promptOpen, uploading, appOpen, stillMissing, appClosedAt])

  return (
    <div className="absolute inset-0 z-[6] flex flex-col bg-white" style={{ animation: 'pmFade .35s ease-out both' }}>
      <div className="flex h-14 flex-none items-center justify-between border-b border-gray-200 px-4">
        <img src={logo} alt="PowerMatch" className="h-7" />
        <button onClick={onMenu} aria-label="Menu" className="flex size-10 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-gray-700 hover:bg-gray-50"><Menu size={22} /></button>
      </div>

      <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto px-4 pt-5 pb-8">
        {stillMissing && view !== 'missing' && (
          <div className="mb-5">
            <CompleteDetails onOpen={() => { prompted.current = true; setPromptOpen(true) }} />
          </div>
        )}
        <h1 className="m-0 text-xl leading-[30px] font-semibold text-gray-900">Jobs for You</h1>
        {view === 'missing' && <MissingDetails asked={asked} added={added} onAdd={setUploading} />}
        {view === 'none' && <StillMatching phone={phone} />}
        {view === 'matches' && <>

          <label className="mt-4 block text-sm font-medium text-gray-700" htmlFor="pm-job-search">Search</label>
          <div className="mt-1.5 flex gap-2">
            <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 shadow-xs">
              <Search size={18} className="flex-none text-gray-500" />
              <input id="pm-job-search" value={q} onChange={(e) => { setQ(e.target.value); setShown(pageSize) }} placeholder="Search by company or job title"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500" />
            </div>
            <button onClick={onFilter} aria-label="Filter" className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 shadow-xs hover:bg-gray-50"><SlidersHorizontal size={18} /></button>
            <button onClick={onSort} aria-label="Sort" className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 shadow-xs hover:bg-gray-50"><ArrowDownUp size={18} /></button>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            {list.map((j) => <MatchCard key={j.id} job={j} onOpen={onOpenJob ? () => onOpenJob(j) : undefined} />)}
            {!found.length && (
              <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-gray-300 px-4 py-8 text-center">
                <span className="text-base font-semibold text-gray-900">No jobs found</span>
                <span className="text-sm text-gray-500">Try another company or job title.</span>
              </div>
            )}
          </div>

          {found.length > shown && (
            <div className="mt-6 flex justify-center">
              <button onClick={() => setShown((n) => n + pageSize)}
                className="h-10 cursor-pointer rounded-lg border border-gray-300 bg-white px-5 text-[15px] font-medium whitespace-nowrap text-gray-700 shadow-xs hover:bg-gray-50">See more matches</button>
            </div>
          )}
        </>}
      </div>

      {/* sticky: always visible under the list */}
      <div className="flex-none border-t border-gray-200 bg-white px-4 pt-3 pb-5">
        <button onClick={openApp}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-brand text-base font-semibold whitespace-nowrap text-gray-900 hover:bg-brand-dark">
          <Download size={20} className="flex-none" />See more jobs on mobile app
        </button>
      </div>

      {appOpen && <AppBenefitsSheet onDownload={() => onDownloadApp?.()} onClose={closeApp} />}
      {promptOpen && <UploadPrompt asked={asked} added={added} onAdd={(k) => { setPromptOpen(false); setUploading(k) }} onClose={() => setPromptOpen(false)} />}
      {/* saved → back to the pop-up, which shows the points earned and what is still missing */}
      {uploading && (
        <UploadStep item={uploading} logo={stepLogo ?? logo} initials={initials} role={role}
          onSave={() => { setAdded((a) => [...a, uploading]); setUploading(null); if (view !== 'missing') setPromptOpen(true) }}
          onBack={() => setUploading(null)} />
      )}
    </div>
  )
}
