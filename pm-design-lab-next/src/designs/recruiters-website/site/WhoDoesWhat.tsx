'use client'
// How It Works page, "Who does what": what the recruiter does and what PowerMatch does. Same facts in every look
// (WHO_LOOKS, picked with `look`): cards = the first two cards, table = one plain list with a green check / gray cross
// per side (owner: simple marks, 18.12.2026),
// hub = both lists joined to a centre line (thin lines + gliding dots, like the money journey), tiles = your short
// list next to PowerMatch's six jobs as icon tiles. Round 2 (owner: the first looks feel generic): surface = an iceberg,
// your 4 jobs above the water line, PowerMatch's 6 below it; handoff = the work in order on a centre line, each step on
// the side of who does it, with a hand-off mark where the work changes hands; autopilot = an app-like checklist where
// PowerMatch's jobs tick themselves off one by one and yours stay as "Your move". Owner's pick: table (18.12.2026); the other looks are kept in code, unused.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Banknote, Check, FileText, Handshake, LayoutDashboard, Magnet, MessagesSquare, Receipt, ShieldCheck, TrendingUp, UserPlus, UserRound, X,
  type LucideIcon,
} from 'lucide-react'
import { cx } from '@/lib/cx'

export const WHO_LOOKS = {
  cards: 'Two cards',
  table: 'Table',
  hub: 'Connected',
  tiles: 'Tiles',
  surface: 'Iceberg',
  handoff: 'Handoff',
  autopilot: 'Autopilot',
} as const
/** Looks shown in the toolbar now (round 2, 18.12.2026: the owner found the first looks generic); the rest stay in code */
export const WHO_COMPARE: WhoLook[] = ['table', 'surface', 'handoff', 'autopilot']
export type WhoLook = keyof typeof WHO_LOOKS

type Task = { label: string; who: 'you' | 'pm'; icon: LucideIcon }

/** In the order the work happens */
const TASKS: Task[] = [
  { label: 'Finds clients and brings you leads', who: 'pm', icon: Magnet },
  { label: 'Follow up on leads and close the deals', who: 'you', icon: Handshake },
  { label: 'Understand what each client needs', who: 'you', icon: MessagesSquare },
  { label: 'Place workers with your clients', who: 'you', icon: UserPlus },
  { label: 'Employs and pays the workers', who: 'pm', icon: Banknote },
  { label: 'Contracts, insurance and payroll', who: 'pm', icon: FileText },
  { label: 'Client contracts, credit checks and invoices', who: 'pm', icon: Receipt },
  { label: 'Carries the financial risk', who: 'pm', icon: ShieldCheck },
  { label: 'The platform you run it all on', who: 'pm', icon: LayoutDashboard },
  { label: 'Grow your agency', who: 'you', icon: TrendingUp },
]
const YOURS = TASKS.filter((t) => t.who === 'you')
const OURS = TASKS.filter((t) => t.who === 'pm')

const Logo = ({ className }: { className?: string }) => <img src="/brand/logo-symbol.svg" alt="" className={cx('w-auto', className)} />

export function WhoDoesWhat({ look = 'table' }: { look?: WhoLook }) {
  if (look === 'table') return <TableLook />
  if (look === 'hub') return <HubLook />
  if (look === 'tiles') return <TilesLook />
  if (look === 'surface') return <SurfaceLook />
  if (look === 'handoff') return <HandoffLook />
  if (look === 'autopilot') return <AutopilotLook />
  return <CardsLook />
}

/* ---------- cards: the first version ---------- */

function CardsLook() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <RoleCard icon={<UserRound size={22} />} title="You" items={YOURS.map((t) => t.label)} />
      <RoleCard dark icon={<Logo className="h-6" />} title="PowerMatch" items={OURS.map((t) => t.label)} />
    </div>
  )
}

