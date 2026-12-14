'use client'
// "How your agency makes money" as a bento grid: six coloured cards, each with a small visual.
// Facts only from the owner/Las: share of the hourly fee (20–30%), PowerMatch brings leads, employs,
// pays, invoices and carries the risk, commission paid out monthly. No platform fee, no DKK per hour.
import { useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowRight, Banknote, Building2, Check, Clock, FileCheck2, MapPin, MousePointer2 } from 'lucide-react'
import { PmButton } from '@/ds'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewJob, PreviewWorker } from './types'
import { TRADE_ICON } from './PlatformPreview'

type Props = {
  model: BusinessModel
  /** First three are shown logging hours */
  workers: PreviewWorker[]
  /** First one is shown as a new lead */
  jobs: PreviewJob[]
  onStart?: () => void
}

const BG = {
  share: {
    background:
      'radial-gradient(70% 80% at 90% 100%, var(--color-brand) 0%, transparent 70%), linear-gradient(160deg, var(--color-brand-bg) 0%, var(--color-brand-light) 100%)',
  },
  leads: {
    background:
      'radial-gradient(60% 50% at 80% 75%, color-mix(in srgb, var(--color-marketing-accent) 35%, transparent) 0%, transparent 100%), linear-gradient(170deg, #FFFFFF 0%, color-mix(in srgb, var(--color-marketing-accent) 14%, white) 100%)',
  },
  monthly: {
    background:
      'radial-gradient(70% 60% at 50% 100%, color-mix(in srgb, var(--color-marketing-accent) 55%, transparent) 0%, transparent 100%), linear-gradient(170deg, #FFFFFF 0%, color-mix(in srgb, var(--color-marketing-accent) 22%, white) 100%)',
  },
  risk: {
    background:
      'radial-gradient(90% 55% at 30% 100%, color-mix(in srgb, var(--color-marketing-accent) 55%, transparent) 0%, transparent 100%), linear-gradient(180deg, #000814 0%, var(--color-marketing-deep) 100%)',
  },
  hourly: {
    background:
      'linear-gradient(140deg, var(--color-marketing) 0%, var(--color-marketing-accent) 100%)',
  },
  growth: {
    background:
      'radial-gradient(60% 70% at 100% 0%, color-mix(in srgb, var(--color-brand) 35%, transparent) 0%, transparent 100%), linear-gradient(160deg, var(--color-marketing) 0%, color-mix(in srgb, var(--color-marketing-accent) 75%, white) 100%)',
  },
} satisfies Record<string, CSSProperties>

