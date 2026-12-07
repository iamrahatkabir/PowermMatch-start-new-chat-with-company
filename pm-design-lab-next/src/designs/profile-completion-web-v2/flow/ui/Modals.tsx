'use client'
// Profile Completion and Next Steps — popups: help ("What is this?" / How it works), benefit detail,
// "before you go" exit popup (spin wheel or reserved reward) and the terms / privacy sheet.
import { useEffect, useRef, useState } from 'react'
import { asset } from '../data'
import type { HelpModal as HelpData } from '../useProfileFlow'
import type { BenefitInfo, ExitView } from '../types'
import { Swipe, Wheel } from './BenefitAnimations'
import { ArrowRight, Check, Close, Message } from './icons'

/** "What is this?" text, or the How it works steps */
export function HelpModal({ help, onClose }: { help: HelpData; onClose: () => void }) {
  if (help.kind === 'text') {
    return (
      <div className="relative flex flex-col gap-2 p-6 text-gray-900">
        <div className="absolute inset-x-0 top-0 h-[120px]" style={{
          backgroundImage: 'linear-gradient(#F2F4F7 1px,transparent 1px),linear-gradient(90deg,#F2F4F7 1px,transparent 1px)', backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(#000,transparent)', WebkitMaskImage: 'linear-gradient(#000,transparent)',
        }} />
        <button onClick={onClose} aria-label="Close" className="absolute top-3.5 right-3.5 flex size-9 cursor-pointer items-center justify-center border-0 bg-transparent"><Close color="#667085" /></button>
        <span className="relative pt-7 text-lg font-semibold">{help.title}</span>
        <p className="relative m-0 text-[15px] leading-[22px] text-gray-600 text-pretty">{help.body}</p>
        <button onClick={onClose} className="relative mt-4 h-11 cursor-pointer rounded-lg border border-gray-300 bg-white text-[15px] leading-5 font-semibold text-gray-700">Got it</button>
      </div>
    )
  }
  return (
    <div className="flex flex-col text-gray-900">
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
        <span className="text-base font-medium">How it works</span>
        <button onClick={onClose} aria-label="Close" className="flex size-8 cursor-pointer items-center justify-center border-0 bg-transparent"><Close color="#667085" /></button>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-gray-900">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#101828" strokeWidth={2} strokeLinejoin="round"><path d="M8 5.5v13l10-6.5z" /></svg>
          </span>
        </div>
        <span className="text-[17px] leading-[26px] font-semibold">Find work in minutes</span>
        <div className="flex flex-col">
          {help.steps.map((h) => (
            <div key={h.n} className="flex gap-3.5 border-t border-gray-200 py-3">
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-gray-100 text-[15px] leading-none font-semibold">{h.n}</span>
              <div className="flex flex-col">
                <span className="text-[15px] leading-[22px] font-medium">{h.t}</span>
                <span className="text-sm text-gray-600">{h.d}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Benefit detail: hero (product, photo or animation), text, points, Get started */
export function BenefitDetail({ b, onClose }: { b: BenefitInfo; onClose: () => void }) {
  const anim = b.hero === 'wheel' || b.hero === 'swipe'
  return (
    <div className="flex flex-col text-gray-900">
      <div className="relative flex items-center justify-center overflow-hidden" style={{ height: anim ? 'auto' : 220, background: b.heroBg }}>
        {anim && (
          <div className="relative flex w-full items-center justify-center p-11">
            {b.hero === 'wheel' ? <Wheel playing fitWidth /> : <div className="h-[184px] w-full"><Swipe playing /></div>}
          </div>
        )}
        {b.hero === 'photo' && b.img && <img src={b.img} alt="" className="absolute inset-0 size-full object-cover" />}
        {b.hero === 'contain' && b.img && <img src={b.img} alt="" className="max-h-[180px] w-60 object-contain" style={{ filter: 'drop-shadow(0 12px 16px rgba(16,24,40,0.12))' }} />}
        {b.logo && <img src={b.logo} alt="" className="absolute top-4 right-4 size-12 rounded-full border-2 border-white" />}
        <button onClick={onClose} aria-label="Close" className="absolute top-3 left-3 flex size-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white/90"><Close size={18} color="#344054" /></button>
      </div>
      <div className="flex flex-col gap-4 px-5 pt-5 pb-6">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] leading-[18px] font-medium text-gray-500">{b.kind}</span>
          <span className="text-[22px] leading-[30px] font-semibold">{b.title}</span>
          <span className="text-[15px] leading-[22px] font-medium text-gray-700">{b.tagline}</span>
        </div>
        <p className="m-0 text-[15px] leading-[23px] text-gray-600 text-pretty">{b.body}</p>
        <div className="flex flex-col gap-2.5">
          {b.points.map((p) => (
            <div key={p} className="flex items-start gap-2.5 text-sm text-gray-700">
              <span className="flex size-5 flex-none items-center justify-center rounded-full bg-[#DCFAE6]"><Check size={12} color="#079455" width={3} /></span>{p}
            </div>
          ))}
        </div>
        <button onClick={onClose} className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-brand text-[15px] leading-5 font-semibold text-gray-900 hover:bg-brand-dark">
          Get started<ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}

const WHEEL_SLICES: { deg: number; top: number; pts?: string; img?: string; imgH?: number; label?: string; muted?: boolean; small?: boolean }[] = [
  { deg: 22.5, top: -96, pts: '50' }, { deg: 67.5, top: -100, img: 'rw-island.png', imgH: 30, label: 'Vacation' },
  { deg: 112.5, top: -96, pts: '150' }, { deg: 157.5, top: -88, label: 'Nothing', muted: true },
  { deg: 202.5, top: -96, pts: '1000', small: true }, { deg: 247.5, top: -100, img: 'rw-ps5.png', imgH: 26, label: 'PS5' },
  { deg: 292.5, top: -96, pts: '80' }, { deg: 337.5, top: -100, img: 'rw-boot.png', imgH: 28, label: 'Boot' },
]
const LANDING = 1597.5 // lands on 1000 PP

/** Desktop "before you go" popup: spin the wheel (direct visitors) or the reserved reward, then finish or text me a link */
export function ExitModal({ x }: { x: ExitView }) {
  const [rot, setRot] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onWon = useRef(x.onWon)
  onWon.current = x.onWon
  useEffect(() => () => { if (t.current) clearTimeout(t.current) }, [])
  const spin = () => {
    if (spinning || x.won) return
    setRot(LANDING)
    setSpinning(true)
    t.current = setTimeout(() => { setSpinning(false); onWon.current() }, 3400)
  }
  const angle = x.won && !rot ? LANDING : rot
  const afterSpin = !x.spin || x.won

  return (
    <div className="flex flex-col gap-[18px] p-6 text-gray-900">
      <div className="relative z-[3] -mb-9 flex justify-end">
        <button onClick={x.onClose} aria-label="Close" className="flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent"><Close color="#667085" /></button>
      </div>
      {x.ask && (
        <>
          {x.spin ? (
            <div className="relative mx-auto h-[286px] w-[272px] flex-none">
              <div className="absolute top-3.5 left-0 size-[272px] rounded-full" style={{ background: 'repeating-conic-gradient(#FEF5E2 0deg 11.25deg,#FFFFFF 11.25deg 22.5deg)', boxShadow: '0 30px 60px -30px rgba(16,24,40,0.25)' }} />
              <div className="absolute top-[30px] left-4 size-60 overflow-hidden rounded-full border-[7px] border-[#111314]"
                style={{
                  background: 'conic-gradient(#FFFFFF 0deg 45deg,#FBF1A6 45deg 90deg,#FFFFFF 90deg 135deg,#EAECF0 135deg 180deg,#FFFFFF 180deg 225deg,#FBF1A6 225deg 270deg,#FFFFFF 270deg 315deg,#FBF1A6 315deg 360deg)',
                  transform: `rotate(${angle}deg)`, transition: 'transform 3.2s cubic-bezier(0.12,0.7,0.1,1)',
                }}>
                {WHEEL_SLICES.map((sl) => (
                  <div key={sl.deg} className="absolute top-1/2 left-1/2 size-0" style={{ transform: `rotate(${sl.deg}deg)` }}>
                    <div className="absolute left-[-34px] flex w-[68px] flex-col items-center gap-0.5" style={{ top: sl.top }}>
                      {sl.pts && <><span className={sl.small ? 'text-[19px] leading-6 font-extrabold' : 'text-[22px] leading-6 font-extrabold'}>{sl.pts}</span><span className="text-[10px] leading-3 font-semibold">PP</span></>}
                      {sl.img && <img src={asset(`benefits/${sl.img}`)} alt="" className="w-[30px] object-contain" style={{ height: sl.imgH }} />}
                      {sl.label && <span className={sl.muted ? 'text-xs font-medium text-gray-600' : 'text-[11px] leading-[14px] font-medium'}>{sl.label}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={spin} className="absolute top-[150px] left-1/2 size-[66px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-[5px] border-white text-[15px] leading-none font-extrabold tracking-[0.02em] text-[#1F2223]"
                style={{ background: 'radial-gradient(circle at 50% 30%,#FDE68A 0%,#F5A524 55%,#E07B0B 100%)', boxShadow: '0 10px 24px -6px rgba(232,135,14,0.7)' }}>SPIN</button>
              <div className="absolute top-1.5 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center">
                <span className="flex size-[26px] items-center justify-center rounded-full bg-[#111314]"><span className="size-3 rounded-full bg-[#F5A524]" /></span>
                <span className="-mt-[5px] size-0 border-x-8 border-t-[13px] border-x-transparent border-t-[#111314]" />
              </div>
            </div>
          ) : x.reward && (
            <div className="flex flex-col items-center gap-3 pt-2">
              <span className="flex size-32 items-center justify-center overflow-hidden rounded-full border border-brand-light bg-brand-bg">
                <img src={x.reward.img} alt="" className="object-contain" style={{ width: x.reward.big, height: x.reward.big }} />
              </span>
              <span className="rounded-full bg-success-50 px-2.5 py-0.5 text-xs font-semibold text-[#067647]">Reserved for you</span>
            </div>
          )}
          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="text-[22px] leading-[30px] font-semibold text-balance">{x.title}</span>
            <p className="m-0 max-w-[340px] text-[15px] leading-[22px] text-gray-600 text-pretty">{x.body}</p>
          </div>
          {!afterSpin && (
            <button onClick={spin} className="h-12 cursor-pointer rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold text-gray-900 hover:bg-brand-dark">{spinning ? 'Spinning…' : 'Spin the wheel'}</button>
          )}
          {afterSpin && (
            <div className="flex flex-col gap-3">
              {x.needPhone && (
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-gray-700">Phone number for the link</span>
                  <div className="flex h-11 overflow-hidden rounded-lg border border-gray-300">
                    <span className="flex items-center border-r border-gray-300 px-3 text-[15px] leading-5 font-medium text-gray-700">+45</span>
                    <input value={x.phone} onChange={(e) => x.onPhone(e.target.value)} placeholder="12 34 56 78" inputMode="tel" className="min-w-0 flex-1 border-0 px-3 text-[15px] leading-5 text-gray-900 outline-none" />
                  </div>
                </label>
              )}
              <div className="flex flex-col gap-2">
                <button onClick={x.onFinish} className="h-12 cursor-pointer rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold text-gray-900 hover:bg-brand-dark">Finish my profile</button>
                <button onClick={x.onSend} disabled={x.sendDisabled}
                  className={`flex h-12 items-center justify-center gap-2 rounded-[10px] border border-gray-300 bg-white text-[15px] leading-5 font-semibold ${x.sendDisabled ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer text-gray-700'}`}>
                  <Message size={18} />Text me a link to finish later
                </button>
              </div>
            </div>
          )}
        </>
      )}
      {x.sent && (
        <>
          <div className="flex flex-col items-center gap-3.5 py-2 text-center">
            <span className="flex size-[72px] items-center justify-center rounded-full border-8 border-success-50 bg-[#DCFAE6]"><Check size={26} color="#079455" width={2.2} /></span>
            <span className="text-xl font-semibold">Link sent to {x.phoneLabel}</span>
            <p className="m-0 text-[15px] leading-[22px] text-gray-600 text-pretty">{x.sentText}</p>
          </div>
          <button onClick={x.onClose} className="h-12 cursor-pointer rounded-[10px] border border-gray-300 bg-white text-[15px] leading-5 font-semibold text-gray-700">Close</button>
        </>
      )}
    </div>
  )
}

/** Terms of use / privacy policy bottom sheet */
export function PolicySheet({ policy, onClose, onAccept }: { policy: { title: string; updated: string; sections: { h: string; t: string }[] }; onClose: () => void; onAccept: () => void }) {
  return (
    <>
      <div className="flex justify-center pt-2"><span className="h-1 w-9 rounded-sm bg-gray-300" /></div>
      <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-5 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-lg font-semibold text-gray-900">{policy.title}</span>
          <span className="text-[13px] leading-[18px] text-gray-500">{policy.updated}</span>
        </div>
        <button onClick={onClose} aria-label="Close" className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-gray-100"><Close size={16} color="#344054" width={1.8} /></button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-5 py-4">
        {policy.sections.map((p) => (
          <div key={p.h} className="flex flex-col gap-1">
            <span className="text-[15px] leading-[22px] font-semibold text-gray-900">{p.h}</span>
            <span className="text-sm leading-[21px] text-gray-600 text-pretty">{p.t}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 px-5 pt-3 pb-5">
        <button onClick={onAccept} className="h-12 w-full cursor-pointer rounded-lg border-0 bg-brand text-base font-semibold text-gray-900 hover:bg-brand-dark">Accept and close</button>
      </div>
    </>
  )
}
