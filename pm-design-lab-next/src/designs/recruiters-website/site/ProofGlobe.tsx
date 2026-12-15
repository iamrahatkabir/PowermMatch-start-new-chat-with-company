'use client'
// "Proven first" section (all versions): big title and button, revenue and the key numbers in one row, and below them a globe of where PowerMatch operates.
// The globe turns slowly on its own once on screen; drag it left or right to spin it. Countries we operate in are yellow,
// and their flags pop up on the globe while they face the viewer. Below it the same countries as flag chips.
// Map: d3-geo orthographic + world-atlas 110m. Reduced motion: no auto-turn (dragging still works).
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import world from 'world-atlas/countries-110m.json'
import { cx } from '@/lib/cx'
import { SiteButton } from './SiteButton'
import type { SiteStat } from './types'

type Market = { id: string; lon: number; lat: number; flag: ReactNode; /** where the flag sits from the dot, in px */ dx: number; dy: number }

/** Countries we can place on the globe, by the name used in the content. Add a row for a new market. */
const MARKETS: Record<string, Market> = {
  Denmark: { id: '208', lon: 9.5, lat: 56, dx: 4, dy: -34, flag: <Nordic bg="#C8102E" cross="#FFFFFF" /> },
  Norway: { id: '578', lon: 9, lat: 61, dx: -30, dy: -26, flag: <NorwayFlag /> },
  Sweden: { id: '752', lon: 15.5, lat: 61.5, dx: 30, dy: -24, flag: <Nordic bg="#006AA7" cross="#FECC02" /> },
  Germany: { id: '276', lon: 10.4, lat: 51, dx: 30, dy: 14, flag: <Stripes colors={['#000000', '#DD0000', '#FFCE00']} /> },
  'United Kingdom': { id: '826', lon: -2, lat: 54, dx: -30, dy: -18, flag: <UnionFlag /> },
  Ireland: { id: '372', lon: -8, lat: 53.3, dx: -34, dy: 16, flag: <IrelandFlag /> },
  Australia: { id: '036', lon: 134, lat: -25, dx: 0, dy: -34, flag: <AustraliaFlag /> },
  Canada: { id: '124', lon: -100, lat: 57, dx: -6, dy: -34, flag: <CanadaFlag /> },
  'United States': { id: '840', lon: -98, lat: 39, dx: 6, dy: 30, flag: <UsFlag /> },
}

const SIZE = 520
const TILT = -42

const topo = world as unknown as Topology<{ countries: GeometryCollection }>
const COUNTRIES = (feature(topo, topo.objects.countries) as FeatureCollection<Geometry>).features
const SPHERE = { type: 'Sphere' } as const
const GRATICULE = geoGraticule10()

type Props = { stats: SiteStat[]; markets: string[]; /** Big headline number above the stats, e.g. total revenue */ headline?: SiteStat; onStart?: () => void }

/** Title and button on one line, the numbers in one row of columns, the globe underneath. */
export function Proof({ stats, markets, headline, onStart }: Props) {
  const all = headline ? [headline, ...stats] : stats
  return (
    <section id="proof" className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h2 className="font-display text-4xl font-semibold leading-[1.1] text-gray-900 sm:text-5xl xl:text-[56px]">We built it for our <span className="text-gray-400">own agency first</span></h2>
            <p className="mt-4 text-lg text-gray-600">Proven on our own agency, now open to yours.</p>
          </div>
          <SiteButton onClick={onStart} className="w-full shrink-0 sm:w-auto">Start Your Agency</SiteButton>
        </div>

        <dl className={cx('mt-14 grid grid-cols-2 border-t border-gray-200', all.length === 5 ? 'lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]' : 'lg:grid-cols-4')}>
          {all.map((s, i) => {
            const lead = !!headline && i === 0
            return (
              <div key={s.label}
                className={cx('flex min-w-0 flex-col px-4 pb-6 pt-5 sm:px-5 lg:min-h-[176px]', i > 0 && 'lg:border-l lg:border-gray-200', lead && 'col-span-2 lg:col-span-1', 'border-b border-gray-100 lg:border-b-0')}>
                <dt className="text-xs font-semibold uppercase leading-4 tracking-[0.08em] text-gray-500">{s.label}</dt>
                <dd className="mt-3 truncate font-display text-3xl font-semibold tabular-nums text-gray-900 sm:text-4xl xl:text-5xl">{s.value}</dd>
              </div>
            )
          })}
        </dl>

        <div className="mt-16 sm:mt-20">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.08em] text-gray-500">Where we operate</p>
          <div className="mx-auto mt-6 max-w-[560px]"><Globe markets={markets} /></div>
          <MarketChips markets={markets} />
        </div>
      </div>
    </section>
  )
}