export function BusinessModelSection({ model, workers, jobs, onStart }: Props) {
  const lead = jobs[0]

  return (
    <section id="model" className="border-t border-gray-200 bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold text-marketing-accent">The Business Model</p>
            <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">How your agency makes money</h2>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">Companies pay PowerMatch a fee for every hour a worker works. You keep a share of that fee for every hour your workers work, paid out monthly.</p>
          </div>
          <PmButton variant="primary" size="lg" onClick={onStart} className="shrink-0 self-start whitespace-nowrap lg:self-auto">
            Start Your Agency <ArrowRight size={18} />
          </PmButton>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* 1. Your share of every hour */}
          <Card style={BG.share} className="md:col-span-2" title={`Keep ${model.shareMin}–${model.shareMax}% of every hour`}
            text="Every hour your workers work earns your agency a share of the hourly fee. The share depends on the industry.">
            <div className="relative ml-auto mr-auto w-full max-w-[520px]">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
                <WindowDots />
                <ul className="divide-y divide-gray-100 px-4">
                  {workers.slice(0, 3).map((w) => {
                    const Icon = TRADE_ICON[w.trade]
                    return (
                      <li key={w.name} className="flex items-center gap-3 py-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-bg text-brand-text"><Icon size={16} /></span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-gray-900">{w.name}</p>
                          <p className="truncate text-xs text-gray-500">{w.client}</p>
                        </div>
                        <span className="shrink-0 whitespace-nowrap text-sm text-gray-700">{w.hoursThisWeek} h</span>
                        <span className="hidden shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-gray-900 sm:inline">+ Your share</span>
                      </li>
                    )
                  })}
                </ul>
                <div className="border-t border-gray-100 px-4 py-3">
                  <div className="flex h-8 overflow-hidden rounded-lg bg-gray-200 text-xs font-semibold">
                    <span className="flex items-center bg-brand px-2 text-gray-900" style={{ width: `${model.shareMin}%` }}>{model.shareMin}%</span>
                    <span className="flex items-center border-l border-gray-900/20 px-1.5 text-gray-900 [background:repeating-linear-gradient(135deg,var(--color-brand)_0_6px,var(--color-brand-light)_6px_12px)]" style={{ width: `${model.shareMax - model.shareMin}%` }}>{model.shareMax}%</span>
                    <span className="ml-auto flex min-w-0 items-center truncate px-3 font-medium text-gray-600">PowerMatch</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* 2. Leads come to you */}
          <Card style={BG.leads} title="Leads come to you" text="We find companies that need workers and bring them to you. No cold calling.">
            {lead && (
              <div className="relative -mr-6 sm:-mr-8">
                <div className="rounded-l-xl border border-r-0 border-gray-200 bg-white p-4 shadow-lg">
                  <span className="whitespace-nowrap rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-gray-900">New Lead</span>
                  <p className="mt-3 flex items-center gap-2 truncate text-base font-semibold text-gray-900"><Building2 size={16} className="shrink-0 text-gray-500" /><span className="truncate">{lead.client}</span></p>
                  <p className="mt-1 flex items-center gap-2 truncate text-sm text-gray-600"><MapPin size={14} className="shrink-0 text-gray-400" /><span className="truncate">{lead.positions} × {lead.title} · {lead.city}</span></p>
                </div>
                <div className="relative mt-3 flex items-center rounded-l-xl border border-r-0 border-gray-200 bg-white py-3 pl-4 shadow-lg">
                  <span className="whitespace-nowrap text-sm font-semibold text-gray-900">Accept lead</span>
                  <span className="absolute left-24 top-6 flex size-9 items-center justify-center rounded-full border-2 border-marketing-accent/60 bg-marketing-accent/15">
                    <MousePointer2 size={18} className="translate-x-1.5 translate-y-2 fill-gray-900 text-white" />
                  </span>
                </div>
              </div>
            )}
          </Card>

          {/* 3. Paid monthly */}
          <Card style={BG.monthly} title="Paid out monthly" text="Your commission lands every month. Follow your earnings in Commissions and Reports.">
            <PayoutTimeline />
          </Card>

          {/* 4. PowerMatch carries the risk */}
          <Card style={BG.risk} dark title="We carry the risk" text="PowerMatch employs and pays the workers and carries the financial risk.">
            <ul className="flex flex-col gap-2 pb-2">
              {['Contracts', 'Payroll', 'Insurance', 'Credit Checks'].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-gray-900"><Check size={14} strokeWidth={3} /></span>
                  <span className="truncate">{t}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* 5. Clients pay per hour */}
          <Card style={BG.hourly} dark title="Clients pay per hour" text="Companies pay for every hour your workers work. We send the invoices for you.">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-marketing-deep/70 shadow-xl">
              <InvoiceRow icon={<Clock size={18} />} label="40 h approved" />
              <InvoiceRow icon={<FileCheck2 size={18} />} label="Invoice sent" last />
            </div>
          </Card>

          {/* 6. Income builds */}
          <Card style={BG.growth} dark className="md:col-span-2" title="Income that builds month by month"
            text="You are not paid once per hire. Every worker you place keeps earning for your agency, so your monthly income grows as you place more.">
            <GrowthChart />
          </Card>
        </div>
      </div>
    </section>
  )
}

