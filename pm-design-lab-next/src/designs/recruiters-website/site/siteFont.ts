// powermatch.io website font (owner, 16.12.2026): Onest for everything, body and headings (was Inter + Poppins).
// Self-hosted by next/font (downloaded once at build time, served from this app).
import { Onest } from 'next/font/google'

export const onest = Onest({ subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-onest' })

const STACK = 'var(--font-onest), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'

/** Put on the site's root element: points `font-sans` and `font-display` at Onest for everything inside it */
export const SITE_FONT_STYLE = { ['--font-sans' as string]: STACK, ['--font-display' as string]: STACK }