function MarketChips({ markets }: { markets: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-2">
      {markets.map((m) => (
        <li key={m} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white py-1 pl-1 pr-3 text-sm text-gray-700">
          {MARKETS[m] ? <FlagDot>{MARKETS[m].flag}</FlagDot> : <span className="size-5 rounded-full bg-gray-100" />}{m}
        </li>
      ))}
    </ul>
  )
}

/* ---------- globe ---------- */

function Globe({ markets }: { markets: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lon, setLon] = useState(-5)
  const [inView, setInView] = useState(false)
  const drag = useRef<{ x: number; lon: number } | null>(null)
  const [dragging, setDragging] = useState(false)

  const live = useMemo(() => markets.map((m) => [m, MARKETS[m]] as const).filter((e): e is readonly [string, Market] => !!e[1]), [markets])
  const ids = useMemo(() => new Set(live.map(([, m]) => m.id)), [live])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // slow turn while on screen and not being dragged
  useEffect(() => {
    if (!inView || dragging || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      setLon((l) => l + dt * 0.008)
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [inView, dragging])

  const projection = useMemo(() => geoOrthographic().scale(SIZE / 2 - 4).translate([SIZE / 2, SIZE / 2]).rotate([lon, TILT]).clipAngle(90), [lon])
  const path = useMemo(() => geoPath(projection), [projection])
  const center: [number, number] = [-lon, -TILT]

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, lon }
    setDragging(true)
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const w = e.currentTarget.getBoundingClientRect().width || SIZE
    setLon(drag.current.lon + ((e.clientX - drag.current.x) / w) * 180)
  }
  const onUp = () => { drag.current = null; setDragging(false) }

  return (
    <div ref={ref} className={cx('relative mx-auto aspect-square w-full max-w-[520px] touch-pan-y select-none', dragging ? 'cursor-grabbing' : 'cursor-grab')}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
      role="img" aria-label={`Globe showing where PowerMatch operates: ${markets.join(', ')}. Drag to turn it.`}>
      <style>{`@keyframes pmg-pop { 0% { opacity: 0; transform: translate(-50%, -50%) scale(.4) } 70% { transform: translate(-50%, -50%) scale(1.1) } 100% { opacity: 1; transform: translate(-50%, -50%) scale(1) } }`}</style>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="pmg-shade" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="var(--color-gray-50)" />
          </radialGradient>
        </defs>
        <path d={path(SPHERE) ?? ''} fill="url(#pmg-shade)" stroke="var(--color-gray-200)" />
        <path d={path(GRATICULE) ?? ''} fill="none" stroke="var(--color-gray-100)" />
        {COUNTRIES.map((f: Feature<Geometry>, i) => {
          const on = ids.has(String(f.id))
          return <path key={`${f.id ?? 'x'}-${i}`} d={path(f) ?? ''} fill={on ? 'var(--color-brand)' : 'var(--color-gray-200)'} stroke="white" strokeWidth={0.6} />
        })}
        {live.map(([name, m]) => {
          if (geoDistance([m.lon, m.lat], center) > Math.PI / 2 - 0.15) return null
          const p = projection([m.lon, m.lat])
          if (!p) return null
          return (
            <g key={name}>
              <line x1={p[0]} y1={p[1]} x2={p[0] + m.dx} y2={p[1] + m.dy} stroke="var(--color-gray-400)" strokeWidth={1} />
              <circle cx={p[0]} cy={p[1]} r={3.5} fill="var(--color-gray-900)" stroke="white" strokeWidth={1.5} />
            </g>
          )
        })}
      </svg>
      {/* flags, as HTML so they stay crisp; they pop up when their country turns into view */}
      {live.map(([name, m]) => {
        if (geoDistance([m.lon, m.lat], center) > Math.PI / 2 - 0.15) return null
        const p = projection([m.lon, m.lat])
        if (!p) return null
        return (
          <span key={name} title={name} className="pointer-events-none absolute"
            style={{ left: `${((p[0] + m.dx) / SIZE) * 100}%`, top: `${((p[1] + m.dy) / SIZE) * 100}%`, animation: 'pmg-pop .45s cubic-bezier(.2,.7,.2,1) both' }}>
            <span className="block rounded-full border-2 border-white shadow-md"><FlagDot size={30}>{m.flag}</FlagDot></span>
          </span>
        )
      })}
    </div>
  )
}

