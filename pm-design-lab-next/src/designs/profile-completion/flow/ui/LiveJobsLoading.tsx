'use client'
// "Matching jobs for you" loading screen (Profile Completion Mobile View B, after the pop-over is closed).
// A live map of Denmark that glides from city to city, dummy job pins popping up on it,
// and a white card in the middle with a spinner and the loading text.
// Map: Google Maps when NEXT_PUBLIC_GOOGLE_MAPS_KEY is set (flow/googleMaps.ts), otherwise OpenStreetMap tiles.
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../data'
import { GOOGLE_MAPS_KEY, loadGoogleMaps, MAP_STYLE } from '../googleMaps'
import { CITY_ZOOM, cityMap, LIVE_JOBS, MAP_ATTRIBUTION, MAP_ZOOM, project, tileGrid, tileUrl, tourPoints, unproject, type LiveJob, type MapPoint } from '../liveJobs'

type Props = {
  /** Jobs shown as pins (default: dummy jobs across Denmark) */
  jobs?: LiveJob[]
  /** Phone screen size the map is centred in */
  width?: number
  height?: number
  /** Place in the top badge: "Live jobs in <area>" (the city from the candidate's address). Default: Denmark */
  area?: string
  /** The candidate's city: the map zooms in and moves around only there, with jobs in that city. Default: tour of Denmark */
  start?: MapPoint | null
  /** The role they look for: every pin is a job for it (title + role image). Default: mixed trades */
  job?: { title: string; key: string } | null
}

/** The city being visited sits this far down the screen (above the loading card) */
const FOCUS_Y = 0.27
/** Seconds to glide from one city to the next */
const HOP = 2.6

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

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

/** Google Maps version: the map glides by moving its camera; pins sit in an overlay that follows the map */
type MapProps = { jobs: LiveJob[]; stops: MapPoint[]; zoom: number; width: number; height: number }

function GoogleLiveMap({ jobs, stops: points, zoom, height, onFail }: MapProps & { onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [pinHost, setPinHost] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    let raf = 0
    let cancelled = false
    let overlay: google.maps.OverlayView | null = null
    let check: ReturnType<typeof setTimeout> | undefined
    loadGoogleMaps().then((g) => {
      if (cancelled || !box.current) return
      // camera targets: each city placed at FOCUS_Y on the screen
      const shift = (0.5 - FOCUS_Y) * height
      const stops = points.map((j) => { const p = project(j.lat, j.lon, zoom); return { x: p.x, y: p.y + shift } })
      if (!stops.length) return
      const first = unproject(stops[0].x, stops[0].y, zoom)
      const map = new g.Map(box.current, {
        center: { lat: first.lat, lng: first.lon }, zoom, styles: MAP_STYLE, backgroundColor: '#F2EFE9',
        disableDefaultUI: true, gestureHandling: 'none', keyboardShortcuts: false, clickableIcons: false,
      })

      // pins: one overlay layer, each pin placed from its lat/lon on every redraw
      const host = document.createElement('div')
      class PinLayer extends g.OverlayView {
        onAdd() { this.getPanes()?.overlayMouseTarget.appendChild(host) }
        draw() {
          const proj = this.getProjection()
          if (!proj) return
          host.querySelectorAll<HTMLElement>('[data-lat]').forEach((el) => {
            const pt = proj.fromLatLngToDivPixel(new g.LatLng(Number(el.dataset.lat), Number(el.dataset.lon)))
            if (pt) { el.style.left = `${pt.x}px`; el.style.top = `${pt.y - 14}px` }
          })
        }
        onRemove() { host.remove() }
      }
      overlay = new PinLayer()
      overlay.setMap(map)
      setPinHost(host)

      // glide city to city and back
      const t0 = performance.now()
      const legs = Math.max(1, stops.length - 1)
      const tick = (now: number) => {
        const t = (now - t0) / 1000 / HOP
        const cycle = t % (legs * 2)
        const pos = cycle < legs ? cycle : legs * 2 - cycle
        const i = Math.min(legs - 1, Math.floor(pos))
        const k = ease(pos - i)
        const a = stops[i]
        const b = stops[Math.min(stops.length - 1, i + 1)]
        const c = unproject(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, zoom)
        map.moveCamera({ center: { lat: c.lat, lng: c.lon } })
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      // Google shows a "can't load Google Maps correctly" dialog when billing or the key is wrong: use OpenStreetMap then
      check = setTimeout(() => { if (!cancelled && /can.t load Google Maps/i.test(box.current?.textContent ?? '')) onFail() }, 2000)
    }).catch(() => { if (!cancelled) onFail() })
    return () => { cancelled = true; cancelAnimationFrame(raf); clearTimeout(check); overlay?.setMap(null) }
  }, [points, zoom, height, onFail])

  return (
    <>
      <div ref={box} className="absolute inset-0" />
      {pinHost && createPortal(jobs.map((j, i) => (
        <div key={j.id} className="absolute" data-lat={j.lat} data-lon={j.lon}><JobPin job={j} delay={0.4 + i * 0.3} /></div>
      )), pinHost)}
    </>
  )
}

