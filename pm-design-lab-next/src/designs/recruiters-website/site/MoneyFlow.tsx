'use client'
// How It Works page: where the money goes (company → PowerMatch → you), as a looping story from left to right.
// Four looks (MONEY_FLOW_LOOKS, picked with `look`): pipeline, chevrons and trail keep the three side-by-side cards and
// connect them (18.12.2026); line is the first try. Simple is the owner's pick (18.12.2026, after a reference with thin
// connector lines and small gliding dots): plain cards, no card animation. The others are kept in code, unused.
// Every look shares the clock and the cards: the active card plays its moment while a coin carries the money onward.
// A numbered line (1 company → 2 PowerMatch → 3 you) with a glowing coin running along it; each stop lights up when the
// coin arrives and plays its own moment: an hour is logged, PowerMatch invoices and pays, your share fills up.
// Desktop shows all three cards (the active one lit); phones show the line and the active card only.
// Same facts as the rest of the site; no DKK amounts, no platform fee. Reduced motion: shows the last moment, all lit.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { Building2, Check, UserRound } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel, PreviewWorker } from './types'
import { TRADE_ICON } from './PlatformPreview'
import { useLoop } from './useLoop'

export const MONEY_FLOW_LOOKS = {
  simple: 'Simple',
  pipeline: 'Pipeline',
  chevrons: 'Chevrons',
  trail: 'Coin trail',
} as const
/** 'line' = the first try (numbered line + active card), kept in code but not offered in the toolbar */
export type MoneyFlowLook = keyof typeof MONEY_FLOW_LOOKS | 'line'

type Props = { model: BusinessModel; worker?: PreviewWorker; look?: MoneyFlowLook; workersOnSite?: { photos: string[]; total: number }; client?: { name: string; logo: string } }
type FlowProps = Omit<Props, 'look'>

const LOOP = 8
/** When each stop is active, in seconds of the loop; the coin travels in the gaps */
const STOPS = [{ from: 0, to: 1.6 }, { from: 2.8, to: 4.6 }, { from: 5.8, to: LOOP }]
const EASE = 'cubic-bezier(.2,.7,.2,1)'
const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3)

const KEYFRAMES = `
@keyframes mf-pop { 0% { opacity: 0; transform: scale(.5) } 70% { transform: scale(1.12) } 100% { opacity: 1; transform: scale(1) } }
@keyframes mf-float { 0% { opacity: 0; transform: translateY(4px) } 20% { opacity: 1 } 100% { opacity: 0; transform: translateY(-16px) } }
@keyframes mf-stripes { to { background-position: 48px 0 } }
@keyframes mf-stripes-y { to { background-position: 0 48px } }
@keyframes mf-dash { to { stroke-dashoffset: -24 } }
@media (prefers-reduced-motion: reduce) { .mf-anim { animation: none !important } }
@keyframes mf-glow { 0%, 100% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-brand) 60%, transparent), 0 0 18px 6px color-mix(in srgb, var(--color-brand) 70%, transparent) } 50% { box-shadow: 0 0 0 7px color-mix(in srgb, var(--color-brand) 35%, transparent), 0 0 26px 10px color-mix(in srgb, var(--color-brand) 50%, transparent) } }
`

export function MoneyFlow({ look = 'simple', ...rest }: Props) {
  if (look === 'simple') return <SimpleFlow {...rest} />
  if (look === 'chevrons') return <ChevronFlow {...rest} />
  if (look === 'trail') return <TrailFlow {...rest} />
  if (look === 'line') return <LineFlow {...rest} />
  return <PipelineFlow {...rest} />
}

