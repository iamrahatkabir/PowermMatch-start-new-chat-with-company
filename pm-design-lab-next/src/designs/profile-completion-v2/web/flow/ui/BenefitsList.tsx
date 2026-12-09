'use client'
// The PowerMatch benefit cards (Tiers, PowerShop, Free Subscriptions, Salary Swipe, Spin Wheel), one under another.
// Same cards as the welcome step, plus PowerMatch Tiers (short version of the app's "Tier benefits" screen). Used by the "Download the app" pop-up and both "Profile created" screens.
import { ChevronRight } from 'lucide-react'
import { cx } from '@/lib/cx'
import { asset } from '../data'
import type { BenefitKey } from '../types'
import { Shop, Subscriptions, Swipe, Wheel } from './BenefitAnimations'
import { BenefitCard } from './StepBody'

type Props = {
  /** Tap on a gift card / subscription / Salary Swipe / wheel */
  onBenefit?: (key: BenefitKey) => void
  className?: string
  /** 2 = two cards per row (desktop) */
  columns?: 1 | 2
}

const noop = () => {}

/** The 3 tiers, lowest first (colors from the tier badges) */
const TIERS = [
  { name: 'Holdspiller', req: 'Start here', color: '#F5B800' },
  { name: 'Stamspiller', req: '300 hrs', color: '#2E6BF0' },
  { name: 'Anfører', req: '650 hrs', color: '#F0641E' },
]

/** PowerMatch Tiers: the tier badges picture + the 3 steps with the hours they need */
function Tiers() {
  return (
    <div className="flex h-full flex-col items-center justify-between">
      <img src={asset('benefits/tiers.png')} alt="Holdspiller, Stamspiller and Anfører tier badges" className="h-[124px] w-auto object-contain" />
      <div className="flex w-full items-center justify-between gap-1">
        {TIERS.map((t, i) => (
          <div key={t.name} className="flex min-w-0 items-center gap-1">
            {i > 0 && <ChevronRight size={14} className="flex-none text-gray-400" />}
            <span className="flex min-w-0 flex-col">
              <span className="flex items-center gap-1.5 text-[13px] leading-[18px] font-semibold text-gray-900">
                <span className="size-2 flex-none rotate-45 rounded-[2px]" style={{ background: t.color }} />
                <span className="truncate">{t.name}</span>
              </span>
              <span className="truncate pl-3.5 text-xs leading-4 text-gray-500">{t.req}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BenefitsList({ onBenefit = noop, className, columns = 1 }: Props) {
  return (
    <div className={cx(columns === 2 ? 'grid grid-cols-2 gap-4' : 'flex flex-col gap-4', 'text-left [&>*]:flex-none', className)}>
      <BenefitCard title="PowerMatch Tiers" text="Work more, move up the tiers and unlock up to 1.25× points per hour." tint="#FFF3E6">
        <Tiers />
      </BenefitCard>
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
  )
}
