'use client'
// Profile Completion and Next Steps — the four animated benefit previews on the welcome step
// (PowerShop carousel, subscriptions, Salary Swipe, Spin wheel). Hover a card to play its animation.
import { useEffect, useId, useRef, useState } from 'react'
import { asset } from '../data'
import type { BenefitKey } from '../types'

const WHEEL_SRC = asset('welcome/spin-wheel-card.png')

/** Spin wheel image; the wheel part turns 3 times and eases out while `playing` */
export function Wheel({ playing, onClick, fitWidth }: { playing: boolean; onClick?: () => void; fitWidth?: boolean }) {
  const g = useRef<SVGGElement>(null)
  const id = useId().replace(/:/g, '')
  useEffect(() => {
    const el = g.current
    if (!el) return
    if (!playing) { el.setAttribute('transform', 'rotate(0 564 322)'); return }
    let raf = 0
    const st = performance.now()
    const f = (n: number) => {
      const t = ((n - st) / 1000) % 3.8
      const u = Math.min(1, t / 3.04)
      const deg = 1080 * (1 - Math.pow(1 - u, 3))
      el.setAttribute('transform', `rotate(${deg % 360} 564 322)`)
      raf = requestAnimationFrame(f)
    }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  return (
    <svg viewBox="0 0 1127 658" onClick={onClick} preserveAspectRatio="xMidYMid meet"
      style={{ display: 'block', width: '100%', height: fitWidth ? 'auto' : '100%', maxWidth: fitWidth ? '100%' : 1100, margin: '0 auto', cursor: onClick ? 'pointer' : 'default', overflow: 'visible' }}>
      <defs>
        <clipPath id={`${id}c`}><circle cx={564} cy={322} r={276} /></clipPath>
        <clipPath id={`${id}s`}><circle cx={564} cy={322} r={72} /><polygon points="536,4 592,4 592,50 564,90 536,50" /></clipPath>
      </defs>
      <image href={WHEEL_SRC} x={0} y={0} width={1127} height={658} />
      <g ref={g}><image href={WHEEL_SRC} x={0} y={0} width={1127} height={658} clipPath={`url(#${id}c)`} /></g>
      <image href={WHEEL_SRC} x={0} y={0} width={1127} height={658} clipPath={`url(#${id}s)`} />
    </svg>
  )
}

/** Salary Swipe card: slider fills, then the swipe button slides across and turns green */
export function Swipe({ playing, onClick }: { playing: boolean; onClick?: () => void }) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!playing) { setT(0); return }
    let raf = 0
    const st = performance.now()
    const f = (n: number) => { setT(((n - st) / 1000) % 5); raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  const tt = playing ? t : 1.6
  const ease = (x: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3)
  const reset = tt >= 4.6
  const c = reset ? 0 : ease(tt / 1.6)
  const amt = Math.round(300 + 650 * c)
  const fill = ((amt - 300) / 1500) * 100
  const k = reset ? 0 : ease((tt - 1.6) / 1.1)
  const done = !reset && tt >= 2.7
  return (
    <div onClick={onClick} className="flex size-full flex-col justify-center gap-2.5 rounded-xl bg-white p-3" style={{ boxShadow: '0 7px 24px -4px rgba(16,24,40,0.08)', cursor: onClick ? 'pointer' : 'default' }}>
      <div className="flex flex-col items-center gap-[5.5px]">
        <span className="text-xs leading-[1.4] font-medium text-gray-400">AMOUNT TO WITHDRAW</span>
        <div className="flex items-end gap-[2.8px]">
          <span className="text-2xl leading-none font-semibold text-gray-900 tabular-nums">{amt}</span>
          <span className="text-sm leading-none font-medium text-gray-400">DKK</span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <div className="relative h-[19.4px] rounded-full bg-gray-100">
          <div className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${fill}%` }} />
          <span className="absolute top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" style={{ left: `${fill}%`, boxShadow: 'inset 0 0 0 0.7px #B3BDBD,0 2.8px 6.9px rgba(0,0,0,0.1)' }} />
        </div>
        <div className="flex justify-between text-sm leading-[1.4] text-gray-400"><span>300 DKK</span><span>1800 DKK</span></div>
      </div>
      <div className="flex flex-col gap-[11px]">
        <div className="h-px bg-gray-100" />
        <div className="relative flex h-[38.8px] items-center justify-center rounded-[38.8px] transition-colors duration-300" style={{ background: done ? '#12B76A' : '#F8E965' }}>
          <span className="absolute top-[2.8px] flex size-[33.25px] items-center justify-center rounded-full bg-white"
            style={{ left: `calc(2.8px + (100% - 38.8px) * ${done ? 1 : k})` }}>
            {done
              ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#12B76A" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#182230" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>}
          </span>
          <span className="text-sm leading-[1.4] font-medium" style={{ color: done ? '#fff' : '#182230', opacity: done ? 1 : Math.max(0, 1 - k * 1.6) }}>
            {done ? '950 DKK on its way' : `Swipe ${amt} DKK`}
          </span>
        </div>
      </div>
    </div>
  )
}

const SHOP_TILES = ['gc:ikea', 'gc:elgiganten', 'gc:matas', 'gc:tui', 'gc:hm', 'gc:bauhaus', 'gg:1.jpg', 'gg:4.png', 'gg:5.jpg', 'gg:7.jpg', 'gg:9.png',
  'gc:supergavekort', 'gc:nordiskfilm', 'gc:jysk', 'gg:2.png', 'gg:3.jpg', 'gg:8.jpg', 'gg:10.jpg']
const SHOP_KEYS = new Set<string>(['ikea', 'elgiganten', 'matas', 'tui', 'hm', 'bauhaus', 'gg1', 'gg2', 'gg3', 'gg4', 'gg5', 'gg7', 'gg8', 'gg9', 'gg10'])

/** PowerShop: pages of 6 gift cards that slide left every 3.2s (loops) */
export function Shop({ onBenefit }: { onBenefit: (k: BenefitKey) => void }) {
  const pages = [0, 1, 2].map((i) => SHOP_TILES.slice(i * 6, i * 6 + 6))
  pages.push(pages[0])
  const [idx, setIdx] = useState(0)
  const [anim, setAnim] = useState(true)
  useEffect(() => {
    const go = () => { setAnim(true); setIdx((i) => i + 1) }
    const first = setTimeout(go, 1000)
    const t = setInterval(go, 3200)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [])
  useEffect(() => {
    if (idx !== pages.length - 1) return
    const t = setTimeout(() => { setAnim(false); setIdx(0) }, 1300)
    return () => clearTimeout(t)
  }, [idx, pages.length])
  const tile = (g: string, j: number) => {
    const [kind, f] = g.split(':')
    const key = kind === 'gc' ? f : `gg${f.split('.')[0]}`
    const src = asset(kind === 'gc' ? `benefits/gc-${f}.png` : `benefits/gg-${f}`)
    const clickable = SHOP_KEYS.has(key)
    return (
      <div key={j} onClick={clickable ? () => onBenefit(key as BenefitKey) : undefined}
        className={`h-[88px] overflow-hidden rounded-xl border border-gray-100 bg-white ${clickable ? 'cursor-pointer' : ''}`}>
        <img src={src} alt="" className="block size-full object-cover" style={{ transform: kind === 'gg' ? 'scale(1.32)' : 'none' }} />
      </div>
    )
  }
  return (
    <div className="h-[184px] overflow-hidden">
      <div className="flex h-full will-change-transform" style={{
        width: `${pages.length * 100}%`, transform: `translateX(-${(idx * 100) / pages.length}%)`,
        transition: anim ? 'transform 1.25s cubic-bezier(.37,0,.63,1)' : 'none',
      }}>
        {pages.map((pg, i) => (
          <div key={i} className="grid grid-cols-3 grid-rows-[88px_88px] gap-2 pr-2" style={{ width: `${100 / pages.length}%` }}>{pg.map(tile)}</div>
        ))}
      </div>
    </div>
  )
}

/** Free subscriptions: Wolt+, TV2 Play (front) and Wash World cards that pulse while `playing` */
export function Subscriptions({ playing, onBenefit }: { playing: boolean; onBenefit: (k: BenefitKey) => void }) {
  const card = (k: 'wolt' | 'tv2' | 'wash', label: string, big: boolean, left: number, delay: number) => {
    const logo = big ? 46 : 31
    const pad = big ? 9.2 : 6.3
    return (
      <button key={k} onClick={() => onBenefit(k)} className="absolute flex cursor-pointer flex-col overflow-hidden border-0 bg-white p-0 text-left"
        style={{
          left: `${left}%`, top: big ? '0%' : '15.5%', width: `${big ? 44.3 : 32.5}%`, height: `${big ? 100 : 68}%`, zIndex: big ? 2 : 1,
          borderRadius: big ? 13.8 : 9.4, boxShadow: `inset 0 0 0 ${big ? 1.15 : 0.79}px #E5E6E6`, transformOrigin: 'center bottom',
          animation: playing ? `pmPulse 0.9s cubic-bezier(.37,0,.63,1) ${delay}s infinite` : 'none',
        }}>
        <img src={asset(k === 'wash' ? 'benefits/sub-wash-cover.jpg' : `benefits/sub-${k}.png`)} alt="" className="block h-[70%] w-full flex-none object-cover" />
        <div className="flex flex-col" style={{ padding: `0 ${pad}px ${pad}px`, marginTop: -logo * 0.6 }}>
          <img src={asset(`benefits/logo-${k}.png`)} alt="" className="rounded-full bg-white" style={{ width: logo, height: logo, boxShadow: '0 0 0 1px #F2F4F7' }} />
          <span className="leading-[1.4] font-medium whitespace-nowrap text-gray-800" style={{ fontSize: big ? 16.14 : 11 }}>{label}</span>
        </div>
      </button>
    )
  }
  return (
    <div className="absolute inset-x-0 top-3 h-[165px]">
      {card('wolt', 'Wolt+', false, 0, 0)}
      {card('wash', 'Wash World', false, 67.5, 0.6)}
      {card('tv2', 'TV2 Play', true, 23.7, 0.3)}
    </div>
  )
}
