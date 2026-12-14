// Trustpilot rating under the hero buttons (every hero version). Links to PowerMatch's Trustpilot page.
import type { TrustRating } from './types'

type Props = {
  rating: TrustRating
  className?: string
}

/** Trustpilot's green star mark */
export function TrustpilotStar({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path fill="#00B67A" d="M12 1.5l2.6 8h8.4l-6.8 4.9 2.6 8-6.8-4.9-6.8 4.9 2.6-8L1 9.5h8.4z" />
      <path fill="#005128" d="M18.2 16.3l-.6-1.8-5.6 4z" />
    </svg>
  )
}

export function TrustpilotBadge({ rating, className }: Props) {
  return (
    <a
      href={rating.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm text-gray-700 ${className ?? ''}`}
    >
      <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-gray-900">
        <TrustpilotStar /> Trustpilot
      </span>
      <img src="/recruiters-website/trustpilot-stars-4.5.svg" alt={`Rated ${rating.score} out of 5`} width={110} height={21} className="h-[21px] w-auto shrink-0" />
      <span className="whitespace-nowrap">
        <span className="font-semibold text-gray-900">{rating.score}</span> from <span className="font-semibold text-gray-900 underline-offset-2 group-hover:underline">{rating.reviews} reviews</span>
      </span>
    </a>
  )
}
