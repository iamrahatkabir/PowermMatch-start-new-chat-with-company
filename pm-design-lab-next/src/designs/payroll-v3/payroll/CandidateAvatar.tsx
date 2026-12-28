import type { PayrollRow } from './types'

// Avatar colours from the Figma design (success, orange, cyan, rosé)
const TONES = [['#ecfdf3', '#47cd89'], ['#fff4ed', '#ff692e'], ['#ecfdff', '#22ccee'], ['#fff1f3', '#fd6f8e']]

export function CandidateAvatar({ candidate }: { candidate: PayrollRow['candidate'] }) {
  const { id, name, photo, photoBackground } = candidate
  const [background, color] = TONES[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length]
  const words = name.split(/\s+/).filter(Boolean)
  return (
    <span
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-medium after:absolute after:inset-0 after:rounded-full after:border-[0.75px] after:border-black/8"
      style={{ background: photo ? photoBackground : background, color }}
    >
      {photo
        ? <img src={photo} alt="" className="size-full object-cover" />
        : `${words[0]?.[0] ?? '?'}${words.length > 1 ? words[words.length - 1][0] : ''}`.toUpperCase()}
    </span>
  )
}
