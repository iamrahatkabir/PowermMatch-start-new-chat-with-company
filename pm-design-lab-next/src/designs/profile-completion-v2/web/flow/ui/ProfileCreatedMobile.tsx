'use client'
// Mobile "Profile created" screen (last step, Profile Completion Mobile View only).
// Yellow hero with the PowerPoints coin, a +1,000 PowerPoints card over its edge,
// "What happens next" (created → matching → notification), the PowerMatch benefits (scroll), and the sticky buttons.
import { cx } from '@/lib/cx'
import { asset } from '../data'
import type { StepView } from '../types'
import { Handshake } from 'lucide-react'
import { Bell, Check } from './icons'
import { BenefitsList } from './BenefitsList'

type Props = {
  done: NonNullable<StepView['done']>
  logo: string
  /** "Redeem coins in the app": opens App Store / Google Play */
  onRedeem: () => void
}

type NextStep = { title: string; text: string; state: 'done' | 'now' | 'later' }

const STEPS: NextStep[] = [
  { title: 'Profile created', text: 'Your profile is saved and ready.', state: 'done' },
  { title: 'Matching you with companies', text: 'PowerMatch matches you with companies that need your skills.', state: 'now' },
  { title: 'Get notified', text: 'Get notified in the PowerMatch mobile app when new matches are ready.', state: 'later' },
]

