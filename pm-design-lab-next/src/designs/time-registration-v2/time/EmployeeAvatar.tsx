import type { TimeRow } from './types'

// Avatar colours from the owner's screenshot (teal, pink, fuchsia, violet, gray, orange)
const TONES = [['#f0fdf9', '#2ed3b7'], ['#fdf2fa', '#f670c7'], ['#fdf4ff', '#e478fa'], ['#f5f3ff', '#a48afb'], ['#f9fafb', '#667085'], ['#fff4ed', '#ff692e']]

export function EmployeeAvatar({ employee }: { employee: TimeRow['employee'] }) {
  const { id, name, photo, photoBackground } = employee
  const [background, color] = TONES[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length]
  const words = name.split(/\s+/).filter(Boolean)
  return (
    <span
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-semibold after:absolute after:inset-0 after:rounded-full after:border-[0.75px] after:border-black/8"
      style={{ background: photo ? photoBackground : background, color }}
    >
      {photo
        ? <img src={photo} alt="" className="size-full object-cover" />
        : `${words[0]?.[0] ?? '?'}${words.length > 1 ? words[words.length - 1][0] : ''}`.toUpperCase()}
    </span>
  )
}