/** The shared clock: which stop is lit, how far the coin is, and the three cards playing their moments */
function useFlow(ref: RefObject<HTMLDivElement | null>, { model, worker }: FlowProps, plain = false) {
  const { t, round } = useLoop(ref, LOOP)
  const active = STOPS.findIndex((s) => t >= s.from && t < s.to) // -1 while the coin travels
  const reached = STOPS.filter((s) => t >= s.from).length - 1 // last stop the coin got to
  /** Coin position on the whole way, 0 = stop 1, 1 = stop 3 */
  const coin = t < STOPS[1].from ? ease((t - STOPS[0].to) / (STOPS[1].from - STOPS[0].to)) * 0.5
    : 0.5 + ease((t - STOPS[1].to) / (STOPS[2].from - STOPS[1].to)) * 0.5
  /** Coin progress on leg 0 (company → PowerMatch) or leg 1 (PowerMatch → you); null when not on that leg */
  const leg = (i: 0 | 1) => { const p = (coin - i * 0.5) * 2; return active === -1 && p > 0 && p < 1 ? p : null }
  const share = `${model.shareMin}–${model.shareMax}%`
  const local = (i: number) => t - STOPS[i].from // seconds since stop i lit up
  const cards = [
    <CompanyCard key="c" worker={worker} t={local(0)} round={round} plain={plain} />,
    <PowerMatchCard key="p" t={local(1)} plain={plain} />,
    <YouCard key="y" model={model} share={share} t={local(2)} round={round} plain={plain} />,
  ]
  return { t, round, active, reached, coin, leg, share, cards }
}

/** First try: a numbered line with the coin; desktop shows all cards, phones the active one */
function LineFlow(props: FlowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { active, reached, coin, share, cards } = useFlow(ref, props)
  const labels = [
    { title: 'The company', text: 'Pays for every hour worked' },
    { title: 'PowerMatch', text: 'Invoices, pays and carries the risk' },
    { title: 'You', text: `Keep ${share} of every hour` },
  ]

  return (
    <div ref={ref} className="relative text-left">
      <style>{KEYFRAMES}</style>

      {/* the line: three numbered stops, the gold progress and the coin */}
      <div className="relative mx-auto grid grid-cols-3">
        <div aria-hidden className="absolute left-[16.67%] right-[16.67%] top-5 h-1 -translate-y-1/2 rounded-full bg-gray-900/10">
          <div className="h-full rounded-full bg-brand-dark" style={{ width: `${coin * 100}%` }} />
          {active === -1 && (
            <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-brand"
              style={{ left: `${coin * 100}%`, animation: 'mf-glow 1s ease-in-out infinite' }} />
          )}
        </div>
        {labels.map((l, i) => {
          const on = i <= reached
          return (
            <div key={l.title} className="relative flex min-w-0 flex-col items-center px-1 text-center">
              <span className={cx('relative flex size-10 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-colors duration-300',
                on ? 'border-gray-900 bg-gray-900 text-brand' : 'border-gray-300 bg-white text-gray-500')}
                style={i === active ? { animation: 'mf-glow 1.4s ease-in-out infinite' } : undefined}>{i + 1}</span>
              <p className={cx('mt-3 truncate text-sm font-semibold transition-colors sm:text-base', on ? 'text-gray-900' : 'text-gray-500')}>{l.title}</p>
              <p className="mt-0.5 hidden text-sm text-gray-600 md:block">{l.text}</p>
            </div>
          )
        })}
      </div>

      {/* desktop: all three cards, the active one lit */}
      <div className="mt-8 hidden grid-cols-3 gap-4 md:grid">
        {cards.map((c, i) => (
          <div key={i} className={cx('min-w-0 transition-[opacity,transform] duration-500', i <= reached ? 'opacity-100' : 'opacity-60 saturate-50', i === active && '-translate-y-1')}>{c}</div>
        ))}
      </div>
      {/* phones: the active card only (the last one reached while the coin travels) */}
      <div className="mt-6 md:hidden">
        <div key={Math.max(reached, 0)} style={{ animation: `mf-pop .45s ${EASE} both` }}>{cards[Math.max(reached, 0)]}</div>
      </div>
    </div>
  )
}

