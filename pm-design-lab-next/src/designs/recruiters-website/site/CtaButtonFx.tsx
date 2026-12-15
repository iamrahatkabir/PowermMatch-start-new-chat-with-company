'use client'
// Start button for the Final CTA card, with an optional effect to compare (toolbar "Button: …"):
// shine = a light sweep crosses the button every few seconds · glow = a soft white halo pulses around it ·
// beam (the owner's pick, default) = a yellow-to-lavender light runs around the border, lit at once, running while in view · arrow = an arrow that nudges right (more on hover).
// All effects stop for people who ask for reduced motion.
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cx } from '@/lib/cx'
import { SiteButton } from './SiteButton'

export const BUTTON_FX = { none: 'None', shine: 'Shine', glow: 'Glow', beam: 'Beam', arrow: 'Arrow' } as const
export type ButtonFx = keyof typeof BUTTON_FX

const CSS = `
@keyframes pmfx-shine { 0%, 55% { transform: translateX(-120%) skewX(-20deg) } 85%, 100% { transform: translateX(320%) skewX(-20deg) } }
@keyframes pmfx-glow { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, white 85%, transparent), 0 8px 24px -6px rgba(16,24,40,.18) } 70%, 100% { box-shadow: 0 0 0 14px transparent, 0 8px 24px -6px rgba(16,24,40,.18) } }
@keyframes pmfx-spin { to { transform: translate(-50%, -50%) rotate(360deg) } }
@keyframes pmfx-nudge { 0%, 70%, 100% { transform: translateX(0) } 80% { transform: translateX(4px) } 90% { transform: translateX(0) } }
.pmfx-shine::after { content: ''; position: absolute; inset: 0 auto 0 0; width: 40%; pointer-events: none;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--color-brand) 55%, transparent), transparent);
  animation: pmfx-shine 3.2s ease-in-out infinite }
.pmfx-glow { animation: pmfx-glow 2.2s ease-out infinite }
.pmfx-beam::before { content: ''; position: absolute; left: 50%; top: 50%; width: 300%; aspect-ratio: 1; pointer-events: none;
  transform: translate(-50%, -50%);
  background: conic-gradient(from 0deg, transparent 0 55%, var(--color-brand) 70%, white 78%, #B8A2FF 88%, transparent 100%);
  animation: pmfx-spin 2.6s linear infinite; animation-play-state: paused }
.pmfx-beam[data-on]::before { animation-play-state: running }
.pmfx-arrow-icon { animation: pmfx-nudge 2.4s ease-in-out infinite }
.group:hover .pmfx-arrow-icon { animation: none; transform: translateX(4px) }
@media (prefers-reduced-motion: reduce) { .pmfx-shine::after, .pmfx-glow, .pmfx-beam::before, .pmfx-arrow-icon { animation: none } }
`

export function CtaButton({ fx, onClick, className, children = 'Start Your Agency' }: { fx: ButtonFx; onClick?: () => void; className?: string; children?: string }) {
  // the beam is already lit on the first frame and starts running the moment the button scrolls into view
  const beamRef = useRef<HTMLSpanElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = beamRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '0px 0px 15% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [fx])

  const button = (inner?: string) => (
    <SiteButton size="lg" variant="secondary" onClick={onClick}
      className={cx('group relative overflow-hidden border-white', fx === 'shine' && 'pmfx-shine', fx === 'glow' && 'pmfx-glow', inner)}>
      <span className="relative">{children}</span>
      {fx === 'arrow' && <ArrowRight size={18} className="pmfx-arrow-icon relative transition-transform" />}
    </SiteButton>
  )

  return (
    <>
      <style>{CSS}</style>
      {fx === 'beam'
        // 3px frame with the moving light (a slightly dark rim, so the yellow part of the light shows on the yellow card), the white button sits inside it
        ? <span ref={beamRef} data-on={inView ? '' : undefined} className={cx('pmfx-beam relative inline-flex overflow-hidden rounded-[15px] bg-gray-900/15 p-[3px] shadow-lg', className)}>{button('relative border-transparent')}</span>
        : <span className={cx('relative inline-flex', className)}>{button()}</span>}
    </>
  )
}
