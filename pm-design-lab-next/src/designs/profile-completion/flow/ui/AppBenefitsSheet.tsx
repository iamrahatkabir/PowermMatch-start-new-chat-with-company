'use client'
// "Download the app" pop-up on "Jobs for You": the app's benefits (same 4 cards as the welcome step:
// PowerShop, Free Subscriptions, Salary Swipe, Spin Wheel) in a list the candidate scrolls through,
// with a "Download the app" button that stays at the bottom. Opened by the sticky button on Jobs for You,
// and once on its own APP_PROMPT_SECONDS after landing, before the photo/video pop-up (see JobsForYou).
import { Download, X } from 'lucide-react'
import type { BenefitKey } from '../types'
import { Shop, Subscriptions, Swipe, Wheel } from './BenefitAnimations'
import { BenefitCard } from './StepBody'

type Props = {
  onDownload: () => void
  onClose: () => void
  /** Tap on a gift card / subscription / Salary Swipe / wheel */
  onBenefit?: (key: BenefitKey) => void
}

/** Seconds after landing on Jobs for You before this pop-up opens on its own (once) */
export const APP_PROMPT_SECONDS = 10

const noop = () => {}

export function AppBenefitsSheet({ onDownload, onClose, onBenefit = noop }: Props) {
  return (
    <div className="absolute inset-0 z-[8]" role="dialog" aria-modal aria-labelledby="pm-app-benefits-title">
      <div onClick={onClose} className="absolute inset-0 bg-gray-900/70" style={{ animation: 'pmFade .25s ease both' }} />
      <button onClick={onClose} aria-label="Close"
        className="absolute top-4 right-4 z-[1] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"><X size={20} /></button>

      <div className="absolute inset-x-0 bottom-0 flex h-[85%] flex-col overflow-hidden rounded-t-[24px] bg-white"
        style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)', animation: 'pmSheetUp .35s cubic-bezier(.2,.8,.2,1) both' }}>
        <div className="flex flex-none justify-center pt-2.5 pb-1"><span className="h-1 w-9 rounded-full bg-gray-300" /></div>
        <div className="flex-none px-5 pt-3 pb-4">
          <h2 id="pm-app-benefits-title" className="m-0 text-2xl leading-8 font-semibold text-gray-900">Benefits you will get from PowerMatch</h2>
          <p className="m-0 mt-1 text-[15px] leading-[22px] text-gray-600">Download the PowerMatch app to use your benefits.</p>
        </div>

        {/* benefits: scroll to see them all */}
        <div className="pm-noscrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pb-6 [&>*]:flex-none">
          <BenefitCard title="PowerShop (Gift Cards)" text="Turn PowerPoints into gift cards and win gifts." tint="#F3F8FF">
            <Shop onBenefit={onBenefit} />
          </BenefitCard>
          <BenefitCard title="Free Subscriptions" text="Free subscriptions of Wolt+, TV2 Play, Wash World & More..." tint="#FFF5EE">
            <Subscriptions playing onBenefit={onBenefit} />
          </BenefitCard>
          <BenefitCard title="Salary Swipe" text="Withdraw part of your earned salary early, whenever you need it." tint="#EEFBF3">
            <Swipe playing onClick={() => onBenefit('swipe')} />
          </BenefitCard>
          <BenefitCard title="Spin Wheel" text="Spin weekly for a chance to win Vacation, PS5s, boots, Points etc...." tint="#FEFBE6">
            <div className="h-full"><Wheel playing onClick={() => onBenefit('wheel')} /></div>
          </BenefitCard>
        </div>

        <div className="flex-none border-t border-gray-200 px-5 pt-4 pb-6">
          <button onClick={onDownload}
            className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-brand text-base font-semibold whitespace-nowrap text-gray-900 hover:bg-brand-dark">
            <Download size={20} />Download the app
          </button>
        </div>
      </div>
    </div>
  )
}
