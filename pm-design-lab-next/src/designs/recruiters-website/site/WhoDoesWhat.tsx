'use client'
// How It Works page, "Who does what": what the recruiter does and what PowerMatch does. Same facts in every look
// (WHO_LOOKS, picked with `look`): cards = the first two cards, table = one plain list with a green check / gray cross
// per side (owner: simple marks, 18.12.2026),
// hub = both lists joined to a centre line (thin lines + gliding dots, like the money journey), tiles = your short
// list next to PowerMatch's six jobs as icon tiles. Being compared in the toolbar (18.12.2026).
import type { ReactNode } from 'react'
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
} as const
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

export function WhoDoesWhat({ look = 'cards' }: { look?: WhoLook }) {
  if (look === 'table') return <TableLook />
  if (look === 'hub') return <HubLook />
  if (look === 'tiles') return <TilesLook />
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
