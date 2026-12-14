'use client'
// powermatch.io website (version A): the external recruiter platform landing page.
// Data in through `content`; every "Start Your Agency" button calls `onStartAgency` (the qualification form is built later on the platform).
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PmButton } from '@/ds'
import type { RecruitersSiteContent } from './types'
import { BusinessModelSection, FaqSection, FinalCta, FounderSection, Journey, Proof , PlatformTabs } from './sections'
import { PlatformTour } from './PlatformTour'
import { FRAME_WIDTH } from './frame'
import { Hero } from './Hero'
import { HeroSoft } from './HeroSoft'
import { HeroSpotlight } from './HeroSpotlight'
import { SiteButton } from './SiteButton'
import { CalculatorBrand } from './CalculatorBrand'
import { JourneyScroll } from './JourneyScroll'

type Props = {
  content: RecruitersSiteContent
  /** Every "Start Your Agency" button. Later opens the qualification form on the platform */
  onStartAgency?: () => void
  /** "Log In" for existing recruiters */
  onLogin?: () => void
  /** Photo of the founder (also the video poster); a placeholder shows until there is one */
  founderPhotoSrc?: string
  /** Founder video; the "Watch Las's Story" button plays it */
  founderVideoSrc?: string
  /** Product screenshot in every hero; defaults to the platform Companies screen (owner's screenshot, 14.12.2026) */
  heroImageSrc?: string
  /** gradient = version A (yellow to white, product image), soft = version B (white with soft yellow glows, framed logo strip),
   *  spotlight = version C (yellow glow, gradient headline, full-width product image, reference-style buttons) */
  heroStyle?: 'gradient' | 'soft' | 'spotlight'
  /** Platform section: 'scroll' pins and switches tabs on scroll (version A), 'tabs' = click tabs */
  platformStyle?: 'scroll' | 'tabs'
  /** Your Journey: 'steps' = click through steps (sections.tsx Journey), 'scroll' = pinned scroll walkthrough (JourneyScroll.tsx) */
  journeyStyle?: 'steps' | 'scroll'
}

const NAV = [
  { id: 'platform', label: 'Platform' },
  { id: 'model', label: 'How It Works' },
  { id: 'calculator', label: 'Earnings' },
  { id: 'journey', label: 'Journey' },
  { id: 'faq', label: 'FAQ' },
]

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export function RecruitersSite({ content, onStartAgency, onLogin, founderPhotoSrc, founderVideoSrc, heroImageSrc = '/recruiters-website/hero-product.webp', heroStyle = 'gradient', platformStyle = 'tabs', journeyStyle = 'steps' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  // Header is see-through over the hero gradient, white once the page scrolls
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const go = (id: string) => { setMenuOpen(false); scrollTo(id) }
  const start = () => { setMenuOpen(false); onStartAgency?.() }
  const { model, workers, jobs } = content

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <header className={`sticky top-0 z-30 border-b transition-colors ${scrolled || menuOpen ? 'border-gray-200 bg-white' : 'border-transparent bg-transparent'}`}>
        <div className={platformStyle === 'scroll' ? `${FRAME_WIDTH} flex h-16 items-center gap-6 px-4 sm:px-0` : 'mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-8'}>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="flex shrink-0 items-center gap-2" aria-label="powermatch.io home">
            <img src="/brand/logo-mark.svg" alt="powermatch" className="h-7 w-auto" />
          </a>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV.map((n) => (
              <button key={n.id} type="button" onClick={() => go(n.id)} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white/60 hover:text-gray-900">{n.label}</button>
            ))}
          </nav>
          {heroStyle === 'spotlight' || heroStyle === 'gradient' ? (
            <div className="ml-auto hidden items-center gap-5 lg:flex">
              <button type="button" onClick={onLogin} className="whitespace-nowrap text-sm font-semibold text-gray-900 hover:text-gray-600">Log In</button>
              <SiteButton onClick={start}>Start Your Agency</SiteButton>
            </div>
          ) : (
            <div className="ml-auto hidden items-center gap-2 lg:flex">
              <PmButton variant="ghost" onClick={onLogin}>Log In</PmButton>
              <SiteButton onClick={start}>Start Your Agency</SiteButton>
            </div>
          )}
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((v) => !v)} className="ml-auto flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 lg:hidden">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-gray-200 bg-white px-4 pb-4 lg:hidden">
            {NAV.map((n) => (
              <button key={n.id} type="button" onClick={() => go(n.id)} className="block w-full border-b border-gray-100 py-3 text-left text-base font-medium text-gray-700">{n.label}</button>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <PmButton variant="secondary" onClick={onLogin}>Log In</PmButton>
              <SiteButton onClick={start}>Start Your Agency</SiteButton>
            </div>
          </div>
        )}
      </header>

      <main>
        {heroStyle === 'spotlight'
          ? <HeroSpotlight trustRating={content.trustRating} imageSrc={heroImageSrc} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />
          : heroStyle === 'soft'
          ? <HeroSoft trustRating={content.trustRating} imageSrc={heroImageSrc} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />
          : <Hero trustRating={content.trustRating} imageSrc={heroImageSrc} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />}
        {platformStyle === 'scroll'
          ? <PlatformTour workers={workers} jobs={jobs} conversations={content.conversations} model={model} onStart={start} />
          : <PlatformTabs workers={workers} jobs={jobs} model={model} onStart={start} />}
        <BusinessModelSection model={model} workers={workers} jobs={jobs} onStart={start} />
        <CalculatorBrand model={model} onStart={start} />
        {journeyStyle === 'scroll' ? <JourneyScroll steps={content.journey} onStart={start} /> : <Journey steps={content.journey} onStart={start} />}
        <Proof stats={content.proofStats} milestones={content.proofMilestones} markets={content.markets} onStart={start} />
        <FounderSection founder={content.founder} photoSrc={founderPhotoSrc} videoSrc={founderVideoSrc} onStart={start} />
        <FaqSection faqs={content.faqs} onStart={start} />
        <FinalCta onStart={start} />
      </main>

      <footer className="bg-marketing-deep pb-24 text-white/60 sm:pb-0">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display text-base font-semibold text-white">powermatch.io</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2"><span>Terms</span><span>Privacy Policy</span><span>Contact</span></div>
          <span>© 2026 PowerMatch ApS</span>
        </div>
      </footer>

      {/* mobile: the CTA is always one tap away */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white p-3 sm:hidden">
        <SiteButton onClick={start} className="w-full">Start Your Agency</SiteButton>
      </div>
    </div>
  )
}
