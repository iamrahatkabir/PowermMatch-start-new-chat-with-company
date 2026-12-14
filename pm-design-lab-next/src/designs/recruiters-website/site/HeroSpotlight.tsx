'use client'
// powermatch.io hero, version C (owner's third reference): light brand-yellow glow on white, two-line centered
// headline with a gradient at the end of the first line, reference-style buttons, a full-width product image,
// and a "trusted by" logo strip.
import { TrustpilotBadge } from './TrustpilotBadge'
import type { TrustRating } from './types'
import { Building2, Calculator } from 'lucide-react'
import { SiteButton } from './SiteButton'
import { BrowserFrame } from './BrowserFrame'

type Props = {
  trustRating: TrustRating
  /** Product screenshot; a dummy image shows until there is one */
  imageSrc?: string
  clientLogos: string[]
  clientsLine: string
  onStart?: () => void
  /** Scrolls to the earnings calculator */
  onSeeEarnings?: () => void
}

const DUMMY_IMAGE = '/recruiters-website/hero-placeholder.svg'

// Soft brand-yellow glow behind the headline, fading to white
const HERO_BG = [
  'radial-gradient(55% 45% at 50% 28%, color-mix(in srgb, var(--color-brand-light) 60%, transparent) 0%, transparent 75%)',
  'radial-gradient(35% 30% at 15% 10%, color-mix(in srgb, var(--color-brand-bg) 90%, transparent) 0%, transparent 70%)',
  'linear-gradient(180deg, var(--color-gray-25) 0%, white 70%)',
].join(', ')

// Dark text that turns gold toward the end of the line (the reference's blue "apps.")
const HEADLINE_GRADIENT = {
  backgroundImage: 'linear-gradient(90deg, var(--color-gray-900) 0%, var(--color-gray-900) 52%, var(--color-brand-text) 78%, color-mix(in srgb, var(--color-brand-deep) 75%, var(--color-brand-text)) 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
} as const

export function HeroSpotlight({ trustRating, imageSrc, clientLogos, clientsLine, onStart, onSeeEarnings }: Props) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16" style={{ background: HERO_BG }}>
      <style>{`@keyframes pm-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
@media (prefers-reduced-motion: reduce) { .pm-anim { animation: none !important } }`}</style>

      <div className="mx-auto w-full max-w-6xl px-4 pt-16 text-center sm:px-8 sm:pt-24">
        <h1 className="mx-auto font-display text-[40px] font-semibold leading-[1.1] tracking-tight text-gray-900 sm:text-[52px] lg:text-[60px]">
          <span className="inline-block pb-1 xl:whitespace-nowrap" style={HEADLINE_GRADIENT}>Build your own recruitment agency.</span>
          <br />
          We handle the rest.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-700">
          We bring the clients and the leads, run the platform and payroll, and carry the financial risk. You build the agency.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <SiteButton size="lg" onClick={onStart} className="w-full sm:w-auto">Start Your Agency</SiteButton>
          <SiteButton size="lg" variant="secondary" onClick={onSeeEarnings} className="w-full sm:w-auto"><Calculator size={18} /> See What You Can Earn</SiteButton>
        </div>
        <TrustpilotBadge rating={trustRating} className="mt-6" />
      </div>

      {/* product image */}
      <div className="mx-auto mt-14 w-full max-w-6xl px-4 sm:mt-20 sm:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white/70 p-1.5 shadow-sm sm:p-2">
          <BrowserFrame src={imageSrc ?? DUMMY_IMAGE} />
        </div>
      </div>

      {/* trusted by */}
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
        <p className="text-center text-sm text-gray-500">{clientsLine}</p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <ul className="pm-anim flex w-max gap-14" style={{ animation: 'pm-marquee 45s linear infinite' }}>
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <li key={i} aria-hidden={i >= clientLogos.length} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xl font-semibold text-gray-400 sm:text-2xl">
                <Building2 size={24} className="shrink-0" />{name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