/** "What happens next": profile created → matching → get notified in the app (also used by the pop-over, ProfileCreatedSheet) */
export function NextSteps() {
  return (
    <ol className="m-0 flex list-none flex-col p-0">
      {STEPS.map((s, i) => (
        <li key={s.title} className="flex gap-3.5">
          <div className="flex flex-none flex-col items-center">
            <span className={cx('relative flex size-9 items-center justify-center rounded-full',
              s.state === 'done' && 'bg-[#DCFAE6]', s.state === 'now' && 'bg-brand', s.state === 'later' && 'border border-gray-200 bg-white')}>
              {s.state === 'done' && <Check size={18} color="#079455" width={2.6} />}
              {s.state === 'now' && <><span className="absolute inset-0 rounded-full bg-brand" style={{ animation: 'pmRing 1.8s ease-out infinite' }} /><Handshake size={18} color="#101828" strokeWidth={2} className="relative" /></>}
              {s.state === 'later' && <Bell size={18} color="#667085" />}
            </span>
            {i < STEPS.length - 1 && <span className={cx('my-1 w-0.5 flex-1 rounded-full', s.state === 'done' ? 'bg-[#75E0A7]' : 'bg-gray-200')} />}
          </div>
          <div className={cx('flex min-w-0 flex-col gap-0.5 pt-1.5', i < STEPS.length - 1 && 'pb-5')}>
            <span className="text-base font-semibold">{s.title}</span>
            <span className="text-sm text-gray-600 text-pretty">{s.text}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Small four-point sparkle */
function Sparkle({ className, size = 14 }: { className: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={cx('absolute', className)} aria-hidden>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" fill="currentColor" />
    </svg>
  )
}

const points = (n: number) => n.toLocaleString('en-US')

/** PowerPoints coin (transparent PNG from the owner) */
const COIN = asset('benefits/coin-star.png')

/** Light rays behind the coin: white beams fading out from the center, turning slowly */
const RAYS = {
  backgroundImage: 'repeating-conic-gradient(from 0deg, rgba(255,255,255,.75) 0deg 7deg, transparent 7deg 22.5deg)',
  WebkitMaskImage: 'radial-gradient(circle, #000 16%, rgba(0,0,0,.45) 36%, transparent 56%)',
  maskImage: 'radial-gradient(circle, #000 16%, rgba(0,0,0,.45) 36%, transparent 56%)',
  animation: 'pmSpin 24s linear infinite',
}


/** Coins that drop from the top once when the screen opens: left %, size px, delay s, fall time s, spin deg */
const COINS: [number, number, number, number, number][] = [
  [6, 34, 0, 1.6, 300], [18, 26, 0.35, 1.9, -260], [30, 40, 0.15, 1.5, 200], [42, 28, 0.6, 2, -320],
  [52, 36, 0.05, 1.7, 280], [63, 24, 0.45, 2.1, -220], [74, 38, 0.25, 1.6, 340], [86, 30, 0.7, 1.9, -280],
  [94, 26, 0.1, 1.8, 240], [12, 30, 0.9, 1.7, -300], [36, 24, 1.05, 2, 260], [58, 32, 0.85, 1.6, -240],
  [80, 26, 1.15, 1.9, 300], [24, 36, 1.3, 1.7, 220], [68, 28, 1.4, 1.8, -260], [46, 30, 1.6, 1.6, 320],
]

/** Coins falling from the top of the screen (also used by the pop-over, ProfileCreatedSheet).
 *  `wide` (desktop, Profile Web View V2): 3 waves of bigger coins over the whole 1440 × 900 page. */
export function CoinRain({ wide = false }: { wide?: boolean }) {
  const coins = wide
    ? [0, 1, 2].flatMap((w) => COINS.map(([left, size, delay, dur, spin]): [number, number, number, number, number] =>
      [(left + w * 4) % 100, Math.round(size * 1.5), delay + w * 0.55, dur + 0.3, spin]))
    : COINS
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
      {coins.map(([left, size, delay, dur, spin], i) => (
        <img key={i} src={COIN} alt="" className="absolute top-0 object-contain"
          style={{ left: `${left}%`, width: size, height: size, marginLeft: -size / 2, opacity: 0, ['--spin' as string]: `${spin}deg`, ['--fall' as string]: wide ? '980px' : '860px',
            animation: `pmCoinFall ${dur}s cubic-bezier(.45,.05,.75,.6) ${delay}s 1 forwards` }} />
      ))}
    </div>
  )
}

export function ProfileCreatedMobile({ done, logo, onRedeem }: Props) {
  const extra = done.reward && done.reward.kind !== 'PowerPoints' ? done.reward : null
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <CoinRain />
      <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto pb-6">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-b-[32px] bg-brand px-5 pt-4 pb-16 text-center">
          <img src={logo} alt="PowerMatch" className="relative h-6 brightness-0" />
          <Sparkle className="top-[78px] left-9 text-white" size={18} />
          <Sparkle className="top-[150px] right-10 text-white" size={14} />
          <Sparkle className="top-[214px] left-14 text-white/80" size={10} />
          <Sparkle className="top-[96px] right-20 text-gray-900/15" size={10} />
          <div className="relative flex flex-col items-center gap-3 pt-5">
            {/* coin with light rays shining out from behind it (slowly turning) and a soft glow */}
            <div className="relative flex size-[120px] items-center justify-center">
              <span className="pointer-events-none absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <span className="absolute inset-0 rounded-full" style={RAYS} />
              </span>
              <span className="pointer-events-none absolute top-1/2 left-1/2 size-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 blur-2xl" aria-hidden />
              <img src={COIN} alt="" className="relative size-[120px] object-contain" style={{ animation: 'pmPop .6s cubic-bezier(.3,1.6,.5,1) both' }} />
            </div>
            <span className="line-clamp-2 max-w-[320px] text-[28px] leading-[34px] font-bold tracking-[-0.01em] break-words text-balance">
              {done.firstName ? `You're all set, ${done.firstName}` : "You're all set"}
            </span>
            <span className="max-w-[300px] text-[15px] leading-[22px] text-gray-800 text-pretty">Your profile has been created. Now we find the right companies for you.</span>
          </div>
        </div>

        {/* PowerPoints earned */}
        <div className="relative z-[1] mx-5 -mt-11 flex items-center gap-3.5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <span className="flex size-14 flex-none items-center justify-center rounded-xl bg-brand-bg">
            <img src={COIN} alt="" className="size-10 object-contain" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-2xl leading-8 font-bold whitespace-nowrap">+{points(done.points)}</span>
            <span className="text-sm text-gray-600">PowerPoints for creating your profile</span>
          </div>
        </div>

        {/* What happens next */}
        <div className="flex flex-col gap-4 px-5 pt-7">
          <span className="text-xs font-semibold tracking-[0.06em] text-gray-500 uppercase">What happens next</span>
          <NextSteps />
        </div>

        {/* Reward from where the candidate came from (gift card / subscription) */}
        {extra && (
          <div className="mx-5 mt-6 flex items-center gap-3 rounded-xl border border-gray-200 p-3">
            <span className="flex size-11 flex-none items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-white">
              <img src={extra.img} alt="" className="size-9 object-contain" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-[13px] leading-[18px] text-gray-500">Also waiting in the app</span>
              <span className="truncate text-[15px] leading-[22px] font-semibold">{extra.title}</span>
            </div>
          </div>
        )}

        {/* PowerMatch benefits: scroll down to see them all (the buttons stay at the bottom) */}
        <div className="mx-5 mt-8 flex flex-col gap-3">
          <span className="text-xs font-semibold tracking-[0.06em] text-gray-500 uppercase">Benefits you will get from PowerMatch</span>
          <BenefitsList />
        </div>
      </div>

      <div className="flex flex-none flex-col gap-2 border-t border-gray-200 px-5 pt-4 pb-6">
        <button onClick={onRedeem} className="flex h-[52px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold whitespace-nowrap text-gray-900 hover:bg-brand-dark">Redeem coins in the app</button>
      </div>
    </div>
  )
}
