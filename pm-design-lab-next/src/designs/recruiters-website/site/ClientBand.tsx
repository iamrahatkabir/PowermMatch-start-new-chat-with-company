// Client band under the hero (all versions): Trustpilot score + moving client logos on the frame lines (Mixpanel style).
// Needs the pm-marquee keyframes, which each hero defines.
import { Building2 } from 'lucide-react'
import { TrustpilotStar } from './TrustpilotBadge'
import { FRAME_WIDTH } from './frame'
import type { TrustRating } from './types'

export function ClientBand({ trustRating, clientLogos }: { trustRating: TrustRating; clientLogos: string[] }) {
  return (
  <div className="relative border-y border-gray-200 bg-white">
    <div className={`${FRAME_WIDTH} flex flex-col border-gray-200 sm:flex-row sm:border-x`}>
      <a href={trustRating.url} target="_blank" rel="noopener noreferrer"
        className="flex shrink-0 items-center gap-3 border-b border-gray-200 px-4 py-6 hover:bg-gray-25 sm:border-b-0 sm:border-r sm:px-6 lg:px-8 lg:py-8">
        <TrustpilotStar size={32} />
        <span className="whitespace-nowrap text-base font-semibold text-gray-900 lg:text-lg">{trustRating.score} / 5 score with {trustRating.reviews} reviews</span>
      </a>
      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] lg:py-8">
        <ul className="pm-anim flex w-max items-center gap-14 pl-10" style={{ animation: 'pm-marquee 40s linear infinite' }}>
          {[...clientLogos, ...clientLogos].map((name, i) => (
            <li key={i} aria-hidden={i >= clientLogos.length} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-xl font-semibold text-gray-400 sm:text-2xl">
              <Building2 size={22} className="shrink-0" />{name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
  )
}
