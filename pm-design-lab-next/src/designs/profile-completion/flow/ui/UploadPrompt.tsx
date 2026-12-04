'use client'
// "Jobs for You" pop-up: asks for the profile photo and/or video the candidate skipped in the flow,
// with PowerPoints for each. Opens FIRST_PROMPT_SECONDS after the "Download the app" pop-up is closed, then again every REPROMPT_SECONDS
// while something is still missing (see JobsForYou). A row opens the photo / video page (UploadStep).
// Design: owner's screenshot (yellow rays + coin, "Earn up to … PP", a checklist row per item).
import { Check, ChevronRight, X } from 'lucide-react'
import { asset } from '../data'

/** PowerPoints for each item (photo, video, work experience, courses, preferred tasks) */
export const UPLOAD_POINTS = 100
/** Seconds after the "Download the app" pop-up is closed before the first upload pop-up */
export const FIRST_PROMPT_SECONDS = 10
/** Seconds of exploring matches before it asks again */
export const REPROMPT_SECONDS = 120

const COIN = asset('benefits/coin-star.png')

export type Missing = { photo: boolean; video: boolean; experience: boolean; courses: boolean; tasks: boolean }
export type UploadItem = keyof Missing
/** Order of the rows in the pop-up */
export const UPLOAD_ITEMS: UploadItem[] = ['photo', 'video', 'experience', 'courses', 'tasks']

type Props = {
  /** items skipped in the flow */
  asked: UploadItem[]
  /** items added since (here) */
  added: UploadItem[]
  /** open the photo / video page */
  onAdd: (item: UploadItem) => void
  onClose: () => void
}

const ITEMS: Record<UploadItem, { title: string; text: string }> = {
  photo: { title: 'Add a profile photo', text: 'Stand out among applicants' },
  video: { title: 'Upload a profile video', text: 'Quick 15-second clip' },
  experience: { title: 'Add work experience', text: 'Where you have worked before' },
  courses: { title: 'Add your courses', text: 'First aid, scaffolding & more' },
  tasks: { title: 'Pick your preferred tasks', text: 'What you like to work with' },
}

/** Soft light rays fanning out from behind the coin, fading out downwards */
const RAYS = {
  backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 26%, rgba(255,255,255,.6) 0deg 7deg, transparent 7deg 16deg)',
  WebkitMaskImage: 'linear-gradient(to bottom, #000 30%, transparent 100%)',
  maskImage: 'linear-gradient(to bottom, #000 30%, transparent 100%)',
}

/** The checklist rows (one per missing item): tap → the item's page; done → green check + points.
 *  Used in this pop-up and on "Jobs for You" when there are no jobs because details are missing. */
export function Checklist({ asked, added, onAdd, className }: Pick<Props, 'asked' | 'added' | 'onAdd'> & { className?: string }) {
  return (
    <div className={`flex w-full flex-col gap-3 text-left ${className ?? ''}`}>
      {asked.map((k) => {
        const done = added.includes(k)
        const row = (
          <>
            {done
              ? <span className="flex size-6 flex-none items-center justify-center rounded-full bg-[#17B26A] text-white" style={{ animation: 'pmPop .35s ease-out both' }}><Check size={15} strokeWidth={3} /></span>
              : <span className="size-6 flex-none rounded-full border-2 border-gray-400" />}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-base leading-6 font-medium text-gray-900">{ITEMS[k].title}</span>
              <span className="truncate text-sm leading-5 text-gray-500">{ITEMS[k].text}</span>
            </span>
            {done
              ? <span className="flex-none text-base font-medium whitespace-nowrap text-[#DC6803]">+{UPLOAD_POINTS} PP</span>
              : <ChevronRight size={22} className="flex-none text-gray-600" />}
          </>
        )
        const cls = 'flex min-h-[72px] w-full items-center gap-4 rounded-2xl border border-gray-200 bg-white px-4 py-3'
        return done
          ? <div key={k} className={cls}>{row}</div>
          : <button key={k} onClick={() => onAdd(k)} className={`${cls} cursor-pointer text-left hover:bg-gray-50`}>{row}</button>
      })}
    </div>
  )
}

export function UploadPrompt({ asked, added, onAdd, onClose }: Props) {
  const left = asked.filter((k) => !added.includes(k))
  const allDone = !left.length
  const title = allDone ? `You earned ${added.length * UPLOAD_POINTS} PP` : `Earn up to ${left.length * UPLOAD_POINTS} PP`
  const text = allDone ? 'Spend your points in PowerShop.' : 'Rack up points you can spend in PowerShop.'

  return (
    <div className="absolute inset-0 z-[8]" role="dialog" aria-modal aria-label={title}>
      <div onClick={onClose} className="absolute inset-0 bg-gray-900/70" style={{ animation: 'pmFade .25s ease both' }} />

      <div className="pm-noscrollbar absolute inset-x-0 bottom-0 max-h-[calc(100%-48px)] overflow-x-hidden overflow-y-auto rounded-t-[24px] bg-white px-4 pt-8 pb-8 text-center"
        style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)', animation: 'pmSheetUp .35s cubic-bezier(.2,.8,.2,1) both' }}>
        {/* yellow glow with light rays behind the coin */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[320px]" aria-hidden
          style={{ background: 'linear-gradient(180deg, #FCE7A2 0%, #FEF3D0 40%, #FFFFFF 100%)' }} />
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[320px]" aria-hidden style={RAYS} />

        <button onClick={onClose} aria-label="Close"
          className="absolute top-4 right-4 z-[1] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/80 text-gray-700 hover:bg-white"><X size={20} /></button>

        <div className="relative flex flex-col items-center">
          <img src={COIN} alt="" className="size-32 object-contain" style={{ animation: 'pmPop .6s cubic-bezier(.3,1.6,.5,1) both' }} />
          <h2 className="m-0 mt-3 text-[28px] leading-9 font-bold tracking-[-0.01em] text-gray-900">{title}</h2>
          <p className="m-0 mt-1.5 max-w-[320px] text-[15px] leading-[22px] text-gray-600">{text}</p>

          <Checklist asked={asked} added={added} onAdd={onAdd} className="mt-6" />
        </div>
      </div>
    </div>
  )
}
