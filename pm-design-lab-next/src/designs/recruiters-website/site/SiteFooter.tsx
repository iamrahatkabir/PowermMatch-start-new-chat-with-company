// Site footer (all versions), copied from the owner's PowerMatch footer: four link columns, a rule, logo + contact +
// address, a rule, copyright + social buttons. Links are placeholders for now (owner, 15.12.2026: they don't have to work).
import { FRAME_WIDTH } from './frame'
import type { ReactNode } from 'react'
import type { ContactInfo, SitePage } from './types'

/** Footer links that open a page of the site; the rest are placeholders */
const PAGE_OF: Partial<Record<string, SitePage>> = { 'How It Works': 'how-it-works', About: 'about', Contact: 'contact' }

const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'Product', links: ['How It Works', 'Pricing'] },
  { title: 'Company', links: ['About', 'Contact'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms and Conditions', 'Data Ethics Policy'] },
  { title: 'Candidates', links: ['Create CV', 'Find work'] },
]

/** Brand marks (Lucide has none), 16 px, drawn in currentColor */
const SOCIAL: { label: string; icon: ReactNode }[] = [
  {
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
        <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.2 7.3V18h2.6v-7.7H6.2Zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm3.4 4V18h2.6v-4.1c0-1.1.3-2 1.5-2s1.4 1 1.4 2.1v4h2.6v-4.6c0-2.3-.6-3.4-2.9-3.4-1.2 0-2 .6-2.5 1.3v-1h-2.7Z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
        <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4.6v-6.6h2.2l.4-2.6h-2.6V10c0-.8.3-1.3 1.4-1.3H18V6.4c-.3 0-1.1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v2.1h-2.2v2.6h2.2V21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      </svg>
    ),
  },
]

export function SiteFooter({ contact, onNavigate }: { contact: ContactInfo; onNavigate?: (page: SitePage) => void }) {
  return (
    <footer className="px-4 pb-4 pt-20 sm:px-0 sm:pb-6">
      <div className={`${FRAME_WIDTH} rounded-3xl bg-gray-50 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-28`}>
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-gray-900">{c.title}</p>
                <ul className="mt-6 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}><a href="#" onClick={(e) => { e.preventDefault(); const p = PAGE_OF[l]; if (p) onNavigate?.(p) }} className="text-base text-gray-600 hover:text-gray-900">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-14 flex flex-col gap-8 border-t border-gray-200 pt-8 sm:mt-16 lg:flex-row lg:items-start lg:justify-between">
            <img src="/brand/logo-mark.svg" alt="PowerMatch" className="h-7 w-auto self-start" />
            <div className="flex flex-col gap-6 text-sm text-gray-900 sm:flex-row sm:gap-16 lg:text-right">
              <div className="space-y-2">
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="block hover:text-gray-600">{contact.phone}</a>
                <a href={`mailto:${contact.email}`} className="block hover:text-gray-600">{contact.email}</a>
              </div>
              <address className="space-y-2 not-italic">
                {contact.addressLines.map((line) => <p key={line}>{line}</p>)}
              </address>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600">© 2027 PowerMatch · PowerMatch ApS (CVR: 44392135)</p>
            <div className="flex gap-2">
              {SOCIAL.map((s) => (
                <a key={s.label} href="#" onClick={(e) => e.preventDefault()} aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50">{s.icon}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
