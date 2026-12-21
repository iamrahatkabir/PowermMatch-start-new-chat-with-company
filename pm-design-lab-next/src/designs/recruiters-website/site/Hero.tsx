'use client'
// powermatch.io hero: light sky-to-warm brand gradient, centered message, product image in a browser frame,
// and a scrolling strip of client companies.
import { TrustpilotBadge } from './TrustpilotBadge'
import { ClientBand } from './ClientBand'
import type { TrustRating } from './types'
import { SiteButton } from './SiteButton'
import { BrowserFrame } from './BrowserFrame'
import { PlatformScene } from './PlatformScenes'

type Props = {
  trustRating: TrustRating
  /** Companies our agency works with, shown in the scrolling strip */
  clientLogos: string[]
  /** Line next to the strip */
  clientsLine: string
  onStart?: () => void
  /** Scrolls to the earnings calculator */
  onSeeEarnings?: () => void
}

// Brand gradient: brand yellow at the top fading to white
export const HERO_BG = 'linear-gradient(180deg, color-mix(in srgb, var(--color-brand) 45%, white) 0%, color-mix(in srgb, var(--color-brand) 25%, white) 35%, color-mix(in srgb, var(--color-brand) 10%, white) 65%, white 92%)'



export function Hero({ trustRating, clientLogos, clientsLine, onStart, onSeeEarnings }: Props) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16" style={{ background: HERO_BG }}>
      <style>{`@keyframes pm-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
@media (prefers-reduced-motion: reduce) { .pm-anim { animation: none !important } }`}</style>

      <Decorations />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-16 text-center sm:px-8 sm:pt-24">

        <h1 className="mx-auto max-w-4xl font-display text-[44px] font-semibold leading-[1.05] tracking-tight text-gray-900 sm:text-[72px] lg:text-[84px]">
          Build your own recruitment agency.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-700 sm:text-xl">
          We bring the clients and the leads, run the platform and payroll, and carry the financial risk. You build the agency.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SiteButton size="lg" onClick={onStart} className="w-full sm:w-auto">Start Your Agency</SiteButton>
          <SiteButton size="lg" variant="secondary" onClick={onSeeEarnings} className="w-full sm:w-auto">See Earnings</SiteButton>
        </div>
        <TrustpilotBadge rating={trustRating} className="mt-6" />

        {/* product image */}
        <div className="relative mx-auto mb-6 mt-14 max-w-5xl sm:mb-10 sm:mt-20">
          <div className="overflow-hidden rounded-2xl border border-white bg-white/60 p-1.5 shadow-xl sm:p-2">
            <BrowserFrame src="" url="app.powermatch.io/companies" tabs={['Companies']}><PlatformScene tab="sales" speed={1.5} eager /></BrowserFrame>
          </div>
        </div>
      </div>

      <ClientBand trustRating={trustRating} clientLogos={clientLogos} />
    </section>
  )
}

/** Dotted flight lines and soft outlined shapes in the sky, like the reference */
function Decorations() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] w-full" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMin slice" fill="none">
      <path d="M-20 150 C 400 70, 900 60, 1460 120" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M-20 300 C 300 230, 700 250, 1460 190" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M-20 440 C 420 380, 1000 420, 1460 340" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      {/* soft outlined "clouds" built from circles */}
      <g stroke="white" strokeOpacity="0.85" strokeWidth="2">
        <path d="M110 330 a40 40 0 0 1 40 -40 a55 55 0 0 1 105 10 a35 35 0 0 1 45 30 z" />
        <path d="M1150 220 a32 32 0 0 1 32 -32 a45 45 0 0 1 85 8 a28 28 0 0 1 36 24 z" />
        <path d="M1240 560 a26 26 0 0 1 26 -26 a36 36 0 0 1 68 6 a22 22 0 0 1 29 20 z" strokeOpacity="0.6" />
        <path d="M40 600 a24 24 0 0 1 24 -24 a33 33 0 0 1 62 6 a20 20 0 0 1 27 18 z" strokeOpacity="0.5" />
      </g>
    </svg>
  )
}
