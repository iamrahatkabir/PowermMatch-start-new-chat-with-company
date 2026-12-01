'use client'
// "Matching jobs for you" loading screen (Profile Completion Mobile View B, after the pop-over is closed).
// A live map of Denmark that glides from city to city, dummy job pins popping up on it,
// and a white card in the middle with a spinner and the loading text.
import { useEffect, useMemo, useRef } from 'react'
import { asset } from '../data'
import { LIVE_JOBS, MAP_ATTRIBUTION, MAP_TOUR, tileGrid, tileUrl, type LiveJob } from '../liveJobs'

type Props = {
  /** Jobs shown as pins (default: dummy Copenhagen jobs) */
  jobs?: LiveJob[]
  /** Phone screen size the map is centred in */
  width?: number
  height?: number
}

function JobPin({ job, delay }: { job: LiveJob; delay: number }) {
  return (
    <div className="absolute origin-bottom -translate-x-1/2 -translate-y-full" style={{ animation: `pmPinPop .5s cubic-bezier(.3,1.6,.5,1) ${delay}s both` }}>
      <div className="relative flex items-center gap-1.5 rounded-full border border-gray-200 bg-white py-1 pr-2.5 pl-1 shadow-lg">
        <span className="relative flex size-7 flex-none items-center justify-center overflow-hidden rounded-full bg-brand-bg">
          <img src={asset(`roles/${job.role}.png`)} alt="" className="size-6 object-contain" />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-[11px] leading-[14px] font-semibold whitespace-nowrap text-gray-900">{job.pay} DKK/h</span>
          <span className="max-w-[96px] truncate text-[10px] leading-[13px] text-gray-500">{job.title}</span>
        </span>
      </div>
      {/* pointer + pulsing dot on the exact spot */}
      <span className="absolute top-full left-1/2 size-2 -translate-x-1/2 -translate-y-1 rotate-45 border-r border-b border-gray-200 bg-white" />
      <span className="absolute top-[calc(100%+6px)] left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-[#17B26A]">
        <span className="absolute inset-0 rounded-full bg-[#17B26A]" style={{ animation: 'pmRing 1.8s ease-out infinite' }} />
      </span>
    </div>
  )
}

export function LiveJobsLoading({ jobs = LIVE_JOBS, width = 390, height = 844 }: Props) {
  const grid = useMemo(() => tileGrid(jobs), [jobs])
  const map = useRef<HTMLDivElement>(null)

  // glide the map from area to area ("here and there"); the visited pin sits above the loading card
  useEffect(() => {
    const el = map.current
    if (!el) return
    const stops = MAP_TOUR.map((id) => jobs.find((j) => j.id === id)).filter((j): j is LiveJob => !!j)
      .map((j) => grid.local(j.lat, j.lon))
      .map(({ left, top }) => ({ transform: `translate(${Math.round(width / 2 - left)}px, ${Math.round(height * 0.27 - top)}px)` }))
    if (stops.length < 2) return
    const anim = el.animate(stops, { duration: stops.length * 2600, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
    return () => anim.cancel()
  }, [grid, jobs, width, height])

  return (
    <div className="absolute inset-0 z-[6] overflow-hidden bg-[#F2EFE9]" style={{ animation: 'pmFade .35s ease-out both' }} role="status" aria-live="polite">
      {/* map + pins (moving layer) */}
      <div ref={map} className="absolute top-0 left-0" style={{ width: grid.width, height: grid.height }}>
        {grid.tiles.map((t) => (
          <img key={t.key} src={tileUrl(grid.zoom, t.x, t.y)} alt="" draggable={false}
            className="absolute select-none" style={{ left: t.left, top: t.top, width: 256, height: 256, filter: 'saturate(.55) brightness(1.04)' }} />
        ))}
        {jobs.map((j, i) => {
          const p = grid.local(j.lat, j.lon)
          return <div key={j.id} className="absolute" style={{ left: p.left, top: p.top - 14 }}><JobPin job={j} delay={0.4 + i * 0.35} /></div>
        })}
      </div>

      {/* top: live label */}
      <div className="absolute top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-sm">
        <span className="relative size-2 rounded-full bg-[#17B26A]"><span className="absolute inset-0 rounded-full bg-[#17B26A]" style={{ animation: 'pmRing 1.8s ease-out infinite' }} /></span>
        <span className="text-[13px] leading-[18px] font-medium whitespace-nowrap text-gray-700">Live jobs in Denmark</span>
      </div>

      {/* middle: loading card */}
      <div className="absolute top-1/2 left-1/2 flex w-[232px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white px-5 pt-7 pb-6 text-center shadow-xl">
        <span className="size-14 rounded-full border-[5px] border-gray-200 border-t-gray-900" style={{ animation: 'pmSpin .9s linear infinite' }} />
        <div className="flex flex-col gap-1">
          <span className="text-[17px] leading-6 font-semibold text-gray-900">Matching jobs for you</span>
          <span className="text-[13px] leading-[18px] text-gray-500">Checking live jobs near you</span>
        </div>
      </div>

      <span className="absolute right-2 bottom-2 rounded bg-white/80 px-1.5 py-0.5 text-[9px] leading-3 text-gray-500">{MAP_ATTRIBUTION}</span>
    </div>
  )
}
