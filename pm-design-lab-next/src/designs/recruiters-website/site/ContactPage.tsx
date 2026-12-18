// Contact page (all versions): how recruiters reach PowerMatch. Only the facts on powermatch.io/contact: email, phone,
// office address and reply time. Same look as the home hero (yellow-to-white gradient, Onest display headline).
// The Final CTA under it comes from RecruitersSite, like on the home page.
import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import type { ContactInfo } from './types'
import { HERO_BG } from './Hero'
import { SITE_CONTAINER } from './frame'

type Props = { contact: ContactInfo }

export function ContactPage({ contact }: Props) {
  const cards: { icon: LucideIcon; label: string; value: string[]; href?: string; action?: string }[] = [
    { icon: Mail, label: 'Email', value: [contact.email], href: `mailto:${contact.email}`, action: 'Send an email' },
    { icon: Phone, label: 'Phone', value: [contact.phone], href: `tel:${contact.phone.replace(/\s/g, '')}`, action: 'Call us' },
    { icon: MapPin, label: 'Office', value: contact.addressLines },
  ]
  return (
    <section className="relative -mt-16 pt-16" style={{ background: HERO_BG }}>
      <style>{`@keyframes pmc-in { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) { .pmc-in { animation: none !important } }`}</style>
      <div className={`${SITE_CONTAINER} pb-20 pt-16 text-center sm:pt-24`}>
        <h1 className="pmc-in mx-auto max-w-3xl font-display text-[44px] font-semibold leading-[1.05] tracking-tight text-gray-900 sm:text-[64px]" style={{ animation: 'pmc-in .6s ease-out both' }}>
          How can we help you?
        </h1>
        <p className="pmc-in mx-auto mt-6 max-w-xl text-lg text-gray-700 sm:text-xl" style={{ animation: 'pmc-in .6s ease-out .08s both' }}>
          Questions about starting your own agency? Call or email us. {contact.replyTime}.
        </p>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 text-left sm:mt-16 md:grid-cols-3">
          {cards.map((c, i) => {
            const body = (
              <>
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-bg text-gray-900"><c.icon size={22} /></span>
                <p className="mt-8 text-sm text-gray-500">{c.label}</p>
                <p className="mt-1 break-words text-lg font-semibold text-gray-900">
                  {c.value.map((line) => <span key={line} className="block">{line}</span>)}
                </p>
                {c.action && <p className="mt-4 text-sm font-semibold text-gray-900 underline decoration-brand-dark decoration-2 underline-offset-4">{c.action}</p>}
              </>
            )
            return (
              <li key={c.label} className="pmc-in" style={{ animation: `pmc-in .6s ease-out ${0.16 + i * 0.08}s both` }}>
                {c.href
                  ? <a href={c.href} className="block h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-colors hover:bg-gray-25 sm:p-8">{body}</a>
                  : <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">{body}</div>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
