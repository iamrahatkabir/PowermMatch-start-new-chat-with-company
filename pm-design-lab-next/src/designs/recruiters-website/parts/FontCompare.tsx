'use client'
// Prototype only, not used now (owner kept Onest, 16.12.2026; version D removed). To show it again: add D.tsx rendering <FontCompare />.
// Was version D: version A twice, side by side, Onest on the left and Inter (+ Poppins headings) on the right.
// Each side is a frame of the real page at 1440 px wide, scaled down to fit half the screen, so both show the desktop layout.
// Scrolling one side scrolls the other to the same place (toggle "Scroll together").
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ToolbarActions, TOOLBAR_BUTTON } from '@/lab/ToolbarSlot'

const PAGE_WIDTH = 1440
const SIDES = [
  { label: 'Onest (now)', src: '/d/recruiters-website?v=A&toolbar=0' },
  { label: 'Inter (before)', src: '/d/recruiters-website?v=A&toolbar=0&font=inter' },
]

export function FontCompare() {
  const frames = useRef<(HTMLIFrameElement | null)[]>([])
  const [sync, setSync] = useState(true)
  /** Bumped when a frame finishes loading, so the scroll listeners attach to its page */
  const [loads, setLoads] = useState(0)

  // scroll together: when one frame scrolls, move the other to the same position
  useEffect(() => {
    if (!sync) return
    let leader: number | null = null
    let release = 0
    const cleanups: (() => void)[] = []
    const attach = () => {
      cleanups.splice(0).forEach((c) => c())
      frames.current.forEach((f, i) => {
        const win = f?.contentWindow
        if (!win) return
        const onScroll = () => {
          if (leader !== null && leader !== i) return
          leader = i
          window.clearTimeout(release)
          release = window.setTimeout(() => { leader = null }, 150)
          frames.current.forEach((g, j) => { if (j !== i) g?.contentWindow?.scrollTo(0, win.scrollY) })
        }
        win.addEventListener('scroll', onScroll, { passive: true })
        cleanups.push(() => win.removeEventListener('scroll', onScroll))
      })
    }
    attach()
    return () => { cleanups.forEach((c) => c()); window.clearTimeout(release) }
  }, [sync, loads])

  return (
    <div className="flex h-screen gap-3 bg-gray-100 p-3">
      <ToolbarActions>
        <button type="button" onClick={() => setSync((v) => !v)} className={sync ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Scroll together: {sync ? 'On' : 'Off'}</button>
      </ToolbarActions>
      {SIDES.map((side, i) => (
        <Pane key={side.src} label={side.label}>
          {(scale, height) => (
            <iframe ref={(el) => { frames.current[i] = el }} src={side.src} title={side.label} onLoad={() => setLoads((n) => n + 1)}
              className="origin-top-left border-0 bg-white" style={{ width: PAGE_WIDTH, height: height / scale, transform: `scale(${scale})` }} />
          )}
        </Pane>
      ))}
    </div>
  )
}

/** Half of the screen: a label on top, then the frame scaled so 1440 px fits the pane's width */
function Pane({ label, children }: { label: string; children: (scale: number, height: number) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <p className="shrink-0 border-b border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-900">{label}</p>
      <div ref={box} className="relative min-h-0 flex-1 overflow-hidden">
        {size.w > 0 && children(size.w / PAGE_WIDTH, size.h)}
      </div>
    </section>
  )
}
