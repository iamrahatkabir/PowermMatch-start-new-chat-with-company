'use client'
// "Your Journey" as a guided scroll walkthrough. Desktop (lg+): the section pins under the header and every screen of
// scrolling moves to the next step; a progress line fills down the step list and the step card animates in.
// Clicking a step scrolls to it. Below lg: no pinning, all steps stacked on a timeline that fades in as you scroll.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Handshake, Server } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { JourneyStep } from './types'
import { SiteButton } from './SiteButton'

type Props = {
  steps: JourneyStep[]
  onStart?: () => void
}

const HEADER = 64
const DESKTOP = '(min-width: 1024px)'

export function JourneyScroll({ steps, onStart }: Props) {
  const [index, setIndex] = useState(0)
  /** 0–1 progress through the whole journey, for the line next to the steps */
  const [progress, setProgress] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinned = useRef(false)

  const read = useCallback(() => {
    const el = trackRef.current
    if (!el || !pinned.current) return
    const rect = el.getBoundingClientRect()
    const travel = rect.height - (window.innerHeight - HEADER)
    if (travel <= 0) return
    const p = Math.min(Math.max((HEADER - rect.top) / travel, 0), 0.9999)
    setProgress(p)
    setIndex(Math.floor(p * steps.length))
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

  const select = (i: number) => {
    const el = trackRef.current
    if (!el || !pinned.current) return
    const travel = el.offsetHeight - (window.innerHeight - HEADER)
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER
    window.scrollTo({ top: top + (travel * i) / steps.length + 2, behavior: 'smooth' })
  }

  const step = steps[index]
  if (!step) return null

  return (
    <section id="journey" className="border-t border-gray-200 bg-gray-50">
      <style>{`@keyframes pm-journey-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}.pm-journey-in{animation:pm-journey-in .45s ease-out both}@media (prefers-reduced-motion:reduce){.pm-journey-in{animation:none}}`}</style>

      {/* desktop: one screen of scrolling per step */}
      <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${steps.length * 100}vh` }}>
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-16 px-8">
            <div>
              <h2 className="font-display text-[40px] font-semibold leading-tight text-marketing-deep">From first application to your own agency</h2>
              <p className="mt-4 text-lg text-gray-600">Scroll to walk through it. The platform and our team are next to you at every step.</p>

              {/* step list with a progress line */}
              <ol className="relative mt-10">
                <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-0.5 bg-gray-200" />
                <span aria-hidden className="absolute left-[19px] top-6 w-0.5 bg-marketing-deep transition-[height] duration-150"
                  style={{ height: `calc((100% - 3rem) * ${progress})` }} />
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <button type="button" onClick={() => select(i)} aria-current={i === index ? 'step' : undefined}
                      className="relative flex w-full items-center gap-4 rounded-xl py-2.5 text-left">
                      <span className={cx('relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                        i === index ? 'border-marketing-deep bg-marketing-deep text-white' : i < index ? 'border-marketing-deep bg-white text-marketing-deep' : 'border-gray-300 bg-white text-gray-500')}>
                        {i < index ? <Check size={18} /> : i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-marketing-accent">{s.phase}</span>
                        <span className={cx('block truncate text-base font-semibold transition-colors', i === index ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700')}>{s.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div key={index} className="pm-journey-in">
              <StepCard step={step} number={index + 1} total={steps.length} />
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <SiteButton onClick={onStart}>Start Your Agency</SiteButton>
                <span className="text-sm text-gray-500">Step 1 starts here</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* smaller screens: stacked timeline */}
      <div className="px-4 py-20 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">From first application to your own agency</h2>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">The platform and our team are next to you at every step.</p>
          <ol className="relative mt-10 flex flex-col gap-6">
            <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-0.5 bg-gray-200" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-4">
                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-marketing-deep bg-white text-sm font-semibold text-marketing-deep">{i + 1}</span>
                <Reveal className="min-w-0 flex-1"><StepCard step={s} number={i + 1} total={steps.length} compact /></Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <SiteButton onClick={onStart}>Start Your Agency</SiteButton>
            <span className="text-sm text-gray-500">Step 1 starts here</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function StepCard({ step, number, total, compact }: { step: JourneyStep; number: number; total: number; compact?: boolean }) {
  return (
    <div className={cx('rounded-2xl border border-gray-200 bg-white', compact ? 'p-5' : 'p-8 shadow-xl')}>
      <p className="text-sm font-semibold text-marketing-accent">Step {number} of {total} · {step.phase}</p>
      <p className={cx('mt-1 font-display font-semibold text-marketing-deep', compact ? 'text-xl' : 'text-3xl')}>{step.title}</p>
      <p className="mt-3 text-base text-gray-600">{step.text}</p>
      <div className={cx('mt-6 grid gap-3', compact ? 'grid-cols-1' : 'grid-cols-2')}>
        <List title="What you do" icon={Handshake} items={step.you} />
        <List title="What PowerMatch does" icon={Server} items={step.platform} highlight />
      </div>
    </div>
  )
}

function List({ title, icon: Icon, items, highlight }: { title: string; icon: typeof Server; items: string[]; highlight?: boolean }) {
  return (
    <div className={cx('rounded-xl border p-4', highlight ? 'border-brand bg-brand-bg' : 'border-gray-200 bg-gray-50')}>
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900"><Icon size={16} className="shrink-0" />{title}</p>
      <ul className="flex flex-col gap-2">
        {items.map((t) => <li key={t} className="flex items-start gap-2 text-sm text-gray-700"><Check size={16} className="mt-0.5 shrink-0 text-success-700" />{t}</li>)}
      </ul>
    </div>
  )
}

/** Fades its children in the first time they scroll into view */
function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={cx(className, 'transition-all duration-500 motion-reduce:transition-none', shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')}>{children}</div>
}
