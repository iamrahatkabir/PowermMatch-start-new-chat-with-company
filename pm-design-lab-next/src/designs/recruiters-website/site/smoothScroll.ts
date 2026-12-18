'use client'
// Smooth (eased, momentum) page scrolling for the powermatch.io site, using Lenis.
// The page still scrolls natively underneath, so sticky sections and scroll listeners keep working.
// Off for people who ask the OS for reduced motion.
import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Turns smooth scrolling on while the site is mounted */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true })
    lenis = instance
    let frame = requestAnimationFrame(function raf(time) {
      instance.raf(time)
      frame = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(frame)
      instance.destroy()
      if (lenis === instance) lenis = null
    }
  }, [])
}

/** Stops smooth scrolling while a pop-up is open, so the wheel no longer moves the page behind it.
 *  Scroll areas inside the pop-up need `data-lenis-prevent` so they still scroll. */
export function setSmoothScrollPaused(paused: boolean): void {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}

/** Re-measures the page after it changed height (e.g. another page was opened) */
export function refreshSmoothScroll(): void {
  lenis?.resize()
}

/** Jump (no animation) to the element with this id, e.g. after opening another page. Re-checks once the layout settles */
export function jumpToId(id: string): void {
  const jump = () => {
    const el = document.getElementById(id)
    if (!el) return
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    const top = el.getBoundingClientRect().top + window.scrollY - margin
    if (lenis) {
      lenis.resize() // the page just changed height; Lenis would otherwise stop at the old page's end
      lenis.scrollTo(top, { immediate: true })
    }
    else window.scrollTo(0, top)
  }
  jump()
  window.setTimeout(jump, 400)
}

/** Smoothly scroll the page to a y position */
export function scrollToY(top: number): void {
  if (lenis) lenis.scrollTo(top)
  else window.scrollTo({ top, behavior: 'smooth' })
}

/** Smoothly scroll to the element with this id (its top under the header) */
export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  scrollToY(el.getBoundingClientRect().top + window.scrollY - margin)
}
