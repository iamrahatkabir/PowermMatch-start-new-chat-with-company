'use client'
// Desktop "Profile created" (Profile Web View V2), same content as the phone versions in Profile Mobile View V2:
// ProfileCreatedWebPage (A) = full page: reward card on the left (coin, +1,000 PowerPoints, What happens next, QR code to redeem),
//   the PowerMatch benefits on the right (two per row, scroll).
// ProfileCreatedWebModal (B) = pop-up over the last screen (Check your answers), dimmed: coin, points, What happens next,
//   benefits (scroll), the QR code stays at the bottom. X or a click outside closes it.
// Both drop coins from the top once when they open.
import { Smartphone } from 'lucide-react'
import { asset } from '../data'
import type { StepView } from '../types'
import { Check, Close } from './icons'
import { CoinRain, NextSteps } from './ProfileCreatedMobile'
import { BenefitsList } from './BenefitsList'
import { QrCode } from './QrCode'

type Done = NonNullable<StepView['done']>

const COIN = asset('benefits/coin-star.png')
const points = (n: number) => n.toLocaleString('en-US')

/** White beams turning slowly behind the coin */
const RAYS = {
  backgroundImage: 'repeating-conic-gradient(from 0deg, rgba(255,255,255,.75) 0deg 7deg, transparent 7deg 22.5deg)',
  WebkitMaskImage: 'radial-gradient(circle, #000 16%, rgba(0,0,0,.45) 36%, transparent 56%)',
  maskImage: 'radial-gradient(circle, #000 16%, rgba(0,0,0,.45) 36%, transparent 56%)',
  animation: 'pmSpin 24s linear infinite',
}

/** Soft yellow at the top that fades into white (no hard edge) */
const GLOW = { background: 'linear-gradient(180deg, #FCF1A8 0%, #FEF8D6 40%, #FFFDF2 70%, #FFFFFF 100%)' }
/** Warm highlight behind the QR code (same tones as the "Complete your details" banner) */
const QR_BG = { background: 'linear-gradient(100deg, #FEF7C3 0%, #FFF4E0 55%, #FFE9D6 100%)' }

const HEADING = 'text-xs font-semibold tracking-[0.06em] text-gray-500 uppercase'
/** Desktop can't install the app, so instead of a Redeem button: a QR code to scan with the phone (dummy for now, see QrCode.tsx) */
function ScanToRedeem({ qrSize = 92 }: { qrSize?: number }) {
  return (
    <div className="flex items-center gap-5 text-left">
      <span className="relative flex-none rounded-xl border border-[#FCE7A2] bg-white p-2 shadow-sm"><QrCode size={qrSize} /></span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-lg leading-7 font-semibold text-gray-900 text-balance">Scan to redeem your PowerPoints</span>
        <span className="text-sm text-gray-600 text-pretty">Point your phone camera at the code to get the PowerMatch app.</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-xs leading-[18px] font-medium text-gray-700"><Smartphone size={14} className="flex-none" />App Store · Google Play</span>
      </span>
    </div>
  )
}

/** Gift card / subscription from where the candidate came from */
function Extra({ done }: { done: Done }) {
  const extra = done.reward && done.reward.kind !== 'PowerPoints' ? done.reward : null
  if (!extra) return null
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 text-left">
      <span className="flex size-11 flex-none items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-white">
        <img src={extra.img} alt="" className="size-9 object-contain" />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-[13px] leading-[18px] text-gray-500">Also waiting in the app</span>
        <span className="truncate text-[15px] leading-[22px] font-semibold" title={extra.title}>{extra.title}</span>
      </div>
    </div>
  )
}

