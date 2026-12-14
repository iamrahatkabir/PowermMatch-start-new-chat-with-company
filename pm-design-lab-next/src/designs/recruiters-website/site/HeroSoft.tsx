'use client'
// powermatch.io hero, version B: mostly white with soft brand-yellow glows, centered message,
// and a client logo strip framed by thin guide lines with dot corners.
import { TrustpilotBadge } from './TrustpilotBadge'
import type { TrustRating } from './types'
import { ArrowRight, Building2, Calculator } from 'lucide-react'
import { PmButton } from '@/ds'
import { BrowserFrame } from './BrowserFrame'

type Props = {
  trustRating: TrustRating
  /** Product screenshot between the text and the logo strip */
  imageSrc?: string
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

export function HeroSoft({ trustRating, imageSrc, clientLogos, clientsLine, onStart, onSeeEarnings }: Props) {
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
          <PmButton size="lg" onClick={onStart} className="w-full sm:w-auto">Start Your Agency <ArrowRight size={18} /></PmButton>
          <PmButton size="lg" variant="secondary" onClick={onSeeEarnings} className="w-full sm:w-auto"><Calculator size={18} /> See What You Can Earn</PmButton>
        </div>
        <TrustpilotBadge rating={trustRating} className="mt-6" />
      </div>

      {/* product image */}
      {imageSrc && (
        <div className="mx-auto mt-14 w-full max-w-6xl px-4 sm:mt-20 sm:px-8">
          <div className="rounded-2xl border border-gray-200 bg-white/70 p-1.5 shadow-xl sm:p-2">
            <BrowserFrame src={imageSrc} />
          </div>
        </div>
      )}

      {/* framed logo strip */}
      <div className="relative mx-auto mt-16 w-full max-w-6xl px-4 pb-20 sm:mt-24 sm:px-8 sm:pb-28">
        <div className="relative">
          {/* vertical guide lines + horizontal rules with dot corners */}
          <span aria-hidden className="absolute -top-24 bottom-[-40px] left-0 hidden w-px bg-linear-to-b from-transparent via-gray-300 to-transparent sm:block" />
          <span aria-hidden className="absolute -top-24 bottom-[-40px] right-0 hidden w-px bg-linear-to-b from-transparent via-gray-300 to-transparent sm:block" />
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gray-300 to-transparent" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gray-300 to-transparent" />
          {[['top-0', 'left-0'], ['top-0', 'right-0'], ['bottom-0', 'left-0'], ['bottom-0', 'right-0']].map(([y, x]) => (
            <span key={y + x} aria-hidden className={`absolute ${y} ${x} hidden size-1.5 -translate-y-1/2 rounded-full bg-gray-900 sm:block ${x === 'left-0' ? '-translate-x-1/2' : 'translate-x-1/2'} ${y === 'bottom-0' ? 'translate-y-1/2' : ''}`} />
          ))}

          <div className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:gap-10 sm:px-10 sm:py-12">
            <p className="shrink-0 text-sm text-gray-700 sm:max-w-48">{clientsLine}</p>
            <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
              <ul className="pm-anim flex w-max gap-12" style={{ animation: 'pm-marquee 40s linear infinite' }}>
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <li key={i} aria-hidden={i >= clientLogos.length} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xl font-semibold text-gray-900 sm:text-2xl">
                    <Building2 size={22} className="shrink-0" />{name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