function Shell({ dark, highlight, plain, children }: { dark?: boolean; highlight?: boolean; plain?: boolean; children: ReactNode }) {
  return (
    <div className={cx('h-full min-h-[232px] p-5', plain ? '' : 'rounded-2xl border shadow-xs',
      plain ? '' : dark ? 'border-marketing-deep bg-marketing-deep text-white' : highlight ? 'border-brand-dark bg-brand-bg' : 'border-gray-200 bg-white')}>
      {children}
    </div>
  )
}

const pop = (delay = 0): CSSProperties => ({ animation: `mf-pop .4s ${EASE} ${delay}s both` })

/** 1. An hour is logged for a worker at the client */
function CompanyCard({ worker, t, round, plain }: { worker?: PreviewWorker; t: number; round: number; plain?: boolean }) {
  const Icon = worker ? TRADE_ICON[worker.trade] : Building2
  const logged = t >= 0.5
  return (
    <Shell plain={plain}>
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-bg text-gray-900"><Building2 size={20} /></span>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-gray-900">{worker?.client ?? 'Your client'}</p>
          <p className="text-sm text-gray-500">Client</p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700"><Icon size={16} /></span>
        <p className="min-w-0 flex-1 truncate text-sm font-medium text-gray-900">{worker?.name ?? 'Your worker'}</p>
        <span className="relative shrink-0 text-sm font-semibold tabular-nums text-gray-900">
          {(worker?.hoursThisWeek ?? 36) + (logged ? 1 : 0)} h
          {logged && t < 1.6 && <span key={round} className="absolute -top-4 right-0 whitespace-nowrap text-xs font-semibold text-success-700" style={{ animation: `mf-float 1.1s ${EASE} both` }}>+1 h</span>}
        </span>
      </div>
      <p className="mt-4 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">Pays per hour worked</p>
    </Shell>
  )
}

/** 2. PowerMatch sends the invoice, pays the worker, covers the risk */
function PowerMatchCard({ t, plain }: { t: number; plain?: boolean }) {
  const rows = ['Invoice sent to the client', 'Worker paid', 'Risk covered']
  return (
    <Shell dark plain={plain}>
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10"><img src="/brand/logo-symbol.svg" alt="" className="h-5 w-auto" /></span>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-white">PowerMatch</p>
          <p className="text-sm text-white/60">Runs everything behind it</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5">
        {rows.map((r, i) => {
          const done = t >= 0.2 + i * 0.5
          return (
            <li key={r} className="flex items-center gap-3 text-sm">
              <span className={cx('flex size-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300', done ? 'bg-brand' : 'bg-white/10')}>
                {done && <Check size={12} strokeWidth={3} className="text-gray-900" style={pop()} />}
              </span>
              <span className={cx('min-w-0 truncate transition-colors duration-300', done ? 'text-white' : 'text-white/45')}>{r}</span>
            </li>
          )
        })}
      </ul>
    </Shell>
  )
}

