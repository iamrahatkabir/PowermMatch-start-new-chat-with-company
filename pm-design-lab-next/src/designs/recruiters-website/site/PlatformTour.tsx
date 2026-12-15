'use client'
// Version A platform section, modelled on mixpanel.com/home: white, wide frame with thin vertical lines,
// a tab rail on the left, text in the middle and a full-height brand gradient panel on the right with the
// live mini platform floating in it. On desktop (lg+) the track is one screen per tab, the panel sticks under
// the header and scrolling moves through the tabs (clicking a tab scrolls to it). Below lg: normal section, tap tabs.
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewConversation, PreviewJob, PreviewWorker } from './types'
import { AgencyPreview, AGENCY_TABS, type AgencyTab } from './AgencyPreview'
import { SiteButton } from './SiteButton'
import { BrowserFrame } from './BrowserFrame'
import { PlatformScene } from './PlatformScenes'
import { FRAME_WIDTH } from './frame'
import { scrollToY } from './smoothScroll'

const TOUR: Record<AgencyTab, { label: string; title: string; text: string }> = {
  sales: {
    label: 'Sales', title: 'Leads ready for you',
    text: 'Companies that need workers come to you through PowerMatch, with the jobs they want filled. No cold calling: you only talk to people who already need workers.',
  },
  inbox: {
    label: 'Inbox', title: 'Close deals in one place',
    text: 'PowerMatch brings the lead, you close the deal. Chat with companies and your employees from one inbox, send the right people and keep everyone updated.',
  },
  employees: {
    label: 'Employees', title: 'Your workers, employed for you',
    text: 'Applicants, employees and contracts in one place. Every worker is employed through PowerMatch, so contracts and insurance are handled and you can focus on the right match.',
  },
  commissions: {
    label: 'Commissions', title: 'Your commission, every month',
    text: 'See the hours your workers worked, what was invoiced and what you earn in Commissions and Reports. Your share of every hour is paid out monthly, with no invoices to chase.',
  },
}

/** Owner's screenshots so far (14.12.2026) */
const DEFAULT_SCREENS: Partial<Record<AgencyTab, string>> = {
  sales: '/recruiters-website/screens/sales.webp',
  inbox: '/recruiters-website/screens/inbox.webp',
  employees: '/recruiters-website/screens/employees.webp',
  commissions: '/recruiters-website/screens/commissions.webp',
}

/** Sticky site header height (px); the pinned panel sits right under it */
const HEADER = 64
const DESKTOP = '(min-width: 1024px)'

/** Soft brand-yellow gradient for the right panel (marketing site only) */
const PANEL_BG = [
  'radial-gradient(60% 50% at 15% 10%, color-mix(in srgb, white 70%, transparent) 0%, transparent 70%)',
  'radial-gradient(55% 45% at 90% 90%, var(--color-brand-deep) 0%, transparent 70%)',
  'radial-gradient(50% 40% at 85% 15%, var(--color-brand-light) 0%, transparent 70%)',
  'linear-gradient(160deg, var(--color-brand-light) 0%, var(--color-brand) 55%, var(--color-brand-dark) 100%)',
].join(', ')

/** Second version: softer panel, mostly white with a light yellow glow (same family as the Your Journey visuals) */
const PANEL_BG_SOFT = [
  'radial-gradient(55% 50% at 90% 95%, color-mix(in srgb, var(--color-brand) 50%, white) 0%, transparent 100%)',
  'radial-gradient(55% 50% at 10% 5%, color-mix(in srgb, var(--color-marketing-accent) 12%, white) 0%, transparent 100%)',
  'linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)',
].join(', ')

type Props = {
  workers: PreviewWorker[]
  jobs: PreviewJob[]
  conversations: PreviewConversation[]
  model: BusinessModel
  agencyName?: string
  /** Real product screenshots per tab (2000 × 1239); a tab without one shows the mini platform */
  screens?: Partial<Record<AgencyTab, string>>
  /** Second version: softer panel background and smart-zoom motion on the screenshots */
  motion?: boolean
  onStart?: () => void
}

