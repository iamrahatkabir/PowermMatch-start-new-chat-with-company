'use client'
// Earnings Estimate in brand colors: white section with a soft yellow glow, white card, yellow only on the key bits
// (selected preset, slider, your estimate).
import { useState } from 'react'
import { Users } from 'lucide-react'
import { cx } from '@/lib/cx'
import type { BusinessModel } from './types'
import { estimateMonthly, formatDkk } from './logic'
import { SiteButton } from './SiteButton'

type Props = {
  model: BusinessModel
  onStart?: () => void
}

const PRESETS = [5, 10, 20, 30]
const MAX_WORKERS = 30

/** Bar width only, not a real number: the platform fee is never shown as an amount on the site (Las) */
const PLATFORM_COST_SHARE = 20

export function CalculatorBrand({ model, onStart }: Props) {
  const [workers, setWorkers] = useState(10)
  const monthly = estimateMonthly(workers, model.calc)
  // Line length grows with the number of workers: the full width is the fee at 30 workers
  const maxGross = estimateMonthly(MAX_WORKERS, model.calc) / (1 - PLATFORM_COST_SHARE / 100)
  const gross = monthly / (1 - PLATFORM_COST_SHARE / 100)
  const earnPct = (monthly / maxGross) * 100
  const costPct = ((gross - monthly) / maxGross) * 100
  const [hover, setHover] = useState<'earn' | 'cost' | null>(null)
  const sliderFill = `${((workers - 1) / (MAX_WORKERS - 1)) * 100}%`

  return (
    <section id="calculator" className="relative overflow-hidden border-t border-gray-200 bg-white py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_70%_at_85%_40%,var(--color-brand-light)_0%,transparent_70%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">What could your agency earn?</h2>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">Move the slider to see an estimate for a number of active workers. Full-time recruiters on our own team earn between 60,000 and 110,000 DKK a month.</p>
          <p className="mt-4 text-base text-gray-600 sm:text-lg"><span className="font-semibold text-gray-900">A full-time business, not a side hustle.</span> Estimates are based on full-time work. Your share depends on the industry, and real earnings depend on your workers and their hours.</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
          {/* input */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-gray-700"><Users size={16} className="text-gray-500" />Active workers</p>
            <div className="flex gap-1.5">
              {PRESETS.map((p) => (
                <button key={p} type="button" onClick={() => setWorkers(p)} aria-pressed={workers === p}
                  className={cx('min-w-10 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                    workers === p ? 'border-brand bg-brand text-gray-900' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50')}>{p}</button>
              ))}
            </div>
          </div>
          <p className="mt-4 font-display text-6xl font-semibold leading-none text-gray-900">{workers}</p>
          <input type="range" min={1} max={MAX_WORKERS} value={workers} onChange={(e) => setWorkers(Number(e.target.value))} aria-label="Active workers"
            className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full accent-brand [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gray-900 [&::-webkit-slider-thumb]:bg-brand [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-gray-900 [&::-moz-range-thumb]:bg-brand"
            style={{ background: `linear-gradient(to right, var(--color-brand) ${sliderFill}, var(--color-gray-200) ${sliderFill})` }} />
          <div className="mt-2 flex justify-between text-xs text-gray-500"><span>1</span><span>{MAX_WORKERS}</span></div>

          {/* result */}
          <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <p className="text-sm text-gray-500">You earn per month</p>
            <p className="mt-1 truncate font-display text-4xl font-semibold text-marketing-deep sm:text-5xl">{formatDkk(monthly)}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-gray-200 pt-4">
              <p className="shrink-0 text-sm text-gray-500">You earn per year</p>
              <p className="min-w-0 truncate text-lg font-semibold text-gray-900">{formatDkk(monthly * 12)}</p>
            </div>
          </div>

          {/* split line: grows with the slider; hover or focus a part to see it. The platform cost never shows an amount */}
          <div className="mt-6">
            <div className="flex h-2 w-full gap-1 rounded-full bg-gray-100" onMouseLeave={() => setHover(null)}>
              <SplitPart width={earnPct} label={`Your earnings: ${formatDkk(monthly)}`} active={hover === 'earn'} className="bg-brand" tipAlign="start"
                onShow={() => setHover('earn')} onHide={() => setHover(null)} />
              <SplitPart width={costPct} label="Platform cost" active={hover === 'cost'} className="bg-gray-400"
                onShow={() => setHover('cost')} onHide={() => setHover(null)} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
              <span className="flex items-center gap-1.5 whitespace-nowrap text-gray-600"><span className="size-2 shrink-0 rounded-full bg-brand" />Your earnings</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap text-gray-600"><span className="size-2 shrink-0 rounded-full bg-gray-400" />Platform cost</span>
            </div>
          </div>

          <div className="mt-6"><SiteButton onClick={onStart} className="w-full">Start Building Your Agency</SiteButton></div>
          <p className="mt-3 text-center text-xs text-gray-500">Estimate only, not a promise of earnings.</p>
        </div>
      </div>
    </section>
  )
}

function SplitPart({ width, label, active, className, tipAlign = 'center', onShow, onHide }: { width: number; label: string; active: boolean; className: string; tipAlign?: 'start' | 'center'; onShow: () => void; onHide: () => void }) {
  return (
    <button type="button" aria-label={label} onMouseEnter={onShow} onFocus={onShow} onBlur={onHide}
      className={cx('relative h-full min-w-2 rounded-full transition-[width] duration-300 focus-visible:shadow-focus focus-visible:outline-none', className)}
      style={{ width: `${width}%` }}>
      {active && (
        <span className={cx('pointer-events-none absolute bottom-full mb-2 whitespace-nowrap rounded-lg bg-gray-900 px-2.5 py-1 text-xs', tipAlign === 'start' ? 'left-0' : 'left-1/2 -translate-x-1/2', 'font-semibold text-white shadow-lg')}>{label}</span>
      )}
    </button>
  )
}