function Card({ title, text, dark, style, className, children }: { title: string; text: string; dark?: boolean; style: CSSProperties; className?: string; children: ReactNode }) {
  return (
    <div style={style} className={cx('flex min-h-[440px] flex-col overflow-hidden rounded-2xl border p-6 sm:p-8 lg:min-h-[500px]', dark ? 'border-marketing-deep' : 'border-gray-200', className)}>
      <h3 className={cx('text-xl font-semibold', dark ? 'text-white' : 'text-gray-900')}>{title}</h3>
      <p className={cx('mt-2 max-w-md text-base', dark ? 'text-white/75' : 'text-gray-600')}>{text}</p>
      <div className="mt-auto pt-8">{children}</div>
    </div>
  )
}

function WindowDots() {
  return (
    <div className="flex gap-1.5 border-b border-gray-100 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
    </div>
  )
}

function InvoiceRow({ icon, label, last }: { icon: ReactNode; label: string; last?: boolean }) {
  return (
    <div className={cx('flex items-center gap-3 px-4 py-4 text-white', !last && 'border-b border-white/10')}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">{icon}</span>
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{label}</span>
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-gray-900"><Check size={12} strokeWidth={3} /></span>
    </div>
  )
}

/** Monthly payouts as a timeline: past months paid, next one coming (no amounts shown) */
function PayoutTimeline() {
  const rows: { month: string; state: 'paid' | 'latest' | 'next' }[] = [
    { month: 'September', state: 'paid' },
    { month: 'October', state: 'paid' },
    { month: 'November', state: 'latest' },
    { month: 'December', state: 'next' },
  ]
  return (
    <ol className="relative flex flex-col gap-2 pb-2">
      <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-marketing-accent/25" />
      {rows.map((r) => (
        <li key={r.month}
          className={cx('relative flex items-center gap-3 rounded-xl px-3 py-2.5',
            r.state === 'latest' ? 'border border-gray-200 bg-white shadow-xl' : r.state === 'next' ? 'border border-dashed border-marketing-accent/40 bg-white/40' : 'border border-white/70 bg-white/60')}>
          <span className={cx('flex size-8 shrink-0 items-center justify-center rounded-full',
            r.state === 'latest' ? 'bg-brand text-gray-900' : r.state === 'next' ? 'border border-dashed border-marketing-accent/50 bg-white text-marketing-accent' : 'bg-success-50 text-success-700')}>
            {r.state === 'next' ? <Clock size={15} /> : r.state === 'latest' ? <Banknote size={16} /> : <Check size={15} strokeWidth={3} />}
          </span>
          <div className="min-w-0 flex-1">
            <p className={cx('truncate text-sm font-semibold', r.state === 'next' ? 'text-gray-600' : 'text-gray-900')}>{r.month}</p>
            <p className="truncate text-xs text-gray-500">{r.state === 'next' ? 'Next payout' : 'Commission paid'}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Illustration only (no DKK): active workers grow over the first year */
function GrowthChart() {
  const curve = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]
  const [hover, setHover] = useState<number | null>(null)
  const shown = hover ?? curve.length - 1
  return (
    <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-xl border border-white/40 bg-white shadow-xl">
      <WindowDots />
      <div className="px-4 pb-4 pt-3">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="truncate text-sm font-semibold text-gray-700">Active workers</p>
          <p className="whitespace-nowrap text-sm font-semibold text-marketing-deep">Month {shown + 1}: {curve[shown]}</p>
        </div>
        <div className="flex h-36 items-end gap-1.5" onMouseLeave={() => setHover(null)}>
          {curve.map((v, i) => (
            <button key={i} type="button" aria-label={`Month ${i + 1}: ${v} active workers`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
              className={cx('flex-1 rounded-t-md transition-colors', shown === i ? 'bg-brand' : 'bg-marketing/80 hover:bg-marketing')}
              style={{ height: `${(v / curve[curve.length - 1]) * 100}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}