/** 3. Your share of the hour fills up and is paid out monthly */
function YouCard({ model, share, t, round, plain }: { model: BusinessModel; share: string; t: number; round: number; plain?: boolean }) {
  const fill = ease((t - 0.2) / 1) * model.shareMax
  const earned = t >= 1.2
  return (
    <Shell highlight plain={plain}>
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gray-900"><UserRound size={20} /></span>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-gray-900">Your agency</p>
          <p className="text-sm text-gray-600">Your share of every hour</p>
        </div>
        {earned && <span key={round} className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-gray-900 px-2.5 py-1 text-xs font-semibold text-brand" style={pop()}>+ your share</span>}
      </div>
      <p className="mt-5 font-display text-4xl font-semibold tabular-nums text-gray-900">{share}</p>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-gray-900" style={{ width: `${fill}%` }} />
      </div>
      <p className="mt-4 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700">Paid out monthly</p>
    </Shell>
  )
}

/* ---------- the three connected looks ---------- */

/** Yellow (company) → blue (PowerMatch) → yellow (you): the colours the money passes through */
const PIPE = 'linear-gradient(90deg, var(--color-brand) 0%, var(--color-marketing-accent) 50%, var(--color-brand) 100%)'
const PIPE_Y = 'linear-gradient(180deg, var(--color-brand) 0%, var(--color-marketing-accent) 50%, var(--color-brand) 100%)'
const STRIPES = 'repeating-linear-gradient(90deg, rgba(255,255,255,.55) 0 10px, transparent 10px 24px)'
const STRIPES_Y = 'repeating-linear-gradient(180deg, rgba(255,255,255,.55) 0 10px, transparent 10px 24px)'

/** Light that grows on a lit card or stop */
const litClass = (lit: boolean) =>
  cx('relative min-w-0 transition-transform duration-500', lit && '-translate-y-1')

/** White veil over a card the money hasn't reached yet (the card stays solid, so the pipe never shows through) */
function Veil({ on }: { on: boolean }) {
  return <span aria-hidden className={cx('pointer-events-none absolute inset-0 z-30 rounded-2xl bg-white transition-opacity duration-500', on ? 'opacity-50' : 'opacity-0')} />
}

/** A: the cards sit on one colourful pipe; stripes flow left to right and the coin rides it between the cards */
function PipelineFlow(props: FlowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { active, reached, coin, cards } = useFlow(ref, props)
  return (
    <div ref={ref} className="relative text-left">
      <style>{KEYFRAMES}</style>
      {/* desktop */}
      <div className="relative hidden grid-cols-3 gap-14 md:grid">
        <div aria-hidden className="absolute left-[10%] right-[10%] top-1/2 h-4 -translate-y-1/2 overflow-hidden rounded-full shadow-[inset_0_1px_2px_rgba(16,24,40,.15)]" style={{ background: PIPE }}>
          <div className="mf-anim absolute inset-0" style={{ background: STRIPES, animation: 'mf-stripes .9s linear infinite' }} />
        </div>
        {active === -1 && (
          <span aria-hidden className="absolute top-1/2 z-0 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-brand"
            style={{ left: `${16.67 + coin * 66.66}%`, animation: 'mf-glow 1s ease-in-out infinite' }} />
        )}
        {cards.map((c, i) => (
          <div key={i} className={cx(litClass(i === active), 'z-10')}>
            {i > 0 && <Port side="left" on={i <= reached} />}
            {c}
            <Veil on={i > reached} />
            {i < 2 && <Port side="right" on={i < reached || (i === reached && active === -1)} />}
          </div>
        ))}
      </div>
      {/* phones: cards stacked, joined by short pipes */}
      <div className="flex flex-col md:hidden">
        {cards.map((c, i) => (
          <div key={i}>
            <div className={litClass(i === active)}>{c}<Veil on={i > reached} /></div>
            {i < 2 && (
              <div aria-hidden className="relative mx-auto h-10 w-4 overflow-hidden" style={{ background: PIPE_Y }}>
                <div className="mf-anim absolute inset-0" style={{ background: STRIPES_Y, animation: 'mf-stripes-y .9s linear infinite' }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Where the pipe plugs into a card */
function Port({ side, on }: { side: 'left' | 'right'; on: boolean }) {
  return (
    <span aria-hidden className={cx('absolute top-1/2 z-20 size-5 -translate-y-1/2 rounded-full border-4 border-white transition-colors duration-300',
      side === 'left' ? '-left-2.5' : '-right-2.5', on ? 'bg-marketing-accent' : 'bg-gray-300')} />
  )
}

/** B: the three steps interlock like arrows, each in its own colour */
function ChevronFlow(props: FlowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { active, reached, cards } = useFlow(ref, props, true)
  const bgs = [
    'linear-gradient(135deg, var(--color-brand-bg) 0%, var(--color-brand-light) 100%)',
    'linear-gradient(135deg, var(--color-marketing-deep) 0%, var(--color-marketing-accent) 140%)',
    'linear-gradient(135deg, var(--color-brand-light) 0%, var(--color-brand) 100%)',
  ]
  return (
    <div ref={ref} className="relative text-left">
      <style>{KEYFRAMES + `
.mf-chev-0 { clip-path: polygon(0 0, calc(100% - 32px) 0, 100% 50%, calc(100% - 32px) 100%, 0 100%) }
.mf-chev-1 { clip-path: polygon(0 0, calc(100% - 32px) 0, 100% 50%, calc(100% - 32px) 100%, 0 100%, 32px 50%) }
.mf-chev-2 { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 32px 50%) }
@media (max-width: 767px) {
  .mf-chev-0 { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 24px), 50% 100%, 0 calc(100% - 24px)) }
  .mf-chev-1 { clip-path: polygon(0 0, 50% 24px, 100% 0, 100% calc(100% - 24px), 50% 100%, 0 calc(100% - 24px)) }
  .mf-chev-2 { clip-path: polygon(0 0, 50% 24px, 100% 0, 100% 100%, 0 100%) }
}`}</style>
      <div className="flex flex-col md:grid md:grid-cols-3">
        {cards.map((c, i) => (
          <div key={i} style={{ background: bgs[i] }}
            className={cx(`mf-chev-${i}`, litClass(i === active), 'rounded-2xl md:rounded-none',
              i > 0 && '-mt-3 md:-ml-5 md:mt-0', i === 0 && 'md:rounded-l-2xl', i === 2 && 'md:rounded-r-2xl',
              'pb-6 md:pb-0', i > 0 && 'pt-5 md:pt-0', i === 0 ? 'md:pr-8' : i === 1 ? 'md:pl-9 md:pr-8' : 'md:pl-9')}>
            {c}
            <Veil on={i > reached} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** C: coloured cards joined by arcs; the coin flies along each arc and the dashes keep flowing forward */
function TrailFlow(props: FlowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { active, reached, leg, cards } = useFlow(ref, props)
  const tints = [
    { background: 'linear-gradient(180deg, color-mix(in srgb, var(--color-marketing-accent) 9%, white), white 60%)', borderColor: 'color-mix(in srgb, var(--color-marketing-accent) 25%, white)' },
    undefined,
    undefined,
  ]
  return (
    <div ref={ref} className="relative text-left">
      <style>{KEYFRAMES}</style>
      <div className="flex flex-col items-stretch md:grid md:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)_88px_minmax(0,1fr)] md:items-center">
        {cards.map((c, i) => (
          <div key={i} className="contents">
            <div className={cx(litClass(i === active), 'rounded-2xl', i === 0 && 'border', i === active && 'shadow-[0_18px_40px_-16px_color-mix(in_srgb,var(--color-marketing-accent)_45%,transparent)]')}
              style={i === 0 ? tints[0] : undefined}>
              {i === 0 ? <div className="[&>div]:border-transparent [&>div]:bg-transparent [&>div]:shadow-none">{c}</div> : c}
              <Veil on={i > reached} />
            </div>
            {i < 2 && <Arc progress={leg(i as 0 | 1)} done={reached > i} />}
          </div>
        ))}
      </div>
    </div>
  )
}

/** An arched, dashed trail between two cards, with the coin flying along it */
function Arc({ progress, done }: { progress: number | null; done: boolean }) {
  // quadratic curve from (0,70) over (44,0) to (88,70) on desktop; drawn downward on phones
  const point = (p: number) => {
    const x = (1 - p) * (1 - p) * 0 + 2 * (1 - p) * p * 44 + p * p * 88
    const y = (1 - p) * (1 - p) * 70 + 2 * (1 - p) * p * 0 + p * p * 70
    return { x, y }
  }
  const c = progress === null ? null : point(progress)
  return (
    <div aria-hidden className="relative mx-auto size-16 md:mx-0 md:h-[90px] md:w-full">
      <svg viewBox="0 0 88 90" className="absolute inset-0 size-full overflow-visible max-md:rotate-90" preserveAspectRatio="none">
        <path d="M0 70 Q44 0 88 70" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10"
          className={cx('mf-anim transition-colors', done || progress !== null ? 'stroke-marketing-accent' : 'stroke-gray-300')} style={{ animation: 'mf-dash .8s linear infinite' }} />
        <path d="M80 62 L88 70 L77 72" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          className={done || progress !== null ? 'stroke-marketing-accent' : 'stroke-gray-300'} />
        {c && <circle cx={c.x} cy={c.y} r="7" className="fill-brand stroke-white" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 6px var(--color-brand))' }} />}
      </svg>
    </div>
  )
}

/* ---------- simple (default) ---------- */

/** Speed of the light along its path (px per second) and the pause before it starts again */
const TRAIL_SPEED = 750
const TRAIL_REST = 0.8
/** The light: a yellow tail and a lavender head (the Beam colours from the Final CTA button), lengths in px */
const TRAIL = [{ len: 150, color: 'var(--color-brand)', width: 2.5 }, { len: 40, color: '#B8A2FF', width: 2.5 }]

type Side = 0 | 1 | 2 | 3 // top, right, bottom, left (clockwise)

/** Path from the middle of `from` side, clockwise, `quarters` side-middles on: a rounded card border */
function around(r: { x0: number; y0: number; x1: number; y1: number }, from: Side, quarters: number, rad = 16) {
  const { x0, y0, x1, y1 } = r
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const step: Record<Side, string> = {
    0: `L${x1 - rad},${y0} A${rad},${rad} 0 0 1 ${x1},${y0 + rad} L${x1},${cy}`,
    1: `L${x1},${y1 - rad} A${rad},${rad} 0 0 1 ${x1 - rad},${y1} L${cx},${y1}`,
    2: `L${x0 + rad},${y1} A${rad},${rad} 0 0 1 ${x0},${y1 - rad} L${x0},${cy}`,
    3: `L${x0},${y0 + rad} A${rad},${rad} 0 0 1 ${x0 + rad},${y0} L${cx},${y0}`,
  }
  let d = ''
  for (let q = 0; q < quarters; q++) d += step[((from + q) % 4) as Side] + ' '
  return d
}
const sideMid = (r: { x0: number; y0: number; x1: number; y1: number }, side: Side) =>
  side === 0 ? [(r.x0 + r.x1) / 2, r.y0] : side === 1 ? [r.x1, (r.y0 + r.y1) / 2] : side === 2 ? [(r.x0 + r.x1) / 2, r.y1] : [r.x0, (r.y0 + r.y1) / 2]

/** One unbroken path: once around the company, along the line, once around PowerMatch and on to its exit, along the next
 *  line, once around You. Cards side by side: in on the left, out on the right; stacked (phones): in at the top, out at the bottom. */
function trailPath(box: HTMLElement, cards: (HTMLElement | null)[]) {
  const b = box.getBoundingClientRect()
  const rects = cards.map((c) => {
    const r = c!.getBoundingClientRect()
    return { x0: r.left - b.left + 0.5, y0: r.top - b.top + 0.5, x1: r.right - b.left - 0.5, y1: r.bottom - b.top - 0.5 }
  })
  const row = rects.length > 1 && Math.abs(rects[1].y0 - rects[0].y0) < 4
  const inSide: Side = row ? 3 : 0, outSide: Side = row ? 1 : 2
  let d = '', dist = 0, prev: number[] | null = null
  /** where the light enters each card along the path, and how long one lap of that card is */
  const laps: { start: number; lap: number }[] = []
  rects.forEach((r, i) => {
    const first = i === 0, last = i === rects.length - 1
    const start: Side = first ? outSide : inSide
    const quarters = 4 + (first || last ? 0 : (outSide - inSide + 4) % 4)
    const [sx, sy] = sideMid(r, start)
    if (prev) dist += Math.hypot(sx - prev[0], sy - prev[1])
    const w = r.x1 - r.x0, h = r.y1 - r.y0, rad = 16
    const lap = 2 * (w + h) - 8 * rad + 2 * Math.PI * rad
    laps.push({ start: dist, lap })
    d += `${first ? 'M' : 'L'}${sx},${sy} ` + around(r, start, quarters)
    dist += lap * (quarters / 4)
    prev = sideMid(r, first ? start : outSide)
  })
  return { d, laps }
}


/** Measures the cards into one path and runs the light along it at a steady speed while the flow is in view */
function useTrail() {
  const boxRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const headRefs = useRef<(SVGPathElement | null)[]>([])
  const [d, setD] = useState('')
  const lapsRef = useRef<{ start: number; lap: number }[]>([])
  /** how far the light is into each card's lap (0–1), only updated when a row's tick changes */
  const [ticks, setTicks] = useState<number[]>([])
  const rowsRef = useRef<number[]>([])

  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => {
      if (!cardRefs.current.every(Boolean)) return
      const t = trailPath(box, cardRefs.current)
      lapsRef.current = t.laps
      setD(t.d)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const box = boxRef.current
    const paths = headRefs.current
    if (!box || !d || !paths[0]) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTicks(rowsRef.current.slice()); return }
    const total = paths[0].getTotalLength()
    const maxLen = Math.max(...TRAIL.map((t) => t.len))
    const runTime = (total + maxLen) / TRAIL_SPEED
    let raf = 0, start = 0, visible = false
    const frame = (now: number) => {
      if (!start) start = now
      const t = ((now - start) / 1000) % (runTime + TRAIL_REST)
      const head = Math.min(t, runTime) * TRAIL_SPEED
      TRAIL.forEach((tr, k) => {
        const el = paths[k]
        if (!el) return
        // a dash of tr.len whose front sits at `head`
        el.style.strokeDasharray = `${tr.len} ${total + maxLen * 2}`
        el.style.strokeDashoffset = `${tr.len - head}`
      })
      // a card's rows turn green one by one as the light goes round it
      const next = lapsRef.current.map((l, i) => {
        const n = rowsRef.current[i] ?? 0
        const into = (head - l.start) / l.lap
        return Math.max(0, Math.min(n, Math.floor(into * (n + 1))))
      })
      setTicks((prevTicks) => (prevTicks.join() === next.join() ? prevTicks : next))
      if (visible) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) { start = 0; raf = requestAnimationFrame(frame) }
    }, { threshold: 0.3 })
    io.observe(box)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [d])

  return { boxRef, cardRefs, headRefs, d, ticks, rowsRef }
}

/** First letters of a name, e.g. "Mads Holm" → "MH" */
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

/** Plain white cards (all the same height) joined by thin lines. One light runs without a break: once around the company, along
 *  the line, around PowerMatch, along the next line, around You. On PowerMatch and You each row's mark turns green as the light goes round (left to right; top to bottom on phones) */
function SimpleFlow({ model, worker, workersOnSite, client }: FlowProps) {
  const share = `${model.shareMin}–${model.shareMax}%`
  const onSite = workersOnSite && workersOnSite.photos.length > 0 ? workersOnSite : null
  const { boxRef, cardRefs, d, headRefs, ticks, rowsRef } = useTrail()
  const cards: { title: string; icon: ReactNode; rows: { mark: ReactNode; title: string; text: string; wide?: boolean }[]; highlight?: boolean; ticks?: boolean }[] = [
    {
      title: 'The company', icon: <Building2 size={16} className="text-gray-500" />,
      rows: [
        client
          ? { mark: <span className="size-8 shrink-0 overflow-hidden rounded-full"><img src={client.logo} alt="" className="size-full scale-[1.2] object-cover" /></span>, title: client.name, text: 'Pays for every hour worked', wide: true }
          : { mark: 'NB', title: worker?.client ?? 'Nordbyg A/S', text: 'Pays for every hour worked' },
        onSite
          ? { mark: <Faces photos={onSite.photos} total={onSite.total} />, title: `${onSite.total} workers`, text: 'Your workers, on site', wide: true }
          : { mark: initials(worker?.name ?? 'Mads Holm'), title: worker?.name ?? 'Mads Holm', text: 'Your worker, on site' },
      ],
    },
    {
      title: 'PowerMatch', icon: <img src="/brand/logo-symbol.svg" alt="" className="h-4 w-auto" />, ticks: true,
      rows: [
        { mark: <Check size={14} />, title: 'Invoices the client', text: 'And handles the contracts' },
        { mark: <Check size={14} />, title: 'Employs the worker', text: 'Pays wages, carries the risk' },
      ],
    },
    {
      title: 'You', icon: <UserRound size={16} className="text-gray-500" />, highlight: true, ticks: true,
      rows: [
        { mark: '%', title: `Keep ${share}`, text: 'Of every hour worked' },
        { mark: <Check size={14} />, title: 'Paid out monthly', text: 'In Commissions and Reports' },
      ],
    },
  ]
  // rows that turn green as the light passes (PowerMatch and You)
  rowsRef.current = cards.map((c) => (c.ticks ? c.rows.length : 0))
  return (
    <div ref={boxRef} className="relative text-left">
            <div className="flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)_56px_minmax(0,1fr)] md:items-stretch">
        {cards.map((c, i) => (
          <div key={c.title} className="contents">
            <div ref={(el) => { cardRefs.current[i] = el }} className={cx('relative min-w-0 rounded-2xl border p-4', c.highlight
              ? 'border-gray-200 bg-[radial-gradient(120%_100%_at_100%_0%,var(--color-brand-light),var(--color-brand-bg)_45%,white_85%)]'
              : 'border-gray-200 bg-white')}>
              <p className="flex items-center gap-2 px-1 text-sm font-semibold text-gray-900">{c.icon}{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.rows.map((r, ri) => (
                  <li key={r.title} className={cx('flex items-center gap-3 rounded-xl px-3 py-2', c.highlight ? 'bg-white' : 'bg-gray-50')}>
                    {r.wide ? r.mark : (
                      <span className={cx('flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300',
                        c.ticks && ri < (ticks[i] ?? 0) ? 'bg-success-500 text-white' : 'bg-gray-200 text-gray-700')}>{r.mark}</span>
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-gray-900">{r.title}</span>
                      <span className="block truncate text-xs text-gray-500">{r.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {i < cards.length - 1 && <Connector />}
          </div>
        ))}
      </div>
      {/* the light: one unbroken run along all three cards and both lines */}
      {d && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {TRAIL.map((t, k) => (
            <path key={t.color} ref={(el) => { headRefs.current[k] = el }} d={d} fill="none" stroke={t.color} strokeWidth={t.width}
              strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: '0 100000' }} />
          ))}
        </svg>
      )}
    </div>
  )
}

/** Overlapping worker photos; the last bubble says how many more ("+4") */
function Faces({ photos, total }: { photos: string[]; total: number }) {
  const shown = photos.slice(0, 3)
  const more = total - shown.length
  return (
    <span className="flex shrink-0 -space-x-2">
      {shown.map((src) => <img key={src} src={src} alt="" className="size-8 rounded-full object-cover ring-2 ring-white" />)}
      {more > 0 && <span className="flex size-8 items-center justify-center rounded-full border border-gray-200 bg-white text-xs font-semibold tabular-nums text-gray-700 ring-2 ring-white">+{more}</span>}
    </span>
  )
}

/** A 1px gray line between two cards; the light runs along it (see useTrail) */
function Connector() {
  return <div aria-hidden className="mx-auto h-10 w-px bg-gray-200 md:mx-0 md:h-px md:w-full md:self-center" />
}
