'use client'
// powermatch.io hero, version B: mostly white with soft brand-yellow glows, centered message,
// and a client logo strip framed by thin guide lines with dot corners.
import { TrustpilotBadge } from './TrustpilotBadge'
import { ClientBand } from './ClientBand'
import type { TrustRating } from './types'

import { SiteButton } from './SiteButton'
import { BrowserFrame } from './BrowserFrame'
import { PlatformScene } from './PlatformScenes'

type Props = {
  trustRating: TrustRating
  clientLogos: string[]
  clientsLine: string
  onStart?: () => void
  /** Scrolls to the earnings calculator */
  onSeeEarnings?: () => void
}

// Soft yellow glows on white: strongest top right and bottom left, like the reference
const HERO_BG = [
  'radial-gradient(45% 55% at 100% 0%, color-mix(in srgb, var(--color-brand) 55%, transparent) 0%, transparent 70%)',
  'radial-gradient(40% 50% at 0% 85%, color-mix(in srgb, var(--color-brand) 50%, transparent) 0%, transparent 70%)',
  'radial-gradient(50% 45% at 50% 60%, color-mix(in srgb, var(--color-brand-light) 45%, transparent) 0%, transparent 75%)',
  'white',
].join(', ')

export function HeroSoft({ trustRating, clientLogos, clientsLine, onStart, onSeeEarnings }: Props) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16" style={{ background: HERO_BG }}>
      <style>{`@keyframes pm-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
@media (prefers-reduced-motion: reduce) { .pm-anim { animation: none !important } }`}</style>

      <div className="mx-auto w-full max-w-6xl px-4 pt-20 text-center sm:px-8 sm:pt-28">
        <h1 className="mx-auto max-w-4xl font-display text-[42px] font-semibold leading-[1.08] tracking-tight text-gray-900 sm:text-[64px]">
          Build your own recruitment agency.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-700">
          We bring the clients and the leads, run the platform and payroll, and carry the financial risk. You build the agency.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SiteButton size="lg" onClick={onStart} className="w-full sm:w-auto">Start Your Agency</SiteButton>
          <SiteButton size="lg" variant="secondary" onClick={onSeeEarnings} className="w-full sm:w-auto">See Earnings</SiteButton>
        </div>
        <TrustpilotBadge rating={trustRating} className="mt-6" />
      </div>

      {/* product image */}
      <div className="mx-auto mt-14 w-full max-w-6xl px-4 sm:mt-20 sm:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white/70 p-1.5 shadow-xl sm:p-2">
          <BrowserFrame src="" url="app.powermatch.io/companies" tabs={['Companies']}><PlatformScene tab="sales" speed={1.5} eager /></BrowserFrame>
        </div>
      </div>

      {/* client band, same as version A */}
      <div className="mt-16 sm:mt-24"><ClientBand trustRating={trustRating} clientLogos={clientLogos} /></div>
    </section>
  )
}
