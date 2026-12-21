'use client'
// How It Works page (all versions): the detailed version of the home page's "How your agency makes money" bento.
// 1. hero, 2. where the money goes (company → PowerMatch → you, animated), 3. the six points one by one with their
// animated scenes (from BusinessModelMotion.tsx), 4. who does what. The Final CTA comes from RecruitersSite.
// Only facts already on the site (share %, monthly payout, no cold calling, PowerMatch employs and carries the risk); no platform fee.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { RecruitersSiteContent } from './types'
import type { JourneyLayout } from './JourneyShowcase'
import { HERO_BG } from './Hero'
import { SITE_CONTAINER } from './frame'
import { SiteButton } from './SiteButton'
import { BG } from './bentoCard'
import { MoneyFlow, type MoneyFlowLook } from './MoneyFlow'
import { WhoDoesWhat, type WhoLook } from './WhoDoesWhat'
import { GrowthScene, HourlyScene, KEYFRAMES, LeadsScene, PayoutScene, RiskScene, ShareScene } from './BusinessModelMotion'

type Props = {
  content: RecruitersSiteContent
  onStart: () => void
  /** Unused since the journey section was removed from this page (18.12.2026); kept so callers don't break */
  journeyLayout?: JourneyLayout
  /** Look of the money journey under the hero (MoneyFlow.tsx MONEY_FLOW_LOOKS) */
  moneyFlowLook?: MoneyFlowLook
  /** Look of the Who does what section (WhoDoesWhat.tsx WHO_LOOKS) */
  whoLook?: WhoLook
}

const STYLES = `${KEYFRAMES}
@keyframes hiw-in { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }
.hiw-reveal { opacity: 0 }
.hiw-reveal[data-on='true'] { animation: hiw-in .7s cubic-bezier(.2,.7,.2,1) both }
@media (prefers-reduced-motion: reduce) { .hiw-reveal { opacity: 1 } .hiw-reveal[data-on='true'] { animation: none !important } }`

/** Fades its content up the first time it scrolls into view */
/** Fades its children up when they scroll into view (also used by AboutPage) */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} data-on={on} className={cx('hiw-reveal', className)} style={{ animationDelay: `${delay}s` }}>{children}</div>
}

export function HowItWorksPage({ content, onStart, moneyFlowLook = 'simple', whoLook = 'table' }: Props) {
  const { model, workers, jobs } = content
  const share = `${model.shareMin}–${model.shareMax}%`

  /** The six points, in the order the money moves */
  const points: { title: string; text: string; bullets: string[]; bg: keyof typeof BG; scene: ReactNode }[] = [
    {
      title: 'Leads come to you',
      text: 'We find companies that need workers and bring them to you. You don’t cold call. You follow up and close the deal.',
      bullets: ['PowerMatch finds the clients', 'No cold calling', 'You follow up and close the deals'],
      bg: 'leads', scene: <LeadsScene jobs={jobs} />,
    },
    {
      title: 'Clients pay per hour',
      text: 'Companies pay for every hour your workers work. We send the invoices and handle the client contracts.',
      bullets: ['Paid for every hour worked', 'We send the invoices', 'Client contracts and credit checks'],
      bg: 'hourly', scene: <HourlyScene />,
    },
    {
      title: 'We carry the risk',
      text: 'PowerMatch employs and pays the workers and carries the financial risk, so you can focus on clients and workers.',
      bullets: ['We employ and pay the workers', 'Contracts, insurance and payroll', 'We carry the financial risk'],
      bg: 'risk', scene: <RiskScene />,
    },
    {
      title: `Keep ${share} of every hour`,
      text: 'Every hour your workers work earns your agency a share of the hourly fee. The share depends on the industry.',
      bullets: ['Earned on every hour worked', 'Your share depends on the industry', 'See it in Commissions and Reports'],
      bg: 'share', scene: <ShareScene model={model} workers={workers} />,
    },
    {
      title: 'Paid out monthly',
      text: 'Your commission lands every month. Follow your earnings in Commissions and Reports on the platform.',
      bullets: ['Commission every month', 'Earnings in Commissions and Reports'],
      bg: 'monthly', scene: <PayoutScene />,
    },
    {
      title: 'Income that builds month by month',
      text: 'You are not paid once per hire. Every worker you place keeps earning for your agency, so your monthly income grows as you place more.',
      bullets: ['Not paid once per hire', 'Every placed worker keeps earning', 'More placements, more monthly income'],
      bg: 'growth', scene: <GrowthScene />,
    },
  ]

  return (
    <>
      <style>{STYLES}</style>

      {/* 1. hero */}
      <section className="relative -mt-16 pt-16" style={{ background: HERO_BG }}>
        <div className={`${SITE_CONTAINER} pb-20 pt-16 text-center sm:pt-24`}>
          <Reveal>
            <h1 className="mx-auto max-w-3xl font-display text-[44px] font-semibold leading-[1.05] tracking-tight text-gray-900 sm:text-[64px] lg:text-[72px]">How your agency makes money</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-700 sm:text-xl">
              Companies pay PowerMatch for every hour a worker works. You keep {share} of that fee, paid out monthly. We handle the rest.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-9 flex justify-center">
            <SiteButton size="lg" onClick={onStart} className="w-full sm:w-auto">Start Your Agency</SiteButton>
          </Reveal>

          {/* 2. where the money goes */}
          <Reveal delay={0.24} className="mx-auto mt-16 max-w-5xl sm:mt-20">
            <MoneyFlow model={model} worker={workers[0]} look={moneyFlowLook} workersOnSite={content.workersOnSite} client={content.flowClient} />
          </Reveal>
        </div>
      </section>

      {/* 3. the six points */}
      <section className="bg-white py-20">
        <div className={SITE_CONTAINER}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">Step by step</h2>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">From the first lead to income that grows every month.</p>
          </div>
          <ol className="mt-14 space-y-6 sm:mt-16 lg:space-y-8">
            {points.map((p, i) => (
              <li key={p.title}>
                <Reveal className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-gray-200 p-6 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
                  <div className={cx('min-w-0', i % 2 === 1 && 'lg:order-2')}>
                    <span className="inline-flex h-8 items-center rounded-full bg-brand px-3 text-sm font-semibold tabular-nums text-gray-900">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-gray-900 sm:text-3xl">{p.title}</h3>
                    <p className="mt-3 text-base text-gray-600 sm:text-lg">{p.text}</p>
                    <ul className="mt-6 space-y-3">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-base text-gray-700">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-bg"><Check size={12} strokeWidth={3} className="text-gray-900" /></span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={BG[p.bg]} className="flex min-h-[320px] min-w-0 items-center overflow-hidden rounded-2xl border border-gray-200 p-6 sm:min-h-[380px] sm:p-8">
                    <div className="w-full">{p.scene}</div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. who does what */}
      <section className="bg-white py-20">
        <div className={SITE_CONTAINER}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">Who does what</h2>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">You build the agency. We run everything behind it.</p>
          </div>
          <Reveal className="mt-14 sm:mt-16">
            <WhoDoesWhat look={whoLook} />
          </Reveal>
        </div>
      </section>

      {/* the journey section ("From first application to your own agency") was removed from this page by the owner, 18.12.2026; it stays on Home */}
    </>
  )
}
