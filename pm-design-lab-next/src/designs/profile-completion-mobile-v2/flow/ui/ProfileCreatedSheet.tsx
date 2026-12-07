'use client'
// Mobile "Profile created" pop-over (Profile Completion Mobile View B).
// A bottom sheet with a curved top slides up over the dimmed screen; the PowerPoints coin sits on the curve.
// Tells the candidate they earned the points, "Redeem in the app" opens App Store / Google Play,
// "What happens next" steps and the benefits scroll below. X (top right corner of the phone, on the dimmed area) closes it.
import { asset } from '../data'
import type { StepView } from '../types'
import { Check, Close } from './icons'
import { CoinRain, NextSteps } from './ProfileCreatedMobile'
import { BenefitsList } from './BenefitsList'

type Props = {
  done: NonNullable<StepView['done']>
  /** App Store / Google Play button */
  onRedeem: () => void
  /** X or "Not now" */
  onClose: () => void
}

const COIN = asset('benefits/coin-star.png')
const points = (n: number) => n.toLocaleString('en-US')

/** Diagonal white light band that slides over the coin; the coin image is the mask so it only lights the coin */
const SHINE = {
  backgroundImage: 'linear-gradient(115deg, transparent 44%, rgba(255,255,255,.55) 48%, rgba(255,255,255,.9) 50%, rgba(255,255,255,.55) 52%, transparent 56%)',
  backgroundSize: '300% 100%',
  backgroundRepeat: 'no-repeat',
  WebkitMaskImage: `url(${COIN})`, maskImage: `url(${COIN})`,
  WebkitMaskSize: 'contain', maskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center', maskPosition: 'center',
  animation: 'pmShine 3s ease-in-out .9s infinite',
}

/** Four-point white sparkle that pops in and out */
function Twinkle({ className, size, delay }: { className: string; size: number; delay: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={`pointer-events-none absolute ${className}`} aria-hidden
      style={{ animation: `pmTwinkle 3s ease-in-out ${delay} infinite`, opacity: 0 }}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" fill="#fff" />
    </svg>
  )
}

export function ProfileCreatedSheet({ done, onRedeem, onClose }: Props) {
  const extra = done.reward && done.reward.kind !== 'PowerPoints' ? done.reward : null
  return (
    <div className="absolute inset-0 z-[6] flex flex-col justify-end" role="dialog" aria-modal="true" aria-labelledby="pm-created-title">
      <div onClick={onClose} className="absolute inset-0 bg-gray-900/70" style={{ animation: 'pmFade .25s ease-out both' }} />
      <button onClick={onClose} aria-label="Close"
        className="absolute top-4 right-4 z-[1] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"
        style={{ animation: 'pmFade .25s ease-out both' }}>
        <Close size={20} />
      </button>

      {/* sheet: coin on the curved top; text + benefits scroll; buttons stay at the bottom */}
      <div className="relative flex max-h-[calc(100%-96px)] flex-col bg-white pt-16 text-center"
        style={{ borderTopLeftRadius: '50% 48px', borderTopRightRadius: '50% 48px', animation: 'pmSheetUp .4s cubic-bezier(.2,.9,.3,1) both' }}>
        {/* coin on the curve, with a soft glow */}
        <span className="pointer-events-none absolute -top-[52px] left-1/2 size-[150px] -translate-x-1/2 rounded-full bg-brand/40 blur-2xl" aria-hidden />
        <span className="absolute -top-[62px] left-1/2 size-[120px] -translate-x-1/2" style={{ animation: 'pmPop .6s cubic-bezier(.3,1.6,.5,1) .25s both' }}>
          <img src={COIN} alt="" className="size-full object-contain" />
          {/* shine: a light band sweeps across the coin every few seconds (masked to the coin's shape) */}
          <span className="pointer-events-none absolute inset-0" aria-hidden style={SHINE} />
          {/* little sparkles that twinkle on the rim */}
          <Twinkle className="top-[14px] right-[16px]" size={18} delay="1.1s" />
          <Twinkle className="bottom-[22px] left-[12px]" size={12} delay="2.2s" />
        </span>

        <div className="pm-noscrollbar min-h-0 flex-1 overflow-y-auto px-6 pt-2 pb-6">
        <div className="flex flex-col items-center gap-2">
          <span className="flex items-center gap-1.5 text-[15px] leading-[22px] font-semibold text-[#079455]">
            <Check size={16} color="#079455" width={2.6} />Profile created
          </span>
          <span id="pm-created-title" className="max-w-[320px] text-[26px] leading-8 font-bold tracking-[-0.01em] text-balance">
            You earned {points(done.points)} PowerPoints
          </span>
          <span className="max-w-[320px] text-[15px] leading-[22px] text-gray-600 text-pretty">
            Redeem them in the PowerMatch app for gift cards, subscriptions and more.
            {extra && <> Your <span className="font-semibold text-gray-900">{extra.title}</span> is waiting there too.</>}
          </span>
        </div>

        {/* What happens next (same steps as version A) */}
        <div className="mt-8 flex flex-col gap-4 text-left">
          <span className="text-lg leading-7 font-semibold text-gray-900">What happens next</span>
          <NextSteps />
        </div>

        {/* PowerMatch benefits: scroll down to see them all */}
        <div className="mt-8 flex flex-col gap-3 text-left">
          <span className="text-lg leading-7 font-semibold text-gray-900">Benefits you will get from PowerMatch</span>
          <BenefitsList />
        </div>
        </div>

        <div className="flex flex-none flex-col gap-1 border-t border-gray-200 px-6 pt-4 pb-6">
          <button onClick={onRedeem}
            className="flex h-[52px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold whitespace-nowrap text-gray-900 hover:bg-brand-dark">
            Redeem in the app
          </button>
        </div>
      </div>
      {/* coins falling over the pop-over */}
      <CoinRain />
    </div>
  )
}