/** OpenStreetMap version (no key): a block of map tiles that slides from city to city */
function OsmLiveMap({ jobs, stops: points, zoom, width, height }: MapProps) {
  // tiles cover every job and camera stop
  const grid = useMemo(() => tileGrid([...jobs, ...points], zoom), [jobs, points, zoom])
  const map = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = map.current
    if (!el) return
    const stops = points.map((j) => grid.local(j.lat, j.lon))
      .map(({ left, top }) => ({ transform: `translate(${Math.round(width / 2 - left)}px, ${Math.round(height * FOCUS_Y - top)}px)` }))
    if (stops.length < 2) return
    const anim = el.animate(stops, { duration: stops.length * HOP * 1000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
    return () => anim.cancel()
  }, [grid, points, width, height])
  return (
    <>
      <div ref={map} className="absolute top-0 left-0" style={{ width: grid.width, height: grid.height }}>
        {grid.tiles.map((t) => (
          <img key={t.key} src={tileUrl(grid.zoom, t.x, t.y)} alt="" draggable={false}
            className="absolute select-none" style={{ left: t.left, top: t.top, width: 256, height: 256, filter: 'saturate(.55) brightness(1.04)' }} />
        ))}
        {jobs.map((j, i) => {
          const p = grid.local(j.lat, j.lon)
          return <div key={j.id} className="absolute" style={{ left: p.left, top: p.top - 14 }}><JobPin job={j} delay={0.4 + i * 0.3} /></div>
        })}
      </div>
      <span className="absolute right-2 bottom-2 rounded bg-white/80 px-1.5 py-0.5 text-[9px] leading-3 text-gray-500">{MAP_ATTRIBUTION}</span>
    </>
  )
}

export function LiveJobsLoading({ jobs = LIVE_JOBS, width = 390, height = 844, area, start, job }: Props) {
  const [useGoogle, setUseGoogle] = useState(!!GOOGLE_MAPS_KEY)
  const [fail] = useState(() => () => setUseGoogle(false))
  // city known: zoomed in, jobs and camera loop inside that city; otherwise the tour of Denmark
  // (keyed on the numbers, so a new but equal `start` object does not restart the map)
  const lat = start?.lat
  const lon = start?.lon
  const title = job?.title
  const key = job?.key
  const map = useMemo(() => {
    const m = lat !== undefined && lon !== undefined
      ? { ...cityMap({ lat, lon }, area?.trim() || ''), zoom: CITY_ZOOM }
      : { jobs, stops: tourPoints(jobs), zoom: MAP_ZOOM }
    // role known: every pin is a job for that role
    return title && key ? { ...m, jobs: m.jobs.map((j) => ({ ...j, title, role: key })) } : m
  }, [lat, lon, area, jobs, title, key])

  return (
    <div className="absolute inset-0 z-[6] overflow-hidden bg-[#F2EFE9]" style={{ animation: 'pmFade .35s ease-out both' }} role="status" aria-live="polite">
      {useGoogle ? <GoogleLiveMap {...map} width={width} height={height} onFail={fail} /> : <OsmLiveMap {...map} width={width} height={height} />}

      {/* top: live label */}
      <div className="absolute top-4 left-1/2 flex max-w-[calc(100%-96px)] -translate-x-1/2 items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-sm">
        <span className="relative size-2 flex-none rounded-full bg-[#17B26A]"><span className="absolute inset-0 rounded-full bg-[#17B26A]" style={{ animation: 'pmRing 1.8s ease-out infinite' }} /></span>
        <span className="truncate text-[13px] leading-[18px] font-medium whitespace-nowrap text-gray-700">Live jobs in {area?.trim() || 'Denmark'}</span>
      </div>

      {/* middle: loading card */}
      <div className="absolute top-1/2 left-1/2 flex w-[232px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white px-5 pt-7 pb-6 text-center shadow-xl">
        <span className="size-14 rounded-full border-[5px] border-gray-200 border-t-gray-900" style={{ animation: 'pmSpin .9s linear infinite' }} />
        <div className="flex flex-col gap-1">
          <span className="text-[17px] leading-6 font-semibold text-gray-900">Matching jobs for you</span>
          <span className="text-[13px] leading-[18px] text-gray-500">Checking live jobs near you</span>
        </div>
      </div>
    </div>
  )
}
