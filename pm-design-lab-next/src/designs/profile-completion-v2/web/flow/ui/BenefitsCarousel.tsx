'use client'
// "PowerMatch Benefits" row at the top of "Jobs for You": the same 4 cards as the welcome step
// (PowerShop, Free Subscriptions, Salary Swipe, Spin Wheel), swiped left/right.
// Moves to the next card by itself every AUTO_SECONDS; stops while the candidate swipes and
// starts again after IDLE_SECONDS without touching it. The card in view plays its animation.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '@/lib/cx'
import type { BenefitKey } from '../types'
import { Shop, Subscriptions, Swipe, Wheel } from './BenefitAnimations'
import { BenefitCard } from './StepBody'

/** Seconds each card stays before moving on */
const AUTO_SECONDS = 4
/** Seconds after the candidate's last swipe/tap before auto-scroll starts again */
const IDLE_SECONDS = 6

type Props = {
  title?: string
  /** Tap on a gift card / subscription / Salary Swipe / wheel */
  onBenefit?: (key: BenefitKey) => void
}

type Card = { key: string; title: string; text: string; tint: string; body: (playing: boolean, on: (k: BenefitKey) => void) => ReactNode }

const CARDS: Card[] = [
  { key: 'shop', title: 'PowerShop (Gift Cards)', text: 'Turn PowerPoints into gift cards and win gifts.', tint: '#F3F8FF',
    body: (_p, on) => <Shop onBenefit={on} /> },
  { key: 'subs', title: 'Free Subscriptions', text: 'Free subscriptions of Wolt+, TV2 Play, Wash World & More...', tint: '#FFF5EE',
    body: (p, on) => <Subscriptions playing={p} onBenefit={on} /> },
  { key: 'swipe', title: 'Salary Swipe', text: 'Withdraw part of your earned salary early, whenever you need it.', tint: '#EEFBF3',
    body: (p, on) => <Swipe playing={p} onClick={() => on('swipe')} /> },
  { key: 'wheel', title: 'Spin Wheel', text: 'Spin weekly for a chance to win Vacation, PS5s, boots, Points etc....', tint: '#FEFBE6',
    body: (p, on) => <div className="h-full"><Wheel playing={p} onClick={() => on('wheel')} /></div> },
]

const noop = () => {}

/** Slide a scroll box to `left` (the browser's smooth scroll is cancelled right after a mouse drag, so do it by hand) */
function glide(el: HTMLElement, left: number, done: () => void, ms = 320) {
  const from = el.scrollLeft
  const target = Math.min(left, el.scrollWidth - el.clientWidth)
  const start = performance.now()
  let finished = false
  const end = () => { if (finished) return; finished = true; el.scrollLeft = target; done() }
  const frame = (now: number) => {
    if (finished) return
    const t = Math.min(1, (now - start) / ms)
    el.scrollLeft = from + (target - from) * (1 - (1 - t) ** 3)
    if (t < 1) requestAnimationFrame(frame); else end()
  }
  requestAnimationFrame(frame)
  setTimeout(end, ms + 150)
}

export function BenefitsCarousel({ title = 'PowerMatch Benefits', onBenefit = noop }: Props) {
  const row = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const lastTouch = useRef(0)

  const activeRef = useRef(0)

  /** distance between two cards (card width + gap) */
  const step = () => {
    const el = row.current
    const [a, b] = [el?.children[0], el?.children[1]] as (HTMLElement | undefined)[]
    return a && b ? b.offsetLeft - a.offsetLeft : el?.clientWidth ?? 1
  }
  const goTo = useCallback((i: number) => { row.current?.scrollTo({ left: i * step(), behavior: 'smooth' }) }, [])

  // which card is in view
  const onScroll = () => {
    const el = row.current
    if (!el) return
    const i = Math.max(0, Math.min(CARDS.length - 1, Math.round(el.scrollLeft / step())))
    activeRef.current = i
    setActive(i)
  }

  // auto-scroll left → right, back to the first card after the last; waits while the candidate is swiping
  useEffect(() => {
    const t = setInterval(() => {
      if (Date.now() - lastTouch.current < IDLE_SECONDS * 1000) return
      goTo((activeRef.current + 1) % CARDS.length)
    }, AUTO_SECONDS * 1000)
    return () => clearInterval(t)
  }, [goTo])

  const touched = () => { lastTouch.current = Date.now() }

  // drag with the mouse too (touch screens swipe natively): follow the pointer, then settle on the nearest card
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  const [dragging, setDragging] = useState(false)
  // snapping stays off while dragging and while gliding to the card after it
  const [snapOff, setSnapOff] = useState(false)
  const justDragged = useRef(false)
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    touched()
    if (e.pointerType !== 'mouse' || e.button !== 0 || !row.current) return
    drag.current = { x: e.clientX, left: row.current.scrollLeft, moved: false }
  }
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = row.current
    if (!d || !el) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) < 4) return
    if (!d.moved) { d.moved = true; setDragging(true); setSnapOff(true); el.setPointerCapture(e.pointerId) }
    touched()
    el.scrollLeft = d.left - dx
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d?.moved || !row.current) return
    const el = row.current
    const dx = d.left - el.scrollLeft
    // a short flick is enough to move one card
    const from = Math.round(d.left / step())
    const to = Math.abs(dx) > 40 ? from + (dx < 0 ? 1 : -1) : from
    setDragging(false)
    justDragged.current = true
    setTimeout(() => { justDragged.current = false }, 0)
    glide(el, Math.max(0, Math.min(CARDS.length - 1, to)) * step(), () => setSnapOff(false))
  }
  // a drag is not a tap on the card inside
  const onClickCapture = (e: React.MouseEvent) => { if (justDragged.current) { e.stopPropagation(); e.preventDefault() } }

  return (
    <section aria-label={title}>
      <h2 className="m-0 text-lg leading-7 font-semibold text-gray-900">{title}</h2>
      <div ref={row} onScroll={onScroll} onTouchStart={touched} onWheel={touched}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={cx('pm-noscrollbar -mx-4 mt-3 flex scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 select-none', dragging ? 'cursor-grabbing' : 'cursor-grab', !snapOff && 'snap-x snap-mandatory')}>
        {CARDS.map((c, i) => (
          <div key={c.key} className="flex w-[86%] flex-none snap-start" aria-hidden={i !== active}>
            <div className="flex w-full flex-col [&>div]:w-full">
              <BenefitCard title={c.title} text={c.text} tint={c.tint}>{c.body(i === active, onBenefit)}</BenefitCard>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {CARDS.map((c, i) => (
          <button key={c.key} onClick={() => { touched(); goTo(i) }} aria-label={`Show ${c.title}`}
            className={cx('h-1.5 cursor-pointer rounded-full border-0 p-0 transition-all', i === active ? 'w-5 bg-gray-900' : 'w-1.5 bg-gray-300')} />
        ))}
      </div>
    </section>
  )
}