function RoleCard({ icon, title, items, dark }: { icon: ReactNode; title: string; items: string[]; dark?: boolean }) {
  return (
    <div className={cx('h-full rounded-3xl border p-6 sm:p-10', dark ? 'border-marketing-deep bg-marketing-deep text-white' : 'border-gray-200 bg-white')}>
      <span className={cx('flex size-12 items-center justify-center rounded-xl', dark ? 'bg-white/10' : 'bg-brand-bg text-gray-900')}>{icon}</span>
      <h3 className={cx('mt-6 font-display text-2xl font-semibold', dark ? 'text-white' : 'text-gray-900')}>{title}</h3>
      <ul className="mt-6 space-y-3">
        {items.map((it) => (
          <li key={it} className={cx('flex items-start gap-3 text-base', dark ? 'text-white/85' : 'text-gray-700')}>
            <span className={cx('mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full', dark ? 'bg-brand' : 'bg-brand-bg')}><Check size={12} strokeWidth={3} className="text-gray-900" /></span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- table: one plain list, a green check for who does it, a red cross for who doesn't ---------- */

function TableLook() {
  const cols = 'grid grid-cols-[minmax(0,1fr)_64px_88px] items-center gap-2 px-5 sm:grid-cols-[minmax(0,1fr)_160px_180px] sm:px-10'
  return (
    <div className="mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white">
      <div className={cx(cols, 'border-b border-gray-200 py-4 text-sm font-semibold text-gray-900')}>
        <span />
        <span className="text-center">You</span>
        <span className="flex justify-center">
          <img src="/brand/logo-mark.svg" alt="PowerMatch" className="hidden h-6 w-auto sm:block" />
          <Logo className="h-5 sm:hidden" />
        </span>
      </div>
      <ul className="divide-y divide-gray-100">
        {TASKS.map((t) => (
          <li key={t.label} className={cx(cols, 'py-4')}>
            <span className="min-w-0 text-base text-gray-700">{t.label}</span>
            {(['you', 'pm'] as const).map((w) => (
              <span key={w} className="flex justify-center">
                {t.who === w
                  ? <Check size={20} strokeWidth={2.5} className="text-success-500" aria-label="Yes" />
                  : <X size={20} strokeWidth={2.5} className="text-gray-300" aria-label="No" />}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- hub: both lists joined to one centre line, dots gliding along it ---------- */

const HUB_KEYFRAMES = `
@keyframes wdw-y { 0% { top: 0; opacity: 0 } 10%, 90% { opacity: 1 } 100% { top: 100%; opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .wdw-dot { animation: none !important; opacity: 0 } }`

function HubLook() {
  const pill = (t: Task, side: 'left' | 'right') => (
    <li key={t.label} className={cx('relative flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5',
      side === 'left' ? 'md:flex-row-reverse md:text-right' : '')}>
      <span className={cx('flex size-8 shrink-0 items-center justify-center rounded-lg', side === 'left' ? 'bg-brand-bg text-gray-900' : 'bg-marketing-deep text-brand')}><t.icon size={16} /></span>
      <span className="min-w-0 text-sm font-medium text-gray-900">{t.label}</span>
      {/* line to the centre */}
      <span aria-hidden className={cx('absolute top-1/2 hidden h-px w-10 bg-gray-300 md:block', side === 'left' ? 'left-full' : 'right-full')} />
    </li>
  )
  return (
    <div className="mx-auto max-w-5xl">
      <style>{HUB_KEYFRAMES}</style>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] md:gap-0">
        <div className="min-w-0">
          <SideTitle icon={<UserRound size={16} />} title="You" tone="you" className="md:justify-end" />
          <ul className="mt-4 flex flex-col gap-3 md:h-[calc(100%-3rem)] md:justify-center">{YOURS.map((t) => pill(t, 'left'))}</ul>
        </div>
        {/* centre line with your agency in the middle */}
        <div aria-hidden className="relative hidden md:block">
          <span className="absolute inset-y-12 left-1/2 w-px -translate-x-1/2 bg-gray-300" />
          {[{ c: 'bg-brand-deep', d: 0 }, { c: 'bg-marketing-accent', d: 1.4 }].map((dot) => (
            <span key={dot.c} className="absolute inset-y-12 left-1/2">
              <span className={cx('wdw-dot absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full', dot.c)} style={{ animation: `wdw-y 2.8s linear ${dot.d}s infinite` }} />
            </span>
          ))}
          <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-dark bg-brand-bg">
            <Logo className="h-6" />
          </span>
        </div>
        <div className="min-w-0">
          <SideTitle icon={<Logo className="h-3.5" />} title="PowerMatch" tone="pm" />
          <ul className="mt-4 flex flex-col gap-3">{OURS.map((t) => pill(t, 'right'))}</ul>
        </div>
      </div>
    </div>
  )
}

function SideTitle({ icon, title, tone, className }: { icon: ReactNode; title: string; tone: 'you' | 'pm'; className?: string }) {
  return (
    <p className={cx('flex h-8 items-center gap-2 text-base font-semibold text-gray-900', className)}>
      <span className={cx('flex size-7 items-center justify-center rounded-full', tone === 'you' ? 'bg-brand' : 'bg-marketing-deep')}>{icon}</span>{title}
    </p>
  )
}

/* ---------- tiles: your short list, PowerMatch's six jobs as tiles ---------- */

function TilesLook() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="flex flex-col rounded-3xl border border-brand-dark bg-brand-bg p-6 sm:p-8">
        <SideTitle icon={<UserRound size={16} />} title="You focus on" tone="you" />
        <ul className="mt-6 space-y-3">
          {YOURS.map((t) => (
            <li key={t.label} className="flex items-center gap-3 rounded-xl bg-white px-3 py-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-gray-900"><t.icon size={18} /></span>
              <span className="min-w-0 text-base font-medium text-gray-900">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 sm:p-8 lg:col-span-2">
        <SideTitle icon={<Logo className="h-3.5" />} title="PowerMatch handles the rest" tone="pm" />
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {OURS.map((t) => (
            <li key={t.label} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-marketing-deep text-brand"><t.icon size={20} /></span>
              <span className="mt-4 text-base font-medium text-gray-900">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- surface: an iceberg, you above the water, PowerMatch below ---------- */

const SURFACE_KEYFRAMES = `
@keyframes wdw-wave { from { transform: translateX(0) } to { transform: translateX(-50%) } }
@media (prefers-reduced-motion: reduce) { .wdw-wave { animation: none !important } }`

function SurfaceLook() {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200">
      <style>{SURFACE_KEYFRAMES}</style>
      {/* above the water */}
      <div className="bg-white px-6 pb-14 pt-10 sm:px-12 sm:pt-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">What clients see</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-gray-900 sm:text-3xl">You</h3>
          </div>
          <p className="text-sm text-gray-500">{YOURS.length} jobs, all about people</p>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {YOURS.map((t) => (
            <li key={t.label} className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gray-900"><t.icon size={20} /></span>
              <span className="min-w-0 text-base font-medium text-gray-900">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* the water line */}
      <div aria-hidden className="relative -mt-6 h-6 overflow-hidden">
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="wdw-wave absolute inset-y-0 left-0 h-full w-[200%] fill-marketing-deep" style={{ animation: 'wdw-wave 12s linear infinite' }}>
          <path d="M0 12 Q 75 0 150 12 T 300 12 T 450 12 T 600 12 T 750 12 T 900 12 T 1050 12 T 1200 12 V 24 H 0 Z" />
        </svg>
      </div>
      {/* below the water */}
      <div className="bg-marketing-deep px-6 pb-12 pt-8 sm:px-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white/60">Under the surface</p>
            <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold text-white sm:text-3xl"><Logo className="h-6" />PowerMatch</h3>
          </div>
          <p className="text-sm text-white/60">{OURS.length} jobs you never have to touch</p>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {OURS.map((t) => (
            <li key={t.label} className="flex items-center gap-3 border-t border-white/10 pt-5">
              <t.icon size={20} className="shrink-0 text-brand" />
              <span className="min-w-0 text-base text-white/85">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- handoff: the work in order, each step on the side of who does it ---------- */

function HandoffLook() {
  return (
    <div className="mx-auto max-w-5xl">
      {/* column heads */}
      <div className="mb-6 hidden grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] md:grid">
        <SideTitle icon={<UserRound size={16} />} title="You" tone="you" className="justify-end" />
        <span />
        <SideTitle icon={<Logo className="h-3.5" />} title="PowerMatch" tone="pm" />
      </div>
      <ol className="relative">
        <span aria-hidden className="absolute inset-y-0 left-4 w-px bg-gray-200 md:left-1/2 md:-translate-x-1/2" />
        {TASKS.map((t, i) => {
          const you = t.who === 'you'
          const handoff = i > 0 && TASKS[i - 1].who !== t.who
          return (
            <li key={t.label} className="relative">
              {handoff && (
                <p className="relative z-10 flex py-2 pl-10 md:justify-center md:pl-0">
                  <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-500">
                    {you ? 'Over to you' : 'PowerMatch takes over'}
                  </span>
                </p>
              )}
              <div className="grid grid-cols-[32px_minmax(0,1fr)] items-center gap-x-4 py-2 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] md:gap-x-0">
                <span className={cx('relative z-10 flex size-8 items-center justify-center rounded-full text-xs font-semibold tabular-nums md:col-start-2 md:mx-auto',
                  you ? 'bg-brand text-gray-900' : 'bg-marketing-deep text-white')}>{i + 1}</span>
                <div className={cx('flex min-w-0 items-center gap-3 rounded-2xl border p-4',
                  you ? 'border-brand-dark bg-brand-bg md:col-start-1 md:row-start-1 md:flex-row-reverse md:text-right' : 'border-gray-200 bg-white md:col-start-3')}>
                  <t.icon size={20} className={cx('shrink-0', you ? 'text-gray-900' : 'text-marketing-deep')} />
                  <span className="min-w-0">
                    <span className="block text-base font-medium text-gray-900">{t.label}</span>
                    <span className="block text-xs text-gray-500 md:hidden">{you ? 'You' : 'PowerMatch'}</span>
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ---------- autopilot: an app-like checklist, PowerMatch's jobs tick themselves off ---------- */

/** Ticks PowerMatch's jobs one by one while the list is in view, then starts over */
function useAutoTicks(ref: React.RefObject<HTMLElement | null>, count: number) {
  const [done, setDone] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(count); return }
    let timer: ReturnType<typeof setInterval> | undefined
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (!e.isIntersecting) return
      timer = setInterval(() => setDone((d) => (d >= count + 2 ? 0 : d + 1)), 900)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [ref, count])
  return Math.min(done, count)
}

function AutopilotLook() {
  const ref = useRef<HTMLDivElement>(null)
  const done = useAutoTicks(ref, OURS.length)
  return (
    <div ref={ref} className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <p className="font-display text-6xl font-semibold tabular-nums text-marketing-deep sm:text-7xl">{YOURS.length}<span className="text-gray-300">/{TASKS.length}</span></p>
        <p className="mt-4 text-xl font-semibold text-gray-900">Jobs left for you</p>
        <p className="mt-2 max-w-sm text-base text-gray-600">PowerMatch handles the rest of running an agency, so you can focus on clients and workers.</p>
      </div>
      {/* the app card */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5">
          <p className="text-sm font-semibold text-gray-900">Your agency</p>
          <p className="text-xs tabular-nums text-gray-500">{done} of {OURS.length} handled</p>
        </div>
        <ul className="divide-y divide-gray-100">
          {TASKS.map((t) => {
            const you = t.who === 'you'
            const ticked = !you && OURS.indexOf(t) < done
            return (
              <li key={t.label} className="flex items-center gap-3 px-5 py-3">
                <span className={cx('flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300',
                  you ? 'border-gray-300 bg-white text-transparent' : ticked ? 'border-success-500 bg-success-500 text-white' : 'border-gray-300 bg-white text-transparent')}>
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className={cx('min-w-0 flex-1 text-sm transition-colors duration-300 sm:truncate', ticked ? 'text-gray-400' : 'text-gray-900')}>{t.label}</span>
                {you
                  ? <span className="shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-gray-900">Your move</span>
                  : <span className={cx('flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-opacity duration-300', ticked ? 'text-gray-500 opacity-100' : 'opacity-0')}>
                      <Logo className="h-3" /><span className="hidden sm:inline">Done by PowerMatch</span>
                    </span>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
