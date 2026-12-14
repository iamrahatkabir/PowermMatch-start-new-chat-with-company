'use client'
// powermatch.io hero: light sky-to-warm brand gradient, centered message, product image in a browser frame,
// and a scrolling strip of client companies.
import { Building2 } from 'lucide-react'
import { cx } from '@/lib/cx'
import { SiteButton } from './SiteButton'

type Props = {
  /** Product screenshot; a dummy image shows until there is one */
  imageSrc?: string
  /** Companies our agency works with, shown in the scrolling strip */
  clientLogos: string[]
  /** Line next to the strip */
  clientsLine: string
  onStart?: () => void
  onHowItWorks?: () => void
}

const DUMMY_IMAGE = '/recruiters-website/hero-placeholder.svg'

// Brand gradient: brand yellow at the top fading to white
const HERO_BG = 'linear-gradient(180deg, color-mix(in srgb, var(--color-brand) 45%, white) 0%, color-mix(in srgb, var(--color-brand) 25%, white) 35%, color-mix(in srgb, var(--color-brand) 10%, white) 65%, white 92%)'



export function Hero({ imageSrc, clientLogos, clientsLine, onStart, onHowItWorks }: Props) {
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
          <SiteButton size="lg" variant="secondary" onClick={onHowItWorks} className="w-full sm:w-auto">See How It Works</SiteButton>
        </div>
        <p className="mt-4 text-sm text-gray-600">Full-time business. No recruitment experience needed. Not everyone qualifies.</p>

        {/* product image */}
        <div className="relative mx-auto mt-14 max-w-5xl sm:mt-20">
          <div className="overflow-hidden rounded-2xl border border-white bg-white/60 p-1.5 shadow-xl sm:p-2">
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              {/* browser chrome */}
              <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-3 py-2 sm:px-4">
                <div className="flex shrink-0 gap-1.5"><span className="size-2.5 rounded-full bg-gray-300" /><span className="size-2.5 rounded-full bg-gray-300" /><span className="size-2.5 rounded-full bg-gray-300" /></div>
                <div className="hidden items-center gap-1 sm:flex">
                  {['Dashboard', 'Jobs', 'Payroll'].map((t, i) => (
                    <span key={t} className={cx('whitespace-nowrap rounded-md px-3 py-1 text-xs', i === 0 ? 'border border-gray-200 bg-white font-medium text-gray-900' : 'text-gray-500')}>{t}</span>
                  ))}
                </div>
                <div className="min-w-0 flex-1 truncate rounded-md border border-gray-200 bg-white px-3 py-1 text-left text-xs text-gray-500">app.powermatch.io/dashboard</div>
              </div>
              <img src={imageSrc ?? DUMMY_IMAGE} alt="The PowerMatch platform" width={2000} height={1239} className="block h-auto w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* client strip */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-16 pt-10 sm:flex-row sm:items-center sm:gap-10 sm:px-8">
        <p className="shrink-0 text-sm text-gray-600 sm:max-w-56">{clientsLine}</p>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="pm-anim flex w-max gap-12" style={{ animation: 'pm-marquee 40s linear infinite' }}>
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <li key={i} aria-hidden={i >= clientLogos.length} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xl font-semibold text-gray-400 sm:text-2xl">
                <Building2 size={22} className="shrink-0" />{name}
              </li>
            ))}
          </ul>
        </div>
      </div>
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
