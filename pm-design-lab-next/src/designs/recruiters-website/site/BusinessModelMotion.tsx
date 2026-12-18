'use client'
// "How your agency makes money", motion version: the same bento grid as BusinessModelBento, but every card
// plays a short looping scene while it is on screen (hours ticking, leads arriving and accepted, payouts landing,
// cover ticked off, a timesheet approved and invoiced, the year growing). Same facts, no DKK, no platform fee.
// Reduced motion: every scene shows its end state.
import { SITE_CONTAINER } from './frame'
import { useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { Banknote, Building2, Check, Clock, FileCheck2, MapPin, MousePointer2, Send, ShieldCheck } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewJob, PreviewWorker } from './types'
import { TRADE_ICON } from './PlatformPreview'
import { SiteButton } from './SiteButton'
import { BG, Card, WindowDots } from './bentoCard'
import { formatNumber } from './logic'
import { useLoop } from './useLoop'

type Props = {
  model: BusinessModel
  workers: PreviewWorker[]
  jobs: PreviewJob[]
  onStart?: () => void
}

export const KEYFRAMES = `
@keyframes pmm-in { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: none } }
@keyframes pmm-drop { from { opacity: 0; transform: translateY(-22px) scale(.96) } to { opacity: 1; transform: none } }
@keyframes pmm-out { to { opacity: 0; transform: translateX(-40px) scale(.96) } }
@keyframes pmm-pop { 0% { opacity: 0; transform: scale(.4) } 70% { transform: scale(1.1) } 100% { opacity: 1; transform: scale(1) } }
@keyframes pmm-float { 0% { opacity: 0; transform: translateY(4px) } 20% { opacity: 1 } 100% { opacity: 0; transform: translateY(-18px) } }
@keyframes pmm-cursor { 0%, 30% { opacity: 0; transform: translate(70px, 50px) } 40% { opacity: 1; transform: translate(70px, 50px) } 62% { transform: translate(0, 0) scale(1) } 67% { transform: translate(0, 0) scale(.82) } 72%, 85% { opacity: 1; transform: translate(0, 0) scale(1) } 100% { opacity: 0; transform: translate(0, 0) } }
@keyframes pmm-ripple { 0%, 64% { opacity: 0; transform: scale(.3) } 68% { opacity: .5 } 85%, 100% { opacity: 0; transform: scale(1.6) } }
@keyframes pmm-send { 0% { transform: none; opacity: 1 } 100% { transform: translate(26px, -26px) rotate(12deg); opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .pmm-scene, .pmm-scene * { animation-duration: .01s !important; animation-delay: 0s !important; transition: none !important } }
`

const EASE = 'cubic-bezier(.2,.7,.2,1)'
const anim = (name: string, delay: number, duration = 0.5): CSSProperties => ({ animation: `${name} ${duration}s ${EASE} ${delay}s both` })
const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
const prog = (t: number, a: number, b: number) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3)

/* ---------- section ---------- */

export function BusinessModelMotion({ model, workers, jobs, onStart }: Props) {
  return (
    <section id="model" className="bg-white py-20">
      <style>{KEYFRAMES}</style>
      <div className={SITE_CONTAINER}>
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">How your agency makes money</h2>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">Companies pay PowerMatch a fee for every hour a worker works. You keep a share of that fee for every hour your workers work, paid out monthly.</p>
          </div>
          <SiteButton onClick={onStart} className="self-start lg:self-auto">Start Your Agency</SiteButton>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card style={BG.share} className="md:col-span-2" title={`Keep ${model.shareMin}–${model.shareMax}% of every hour`}
            text="Every hour your workers work earns your agency a share of the hourly fee. The share depends on the industry.">
            <ShareScene model={model} workers={workers} />
          </Card>
          <Card style={BG.leads} title="Leads come to you" text="We find companies that need workers and bring them to you. No cold calling.">
            <LeadsScene jobs={jobs} />
          </Card>
          <Card style={BG.monthly} title="Paid out monthly" text="Your commission lands every month. Follow your earnings in Commissions and Reports.">
            <PayoutScene />
          </Card>
          <Card style={BG.risk} title="We carry the risk" text="PowerMatch employs and pays the workers and carries the financial risk.">
            <RiskScene />
          </Card>
          <Card style={BG.hourly} title="Clients pay per hour" text="Companies pay for every hour your workers work. We send the invoices for you.">
            <HourlyScene />
          </Card>
          <Card style={BG.growth} className="md:col-span-2" title="Income that builds month by month"
            text="You are not paid once per hire. Every worker you place keeps earning for your agency, so your monthly income grows as you place more.">
            <GrowthScene />
          </Card>
        </div>
      </div>
    </section>
  )
}

