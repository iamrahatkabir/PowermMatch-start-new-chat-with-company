'use client'
import { useState } from 'react'
import type { CandidateRow } from './types'

// Same avatar colours as Employees, Payroll v3, Invoice v2 and Contracts v3
const TONES = [['#ecfdf3', '#47cd89'], ['#fff4ed', '#ff692e'], ['#ecfdff', '#22ccee'], ['#fdf2fa', '#f670c7'], ['#f4f3ff', '#9b8afb']]

/** Photo, or initials when there is none or it cannot be loaded */
export function CandidateAvatar({ candidate }: { candidate: Pick<CandidateRow, 'id' | 'name' | 'photo'> }) {
  const { id, name = '', photo } = candidate
  const [failed, setFailed] = useState<string>()
  const [background, color] = TONES[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length]
  const words = name.split(/\s+/).filter(Boolean)
  return (
    <span
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-medium after:absolute after:inset-0 after:rounded-full after:border-[0.75px] after:border-black/8"
      style={{ background, color }}
    >
      {photo && photo !== failed
        ? <img src={photo} alt="" className="size-full object-cover" onError={() => setFailed(photo)} />
        : `${words[0]?.[0] ?? '?'}${words.length > 1 ? words[words.length - 1][0] : ''}`.toUpperCase()}
    </span>
  )
}
