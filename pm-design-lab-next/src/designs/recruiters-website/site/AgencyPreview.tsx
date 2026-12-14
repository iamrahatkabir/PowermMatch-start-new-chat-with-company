'use client'
// Version A's mini platform: the four parts an external recruiter uses most, in the order of the work:
// Sales (leads from PowerMatch) → Inbox (close the deal) → Employees (placed workers) → Commissions (what you earn).
// Commissions shows hours, invoiced and the recruiter's commission only: never the platform fee (Las).
import { Banknote, CheckCircle2, FileCheck2, Handshake, Inbox, Users, type LucideIcon } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewConversation, PreviewJob, PreviewWorker } from './types'
import { TRADE_LABEL, formatDkk, formatNumber } from './logic'
import { TRADE_ICON } from './PlatformPreview'

export type AgencyTab = 'sales' | 'inbox' | 'employees' | 'commissions'

export const AGENCY_TABS: { key: AgencyTab; label: string; icon: LucideIcon }[] = [
  { key: 'sales', label: 'Sales', icon: Handshake },
  { key: 'inbox', label: 'Inbox', icon: Inbox },
  { key: 'employees', label: 'Employees', icon: Users },
  { key: 'commissions', label: 'Commissions', icon: Banknote },
]

type Props = {
  agencyName: string
  jobs: PreviewJob[]
  workers: PreviewWorker[]
  conversations: PreviewConversation[]
  model: BusinessModel
  tab: AgencyTab
  onTab?: (tab: AgencyTab) => void
  className?: string
}

const WORKER_STATUS: Record<PreviewWorker['status'], { label: string; cls: string }> = {
  working: { label: 'Working', cls: 'bg-success-50 text-success-700' },
  starting: { label: 'Starts Monday', cls: 'bg-info-50 text-info-700' },
  interview: { label: 'Applicant', cls: 'bg-warning-50 text-warning-700' },
}

/** Lead stage from how many positions are filled */
function leadStage(j: PreviewJob): { label: string; cls: string } {
  if (j.filled >= j.positions) return { label: 'Won', cls: 'bg-success-50 text-success-700' }
  if (j.filled > 0) return { label: 'In Talks', cls: 'bg-info-50 text-info-700' }
  return { label: 'New Lead', cls: 'bg-brand-bg text-brand-text' }
}

const initials = (name: string) => name.split(' ').map((p) => p[0]).join('').slice(0, 2)