export function PlatformTour({ workers, jobs, conversations, model, agencyName = 'Nordic Trade Staffing', screens = DEFAULT_SCREENS, motion, onStart }: Props) {
  const steps = AGENCY_TABS
  const [index, setIndex] = useState(0)
  /** 0–1 progress through the current tab, for the line on the active tab */
  const [stepProgress, setStepProgress] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinned = useRef(false)

  const read = useCallback(() => {
    const el = trackRef.current
    if (!el || !pinned.current) return
    const rect = el.getBoundingClientRect()
    const travel = rect.height - (window.innerHeight - HEADER)
    if (travel <= 0) return
    const p = Math.min(Math.max((HEADER - rect.top) / travel, 0), 0.9999)
    const raw = p * steps.length
    setIndex(Math.floor(raw))
    setStepProgress(raw - Math.floor(raw))
  }, [steps.length])

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const sync = () => { pinned.current = mq.matches; read() }
    sync()
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    mq.addEventListener('change', sync)
    return () => {
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
      mq.removeEventListener('change', sync)
    }
  }, [read])

  /** Desktop: scroll to the tab's part of the track. Smaller screens: switch directly. */
  const select = (i: number) => {
    const el = trackRef.current
    if (!el || !pinned.current) { setIndex(i); return }
    const travel = el.offsetHeight - (window.innerHeight - HEADER)
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER
    scrollToY(top + (travel * i) / steps.length + 2)
  }

  const tab = steps[index].key
  const info = TOUR[tab]
  const frame = `${FRAME_WIDTH} border-gray-200 sm:border-x`

  return (
    <section id="platform" className="bg-white text-gray-900">
      <style>{`@keyframes pm-tour-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}.pm-tour-in{animation:pm-tour-in .45s ease-out both}@media (prefers-reduced-motion:reduce){.pm-tour-in{animation:none}}`}</style>

      {/* one screen per tab on desktop; normal height below lg */}
      <div ref={trackRef} className="relative lg:h-[400vh]">
        <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
          <div className={cx(frame, 'grid h-full grid-cols-1 lg:grid-cols-[7rem_minmax(0,0.95fr)_minmax(0,1.15fr)]')}>

            {/* tab rail: vertical column with lines on desktop, scrollable row below */}
            <div className="border-gray-200 px-4 pt-8 sm:px-8 lg:flex lg:flex-col lg:justify-center lg:border-r lg:p-0">
              <div role="tablist" aria-label="Platform features" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-gray-200">
                {steps.map(({ key, icon: Icon }, i) => {
                  const active = i === index
                  return (
                    <button key={key} type="button" role="tab" aria-selected={active} onClick={() => select(i)}
                      className={cx('relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2 text-sm transition-colors lg:flex-col lg:gap-1.5 lg:rounded-none lg:border-0 lg:border-b lg:border-gray-200 lg:px-2 lg:py-5 lg:text-xs',
                        active ? 'border-gray-300 bg-gray-50 font-semibold text-gray-900' : 'border-gray-200 text-gray-500 hover:bg-gray-25 hover:text-gray-900')}>
                      <span className={cx('flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors lg:size-auto lg:bg-transparent', active ? 'bg-brand text-gray-900 lg:text-brand-text' : 'bg-gray-100 text-gray-600 lg:text-gray-500')}><Icon size={16} /></span>
                      {TOUR[key].label}
                      {/* progress through this tab while scrolling (desktop) */}
                      {active && <span aria-hidden="true" className="absolute inset-y-0 right-[-1px] hidden w-0.5 bg-brand-deep lg:block" style={{ transform: `scaleY(${Math.max(stepProgress, 0.04)})`, transformOrigin: 'top' }} />}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* text */}
            <div className="flex min-w-0 items-center px-4 py-10 sm:px-8 lg:px-12 lg:py-8">
              <div className="w-full">
              <div key={tab} className="pm-tour-in">
                <span className="inline-flex items-center gap-2 rounded-lg border border-brand-deep bg-brand-bg px-3 py-1.5 text-sm font-semibold text-brand-text">
                  {(() => { const Icon = steps[index].icon; return <Icon size={16} /> })()}{info.label}
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-gray-900 xl:text-[40px]">{info.title}</h2>
                <p className="mt-3 text-base text-gray-600">{info.text}</p>
                <SiteButton onClick={onStart} className="mt-6">Start Your Agency</SiteButton>
              </div>
              </div>
            </div>

            {/* full-height brand panel with the live mini platform */}
            <div className="flex min-w-0 items-center justify-center px-4 py-10 sm:px-8 lg:px-10 lg:py-12" style={{ background: motion ? PANEL_BG_SOFT : PANEL_BG }}>
              <div className={cx('w-full rounded-2xl border border-white/80 bg-white/40 p-1.5 shadow-xl backdrop-blur-sm sm:p-2', screens[tab] || motion ? 'max-w-[760px]' : 'max-w-[640px]')}>
                {motion
                  ? <BrowserFrame key={tab} src="" url={`app.powermatch.io/${tab}`} tabs={[info.label]} compact className="pm-tour-in shadow-sm">
                      <PlatformScene tab={tab} />
                    </BrowserFrame>
                  : screens[tab]
                  ? <BrowserFrame key={tab} src={screens[tab]} alt={`PowerMatch ${info.label}`} url={`app.powermatch.io/${tab}`} tabs={[info.label]} compact className="pm-tour-in shadow-sm" />
                  : <AgencyPreview agencyName={agencyName} jobs={jobs} workers={workers} conversations={conversations} model={model} tab={tab} onTab={(t) => select(steps.findIndex((s) => s.key === t))} />}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200" />
    </section>
  )
}
