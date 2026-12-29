import { cx } from '@/lib/cx'
import type { AvatarTone, ContractParty } from './types'

// Avatar colours from the Figma design
const TONES: Record<AvatarTone, [string, string]> = {
  gray: ['#f9fafb', '#414855'],
  green: ['#ecfdf3', '#47cd89'],
  orange: ['#fff4ed', '#ff692e'],
  purple: ['#f4f3ff', '#9b8afb'],
  pink: ['#fdf2fa', '#f670c7'],
  rose: ['#fff1f3', '#fd6f8e'],
}
const KEYS = Object.keys(TONES) as AvatarTone[]

/** Photo, logo or initials. Red ring = no PIN created yet. */
export function PartyAvatar({ party }: { party: ContractParty }) {
  const tone = party.tone ?? KEYS[[...party.id].reduce((n, c) => n + c.charCodeAt(0), 0) % KEYS.length]
  const [background, color] = TONES[tone]
  const initials = party.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return (
    <span
      title={party.hasPin ? undefined : 'No PIN created yet'}
      className={cx('relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-medium after:absolute after:inset-0 after:rounded-full', party.hasPin ? 'after:border-[0.75px] after:border-black/8' : 'after:border-2 after:border-error-500')}
      style={{ background, color }}
    >
      {party.photo ? <img src={party.photo} alt="" className="size-full object-cover" /> : initials || '?'}
    </span>
  )
}
