'use client'
// powermatch.io website (all versions; only the hero differs): the external recruiter platform landing page.
// Data in through `content`; every "Start Your Agency" button calls `onStartAgency` (the qualification form is built later on the platform).
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PmButton } from '@/ds'
import type { RecruitersSiteContent } from './types'
import type { CtaLook, LogoTileStyle } from './FinalCtaShowcase'
import type { ButtonFx } from './CtaButtonFx'
import { SiteFooter } from './SiteFooter'
import { onest, SITE_FONT_STYLE } from './siteFont'
import { FaqSection, FinalCta, FounderSection, Proof, PlatformTabs } from './sections'
import { PlatformTour } from './PlatformTour'
import { FRAME_WIDTH } from './frame'
import { scrollToId, scrollToY, useSmoothScroll } from './smoothScroll'
import { Hero } from './Hero'
import { HeroSoft } from './HeroSoft'
import { HeroSpotlight } from './HeroSpotlight'
import { SiteButton } from './SiteButton'
import { CalculatorBrand } from './CalculatorBrand'
import { JourneyShowcase, type JourneyLayout } from './JourneyShowcase'
import { BusinessModelMotion } from './BusinessModelMotion'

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
  /** gradient = version A (yellow to white, product image), soft = version B (white with soft yellow glows),
   *  spotlight = version C (yellow glow, gradient headline, full-width product image, reference-style buttons) */
  heroStyle?: 'gradient' | 'soft' | 'spotlight'
  /** Platform section: 'scroll' (default, all versions) pins and switches tabs on scroll, 'tabs' = older click tabs */
  platformStyle?: 'scroll' | 'tabs'
  /** Final CTA card gradient (FinalCtaShowcase.tsx CTA_LOOKS). Dusk is the owner's pick (15.12.2026); the others are kept in code, unused */
  ctaLook?: CtaLook
  /** Noise grain over the Final CTA gradient */
  ctaNoise?: boolean
  /** Effect on the Final CTA Start button (CtaButtonFx.tsx BUTTON_FX). Beam is the owner's pick (15.12.2026); the others are kept in code, unused */
  ctaButtonFx?: ButtonFx
  /** Logo tile above the Final CTA headline (FinalCtaShowcase.tsx LOGO_TILES). Dark is the owner's pick; the others are kept in code, unused */
  ctaLogoTile?: LogoTileStyle
  /** Journey section layout (JourneyShowcase.tsx JOURNEY_LAYOUTS). Story (motion right) is the owner's pick (16.12.2026); the others are kept in code, unused */
  journeyLayout?: JourneyLayout
  /** onest = the site font (default, owner 16.12.2026) · inter = the lab's Inter body + Poppins headings, for comparing */
  font?: 'onest' | 'inter'
}

const NAV = [
  { id: 'platform', label: 'Platform' },
  { id: 'model', label: 'How It Works' },
  { id: 'calculator', label: 'Earnings' },
  { id: 'journey', label: 'Journey' },
  { id: 'faq', label: 'FAQ' },
]


export function RecruitersSite({ content, onStartAgency, onLogin, founderPhotoSrc, founderVideoSrc, heroStyle = 'gradient', platformStyle = 'scroll', ctaLook = 'dusk', ctaNoise = true, ctaButtonFx = 'beam', ctaLogoTile = 'dark', journeyLayout = 'storyRight', font = 'onest' }: Props) {
  useSmoothScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  // Header is see-through over the hero gradient, white once the page scrolls
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const go = (id: string) => { setMenuOpen(false); scrollToId(id) }
  const start = () => { setMenuOpen(false); onStartAgency?.() }
  const { model, workers, jobs } = content

  return (
    <div className={`${onest.variable} min-h-screen bg-white font-sans text-gray-900`} style={font === 'onest' ? SITE_FONT_STYLE : undefined}>
      <header className={`sticky top-0 z-30 border-b transition-colors ${scrolled || menuOpen ? 'border-gray-200 bg-white' : 'border-transparent bg-transparent'}`}>
        <div className={platformStyle === 'scroll' ? `${FRAME_WIDTH} flex h-16 items-center gap-6 px-4 sm:px-0` : 'mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-8'}>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToY(0) }} className="flex shrink-0 items-center gap-2" aria-label="powermatch.io home">
            <img src="/brand/logo-mark.svg" alt="powermatch" className="h-7 w-auto" />
          </a>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV.map((n) => (
              <button key={n.id} type="button" onClick={() => go(n.id)} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white/60 hover:text-gray-900">{n.label}</button>
            ))}
          </nav>
          <div className="ml-auto hidden items-center gap-5 lg:flex">
            <button type="button" onClick={onLogin} className="whitespace-nowrap text-sm font-semibold text-gray-900 hover:text-gray-600">Log In</button>
            <SiteButton onClick={start}>Start Your Agency</SiteButton>
          </div>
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
          ? <HeroSpotlight trustRating={content.trustRating} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />
          : heroStyle === 'soft'
          ? <HeroSoft trustRating={content.trustRating} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />
          : <Hero trustRating={content.trustRating} clientLogos={content.clientLogos} clientsLine={content.clientsLine} onStart={start} onSeeEarnings={() => go('calculator')} />}
        {platformStyle === 'scroll'
          ? <PlatformTour onStart={start} />
          : <PlatformTabs workers={workers} jobs={jobs} model={model} onStart={start} />}
        <BusinessModelMotion model={model} workers={workers} jobs={jobs} onStart={start} />
        <CalculatorBrand model={model} onStart={start} />
        <JourneyShowcase steps={content.journey} jobs={jobs} workers={workers} onStart={start} layout={journeyLayout} />
        <Proof stats={content.proofStats} headline={content.proofRevenue} markets={content.markets} onStart={start} />
        <FounderSection founder={content.founder} photoSrc={founderPhotoSrc} videoSrc={founderVideoSrc} onStart={start} />
        <FaqSection faqs={content.faqs} />
        <FinalCta onStart={start} look={ctaLook} noise={ctaNoise} buttonFx={ctaButtonFx} logoTile={ctaLogoTile} />
      </main>

      <SiteFooter />

    </div>
  )
}