/* ---------- flags (simple, drawn in a 30 × 20 box and shown in a circle) ---------- */

function FlagDot({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <span className="block shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size }}>
      <svg viewBox="5 0 20 20" className="size-full" preserveAspectRatio="xMidYMid slice">{children}</svg>
    </span>
  )
}

function Nordic({ bg, cross }: { bg: string; cross: string }) {
  return <><rect width="30" height="20" fill={bg} /><rect x="9" width="4" height="20" fill={cross} /><rect y="8" width="30" height="4" fill={cross} /></>
}

function NorwayFlag() {
  return <><rect width="30" height="20" fill="#BA0C2F" /><rect x="8" width="6" height="20" fill="#FFFFFF" /><rect y="7" width="30" height="6" fill="#FFFFFF" /><rect x="9.5" width="3" height="20" fill="#00205B" /><rect y="8.5" width="30" height="3" fill="#00205B" /></>
}

function IrelandFlag() {
  return <><rect width="30" height="20" fill="#FFFFFF" /><rect x="5" width="6.7" height="20" fill="#169B62" /><rect x="18.3" width="6.7" height="20" fill="#FF883E" /></>
}

function AustraliaFlag() {
  return (
    <>
      <rect width="30" height="20" fill="#012169" />
      <g transform="translate(5 0) scale(.5)">
        <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.4" />
      </g>
      {[[10, 15.5, 1.6], [21, 5, 1], [23.5, 9, 1], [20, 13, 1], [22, 16.5, 1]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" />)}
    </>
  )
}

function CanadaFlag() {
  return (
    <>
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect width="7.5" height="20" fill="#D80621" /><rect x="22.5" width="7.5" height="20" fill="#D80621" />
      <path d="M15 4.5l1 2 1.6-.6-.5 3 1.8-1.2.4 1.2 1.5-.3-.8 2 .8.6-3.3 2.2.3 1.2-2.4-.4V17h-.8v-2.8l-2.4.4.3-1.2-3.3-2.2.8-.6-.8-2 1.5.3.4-1.2 1.8 1.2-.5-3 1.6.6z" fill="#D80621" />
    </>
  )
}

function Stripes({ colors }: { colors: string[] }) {
  const h = 20 / colors.length
  return <>{colors.map((c, i) => <rect key={c} y={i * h} width="30" height={h + 0.1} fill={c} />)}</>
}

function UnionFlag() {
  return (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.4" />
    </>
  )
}

function UsFlag() {
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * (20 / 7)} width="30" height={20 / 7 + 0.05} fill={i % 2 ? '#FFFFFF' : '#B22234'} />)}
      <rect width="14" height={20 * 4 / 7} fill="#3C3B6E" />
      {[[3, 3], [7, 3], [11, 3], [5, 6.5], [9, 6.5], [3, 10], [7, 10], [11, 10]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#FFFFFF" />)}
    </>
  )
}
