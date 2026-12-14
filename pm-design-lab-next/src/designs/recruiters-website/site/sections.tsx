'use client'
// Sections of the powermatch.io website. Each takes its data as props; no mock imports.
import { useState, type ReactNode } from 'react'
import { ArrowRight, Building2, Check, ChevronDown, Quote, UserRound, Server, Users, FileCheck2, BarChart3, Handshake, Search, ShieldCheck, Megaphone, Play, Globe2, ExternalLink, Briefcase } from 'lucide-react'
import { PmButton } from '@/ds'
import { cx } from '@/lib/cx'
import type { BusinessModel, Faq, Founder, JourneyStep, PreviewJob, PreviewWorker, ProofMilestone, SiteStat } from './types'
import { dkkRange, estimateRange, formatNumber, shortK } from './logic'
import { PlatformPreview, PREVIEW_TABS, type PreviewTab } from './PlatformPreview'

const container = 'mx-auto w-full max-w-6xl px-4 sm:px-8'

type Tone = 'dark' | 'light'

function SectionTitle({ eyebrow, title, text, tone = 'light', center }: { eyebrow: string; title: string; text?: string; tone?: Tone; center?: boolean }) {
  return (
    <div className={cx('mb-10 max-w-2xl sm:mb-12', center && 'mx-auto text-center')}>
      <p className={cx('mb-3 text-sm font-semibold', tone === 'dark' ? 'text-brand' : 'text-marketing-accent')}>{eyebrow}</p>
      <h2 className={cx('font-display text-3xl font-semibold sm:text-[40px] sm:leading-tight', tone === 'dark' ? 'text-white' : 'text-marketing-deep')}>{title}</h2>
      {text && <p className={cx('mt-4 text-base sm:text-lg', tone === 'dark' ? 'text-white/70' : 'text-gray-600')}>{text}</p>}
    </div>
  )
}

/** The main call to action, used all through the page */
export function StartButton({ onClick, children = 'Start Your Agency', variant = 'primary', size = 'lg' }: { onClick?: () => void; children?: ReactNode; variant?: 'primary' | 'dark'; size?: 'md' | 'lg' }) {
  return <PmButton size={size} variant={variant} onClick={onClick}>{children} <ArrowRight size={18} /></PmButton>
}

function CtaRow({ onStart, tone, note = 'Short application · Takes 3 minutes' }: { onStart?: () => void; tone: Tone; note?: string }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
      <StartButton onClick={onStart} />
      <span className={cx('text-sm', tone === 'dark' ? 'text-white/60' : 'text-gray-500')}>{note}</span>
    </div>
  )
}

/* ---------- Platform tour (click tabs; versions B and C) ---------- */

const TOUR: Record<PreviewTab, { title: string; text: string }> = {
  dashboard: { title: 'See your agency at a glance', text: 'Active workers, hours and your margin, live. Know how your business is doing every day.' },
  jobs: { title: 'Manage jobs for your clients', text: 'Create jobs, track open positions and fill them from the PowerMatch talent pool or your own network.' },
  workers: { title: 'Your workers, employed for you', text: 'Contracts, insurance and onboarding are done on the platform. You focus on the match.' },
  payroll: { title: 'Payroll and invoicing on autopilot', text: 'Timesheets, weekly pay and client invoices run automatically. Your margin lands every week.' },
}

