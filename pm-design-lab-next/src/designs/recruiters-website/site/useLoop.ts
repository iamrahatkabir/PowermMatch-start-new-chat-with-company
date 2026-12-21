'use client'
// Clock for looping scenes on the powermatch.io site (How your agency makes money, Platform motion version).
import { useEffect, useState, type RefObject } from 'react'

/**
 * Seconds into the current loop of a scene. Runs only while the element is on screen and starts over every
 * `loop` seconds; `round` says which loop it is (use it as a React key to replay CSS animations).
 * Reduced motion: stays at the end of the first loop.
 */
export function useLoop(ref: RefObject<HTMLElement | null>, loop: number, opts: { threshold?: number; startAt?: number } = {}): { t: number; round: number } {
  // threshold: share of the element on screen before it runs (default half); startAt: seconds to skip on the first loop
  const { threshold = 0.5, startAt = 0 } = opts
  const [state, setState] = useState({ t: startAt, round: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setState({ t: loop - 0.01, round: 0 }); return }
    let frame = 0
    let last = 0
    let elapsed = startAt
    let visible = false
    const tick = (now: number) => {
      if (last) elapsed += Math.min((now - last) / 1000, 0.5)
      last = now
      setState({ t: elapsed % loop, round: Math.floor(elapsed / loop) })
      frame = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; last = 0; frame = requestAnimationFrame(tick) }
      if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(frame) }
    }, { threshold })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [ref, loop, threshold, startAt])
  return state
}
