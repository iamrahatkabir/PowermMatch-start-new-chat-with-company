'use client'
// A clickable mini version of the PowerMatch platform, shown inside the website (hero + platform tour).
import { useEffect, useState } from 'react'
import { BrickWall, Briefcase, CheckCircle2, FileText, Hammer, HardHat, LayoutDashboard, PaintRoller, Users, Wallet, Wrench, Zap, type LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewJob, PreviewWorker, Trade } from './types'
import { TRADE_LABEL, formatDkk, formatNumber } from './logic'

export const TRADE_ICON: Record<Trade, LucideIcon> = {
  carpenter: Hammer,
  electrician: Zap,
  plumber: Wrench,
  painter: PaintRoller,
  bricklayer: BrickWall,
  other: HardHat,
}

export type PreviewTab = 'dashboard' | 'jobs' | 'workers' | 'payroll'

export const PREVIEW_TABS: { key: PreviewTab; label: string; icon: LucideIcon }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'jobs', label: 'Jobs', icon: Briefcase },
  { key: 'workers', label: 'Workers', icon: Users },
  { key: 'payroll', label: 'Payroll', icon: Wallet },
]

type Props = {
  agencyName: string
  workers: PreviewWorker[]
  jobs: PreviewJob[]
  model: BusinessModel
  tab: PreviewTab
  onTab?: (tab: PreviewTab) => void
  /** Hours counter ticks up, to feel live */
  live?: boolean
  className?: string
}

const STATUS: Record<PreviewWorker['status'], { label: string; cls: string }> = {
  working: { label: 'Working', cls: 'bg-success-50 text-success-700' },
  starting: { label: 'Starts Monday', cls: 'bg-info-50 text-info-700' },
  interview: { label: 'Interview', cls: 'bg-warning-50 text-warning-700' },
}

export function PlatformPreview({ agencyName, workers, jobs, model, tab, onTab, live, className }: Props) {
  const baseHours = workers.reduce((n, w) => n + w.hoursThisWeek, 0)
  const [extra, setExtra] = useState(0)
  useEffect(() => {
    if (!live) return
    const t = window.setInterval(() => setExtra((e) => (e >= 40 ? 0 : e + 1)), 1400)
    return () => window.clearInterval(t)
  }, [live])
  const hours = baseHours + extra
  const active = workers.filter((w) => w.status === 'working').length

  return (
    <div className={cx('overflow-hidden rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-xl', className)}>
      {/* window bar */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2.5">
        <div className="flex shrink-0 gap-1.5"><span className="size-2.5 rounded-full bg-gray-300" /><span className="size-2.5 rounded-full bg-gray-300" /><span className="size-2.5 rounded-full bg-gray-300" /></div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-gray-200 bg-white px-3 py-1 text-center text-xs text-gray-500">app.powermatch.io/{agencyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</div>
      </div>

      <div className="flex min-h-[340px]">
        {/* sidebar */}
        <nav className="hidden w-44 shrink-0 flex-col gap-1 border-r border-gray-200 p-3 sm:flex">
          <div className="mb-3 flex min-w-0 items-center gap-2 px-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-marketing-deep text-xs font-semibold text-white">{agencyName[0]}</span>
            <span className="truncate text-sm font-semibold" title={agencyName}>{agencyName}</span>
          </div>
          {PREVIEW_TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" onClick={() => onTab?.(key)}
              className={cx('flex items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition-colors', tab === key ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-600 hover:bg-gray-50')}>
              <Icon size={16} className={tab === key ? 'text-gray-900' : 'text-gray-500'} />{label}
            </button>
          ))}
        </nav>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {/* mobile tabs */}
          <div className="-mx-1 mb-4 flex gap-1 overflow-x-auto sm:hidden">
            {PREVIEW_TABS.map(({ key, label }) => (
              <button key={key} type="button" onClick={() => onTab?.(key)}
                className={cx('shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs', tab === key ? 'bg-gray-100 font-semibold' : 'text-gray-600')}>{label}</button>
            ))}
          </div>

          {tab === 'dashboard' && (
            <div>
              <p className="text-base font-semibold">Good morning</p>
              <p className="truncate text-xs text-gray-500">This week · {agencyName}</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <Kpi label="Workers" value={String(active)} />
                <Kpi label="Hours" value={formatNumber(hours)} pulse={live} />
                <Kpi label="Share, DKK" value={formatNumber(hours * model.previewSharePerHour)} accent />
              </div>
              <p className="mb-2 mt-5 text-xs font-semibold text-gray-700">Revenue per month</p>
              <div className="flex h-20 items-end gap-1.5">
                {[22, 30, 34, 41, 47, 55, 61, 70, 76, 84, 92, 100].map((h, i) => (
                  <span key={i} className={cx('flex-1 rounded-t', i === 11 ? 'bg-brand' : 'bg-marketing/15')} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          )}

          {tab === 'jobs' && (
            <div>
              <p className="mb-3 text-base font-semibold">Open Jobs</p>
              <ul className="flex flex-col gap-2">
                {jobs.map((j) => {
                  const Icon = TRADE_ICON[j.trade]
                  return (
                    <li key={j.title + j.client} className="flex items-center gap-3 rounded-xl border border-gray-200 p-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-bg text-brand-text"><Icon size={16} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold" title={j.title}>{j.title}</p>
                        <p className="truncate text-xs text-gray-500">{j.client} · {j.city}</p>
                      </div>
                      <span className={cx('shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium', j.filled >= j.positions ? 'bg-success-50 text-success-700' : 'bg-gray-100 text-gray-700')}>
                        {j.filled}/{j.positions} filled
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {tab === 'workers' && (
            <div>
              <p className="mb-3 text-base font-semibold">Workers</p>
              <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200">
                {workers.map((w) => (
                  <li key={w.name} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">{w.name.split(' ').map((p) => p[0]).join('')}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{w.name}</p>
                      <p className="truncate text-xs text-gray-500">{TRADE_LABEL[w.trade]} · {w.client}</p>
                    </div>
                    <span className={cx('shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium', STATUS[w.status].cls)}>{STATUS[w.status].label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'payroll' && (
            <div>
              <p className="text-base font-semibold">Payroll, December</p>
              <p className="text-xs text-gray-500">Runs automatically every month</p>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                {[
                  ['Timesheets approved', `${formatNumber(baseHours)} h`],
                  ['Workers paid', `${active} of ${active}`],
                  ['Clients invoiced', `${new Set(workers.filter((w) => w.status === 'working').map((w) => w.client)).size} invoices`],
                  ['Your share this month', formatDkk(baseHours * model.previewSharePerHour)],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
                    <CheckCircle2 size={16} className="shrink-0 text-success-500" />
                    <span className="min-w-0 flex-1 truncate text-gray-700">{k}</span>
                    <span className="shrink-0 whitespace-nowrap font-semibold">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500"><FileText size={14} className="shrink-0" />Contracts, insurance and holiday pay included</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Kpi({ label, value, accent, pulse }: { label: string; value: string; accent?: boolean; pulse?: boolean }) {
  return (
    <div className={cx('min-w-0 rounded-xl border p-2.5', accent ? 'border-brand bg-brand-bg' : 'border-gray-200')}>
      <p className="truncate text-[11px] text-gray-500">{label}</p>
      <p className="mt-0.5 flex items-center gap-1.5 truncate text-sm font-semibold sm:text-base">
        {pulse && <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-success-500" />}{value}
      </p>
    </div>
  )
}

