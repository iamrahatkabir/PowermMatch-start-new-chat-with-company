'use client'
// "From first application to your own agency" (all versions; three layouts to compare, `layout`: list / timeline / story; not pinned: the steps play one after another on a timer while the section is in view, clicking a step jumps to it): a clean step list on the left and interactive visuals on the right. Each step plays a short scene: a cursor moves, types, clicks and drags; numbers count up;
// a chart draws itself and answers to hover. The visual tilts gently with the mouse.
// Auto-advances (paused on hover or off screen). Reduced motion: scenes show their end state, no tilt.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { Building2, CalendarDays, Check, ChevronLeft, ChevronRight, ClipboardCheck, GraduationCap, Handshake, Loader2, MousePointer2, Sparkles, TrendingUp, UserRound } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { JourneyStep, PreviewJob, PreviewWorker } from './types'
import { SiteButton } from './SiteButton'
import { TRADE_ICON } from './PlatformPreview'
import { formatNumber } from './logic'

type Props = {
  steps: JourneyStep[]
  /** Leads (step 3) and the job being filled (step 4) */
  jobs: PreviewJob[]
  /** Candidates (step 4) */
  workers: PreviewWorker[]
  onStart?: () => void
  /** list = step list left, scene right (default) · timeline = numbered steps across the top, wide scene below ·
   *  story = scene left, one step at a time on the right with story bars, what you / we do, and back / next ·
 *  storyRight = the same with the content left and the scene right, Start button left and arrows right, 7 s a step */
  layout?: JourneyLayout
}

export const JOURNEY_LAYOUTS = { list: 'List', timeline: 'Timeline', story: 'Story', storyRight: 'Story (motion right)' } as const
export type JourneyLayout = keyof typeof JOURNEY_LAYOUTS

const STEP_SECONDS = 5
/** Story (motion right) plays each step a bit longer (owner, 16.12.2026) */
const STEP_SECONDS_STORY_RIGHT = 7
/** The scenes' beats are written for a 7 s step (last beat at 6 s); a shorter step plays them faster (7 / step seconds) so every beat fits */
const SCENE_BASE_SECONDS = 7
const ICONS = [ClipboardCheck, GraduationCap, Handshake, UserRound, TrendingUp]

const KEYFRAMES = `
@keyframes pmx-in { from { opacity: 0; transform: translateY(16px) scale(.98) } to { opacity: 1; transform: none } }
@keyframes pmx-slide { from { opacity: 0; transform: translateX(28px) } to { opacity: 1; transform: none } }
@keyframes pmx-drop { from { opacity: 0; transform: translateY(-20px) scale(.96) } to { opacity: 1; transform: none } }
@keyframes pmx-pop { 0% { opacity: 0; transform: scale(.4) } 70% { transform: scale(1.08) } 100% { opacity: 1; transform: scale(1) } }
@keyframes pmx-ripple { from { opacity: .55; transform: translate(-50%, -50%) scale(.3) } to { opacity: 0; transform: translate(-50%, -50%) scale(1.6) } }
@keyframes pmx-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes pmx-float { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
@keyframes pmx-caret { 50% { opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .pmx-scene, .pmx-scene * { animation-duration: .01s !important; animation-delay: 0s !important; transition: none !important } }
`

const EASE = 'cubic-bezier(.2,.7,.2,1)'
const anim = (name: string, delay: number, duration = 0.55): CSSProperties => ({ animation: `${name} ${duration}s ${EASE} ${delay}s both` })
const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
/** 0→1 between a and b seconds, eased */
const prog = (t: number, a: number, b: number) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3)

/* ---------- section ---------- */


