'use client'
// "Jobs for You" pop-up: asks for the profile photo and/or video the candidate skipped in the flow,
// with PowerPoints for each. Opens FIRST_PROMPT_SECONDS after the "Download the app" pop-up is closed, then again every REPROMPT_SECONDS
// while something is still missing (see JobsForYou). A button opens the photo / video page (UploadStep).
import { Camera, Check, UserRound, Video, X } from 'lucide-react'
import { asset } from '../data'

/** PowerPoints for each item (photo, video) */
export const UPLOAD_POINTS = 100
/** Seconds after the "Download the app" pop-up is closed before the first upload pop-up */
export const FIRST_PROMPT_SECONDS = 10
/** Seconds of exploring matches before it asks again */
export const REPROMPT_SECONDS = 120

const COIN = asset('benefits/coin-star.png')

export type Missing = { photo: boolean; video: boolean }
export type UploadItem = 'photo' | 'video'

type Props = {
  /** items skipped in the flow */
  asked: UploadItem[]
  /** items added since (here) */
  added: UploadItem[]
  /** open the photo / video page */
  onAdd: (item: UploadItem) => void
  onClose: () => void
}

const ITEMS: Record<UploadItem, { add: string; done: string; Icon: typeof Camera }> = {
  photo: { add: 'Add profile photo', done: 'Photo added', Icon: Camera },
  video: { add: 'Record short video', done: 'Video added', Icon: Video },
}

export function UploadPrompt({ asked, added, onAdd, onClose }: Props) {
  const left = asked.filter((k) => !added.includes(k))
  const allDone = !left.length
  const leftPoints = left.length * UPLOAD_POINTS

  const title = allDone ? `You earned ${added.length * UPLOAD_POINTS} PowerPoints`
    : left.length === 2 ? `Earn ${leftPoints} PowerPoints`
    : `Earn ${UPLOAD_POINTS} more PowerPoints`
  const text = allDone ? 'Your profile is complete. Companies can now see who you are.'
    : left.length === 2 ? 'Add a profile photo and a short video. Companies contact profiles with a photo and video more often.'
    : left[0] === 'photo' ? 'Add a profile photo. Companies contact profiles with a photo more often.'
    : 'Record a short video. It shows companies who you are before they call.'

  return (
    <div className="absolute inset-0 z-[8]" role="dialog" aria-modal aria-label={title}>
      <div onClick={onClose} className="absolute inset-0 bg-gray-900/70" style={{ animation: 'pmFade .25s ease both' }} />
      <button onClick={onClose} aria-label="Close"
        className="absolute top-4 right-4 z-[1] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white hover:bg-white/25"><X size={20} /></button>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center rounded-t-[24px] bg-white px-5 pt-8 pb-8 text-center"
        style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)', animation: 'pmSheetUp .35s cubic-bezier(.2,.8,.2,1) both' }}>
        {/* empty avatar with the coin on it */}
        <span className="relative flex size-24 items-center justify-center rounded-full border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400">
          {allDone ? <Check size={40} className="text-[#079455]" style={{ animation: 'pmPop .4s ease-out both' }} /> : <UserRound size={44} />}
          <img src={COIN} alt="" className="absolute -right-2 -bottom-1 size-11 object-contain" style={{ animation: 'pmPop .5s .2s ease-out both' }} />
        </span>

        <h2 className="m-0 mt-5 text-2xl leading-8 font-semibold text-gray-900">{title}</h2>
        <p className="m-0 mt-2 max-w-[310px] text-[15px] leading-[22px] text-gray-600">{text}</p>

        <div className="mt-6 flex w-full flex-col gap-2.5">
          {asked.map((k) => {
            const { add: label, done, Icon } = ITEMS[k]
            return added.includes(k) ? (
              <div key={k} className="flex h-12 items-center gap-2 rounded-xl border border-[#ABEFC6] bg-[#ECFDF3] px-4 text-[15px] font-medium text-[#067647]" style={{ animation: 'pmPop .35s ease-out both' }}>
                <Check size={18} />{done}<span className="ml-auto whitespace-nowrap">+{UPLOAD_POINTS} PowerPoints</span>
              </div>
            ) : (
              <button key={k} onClick={() => onAdd(k)}
                className="flex h-12 cursor-pointer items-center gap-2.5 rounded-xl border-0 bg-brand px-4 text-base font-semibold text-gray-900 hover:bg-brand-dark">
                <Icon size={20} />{label}
                <span className="ml-auto flex items-center gap-1 text-sm whitespace-nowrap text-gray-900">
                  <img src={COIN} alt="" className="size-[18px] object-contain" />+{UPLOAD_POINTS}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