export function AgencyPreview({ agencyName, jobs, workers, conversations, model, tab, onTab, className }: Props) {
  const working = workers.filter((w) => w.status === 'working')
  const hours = working.reduce((n, w) => n + w.hoursThisWeek, 0)
  const invoiced = hours * model.calc.hourlyFee
  const commission = invoiced * (model.calc.recruiterShare / 100)
  const open = conversations.find((c) => c.messages?.length) ?? conversations[0]

  return (
    <div className={cx('overflow-hidden rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-xl', className)}>
      {/* window bar */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-2.5">
        <div className="flex shrink-0 gap-1.5"><span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" /></div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-gray-200 bg-white px-3 py-1 text-center text-xs text-gray-500">app.powermatch.io/{agencyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</div>
      </div>

      <div className="flex h-[360px]">
        {/* sidebar */}
        <nav className="hidden w-40 shrink-0 flex-col gap-1 border-r border-gray-200 p-3 sm:flex">
          <div className="mb-3 flex min-w-0 items-center gap-2 px-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-marketing-deep text-xs font-semibold text-white">{agencyName[0]}</span>
            <span className="truncate text-sm font-semibold" title={agencyName}>{agencyName}</span>
          </div>
          {AGENCY_TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" onClick={() => onTab?.(key)}
              className={cx('flex items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition-colors', tab === key ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-600 hover:bg-gray-50')}>
              <Icon size={16} className={cx('shrink-0', tab === key ? 'text-gray-900' : 'text-gray-500')} /><span className="truncate">{label}</span>
              {key === 'inbox' && <span className="ml-auto shrink-0 rounded-full bg-brand px-1.5 text-[11px] font-semibold text-gray-900">{conversations.reduce((n, c) => n + (c.unread ?? 0), 0)}</span>}
            </button>
          ))}
        </nav>

        <div className="min-w-0 flex-1 overflow-hidden p-4 sm:p-5">
          {/* mobile tabs */}
          <div className="-mx-1 mb-4 flex gap-1 overflow-x-auto sm:hidden">
            {AGENCY_TABS.map(({ key, label }) => (
              <button key={key} type="button" onClick={() => onTab?.(key)}
                className={cx('shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs', tab === key ? 'bg-gray-100 font-semibold' : 'text-gray-600')}>{label}</button>
            ))}
          </div>

          {tab === 'sales' && (
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="truncate text-base font-semibold">Companies</p>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-bg px-2 py-0.5 text-xs font-medium text-brand-text">{jobs.filter((j) => j.filled === 0).length} new leads</span>
              </div>
              <ul className="flex flex-col gap-2">
                {jobs.map((j) => {
                  const stage = leadStage(j)
                  const Icon = TRADE_ICON[j.trade]
                  return (
                    <li key={j.title + j.client} className="flex items-center gap-3 rounded-xl border border-gray-200 p-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600"><Icon size={16} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold" title={j.client}>{j.client}</p>
                        <p className="truncate text-xs text-gray-500">Needs {j.positions - j.filled > 0 ? j.positions - j.filled : j.positions} × {TRADE_LABEL[j.trade]} · {j.city}</p>
                      </div>
                      <span className={cx('shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium', stage.cls)}>{stage.label}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {tab === 'inbox' && open && (
            <div className="flex h-full flex-col">
              <div className="mb-3 flex min-w-0 items-center gap-2.5 border-b border-gray-100 pb-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-marketing-deep text-xs font-semibold text-white">{initials(open.company ?? open.name)}</span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{open.company ?? open.name}</p>
                  <p className="truncate text-xs text-gray-500">{open.company ? `${open.name} · Company` : 'Employee'}</p>
                </div>
                <span className="ml-auto shrink-0 whitespace-nowrap text-xs text-gray-400">{conversations.length - 1} more chats</span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
                {(open.messages ?? []).map((m, i) => m.from === 'system' ? (
                  <p key={i} className="mx-auto flex max-w-full items-center gap-1.5 truncate rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-700"><CheckCircle2 size={14} className="shrink-0" />{m.text}</p>
                ) : (
                  <div key={i} className={cx('max-w-[85%] rounded-xl px-3 py-2 text-sm', m.from === 'you' ? 'ml-auto bg-brand-bg text-gray-900' : 'bg-gray-100 text-gray-800')}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="mt-3 truncate rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-400">Write a reply…</div>
            </div>
          )}

          {tab === 'employees' && (
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="truncate text-base font-semibold">Employees</p>
                <span className="shrink-0 whitespace-nowrap text-xs text-gray-500">{working.length} working</span>
              </div>
              <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200">
                {workers.map((w) => (
                  <li key={w.name} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">{initials(w.name)}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{w.name}</p>
                      <p className="flex min-w-0 items-center gap-1 truncate text-xs text-gray-500">
                        {w.status !== 'interview' && <FileCheck2 size={12} className="shrink-0 text-success-500" />}
                        <span className="truncate">{TRADE_LABEL[w.trade]} · {w.client}</span>
                      </p>
                    </div>
                    <span className={cx('shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium', WORKER_STATUS[w.status].cls)}>{WORKER_STATUS[w.status].label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'commissions' && (
            <div>
              <p className="text-base font-semibold">Commissions, December</p>
              <p className="text-xs text-gray-500">Paid out monthly</p>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
                  <span className="min-w-0 flex-1 truncate text-gray-700">Hours worked</span>
                  <span className="shrink-0 whitespace-nowrap font-semibold">{formatNumber(hours)} h</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
                  <span className="min-w-0 flex-1 truncate text-gray-700">Total invoiced</span>
                  <span className="shrink-0 whitespace-nowrap font-semibold">{formatDkk(invoiced)}</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl border border-brand bg-brand-bg px-3 py-3">
                  <span className="min-w-0 flex-1 truncate font-semibold text-gray-900">Your commission</span>
                  <span className="shrink-0 whitespace-nowrap text-base font-semibold">{formatDkk(commission)}</span>
                </li>
              </ul>
              <p className="mb-2 mt-5 text-xs font-semibold text-gray-700">Commission per month</p>
              <div className="flex h-14 items-end gap-1.5">
                {[38, 45, 44, 52, 58, 61, 66, 72, 78, 84, 91, 100].map((h, i) => (
                  <span key={i} className={cx('flex-1 rounded-t', i === 11 ? 'bg-brand' : 'bg-marketing/15')} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