function Scene({ sceneRef, className, children }: { sceneRef: RefObject<HTMLDivElement | null>; className?: string; children: ReactNode }) {
  return <div ref={sceneRef} className={cx('pmm-scene relative', className)}>{children}</div>
}

/* 1. Hours tick up for each worker; every hour adds to your share, which fills the bar */
export function ShareScene({ model, workers }: { model: BusinessModel; workers: PreviewWorker[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { t, round } = useLoop(ref, 9)
  const rows = workers.slice(0, 3)
  const fillMin = prog(t, 0.4, 1.6) * model.shareMin
  const fillMax = prog(t, 1.6, 2.6) * (model.shareMax - model.shareMin)
  return (
    <Scene sceneRef={ref} className="mx-auto w-full max-w-[520px]">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
        <WindowDots />
        <ul className="divide-y divide-gray-100 px-4">
          {rows.map((w, i) => {
            const Icon = TRADE_ICON[w.trade]
            // each worker logs an hour on its own rhythm
            const every = 1.1 + i * 0.35
            const added = Math.floor(Math.max(0, t - 0.6 - i * 0.3) / every)
            return (
              <li key={w.name} className="flex items-center gap-3 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-bg text-brand-text"><Icon size={16} /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900">{w.name}</p>
                  <p className="truncate text-xs text-gray-500">{w.client}</p>
                </div>
                <span className="relative shrink-0 whitespace-nowrap text-sm tabular-nums text-gray-700">
                  {w.hoursThisWeek + added} h
                  {added > 0 && <span key={`${round}-${added}`} className="absolute -top-3 right-0 text-xs font-semibold text-success-700" style={{ animation: `pmm-float 1s ${EASE} both` }}>+1 h</span>}
                </span>
                <span key={`${round}-${added}-chip`} className="hidden shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-gray-900 sm:inline"
                  style={added > 0 ? anim('pmm-pop', 0, 0.35) : undefined}>+ Your share</span>
              </li>
            )
          })}
        </ul>
        <div className="border-t border-gray-100 px-4 py-3">
          <div className="flex h-8 overflow-hidden rounded-lg bg-gray-200 text-xs font-semibold">
            <span className="flex items-center overflow-hidden whitespace-nowrap bg-brand px-2 text-gray-900" style={{ width: `${fillMin}%`, paddingInline: fillMin < 2 ? 0 : undefined }}>{fillMin > 8 ? `${model.shareMin}%` : ''}</span>
            <span className="flex items-center overflow-hidden whitespace-nowrap border-gray-900/20 text-gray-900 [background:repeating-linear-gradient(135deg,var(--color-brand)_0_6px,var(--color-brand-light)_6px_12px)]"
              style={{ width: `${fillMax}%`, borderLeftWidth: fillMax > 0 ? 1 : 0, paddingInline: fillMax > 4 ? 6 : 0 }}>{fillMax > 6 ? `${model.shareMax}%` : ''}</span>
            <span className="ml-auto flex min-w-0 items-center truncate px-3 font-medium text-gray-600">PowerMatch</span>
          </div>
        </div>
      </div>
    </Scene>
  )
}

/* 2. A lead drops in, the cursor accepts it, it slides away, the next one arrives */
export function LeadsScene({ jobs }: { jobs: PreviewJob[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const CYCLE = 3.2
  const { t, round } = useLoop(ref, CYCLE * Math.max(jobs.length, 1))
  if (jobs.length === 0) return null
  const i = Math.floor(t / CYCLE) % jobs.length
  const ct = t % CYCLE
  const job = jobs[i]
  const accepted = ct >= 2.05
  const accepts = round * jobs.length + i + (accepted ? 1 : 0)
  // CSS animations below are timed per cycle, so the card only mounts once the scene is running
  const started = t > 0 || round > 0
  const leaving = ct >= CYCLE - 0.5
  return (
    <Scene sceneRef={ref} className="-mr-6 sm:-mr-8">
      <p className="mb-3 flex items-center gap-2 text-sm text-gray-600">
        <span className="font-display text-lg font-semibold tabular-nums text-gray-900">{accepts}</span> leads accepted
      </p>
      <div className="relative h-[150px]">
        {/* queue behind */}
        <div className="absolute inset-x-0 top-3 h-[118px] translate-x-3 rounded-l-xl border border-r-0 border-gray-200 bg-white/60" />
        {started && <div key={`${round}-${i}`} className="absolute inset-x-0 top-0 rounded-l-xl border border-r-0 border-gray-200 bg-white p-4 shadow-lg"
          style={{ animation: leaving ? `pmm-out .45s ${EASE} forwards` : `pmm-drop .5s ${EASE} both` }}>
          <span className={cx('whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold transition-colors duration-300', accepted ? 'bg-success-50 text-success-700' : 'bg-brand text-gray-900')}>
            {accepted ? 'Accepted' : 'New Lead'}
          </span>
          <p className="mt-3 flex items-center gap-2 truncate text-base font-semibold text-gray-900"><Building2 size={16} className="shrink-0 text-gray-500" /><span className="truncate">{job.client}</span></p>
          <p className="mt-1 flex items-center gap-2 truncate text-sm text-gray-600"><MapPin size={14} className="shrink-0 text-gray-400" /><span className="truncate">{job.positions} × {job.title} · {job.city}</span></p>
          <div className="relative mt-3 w-fit">
            <span className={cx('flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-300', accepted ? 'bg-success-500 text-white' : 'bg-gray-900 text-white')}>
              {accepted && <Check size={12} strokeWidth={3} />}{accepted ? 'Accepted' : 'Accept lead'}
            </span>
            <span aria-hidden className="pointer-events-none absolute left-10 top-3">
              <span className="absolute -left-4 -top-4 size-8 rounded-full bg-gray-900/25" style={{ animation: `pmm-ripple ${CYCLE}s linear both` }} />
              <MousePointer2 size={20} className="fill-gray-900 text-white drop-shadow-md" style={{ animation: `pmm-cursor ${CYCLE}s ${EASE} both` }} />
            </span>
          </div>
        </div>}
      </div>
    </Scene>
  )
}

/* 3. The next payout fills up over the month, lands, and the list moves on */
export function PayoutScene() {
  const ref = useRef<HTMLDivElement>(null)
  const MONTH = 3.4
  const months = ['September', 'October', 'November', 'December', 'January', 'February']
  const { t, round } = useLoop(ref, MONTH * 3)
  const step = Math.floor(t / MONTH)
  const fill = (t % MONTH) / MONTH
  const rows = months.slice(step, step + 4)
  return (
    <Scene sceneRef={ref}>
      <ol className="relative flex flex-col gap-2 pb-2">
        <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gray-200" />
        {rows.map((m, i) => {
          const state = i === 3 ? 'next' : i === 2 ? 'latest' : 'paid'
          return (
            <li key={`${round}-${m}`}
              className={cx('relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 transition-all duration-500',
                state === 'latest' ? 'border border-gray-200 bg-white shadow-xl' : state === 'next' ? 'border border-dashed border-gray-300 bg-white/50' : 'border border-white/70 bg-white/60')}
              style={i === 3 && step > 0 ? anim('pmm-in', 0, 0.45) : undefined}>
              <span className={cx('relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full',
                state === 'latest' ? 'bg-brand text-gray-900' : state === 'next' ? 'border border-dashed border-gray-300 bg-white text-gray-500' : 'bg-success-50 text-success-700')}
                style={state === 'latest' && step > 0 ? anim('pmm-pop', 0, 0.45) : undefined}>
                {state === 'next' ? <Clock size={15} /> : state === 'latest' ? <Banknote size={16} /> : <Check size={15} strokeWidth={3} />}
              </span>
              <div className="relative z-10 min-w-0 flex-1">
                <p className={cx('truncate text-sm font-semibold', state === 'next' ? 'text-gray-600' : 'text-gray-900')}>{m}</p>
                <p className="truncate text-xs text-gray-500">{state === 'next' ? 'Next payout' : 'Commission paid'}</p>
              </div>
              {state === 'next' && <span aria-hidden className="absolute inset-y-0 left-0 bg-brand-bg" style={{ width: `${fill * 100}%` }} />}
            </li>
          )
        })}
      </ol>
    </Scene>
  )
}

/* 4. Everything PowerMatch covers gets ticked, then the cover badge lands */
export function RiskScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { t } = useLoop(ref, 7)
  const items = ['Contracts', 'Payroll', 'Insurance', 'Credit Checks']
  const covered = t >= 0.5 + items.length * 0.55 + 0.2
  return (
    <Scene sceneRef={ref}>
      <ul className="flex flex-col gap-2">
        {items.map((it, i) => {
          const ok = t >= 0.5 + i * 0.55
          return (
            <li key={it} className={cx('flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 text-sm font-medium shadow-sm transition-all duration-300', ok ? 'border-gray-200 text-gray-900' : 'border-gray-100 text-gray-400')}>
              <span className={cx('flex size-6 shrink-0 items-center justify-center rounded-full transition-all duration-300', ok ? 'scale-100 bg-brand text-gray-900' : 'scale-90 border border-dashed border-gray-300 text-transparent')}>
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="truncate">{it}</span>
            </li>
          )
        })}
      </ul>
      <div className={cx('mt-3 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-500', covered ? 'bg-gray-900 text-white opacity-100' : 'bg-gray-100 text-transparent opacity-50')}>
        <ShieldCheck size={16} className={covered ? 'text-brand' : 'text-transparent'} />Covered by PowerMatch
      </div>
    </Scene>
  )
}

/* 5. Hours fill the timesheet, it gets approved, the invoice flies out */
export function HourlyScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, round } = useLoop(ref, 7)
  const hours = Math.round(40 * prog(t, 0.3, 2.4))
  const approved = t >= 2.7
  const sent = t >= 3.6
  return (
    <Scene sceneRef={ref}>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
        <div className="flex items-center gap-3 px-4 py-4">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-bg text-brand-text"><Clock size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold tabular-nums text-gray-900">{hours} h</p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100"><span className="block h-full rounded-full bg-brand" style={{ width: `${(hours / 40) * 100}%` }} /></div>
          </div>
          <span className={cx('flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold transition-all duration-300', approved ? 'bg-success-50 text-success-700 opacity-100' : 'opacity-0')}>
            <Check size={12} strokeWidth={3} />Approved
          </span>
        </div>
        <div className="flex items-center gap-3 border-t border-gray-100 px-4 py-4">
          <span className="relative flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-bg text-brand-text">
            {sent
              ? <FileCheck2 size={18} style={anim('pmm-pop', 0, 0.4)} />
              : <Send key={round} size={16} style={approved ? { animation: `pmm-send .6s ${EASE} ${3.0 - t > 0 ? 3.0 - t : 0}s both` } : undefined} />}
          </span>
          <span className={cx('min-w-0 flex-1 truncate text-sm font-semibold transition-colors duration-300', sent ? 'text-gray-900' : 'text-gray-400')}>{sent ? 'Invoice sent' : 'Invoice'}</span>
          <span className={cx('flex size-5 shrink-0 items-center justify-center rounded-full transition-all duration-300', sent ? 'bg-brand text-gray-900' : 'border border-dashed border-gray-300 text-transparent')}>
            <Check size={12} strokeWidth={3} />
          </span>
        </div>
      </div>
    </Scene>
  )
}

/* 6. Month by month the bars rise; hover any month once the year is done */
export function GrowthScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { t } = useLoop(ref, 10)
  const curve = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]
  const [hover, setHover] = useState<number | null>(null)
  const month = Math.min(curve.length - 1, Math.floor(Math.max(0, t - 0.3) / 0.45))
  const done = month === curve.length - 1
  const shown = hover ?? month
  return (
    <Scene sceneRef={ref} className="mx-auto w-full max-w-[520px]">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
        <WindowDots />
        <div className="px-4 pb-4 pt-3">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <p className="truncate text-sm font-semibold text-gray-700">Active workers</p>
            <p className="whitespace-nowrap text-sm font-semibold tabular-nums text-marketing-deep">Month {shown + 1}: {curve[shown]}</p>
          </div>
          <div className="flex h-36 items-end gap-1.5" onMouseLeave={() => setHover(null)}>
            {curve.map((v, i) => (
              <button key={i} type="button" aria-label={`Month ${i + 1}: ${v} active workers`}
                onMouseEnter={() => done && setHover(i)} onFocus={() => setHover(i)}
                className={cx('flex-1 origin-bottom rounded-t-md transition-[transform,background-color] duration-500', shown === i ? 'bg-brand' : 'bg-gray-200 hover:bg-gray-300')}
                style={{ height: `${(v / curve[curve.length - 1]) * 100}%`, transform: `scaleY(${i <= month ? 1 : 0})`, transitionTimingFunction: EASE }} />
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">{formatNumber(curve[shown] * 8 * 25)} hours a month</p>
        </div>
      </div>
    </Scene>
  )
}
