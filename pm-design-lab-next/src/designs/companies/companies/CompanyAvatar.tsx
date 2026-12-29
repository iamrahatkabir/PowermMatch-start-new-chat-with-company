'use client'
import { useState } from 'react'
import type { CompanyRow } from './types'

// Same avatar colours as Employees, Payroll v3, Invoice v2 and Contracts v3
const TONES = [['#ecfdf3', '#47cd89'], ['#fff4ed', '#ff692e'], ['#ecfdff', '#22ccee'], ['#fdf2fa', '#f670c7'], ['#f4f3ff', '#9b8afb']]

/** Logo, or initials when there is none or it cannot be loaded */
export function CompanyAvatar({ company }: { company: Pick<CompanyRow, 'id' | 'name' | 'logo'> }) {
  const { id, name, logo } = company
  const [failed, setFailed] = useState<string>()
  const [background, color] = TONES[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length]
  // Only words that start with a letter or number, so "Bøgh & Søn" is BS
  const initials = name.split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  const showLogo = !!logo && logo !== failed
  return (
    <span
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-medium after:absolute after:inset-0 after:rounded-full after:border-[0.75px] after:border-black/8"
      style={showLogo ? undefined : { background, color }}
    >
      {showLogo ? <img src={logo} alt="" className="size-full object-cover" onError={() => setFailed(logo)} /> : initials || '?'}
    </span>
  )
}
