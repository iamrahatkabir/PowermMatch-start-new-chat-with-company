'use client'
// Final call to action (all versions): one big gradient card (yellow into orange, green or lavender: CTA_LOOKS) with the PowerMatch mark, the headline, a white
// Start button, and the hero's animated Companies screen rising out of the bottom edge (cropped by the card).
import { FRAME_WIDTH } from './frame'
import { BrowserFrame } from './BrowserFrame'
import { PlatformScene } from './PlatformScenes'
import { CtaButton, type ButtonFx } from './CtaButtonFx'

/** Card backgrounds, all starting from the brand yellow. Dusk is the owner's pick (15.12.2026); Sunrise, Lime and Yellow are kept
 *  in code only, off the toolbar, to bring back on request (toolbar: parts/CtaSwitch.tsx, not used now). */
export const CTA_LOOKS = {
  sunrise: {
    label: 'Sunrise',
    bg: [
      'radial-gradient(55% 45% at 50% 0%, color-mix(in srgb, white 60%, transparent) 0%, transparent 70%)',
      'radial-gradient(60% 70% at 0% 0%, var(--color-brand) 0%, transparent 70%)',
      'radial-gradient(60% 70% at 100% 100%, #FF9A62 0%, transparent 70%)',
      'linear-gradient(135deg, var(--color-brand) 0%, #FFD36B 40%, #FFB36B 75%, #FF9466 100%)',
    ].join(', '),
  },
  lime: {
    label: 'Lime',
    bg: [
      'radial-gradient(55% 45% at 50% 0%, color-mix(in srgb, white 60%, transparent) 0%, transparent 70%)',
      'radial-gradient(60% 70% at 100% 100%, #8EDCAE 0%, transparent 70%)',
      'linear-gradient(135deg, var(--color-brand) 0%, #E4F07A 40%, #BDEB8A 75%, #9BE1B0 100%)',
    ].join(', '),
  },
  dusk: {
    label: 'Dusk',
    bg: [
      'radial-gradient(55% 45% at 50% 0%, color-mix(in srgb, white 55%, transparent) 0%, transparent 70%)',
      'radial-gradient(60% 70% at 100% 100%, #C9B8FF 0%, transparent 70%)',
      'radial-gradient(50% 60% at 0% 100%, #FFB98A 0%, transparent 70%)',
      'linear-gradient(135deg, var(--color-brand) 0%, #FBE08A 35%, #F6C9B6 70%, #D9C8FF 100%)',
    ].join(', '),
  },
  yellow: {
    label: 'Yellow',
    bg: [
      'radial-gradient(60% 45% at 50% 0%, color-mix(in srgb, white 65%, transparent) 0%, transparent 70%)',
      'radial-gradient(45% 60% at 0% 100%, var(--color-brand-light) 0%, transparent 70%)',
      'radial-gradient(45% 60% at 100% 100%, var(--color-brand-dark) 0%, transparent 70%)',
      'linear-gradient(160deg, var(--color-brand-light) 0%, var(--color-brand) 55%, var(--color-brand-dark) 100%)',
    ].join(', '),
  },
} as const

export type CtaLook = keyof typeof CTA_LOOKS

/** Logo tile above the headline, so it doesn't read as a second white button. Dark is the owner's pick (15.12.2026); the others are kept
 *  in code only, off the toolbar (parts/LogoTileSwitch.tsx, not used now):
 *  frosted = see-through white glass with a white rim · dark = gray-900 tile, yellow mark · outline = no fill, a thin white ring · bare = the mark alone, bigger · solid = the earlier solid white tile */
export const LOGO_TILES = { frosted: 'Frosted', dark: 'Dark', outline: 'Outline', bare: 'No tile', solid: 'Solid white' } as const
export type LogoTileStyle = keyof typeof LOGO_TILES

function LogoTile({ style }: { style: LogoTileStyle }) {
  if (style === 'bare') return <img src="/brand/logo-symbol.svg" alt="PowerMatch" className="relative mx-auto h-12 w-auto drop-shadow-[0_2px_6px_rgba(255,255,255,0.7)] sm:h-14" />
  const tile = {
    frosted: 'border border-white/80 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-8px_rgba(16,24,40,0.15)] backdrop-blur-md',
    dark: 'border border-gray-800 bg-gray-900 shadow-lg',
    outline: 'border-2 border-white/90',
    solid: 'border border-white bg-white shadow-lg',
  }[style]
  return (
    <span className={`relative mx-auto flex size-16 items-center justify-center rounded-2xl sm:size-20 sm:rounded-3xl ${tile}`}>
      <img src="/brand/logo-symbol.svg" alt="PowerMatch" className="h-10 w-auto sm:h-12" />
    </span>
  )
}

/** Film-grain noise laid over the gradient: gray SVG turbulence (light and dark specks), tiled, overlay blend. */
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='3.5' intercept='-1.25'/%3E%3CfeFuncG type='linear' slope='3.5' intercept='-1.25'/%3E%3CfeFuncB type='linear' slope='3.5' intercept='-1.25'/%3E%3CfeFuncA type='linear' slope='0' intercept='1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export function FinalCta({ onStart, look = 'dusk', noise = true, buttonFx = 'beam', logoTile = 'dark' }: { onStart?: () => void; look?: CtaLook; noise?: boolean; buttonFx?: ButtonFx; logoTile?: LogoTileStyle }) {
  return (
    <section className="bg-white px-4 py-20 sm:px-0">
      <div className={`${FRAME_WIDTH} relative overflow-hidden rounded-[32px] px-4 pt-14 text-center sm:px-10 sm:pt-20`} style={{ background: CTA_LOOKS[look].bg }}>
        {noise && <div aria-hidden className="pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay" style={{ backgroundImage: NOISE }} />}
        <LogoTile style={logoTile} />
        <h2 className="relative mx-auto mt-8 max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-gray-900 sm:text-display-2 lg:text-display-1">Ready to build an agency of your own?</h2>
        <CtaButton fx={buttonFx} onClick={onStart} className="mt-8" />

        {/* the animated product, cut off by the bottom of the card */}
        <div className="relative mx-auto -mb-20 mt-12 max-w-5xl sm:-mb-40 sm:mt-16">
          <div className="rounded-2xl border border-white/80 bg-white/50 p-1.5 text-left shadow-2xl sm:p-2">
            <BrowserFrame src="" url="app.powermatch.io/companies" tabs={['Companies']}><PlatformScene tab="sales" /></BrowserFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
