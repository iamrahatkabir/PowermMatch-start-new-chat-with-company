import type { InvoiceCompany } from './types'

// Avatar colours from the Figma design (success, orange, pink)
const TONES = [['#ecfdf3', '#47cd89'], ['#fff4ed', '#ff692e'], ['#fdf2fa', '#f670c7']]

export function CompanyAvatar({ company }: { company: InvoiceCompany }) {
  const [background, color] = TONES[[...company.id].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length]
  const initials = company.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return (
    <span
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-medium after:absolute after:inset-0 after:rounded-full after:border-[0.75px] after:border-black/8"
      style={company.logo ? undefined : { background, color }}
    >
      {company.logo ? <img src={company.logo} alt="" className="size-full object-cover" /> : initials || '?'}
    </span>
  )
}