export function PlatformTabs({ workers, jobs, model, onStart }: { workers: PreviewWorker[]; jobs: PreviewJob[]; model: BusinessModel; onStart?: () => void }) {
  const [tab, setTab] = useState<PreviewTab>('jobs')
  return (
    <section id="platform" className="bg-marketing py-20 text-white sm:py-28">
      <div className={container}>
        <SectionTitle tone="dark" eyebrow="The Platform" title="Everything an agency needs, already built" text="The same platform our own agency runs on every day. Click through it." />
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <ul className="flex flex-col gap-2">
            {PREVIEW_TABS.map(({ key, icon: Icon }) => (
              <li key={key}>
                <button type="button" onClick={() => setTab(key)}
                  className={cx('flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors sm:p-5',
                    tab === key ? 'border-brand bg-white/10' : 'border-white/10 hover:bg-white/5')}>
                  <span className={cx('flex size-10 shrink-0 items-center justify-center rounded-xl', tab === key ? 'bg-brand text-gray-900' : 'bg-white/10 text-white')}><Icon size={20} /></span>
                  <span className="min-w-0">
                    <span className="block text-base font-semibold">{TOUR[key].title}</span>
                    {tab === key && <span className="mt-1 block text-sm text-white/70">{TOUR[key].text}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <PlatformPreview agencyName="Nordic Trade Staffing" workers={workers} jobs={jobs} model={model} tab={tab} onTab={setTab} />
        </div>
        <CtaRow tone="dark" onStart={onStart} />
      </div>
    </section>
  )
}

/* ---------- Business model ---------- */

export function BusinessModelSection({ model, onStart }: { model: BusinessModel; onStart?: () => void }) {
  // Illustration only (no DKK): monthly income grows as you keep adding active workers
  const curve = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]
  const [hover, setHover] = useState<number | null>(null)
  const shown = hover ?? 11

  return (
    <section id="model" className="bg-brand-bg py-20 sm:py-28">
      <div className={container}>
        <SectionTitle eyebrow="The Business Model" title="How your agency makes money" text="Companies pay PowerMatch a fee for every hour a worker works. You keep a share of that fee for every worker you placed, every hour, every week." />

        {/* flow */}
        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <FlowCard icon={Building2} title="Client company" text="Needs skilled workers and pays a fee for every hour they work." value="Fee per hour" />
          <FlowArrow />
          <FlowCard icon={Server} title="PowerMatch" text="Brings the leads, employs and pays the worker, invoices the client and carries all the financial risk." value="Risk carried for you" />
          <FlowArrow />
          <FlowCard icon={UserRound} title="Your agency" text="Recruits and places the worker and looks after the client. Keeps a share of every hour." value={`${model.shareMin}–${model.shareMax}% per hour`} highlight />
        </div>

        {/* share of the fee */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-base font-semibold text-gray-900">Your share of the hourly fee</p>
            <p className="text-sm text-gray-500">Depends on the industry</p>
          </div>
          <div className="relative h-12 overflow-hidden rounded-xl bg-marketing-deep">
            <div className="absolute inset-y-0 left-0 flex items-center bg-brand px-3" style={{ width: `${model.shareMin}%` }}>
              <span className="truncate text-sm font-semibold text-gray-900">{model.shareMin}%</span>
            </div>
            <div className="absolute inset-y-0 flex items-center border-l border-gray-900/20 px-2 [background:repeating-linear-gradient(135deg,var(--color-brand)_0_6px,var(--color-brand-light)_6px_12px)]" style={{ left: `${model.shareMin}%`, width: `${model.shareMax - model.shareMin}%` }}>
              <span className="truncate text-sm font-semibold text-gray-900">{model.shareMax}%</span>
            </div>
            <span className="absolute inset-y-0 right-4 flex items-center truncate text-sm font-medium text-white/80">PowerMatch: platform, payroll, risk, leads</span>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2"><span className="size-3 shrink-0 rounded-sm bg-brand" />You keep {model.shareMin}–{model.shareMax}%</li>
            <li className="flex items-center gap-2"><span className="size-3 shrink-0 rounded-sm bg-marketing-deep" />PowerMatch covers everything else</li>
          </ul>
        </div>

        {/* recurring */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-display text-2xl font-semibold text-marketing-deep">Income that builds month by month</p>
            <p className="mt-3 text-base text-gray-600">You are not paid once per hire. Every worker you place keeps earning for your agency for every hour they work. Keep placing workers, and your monthly income keeps building.</p>
            <ul className="mt-5 flex flex-col gap-2 text-sm text-gray-700">
              {['Paid for every worked hour, not per hire', 'Workers often stay for months or years', 'More active workers, more monthly income'].map((t) => (
                <li key={t} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-success-700" />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold text-gray-700">Active workers over your first year</p>
              <p className="whitespace-nowrap text-sm font-semibold text-marketing-deep">Month {shown + 1}: {curve[shown]} workers</p>
            </div>
            <div className="flex h-48 items-end gap-1.5 sm:gap-2" onMouseLeave={() => setHover(null)}>
              {curve.map((v, i) => (
                <button key={i} type="button" aria-label={`Month ${i + 1}: ${v} active workers`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
                  className={cx('flex-1 rounded-t-md transition-colors', shown === i ? 'bg-brand' : 'bg-marketing/80 hover:bg-marketing')} style={{ height: `${(v / curve[curve.length - 1]) * 100}%` }} />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-gray-500"><span>Month 1</span><span>Illustration</span><span>Month 12</span></div>
          </div>
        </div>

        <CtaRow tone="light" onStart={onStart} />
      </div>
    </section>
  )
}

function FlowCard({ icon: Icon, title, text, value, highlight }: { icon: typeof Building2; title: string; text: string; value: string; highlight?: boolean }) {
  return (
    <div className={cx('flex flex-col rounded-2xl border p-5', highlight ? 'border-marketing-deep bg-marketing-deep text-white' : 'border-gray-200 bg-white')}>
      <span className={cx('mb-4 flex size-10 items-center justify-center rounded-xl', highlight ? 'bg-brand text-gray-900' : 'bg-brand-bg text-brand-text')}><Icon size={20} /></span>
      <p className={cx('text-base font-semibold', highlight ? 'text-white' : 'text-gray-900')}>{title}</p>
      <p className={cx('mt-1 flex-1 text-sm', highlight ? 'text-white/70' : 'text-gray-600')}>{text}</p>
      <p className={cx('mt-4 font-display text-xl font-semibold', highlight ? 'text-brand' : 'text-marketing-deep')}>{value}</p>
    </div>
  )
}

function FlowArrow() {
  return (
    <div className="flex items-center justify-center text-marketing-deep">
      <ArrowRight size={24} className="rotate-90 md:rotate-0" />
    </div>
  )
}

/* ---------- Earnings estimate ---------- */

export function Calculator({ model, onStart }: { model: BusinessModel; onStart?: () => void }) {
  const [workers, setWorkers] = useState(30)
  const { low, high } = estimateRange(workers, model.perWorkerLow, model.perWorkerHigh)
  const presets = [10, 20, 30, 40]
  // Where the estimate sits against our own team's range, on a 0–150k scale
  const scaleMax = 150000
  const pct = (n: number) => `${Math.min(100, (n / scaleMax) * 100)}%`

  return (
    <section id="calculator" className="bg-marketing-deep py-20 text-white sm:py-28">
      <div className={cx(container, 'grid grid-cols-1 items-center gap-12 lg:grid-cols-2')}>
        <div>
          <SectionTitle tone="dark" eyebrow="Earnings Estimate" title="What could your agency earn?" text="Move the slider to see an estimate for a number of active workers. Full-time recruiters on our own team earn between 60,000 and 110,000 DKK a month." />
          <div className="flex max-w-md items-start gap-3 rounded-xl border border-white/15 p-4">
            <Briefcase size={20} className="mt-0.5 shrink-0 text-brand" />
            <p className="text-sm text-white/75"><span className="font-semibold text-white">A full-time business, not a side hustle.</span> Estimates are based on full-time work. Your share depends on the industry, and real earnings depend on your workers and their hours.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
          <p className="mb-3 text-sm font-medium text-white/80">Active workers</p>
          <div className="flex items-end gap-4">
            <span className="font-display text-6xl font-semibold leading-none text-brand">{workers}</span>
            <div className="mb-1 flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <button key={p} type="button" onClick={() => setWorkers(p)} className={cx('rounded-full border px-3 py-1 text-xs font-semibold transition-colors', workers === p ? 'border-brand bg-brand text-gray-900' : 'border-white/20 text-white/80 hover:bg-white/10')}>{p}</button>
              ))}
            </div>
          </div>
          <input type="range" min={1} max={60} value={workers} onChange={(e) => setWorkers(Number(e.target.value))} aria-label="Active workers" className="mt-4 w-full accent-brand" />

          <div className="mt-6 grid grid-cols-1 gap-3">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl bg-white p-4 text-gray-900">
              <p className="shrink-0 text-sm text-gray-500">Estimated per month</p>
              <p className="min-w-0 font-display text-xl font-semibold text-marketing-deep sm:text-2xl">{dkkRange(low, high)}</p>
            </div>
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl bg-brand p-4 text-gray-900">
              <p className="shrink-0 text-sm text-gray-700">Estimated per year</p>
              <p className="min-w-0 font-display text-xl font-semibold sm:text-2xl">{dkkRange(low * 12, high * 12)}</p>
            </div>
          </div>

          {/* estimate vs our team */}
          <div className="mt-6">
            <p className="mb-2 text-xs font-medium text-white/70">Your estimate compared to our own recruiters (per month)</p>
            <div className="relative h-3 rounded-full bg-white/10">
              <span className="absolute inset-y-0 rounded-full bg-white/30" style={{ left: pct(model.teamEarningsMin), width: `calc(${pct(model.teamEarningsMax)} - ${pct(model.teamEarningsMin)})` }} />
              <span className="absolute inset-y-0 rounded-full bg-brand" style={{ left: pct(low), width: `max(6px, calc(${pct(high)} - ${pct(low)}))` }} />
            </div>
            <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-white/60">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand" />Your estimate</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-white/40" />Our team: {shortK(model.teamEarningsMin)}–{shortK(model.teamEarningsMax)} DKK</span>
            </div>
          </div>

          <div className="mt-6"><PmButton size="lg" block onClick={onStart}>Start Building Your Agency <ArrowRight size={18} /></PmButton></div>
          <p className="mt-3 text-center text-xs text-white/50">Estimate only, not a promise of earnings.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Journey ---------- */

export function Journey({ steps, onStart }: { steps: JourneyStep[]; onStart?: () => void }) {
  const [active, setActive] = useState(0)
  const step = steps[active]
  return (
    <section id="journey" className="bg-gray-50 py-20 sm:py-28">
      <div className={container}>
        <SectionTitle eyebrow="Your Journey" title="From first application to your own agency" text="A clear path, with the platform and our team next to you at every step." />

        <ol className="relative grid grid-cols-1 gap-2 md:grid-cols-5 md:gap-3">
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-gray-300 md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <button type="button" onClick={() => setActive(i)} className="flex w-full items-center gap-3 rounded-xl p-2 text-left md:flex-col md:items-start md:p-0">
                <span className={cx('relative flex size-12 shrink-0 items-center justify-center rounded-full border-2 font-display text-base font-semibold transition-colors',
                  i === active ? 'border-marketing-deep bg-marketing-deep text-white' : i < active ? 'border-marketing-deep bg-white text-marketing-deep' : 'border-gray-300 bg-white text-gray-500')}>
                  {i < active ? <Check size={20} /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-marketing-accent">{s.phase}</span>
                  <span className={cx('block text-base font-semibold', i === active ? 'text-gray-900' : 'text-gray-600')}>{s.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 lg:grid-cols-[1fr_1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-marketing-accent">Step {active + 1} · {step.phase}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-marketing-deep">{step.title}</p>
            <p className="mt-3 text-base text-gray-600">{step.text}</p>
          </div>
          <ResponsibilityList title="What you do" icon={Handshake} items={step.you} />
          <ResponsibilityList title="What PowerMatch does" icon={Server} items={step.platform} highlight />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <PmButton variant="secondary" disabled={active === 0} onClick={() => setActive((a) => a - 1)}>Previous</PmButton>
          <PmButton variant="secondary" disabled={active === steps.length - 1} onClick={() => setActive((a) => a + 1)}>Next Step</PmButton>
        </div>
        <CtaRow tone="light" onStart={onStart} note="Step 1 starts here" />
      </div>
    </section>
  )
}

function ResponsibilityList({ title, icon: Icon, items, highlight }: { title: string; icon: typeof Server; items: string[]; highlight?: boolean }) {
  return (
    <div className={cx('rounded-xl border p-5', highlight ? 'border-brand bg-brand-bg' : 'border-gray-200 bg-gray-50')}>
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900"><Icon size={16} className="shrink-0" />{title}</p>
      <ul className="flex flex-col gap-2">
        {items.map((t) => <li key={t} className="flex items-start gap-2 text-sm text-gray-700"><Check size={16} className="mt-0.5 shrink-0 text-success-700" />{t}</li>)}
      </ul>
    </div>
  )
}

/* ---------- Proof: the PowerMatch agency ---------- */

export function Proof({ stats, milestones, markets, onStart }: { stats: SiteStat[]; milestones: ProofMilestone[]; markets: string[]; onStart?: () => void }) {
  return (
    <section id="proof" className="bg-marketing py-20 text-white sm:py-28">
      <div className={container}>
        <SectionTitle tone="dark" eyebrow="Proven First" title="We built it for our own agency first" text="PowerMatch is not a theory. Before opening the platform, we used it to grow our own agency, and we share its numbers openly." />
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-5">
              <dd className="truncate font-display text-3xl font-semibold text-brand sm:text-4xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-white/70">{s.label}</dt>
            </div>
          ))}
        </dl>
        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
          {milestones.map((m, i) => (
            <li key={m.label} className="relative border-t-2 border-white/15 pt-5">
              <span className={cx('absolute -top-[7px] left-0 size-3 rounded-full', i === milestones.length - 1 ? 'bg-brand' : 'bg-white/60')} />
              <p className="text-sm font-semibold text-brand">{m.label}</p>
              <p className="mt-1 text-base font-semibold">{m.title}</p>
              <p className="mt-1 text-sm text-white/70">{m.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
          <span className="flex items-center gap-2 text-sm font-semibold text-white"><Globe2 size={18} className="shrink-0 text-brand" />Build your agency in</span>
          {markets.map((m) => <span key={m} className="whitespace-nowrap rounded-full border border-white/15 px-3 py-1 text-sm text-white/85">{m}</span>)}
        </div>
        <CtaRow tone="dark" onStart={onStart} />
      </div>
    </section>
  )
}

/* ---------- Founder ---------- */

export function FounderSection({ founder, photoSrc, videoSrc, onStart }: { founder: Founder; photoSrc?: string; videoSrc?: string; onStart?: () => void }) {
  const [playing, setPlaying] = useState(false)
  return (
    <section id="founder" className="bg-brand-bg py-20 sm:py-28">
      <div className={cx(container, 'grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]')}>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-gray-200 bg-marketing-deep">
            {playing && videoSrc ? <video src={videoSrc} poster={photoSrc} controls autoPlay className="size-full object-cover" /> : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Watch ${founder.name}'s story`} className="group relative block size-full text-left">
                {photoSrc ? <img src={photoSrc} alt={founder.name} className="size-full object-cover" /> : (
                  <span className="flex size-full flex-col items-center justify-center gap-3 text-white/60">
                    <span className="flex size-24 items-center justify-center rounded-full bg-white/10 font-display text-4xl font-semibold text-white">{founder.name[0]}</span>
                    <span className="text-sm">Photo or video of {founder.name}</span>
                  </span>
                )}
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-3 py-1.5 text-sm font-semibold text-gray-900 group-hover:bg-brand-dark">
                  <Play size={14} className="fill-current" />Watch {founder.name}&apos;s Story
                </span>
              </button>
            )}
          </div>
          <div className="absolute -bottom-4 left-4 right-4 rounded-xl border border-gray-200 bg-white p-4">
            <p className="truncate text-base font-semibold text-gray-900">{founder.name}</p>
            <p className="truncate text-sm text-gray-500">{founder.role}</p>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-marketing-accent">From the Founder</p>
          <Quote size={36} className="text-marketing-deep/20" />
          <blockquote className="mt-3 font-display text-2xl font-semibold leading-snug text-marketing-deep sm:text-3xl">{founder.quote}</blockquote>
          <div className="mt-6 flex flex-col gap-3 text-base text-gray-700">{founder.story.map((p) => <p key={p}>{p}</p>)}</div>
          {founder.linkedinUrl && (
            <a href={founder.linkedinUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-marketing-accent hover:text-marketing-deep">
              Follow {founder.name} on LinkedIn <ExternalLink size={14} />
            </a>
          )}
          <CtaRow tone="light" onStart={onStart} note={`Build your agency with ${founder.name}'s team`} />
        </div>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

export function FaqSection({ faqs, onStart }: { faqs: Faq[]; onStart?: () => void }) {
  const topics = ['All', ...Array.from(new Set(faqs.map((f) => f.topic)))]
  const [topic, setTopic] = useState('All')
  const [open, setOpen] = useState<string | null>(faqs[0]?.question ?? null)
  const shown = topic === 'All' ? faqs : faqs.filter((f) => f.topic === topic)
  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className={cx(container, 'max-w-3xl')}>
        <SectionTitle eyebrow="FAQ" title="Honest answers to common questions" center />
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {topics.map((t) => (
            <button key={t} type="button" onClick={() => setTopic(t)}
              className={cx('shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors', topic === t ? 'border-marketing-deep bg-marketing-deep text-white' : 'border-gray-200 text-gray-700 hover:bg-gray-50')}>{t}</button>
          ))}
        </div>
        <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200">
          {shown.map((f) => (
            <li key={f.question}>
              <button type="button" onClick={() => setOpen(open === f.question ? null : f.question)} aria-expanded={open === f.question} className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6">
                <span className="flex-1 text-base font-semibold text-gray-900">{f.question}</span>
                <ChevronDown size={20} className={cx('shrink-0 text-gray-500 transition-transform', open === f.question && 'rotate-180')} />
              </button>
              {open === f.question && <p className="px-5 pb-5 text-base text-gray-600 sm:px-6">{f.answer}</p>}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-base text-gray-600">Still unsure? Apply and talk it through on a call. No commitment.</p>
          <StartButton onClick={onStart} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Final CTA ---------- */

const WHAT_YOU_GET: { icon: typeof Server; label: string }[] = [
  { icon: Megaphone, label: 'Client leads' },
  { icon: ShieldCheck, label: 'No financial risk' },
  { icon: Server, label: 'The platform' },
  { icon: FileCheck2, label: 'Contracts & payroll' },
  { icon: Search, label: 'Talent pool' },
  { icon: BarChart3, label: 'Live reporting' },
  { icon: Users, label: 'A team behind you' },
]

export function FinalCta({ onStart }: { onStart?: () => void }) {
  return (
    <section className="bg-brand py-20 sm:py-24">
      <div className={cx(container, 'text-center')}>
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold text-gray-900 sm:text-display-2">Ready to build an agency of your own?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-800">A full-time business with PowerMatch behind you. Answer a few questions, and if it is a fit, we book a call to plan your start. Not everyone qualifies, and that is on purpose.</p>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
          {WHAT_YOU_GET.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-900/15 bg-white/40 px-3 py-1.5 text-sm font-medium text-gray-900"><Icon size={16} />{label}</li>
          ))}
        </ul>
        <div className="mt-10"><StartButton variant="dark" onClick={onStart} /></div>
      </div>
    </section>
  )
}