export function JourneyShowcase({ steps, jobs, workers, onStart, layout = 'storyRight' }: Props) {
  const [active, setActive] = useState(0)
  /** 0–1 through the active step (a timer) */
  const [progress, setProgress] = useState(0)
  const [inView, setInView] = useState(false)
  /** The first scene only starts once the visitor scrolls to this section */
  const [seen, setSeen] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true) }, { rootMargin: '-30% 0px -30% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const stepSeconds = layout === 'storyRight' ? STEP_SECONDS_STORY_RIGHT : STEP_SECONDS

  // Every screen size: while the section is in view, each step plays for stepSeconds, then the next one (1 → 2 → … → 5 → 1)
  useEffect(() => {
    if (!inView) return
    const start = performance.now() - progress * stepSeconds * 1000
    let id = 0
    const tick = (now: number) => {
      const p = (now - start) / (stepSeconds * 1000)
      if (p >= 1) { setActive((i) => (i + 1) % steps.length); setProgress(0); return }
      setProgress(p)
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, active, steps.length, stepSeconds])

  /** Clicking a step jumps straight to it; the timer carries on from there */
  const select = (i: number) => { setActive(i); setProgress(0) }

  const scene = seen && <Scene key={active} index={active % ICONS.length} jobs={jobs} workers={workers} speed={SCENE_BASE_SECONDS / stepSeconds} />
  const shared = { steps, active, progress, select, onStart, scene }

  return (
    <section id="journey" ref={ref} className="bg-white py-20">
      <style>{KEYFRAMES}</style>
      {layout === 'timeline' ? <TimelineLayout {...shared} /> : layout === 'story' ? <StoryLayout {...shared} /> : layout === 'storyRight' ? <StoryLayout {...shared} motionRight /> : <ListLayout {...shared} />}
    </section>
  )
}

type LayoutProps = { steps: JourneyStep[]; active: number; progress: number; select: (i: number) => void; onStart?: () => void; scene: ReactNode }
const TITLE = 'From first application to your own agency'
const num = (i: number) => String(i + 1).padStart(2, '0')

/* ---------- layout: list (step list left, scene right) ---------- */

function ListLayout({ steps, active, progress, select, onStart, scene }: LayoutProps) {
  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div>
        <h2 className="font-display text-4xl font-semibold leading-[1.1] text-gray-900 sm:text-5xl">{TITLE}</h2>
        <ol className="mt-10 flex flex-col gap-1">
          {steps.map((s, i) => {
            const Icon = ICONS[i % ICONS.length]
            const on = i === active
            return (
              <li key={s.title}>
                <button type="button" onClick={() => select(i)} aria-current={on ? 'step' : undefined}
                  className={cx('relative flex w-full items-center gap-4 overflow-hidden rounded-xl px-4 py-3.5 text-left transition-colors', on ? 'bg-gray-50' : 'hover:bg-gray-25')}>
                  <span className={cx('flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors', on ? 'border-brand bg-brand text-gray-900' : 'border-gray-200 bg-white text-gray-500')}>
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cx('block truncate text-lg font-semibold transition-colors', on ? 'text-gray-900' : 'text-gray-500')}>{s.title}</span>
                    <span className="block truncate text-sm text-gray-500">{s.phase}</span>
                  </span>
                  <span className={cx('shrink-0 font-display text-sm font-semibold tabular-nums transition-colors', on ? 'text-gray-900' : 'text-gray-300')}>{num(i)}</span>
                  {on && (
                    <span aria-hidden className="absolute inset-x-4 bottom-0 h-0.5 overflow-hidden rounded-full bg-gray-200">
                      <span className="block h-full origin-left bg-brand" style={{ transform: `scaleX(${progress})` }} />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
        <SiteButton onClick={onStart} className="mt-10">Start Your Agency</SiteButton>
      </div>
      <Stage>{scene}</Stage>
    </div>
  )
}

/* ---------- layout: timeline (numbered steps across the top, wide scene below) ---------- */

function TimelineLayout({ steps, active, progress, select, onStart, scene }: LayoutProps) {
  const n = steps.length
  const step = steps[active]
  // the line runs from the first circle's center to the last (10 % → 90 % of the row) and fills as the steps play
  const fill = n > 1 ? Math.min((active + progress) / (n - 1), 1) : 1
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
      <h2 className="mx-auto max-w-3xl text-center font-display text-4xl font-semibold leading-[1.1] text-gray-900 sm:text-5xl">{TITLE}</h2>

      <ol className="relative mx-auto mt-12 grid max-w-5xl sm:mt-14" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        <span aria-hidden className="absolute top-5 h-0.5 rounded-full bg-gray-200" style={{ left: `${50 / n}%`, right: `${50 / n}%` }}>
          <span className="block h-full origin-left rounded-full bg-brand" style={{ transform: `scaleX(${fill})` }} />
        </span>
        {steps.map((s, i) => {
          const on = i === active
          const done = i < active
          return (
            <li key={s.title} className="relative min-w-0">
              <button type="button" onClick={() => select(i)} aria-current={on ? 'step' : undefined} aria-label={`${num(i)} ${s.title}`}
                className="group flex w-full flex-col items-center px-1 text-center">
                <span className={cx('flex size-10 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-semibold tabular-nums transition-colors',
                  on ? 'border-gray-900 bg-gray-900 text-white' : done ? 'border-brand bg-brand text-gray-900' : 'border-gray-200 bg-white text-gray-500 group-hover:border-gray-300')}>
                  {done ? <Check size={16} strokeWidth={3} /> : num(i)}
                </span>
                <span className={cx('mt-3 hidden w-full truncate text-sm font-semibold transition-colors sm:block lg:text-base', on ? 'text-gray-900' : 'text-gray-500')}>{s.title}</span>
                <span className="mt-0.5 hidden w-full truncate text-xs text-gray-500 lg:block">{s.phase}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="mx-auto mt-10 max-w-5xl">
        <Stage>{scene}</Stage>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="min-w-0 max-w-2xl">
            <p className="text-sm font-medium text-gray-500">Step {num(active)} · {step.phase}</p>
            <h3 className="mt-1 text-2xl font-semibold text-gray-900">{step.title}</h3>
            <p className="mt-2 text-base text-gray-600 sm:text-lg">{step.text}</p>
          </div>
          <SiteButton onClick={onStart} className="shrink-0 self-start sm:self-auto">Start Your Agency</SiteButton>
        </div>
      </div>
    </div>
  )
}

/* ---------- layout: story (scene left, one step at a time on the right) ---------- */

/** motionRight: content left + scene right, Start button left + arrows right (Story (motion right)) */
function StoryLayout({ steps, active, progress, select, onStart, scene, motionRight }: LayoutProps & { motionRight?: boolean }) {
  const n = steps.length
  const step = steps[active]
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
      <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-gray-900 sm:text-5xl">{TITLE}</h2>

      <div className={cx('mt-12 grid grid-cols-1 gap-10 lg:gap-16', motionRight ? 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]' : 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]')}>
        <div className={cx('order-2', motionRight ? 'lg:order-2' : 'lg:order-1')}><Stage>{scene}</Stage></div>

        <div className={cx('order-1 flex flex-col lg:py-4', motionRight ? 'lg:order-1' : 'lg:order-2')}>
          {/* story bars: done steps full, the playing one fills, later ones empty; each bar jumps to its step */}
          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <button key={s.title} type="button" onClick={() => select(i)} aria-label={`${num(i)} ${s.title}`} aria-current={i === active ? 'step' : undefined}
                className="group flex-1 py-2">
                <span className="block h-1 overflow-hidden rounded-full bg-gray-200 group-hover:bg-gray-300">
                  <span className="block h-full origin-left bg-brand" style={{ transform: `scaleX(${i < active ? 1 : i === active ? progress : 0})` }} />
                </span>
              </button>
            ))}
          </div>

          <div key={active} className="pmx-scene mt-8" style={anim('pmx-in', 0, 0.4)}>
            <p className="text-sm font-medium text-gray-500">{motionRight ? step.phase : `Step ${num(active)} of ${num(n - 1)} · ${step.phase}`}</p>
            <h3 className="mt-2 text-3xl font-semibold text-gray-900">{step.title}</h3>
            <p className="mt-4 text-lg text-gray-600">{step.text}</p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Doing title="You" items={step.you} />
              <Doing title="PowerMatch" items={step.platform} />
            </div>
          </div>

          <div className={cx('mt-10 flex items-center gap-3 lg:mt-auto lg:pt-10', motionRight && 'flex-row-reverse')}>
            {/* motionRight reverses the row: Start button on the left, arrows on the right (Previous still before Next) */}
            <div className={cx('flex gap-3', motionRight && 'ml-auto')}>
              <button type="button" onClick={() => select((active - 1 + n) % n)} aria-label="Previous step"
                className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-gray-300 bg-white text-gray-700 shadow-xs hover:bg-gray-50"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => select((active + 1) % n)} aria-label="Next step"
                className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-gray-300 bg-white text-gray-700 shadow-xs hover:bg-gray-50"><ChevronRight size={18} /></button>
            </div>
            <SiteButton onClick={onStart} className={motionRight ? undefined : 'ml-auto'}>Start Your Agency</SiteButton>
          </div>
        </div>
      </div>
    </div>
  )
}

function Doing({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-gray-500">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5 text-sm text-gray-700">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand text-gray-900"><Check size={10} strokeWidth={3} /></span>
            <span className="min-w-0">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- stage: gradient frame, dotted canvas, tilt with the mouse ---------- */

function Stage({ children }: { children: ReactNode }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [still, setStill] = useState(false)
  useEffect(() => { setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])

  return (
    <div className="flex rounded-[28px] p-3 sm:p-4"
      style={{ background: 'radial-gradient(60% 55% at 90% 0%, color-mix(in srgb, var(--color-marketing-accent) 22%, white) 0%, transparent 100%), radial-gradient(60% 55% at 0% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), linear-gradient(180deg, #F5F8FF 0%, #FFFDF0 100%)' }}
      onMouseMove={(e) => {
        if (still) return
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-white bg-white/80 shadow-sm [perspective:1400px] sm:h-[500px] lg:h-auto lg:min-h-[520px]"
        style={{ backgroundImage: 'radial-gradient(var(--color-gray-200) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        <div className="absolute inset-0 flex items-center justify-center p-5 transition-transform duration-300 ease-out sm:p-8"
          style={{ transform: `rotateX(${-tilt.y * 5}deg) rotateY(${tilt.x * 7}deg)`, transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

/** Scene time in seconds since it mounted, times `speed` (beats are written for a 7 s step). Reduced motion: jumps to the end. */
function useClock(speed: number): number {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(60); return }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const s = ((now - start) / 1000) * speed
      setT(s)
      if (s < 10) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  return t
}

function Scene({ index, jobs, workers, speed }: { index: number; jobs: PreviewJob[]; workers: PreviewWorker[]; speed: number }) {
  const t = useClock(speed)
  return (
    <div className="pmx-scene relative flex size-full items-center justify-center">
      {index === 0 && <ApplyScene t={t} />}
      {index === 1 && <OnboardScene t={t} />}
      {index === 2 && <LeadsScene t={t} jobs={jobs} />}
      {index === 3 && <PlaceScene t={t} job={jobs[0]} workers={workers} />}
      {index === 4 && <GrowScene t={t} />}
    </div>
  )
}

/* ---------- cursor: glides to each target, ripples on click ---------- */

type Waypoint = { at: number; to: RefObject<HTMLElement | null>; click?: boolean }

function Cursor({ stage, path, t }: { stage: RefObject<HTMLElement | null>; path: Waypoint[]; t: number }) {
  const idx = path.reduce((acc, w, i) => (t >= w.at ? i : acc), -1)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  useLayoutEffect(() => {
    const s = stage.current
    if (!s) return
    const sr = s.getBoundingClientRect()
    const el = idx >= 0 ? path[idx].to.current : null
    if (!el) { setPos({ x: sr.width * 0.82, y: sr.height + 24 }); return }
    const r = el.getBoundingClientRect()
    setPos({ x: r.left - sr.left + Math.min(r.width * 0.55, 60), y: r.top - sr.top + r.height * 0.6 })
    // path is static per scene; only the waypoint index moves the cursor
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, stage])

  if (!pos) return null
  const w = idx >= 0 ? path[idx] : null
  const clicking = !!w?.click && t >= w.at + 0.75 && t < w.at + 1.3
  return (
    <div aria-hidden className="pointer-events-none absolute left-0 top-0 z-30 transition-transform duration-700"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transitionTimingFunction: EASE }}>
      {clicking && <span key={idx} className="absolute left-0 top-0 size-10 rounded-full bg-gray-900/25" style={{ animation: 'pmx-ripple .55s ease-out both' }} />}
      <MousePointer2 size={22} className={cx('fill-gray-900 text-white drop-shadow-md transition-transform duration-150', clicking && 'scale-90')} />
    </div>
  )
}

/* ---------- 1. Apply and qualify ---------- */

function ApplyScene({ t }: { t: number }) {
  const stage = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const chipRef = useRef<HTMLButtonElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const slotRef = useRef<HTMLButtonElement>(null)

  const name = 'Mikkel Jensen'
  const typed = name.slice(0, Math.max(0, Math.floor((t - 0.9) * 14)))
  const picked = t >= 2.6
  const sending = t >= 3.95 && t < 4.5
  const sent = t >= 4.5
  const booked = t >= 6.0

  return (
    <div ref={stage} className="relative w-full max-w-[520px]">
      <div className="w-full max-w-[380px] rounded-2xl border border-gray-200 bg-white shadow-xl" style={anim('pmx-in', 0.05)}>
        <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 truncate text-xs text-gray-400">powermatch.io/apply</span>
        </div>
        <div className="flex flex-col gap-4 p-5">
          <div>
            <p className="mb-1.5 text-xs font-medium text-gray-500">Name</p>
            <div ref={nameRef} className={cx('flex h-10 items-center rounded-lg border px-3 text-sm text-gray-900 transition-colors', t >= 0.6 && !picked ? 'border-gray-400 ring-4 ring-gray-100' : 'border-gray-200')}>
              <span className="truncate">{typed}</span>
              {t >= 0.6 && t < 2.2 && <span className="ml-px h-4 w-px bg-gray-900" style={{ animation: 'pmx-caret 1s steps(1) infinite' }} />}
            </div>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-gray-500">Background</p>
            <div className="flex flex-wrap gap-2">
              {['Sales', 'Recruitment', 'Staffing'].map((c) => {
                const on = c === 'Recruitment' && picked
                return (
                  <button key={c} ref={c === 'Recruitment' ? chipRef : undefined} type="button" tabIndex={-1}
                    className={cx('whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-300', on ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600')}>{c}</button>
                )
              })}
            </div>
          </div>
          <button ref={sendRef} type="button" tabIndex={-1}
            className={cx('flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors duration-300', sent ? 'bg-success-50 text-success-700' : 'bg-brand text-gray-900')}>
            {sent ? <><Check size={16} strokeWidth={3} />Application sent</> : sending ? <Loader2 size={16} className="animate-spin" /> : 'Send application'}
          </button>
        </div>
      </div>

      {t >= 4.9 && (
        <div className="absolute -bottom-4 right-0 w-[220px] rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl sm:-right-2" style={anim('pmx-slide', 0, 0.6)}>
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900"><CalendarDays size={16} className="text-gray-700" />Qualification call</p>
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {['Mon', 'Tue', 'Wed', 'Thu'].map((d) => {
              const on = d === 'Thu' && booked
              return (
                <button key={d} ref={d === 'Thu' ? slotRef : undefined} type="button" tabIndex={-1}
                  className={cx('rounded-lg border py-2 text-center text-xs font-medium transition-colors duration-300', on ? 'border-brand bg-brand text-gray-900' : 'border-gray-200 text-gray-600')}>{d}</button>
              )
            })}
          </div>
          <p className={cx('mt-3 flex items-center gap-1.5 text-xs font-medium transition-opacity duration-300', booked ? 'text-success-700 opacity-100' : 'opacity-0')}><Check size={12} strokeWidth={3} />Booked</p>
        </div>
      )}

      <Cursor stage={stage} t={t} path={[
        { at: 0.3, to: nameRef, click: true },
        { at: 1.9, to: chipRef, click: true },
        { at: 3.2, to: sendRef, click: true },
        { at: 5.3, to: slotRef, click: true },
      ]} />
    </div>
  )
}

/* ---------- 2. Onboarding ---------- */

function OnboardScene({ t }: { t: number }) {
  const items = ['Agency workspace', 'Contracts', 'Insurance', 'Payroll', 'Training']
  const done = items.filter((_, i) => t >= 0.9 + i * 0.75).length
  const pct = Math.round(prog(t, 0.6, 0.9 + items.length * 0.75) * 100)
  const R = 54
  const C = 2 * Math.PI * R
  const live = t >= 4.9

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div className="relative flex size-40 shrink-0 items-center justify-center rounded-full bg-white shadow-xl" style={anim('pmx-pop', 0.05, 0.6)}>
        <svg viewBox="0 0 128 128" className="absolute inset-0 size-full -rotate-90">
          <circle cx="64" cy="64" r={R} fill="none" stroke="var(--color-gray-100)" strokeWidth="8" />
          <circle cx="64" cy="64" r={R} fill="none" stroke={live ? 'var(--color-success-500)' : 'var(--color-brand)'} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} className="transition-[stroke] duration-500" />
        </svg>
        {live
          ? <span className="flex size-14 items-center justify-center rounded-full bg-brand text-gray-900" style={anim('pmx-pop', 0, 0.5)}><Sparkles size={24} /></span>
          : <span className="font-display text-3xl font-semibold tabular-nums text-gray-900">{pct}%</span>}
      </div>
      <div className="w-full min-w-0 flex-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl" style={anim('pmx-slide', 0.2)}>
        {items.map((it, i) => {
          const ok = i < done
          return (
            <div key={it} className={cx('flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300', i === done && t >= 0.6 && !live && 'bg-gray-50')}>
              <span className={cx('flex size-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300', ok ? 'border-success-500 bg-success-500 text-white' : 'border-gray-300 text-transparent')}>
                <Check size={13} strokeWidth={3} />
              </span>
              <span className={cx('truncate text-sm font-medium transition-colors duration-300', ok ? 'text-gray-900' : 'text-gray-500')}>{it}</span>
            </div>
          )
        })}
        <div className={cx('mx-1 mb-1 mt-2 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-500', live ? 'bg-gray-900 text-white opacity-100' : 'bg-gray-50 text-transparent opacity-60')}>
          <Sparkles size={15} className="text-brand" />Your agency is live
        </div>
      </div>
    </div>
  )
}

/* ---------- 3. First leads: drag a lead through the pipeline ---------- */

function LeadsScene({ t, jobs }: { t: number; jobs: PreviewJob[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const slotRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]
  const cols = ['New', 'In Talks', 'Won']
  const [lead, second, third] = jobs
  const col = t >= 4.1 ? 2 : t >= 2.7 ? 1 : 0
  const won = t >= 4.9
  const cardPos = (c: number, slot: number): CSSProperties => ({ left: `calc(${c} * 33.333% + 6px)`, width: 'calc(33.333% - 12px)', top: 44 + slot * 92 })

  if (!lead) return null
  return (
    <div ref={stage} className="relative w-full max-w-[600px]">
      {/* incoming notification */}
      <div className="mx-auto mb-5 flex w-fit max-w-full items-center gap-3 rounded-full border border-gray-200 bg-white py-1.5 pl-1.5 pr-4 shadow-lg" style={anim('pmx-drop', 0.2)}>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-gray-900"><Building2 size={14} /></span>
        <span className="truncate text-sm text-gray-700"><span className="font-semibold text-gray-900">New lead</span> · {lead.client}</span>
      </div>

      <div className="relative h-[250px] rounded-2xl border border-gray-200 bg-white/90 shadow-xl" style={anim('pmx-in', 0.5)}>
        <div className="grid h-full grid-cols-3 divide-x divide-gray-100">
          {cols.map((c, i) => (
            <div key={c} className="px-3 pt-3">
              <p className={cx('flex items-center gap-1.5 truncate text-xs font-semibold transition-colors duration-300', col === i ? 'text-gray-900' : 'text-gray-400')}>
                <span className={cx('size-1.5 shrink-0 rounded-full', i === 2 ? 'bg-success-500' : i === 1 ? 'bg-gray-400' : 'bg-brand')} />{c}
              </p>
            </div>
          ))}
        </div>
        {/* invisible slots the cursor aims at */}
        {slotRefs.map((r, i) => <div key={i} ref={r} aria-hidden className="pointer-events-none absolute h-[80px]" style={cardPos(i, 0)} />)}

        {second && <LeadCard job={second} style={cardPos(0, 1)} delay={0.8} />}
        {third && <LeadCard job={third} style={cardPos(1, 1)} delay={0.95} />}
        <LeadCard job={lead} style={{ ...cardPos(col, 0), transition: `left .7s ${EASE}`, zIndex: 10 }} delay={1.1}
          lifted={t >= 2.0 && t < 4.6} won={won} />
      </div>

      <Cursor stage={stage} t={t} path={[
        { at: 1.6, to: slotRefs[0] },
        { at: 2.7, to: slotRefs[1] },
        { at: 4.1, to: slotRefs[2] },
      ]} />
    </div>
  )
}

function LeadCard({ job, style, delay, lifted, won }: { job: PreviewJob; style: CSSProperties; delay: number; lifted?: boolean; won?: boolean }) {
  const Icon = TRADE_ICON[job.trade]
  return (
    <div className="absolute" style={style}>
      <div className={cx('rounded-xl border bg-white p-2.5 transition-all duration-300', lifted ? '-rotate-2 scale-105 border-brand shadow-2xl' : won ? 'border-success-200 shadow-md' : 'border-gray-200 shadow-sm')}
        style={anim('pmx-in', delay, 0.45)}>
        <p className="truncate text-xs font-semibold text-gray-900">{job.client}</p>
        <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-gray-500"><Icon size={11} className="shrink-0" />{job.positions} × {job.title}</p>
        {won && <span className="mt-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-success-50 px-1.5 py-0.5 text-[10px] font-semibold text-success-700" style={anim('pmx-pop', 0, 0.4)}><Check size={10} strokeWidth={3} />Deal closed</span>}
      </div>
    </div>
  )
}

/* ---------- 4. Place workers: match scores count up, the best one gets placed ---------- */

function PlaceScene({ t, job, workers }: { t: number; job?: PreviewJob; workers: PreviewWorker[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const placeRef = useRef<HTMLButtonElement>(null)
  const scores = [94, 86, 79]
  const people = workers.slice(0, 3)
  const placed = t >= 3.7
  if (!job || people.length === 0) return null
  const best = people[0]
  const initials = (n: string) => n.split(' ').map((p) => p[0]).slice(0, 2).join('')

  return (
    <div ref={stage} className="relative flex w-full max-w-[440px] flex-col gap-4">
      {/* the job */}
      <div className={cx('flex items-center gap-3 rounded-2xl border bg-white p-4 shadow-xl transition-colors duration-500', placed ? 'border-success-200' : 'border-gray-200')} style={anim('pmx-in', 0.05)}>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500"><Building2 size={20} /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-gray-900">{job.title}</p>
          <p className="truncate text-xs text-gray-500">{job.client} · {job.city}</p>
        </div>
        <div className="flex shrink-0 items-center">
          {placed
            ? <span className="flex items-center gap-2" style={anim('pmx-pop', 0, 0.5)}>
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-gray-900 ring-2 ring-white">{initials(best.name)}</span>
                <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-success-500 px-2 py-0.5 text-xs font-semibold text-white"><Check size={12} strokeWidth={3} />Placed</span>
              </span>
            : <span className="size-8 rounded-full border-2 border-dashed border-gray-300" />}
        </div>
      </div>

      {/* candidates */}
      <div className="flex flex-col gap-2">
        {people.map((w, i) => {
          const score = Math.round(scores[i % scores.length] * prog(t, 0.6 + i * 0.15, 2.2 + i * 0.15))
          const top = i === 0
          const Icon = TRADE_ICON[w.trade]
          return (
            <div key={w.name}
              className={cx('flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 transition-all duration-500',
                top && t >= 2.4 ? 'border-brand shadow-lg' : 'border-gray-200 shadow-sm', placed && !top && 'opacity-40')}
              style={anim('pmx-slide', 0.25 + i * 0.12, 0.5)}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-700">{initials(w.name)}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-900">{w.name}</p>
                <p className="flex items-center gap-1 truncate text-xs capitalize text-gray-500"><Icon size={11} className="shrink-0" />{w.trade}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-success-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-success-700">{score}%</span>
              {top && (
                <button ref={placeRef} type="button" tabIndex={-1}
                  className={cx('shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors duration-300', placed ? 'bg-success-50 text-success-700' : 'bg-brand text-gray-900')}>
                  {placed ? 'Done' : 'Place'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      <Cursor stage={stage} t={t} path={[{ at: 2.6, to: placeRef, click: true }]} />
    </div>
  )
}

/* ---------- 5. Grow: the chart draws itself; hover to read any month ---------- */

function GrowScene({ t }: { t: number }) {
  const data = [2, 3, 5, 6, 8, 10, 11, 13, 16, 18, 21, 24]
  const max = data[data.length - 1]
  const [hover, setHover] = useState<number | null>(null)
  const W = 400
  const H = 160
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - (v / max) * (H - 12) - 4] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${W},${H} L0,${H} Z`
  const draw = prog(t, 0.4, 2.6)
  const workers = Math.round(max * prog(t, 0.4, 2.6))
  const shown = hover ?? (draw >= 1 ? data.length - 1 : null)

  return (
    <div className="w-full max-w-[520px]">
      <div className="mb-4 grid grid-cols-2 gap-3">
        <Stat label="Active workers" value={formatNumber(workers)} delay={0.1} />
        <Stat label="Hours a month" value={formatNumber(workers * 8 * 25)} delay={0.2} />
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl" style={anim('pmx-in', 0.3)}>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="truncate text-sm font-semibold text-gray-700">Your first year</p>
          <p className={cx('whitespace-nowrap text-sm font-semibold tabular-nums text-gray-900 transition-opacity', shown === null && 'opacity-0')}>
            Month {(shown ?? 0) + 1} · {data[shown ?? 0]} workers
          </p>
        </div>
        <div className="relative" onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-40 w-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="pmx-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-brand)" stopOpacity=".6" />
                <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
              </linearGradient>
              <clipPath id="pmx-reveal"><rect x="0" y="-10" width={W * draw} height={H + 20} /></clipPath>
            </defs>
            <g clipPath="url(#pmx-reveal)">
              <path d={area} fill="url(#pmx-area)" />
              <path d={line} fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </g>
            {shown !== null && (
              <line x1={pts[shown][0]} x2={pts[shown][0]} y1="0" y2={H} stroke="var(--color-gray-300)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            )}
          </svg>
          {shown !== null && (
            <span className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-brand shadow-md transition-all duration-200"
              style={{ left: `${(pts[shown][0] / W) * 100}%`, top: `${(pts[shown][1] / H) * 100}%` }} />
          )}
          {/* hover zones, one per month */}
          <div className="absolute inset-0 flex">
            {data.map((v, i) => (
              <span key={i} className="h-full flex-1 cursor-crosshair" aria-label={`Month ${i + 1}: ${v} workers`} onMouseEnter={() => draw >= 1 && setHover(i)} />
            ))}
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-400"><span>Month 1</span><span>Month 12</span></div>
      </div>
    </div>
  )
}

function Stat({ label, value, delay }: { label: string; value: string; delay: number }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-lg" style={anim('pmx-in', delay)}>
      <p className="truncate text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-gray-900">{value}</p>
    </div>
  )
}