/** A: full page under the PowerMatch header (fills the area where the question card was) */
export function ProfileCreatedWebPage({ done }: { done: Done }) {
  return (
    <div className="grid grid-cols-[460px_minmax(0,1fr)] items-start gap-6 pt-2">
      {/* reward */}
      <div className="flex h-[790px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto pb-2">
          <div className="relative overflow-hidden px-8 pt-6 pb-12 text-center" style={GLOW}>
            <div className="relative flex flex-col items-center gap-3">
              <div className="relative flex size-[104px] items-center justify-center">
                <span className="pointer-events-none absolute top-1/2 left-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                  <span className="absolute inset-0 rounded-full" style={{ ...RAYS, backgroundImage: RAYS.backgroundImage.replace(/255,255,255,\.75/, '248,233,101,.55') }} />
                </span>
                <img src={COIN} alt="" className="relative size-[104px] object-contain" style={{ animation: 'pmPop .6s cubic-bezier(.3,1.6,.5,1) both' }} />
              </div>
              <span className="line-clamp-2 max-w-[380px] text-[28px] leading-[34px] font-bold tracking-[-0.01em] break-words text-balance">
                {done.firstName ? `You're all set, ${done.firstName}` : "You're all set"}
              </span>
              <span className="max-w-[360px] text-[15px] leading-[22px] text-gray-700 text-pretty">Your profile has been created. Now we find the right companies for you.</span>
            </div>
          </div>

          <div className="relative z-[1] mx-8 -mt-9 flex items-center gap-3.5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <span className="flex size-14 flex-none items-center justify-center rounded-xl bg-brand-bg">
              <img src={COIN} alt="" className="size-10 object-contain" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-2xl leading-8 font-bold whitespace-nowrap">+{points(done.points)}</span>
              <span className="text-sm text-gray-600">PowerPoints for creating your profile</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 px-8 pt-5">
            <span className={HEADING}>What happens next</span>
            <NextSteps />
            <Extra done={done} />
          </div>
        </div>
        <div className="flex-none border-t border-[#FCE7A2] px-8 py-4" style={QR_BG}>
          <ScanToRedeem />
        </div>
      </div>

      {/* benefits */}
      <div className="flex h-[790px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex flex-none flex-col gap-0.5 border-b border-gray-200 px-7 py-5">
          <span className="text-xl leading-[30px] font-semibold text-gray-900">Benefits you will get from PowerMatch</span>
          <span className="text-[15px] leading-[22px] text-gray-600">Download the PowerMatch app to use them.</span>
        </div>
        <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto p-7">
          <BenefitsList columns={2} />
        </div>
      </div>
    </div>
  )
}

/** B: pop-up in the middle of the page */
export function ProfileCreatedWebModal({ done, onClose }: { done: Done; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-[8] flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="pm-created-web-title">
      <div onClick={onClose} className="absolute inset-0 bg-gray-900/70" style={{ animation: 'pmFade .25s ease-out both' }} />

      <div className="relative flex max-h-[800px] w-[760px] flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        style={{ animation: 'pmPop .35s cubic-bezier(.2,.9,.3,1.1) both' }}>
        <button onClick={onClose} aria-label="Close"
          className="absolute top-4 right-4 z-[2] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 text-gray-700 hover:bg-white"><Close size={20} /></button>

        <div className="pm-noscrollbar min-h-0 flex-1 overflow-y-auto">
          {/* coin + points */}
          <div className="relative flex flex-col items-center gap-2 overflow-hidden px-10 pt-8 pb-7 text-center" style={GLOW}>
            <span className="pointer-events-none absolute top-[-130px] left-1/2 size-[440px] -translate-x-1/2 rounded-full" aria-hidden
              style={{ ...RAYS, backgroundImage: RAYS.backgroundImage.replace(/255,255,255,\.75/, '248,233,101,.5') }} />
            <img src={COIN} alt="" className="relative size-[104px] object-contain" style={{ animation: 'pmPop .6s cubic-bezier(.3,1.6,.5,1) .15s both' }} />
            <span className="relative mt-1 flex items-center gap-1.5 text-[15px] leading-[22px] font-semibold text-[#079455]">
              <Check size={16} color="#079455" width={2.6} />Profile created
            </span>
            <span id="pm-created-web-title" className="relative max-w-[520px] text-[28px] leading-[34px] font-bold tracking-[-0.01em] text-balance">
              You earned {points(done.points)} PowerPoints
            </span>
            <span className="relative max-w-[480px] text-[15px] leading-[22px] text-gray-600 text-pretty">
              Redeem them in the PowerMatch app for gift cards, subscriptions and more.
            </span>
          </div>

          <div className="flex flex-col gap-8 px-10 pt-7 pb-8">
            <div className="flex flex-col gap-4">
              <span className={HEADING}>What happens next</span>
              <NextSteps />
              <Extra done={done} />
            </div>
            <div className="flex flex-col gap-4">
              <span className={HEADING}>Benefits you will get from PowerMatch</span>
              <BenefitsList columns={2} />
            </div>
          </div>
        </div>

        <div className="flex-none border-t border-[#FCE7A2] px-10 py-5" style={QR_BG}>
          <ScanToRedeem />
        </div>
      </div>
      <CoinRain wide />
    </div>
  )
}
