'use client'
// The 4 PowerMatch benefit cards (PowerShop, Free Subscriptions, Salary Swipe, Spin Wheel), one under another.
// Same cards as the welcome step. Used by the "Download the app" pop-up and both "Profile created" screens.
import { cx } from '@/lib/cx'
import type { BenefitKey } from '../types'
import { Shop, Subscriptions, Swipe, Wheel } from './BenefitAnimations'
import { BenefitCard } from './StepBody'

type Props = {
  /** Tap on a gift card / subscription / Salary Swipe / wheel */
  onBenefit?: (key: BenefitKey) => void
  className?: string
}

const noop = () => {}

export function BenefitsList({ onBenefit = noop, className }: Props) {
  return (
    <div className={cx('flex flex-col gap-4 text-left [&>*]:flex-none', className)}>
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
