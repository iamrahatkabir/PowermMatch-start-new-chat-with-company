'use client'
// Full-screen photo / video / work experience / courses / preferred tasks page, opened from the PowerPoints pop-up on "Jobs for You".
// Reuses the same step UI as the profile creation flow (StepBody photo / video / company input + year / pick lists), with a back button and a save button.
// Prototype: camera and microphone count as allowed (no permission dialogs here).
import { useState } from 'react'
import type { PrimaryAction, StepView } from '../types'
import { ArrowLeft } from './icons'
import { PrimaryButton } from './PrimaryButton'
import { StepBody } from './StepBody'
import { COMPANIES, COURSES, NOW_Y, TASKS } from '../data'
import { initials as initialsOf, toggle } from '../flow'
import { UPLOAD_POINTS, type UploadItem } from './UploadPrompt'

type Props = {
  item: UploadItem
  logo: string
  /** shown in the photo circle once a photo is added */
  initials: string
  /** what the candidate's job is (video tips) */
  role?: string
  onSave: () => void
  onBack: () => void
}

const noop = () => {}

const HEADER: Record<UploadItem, string> = { photo: 'Profile photo', video: 'Video introduction', experience: 'Work experience', courses: 'Courses', tasks: 'Preferred tasks' }
const SAVE: Record<UploadItem, string> = { photo: 'photo', video: 'video', experience: 'experience', courses: 'courses', tasks: 'tasks' }

export function UploadStep({ item, logo, initials, role = 'carpenter', onSave, onBack }: Props) {
  const [has, setHas] = useState(false)
  const [stage, setStage] = useState<'idle' | 'prep' | 'test'>('idle')
  // "The bars are not moving": same help as in the flow (how to allow the microphone, Try again)
  const [micOff, setMicOff] = useState(false)
  // work experience: last company + the year they started there
  const [company, setCompany] = useState('')
  const [from, setFrom] = useState('')
  const q = company.trim().toLowerCase()
  const sugg = q ? COMPANIES.filter((c) => c.toLowerCase().includes(q) && c.toLowerCase() !== q).slice(0, 4) : []
  const years = Array.from({ length: 40 }, (_, i) => String(NOW_Y - i))
  // courses / preferred tasks: pick all that fit (same lists as the flow)
  const [picked, setPicked] = useState<string[]>([])
  const pick = (list: string[]) => list.map((v) => ({ label: v, on: picked.includes(v), onClick: () => setPicked((p) => toggle(p, v)) }))

  const view: StepView = item === 'courses'
    ? { title: 'Do you have any of these courses?', sub: 'Pick all you have.', hasHelp: false, multi: pick(COURSES) }
    : item === 'tasks'
    ? { title: 'Which tasks would you prefer to work with?', sub: 'Pick all you like.', hasHelp: false, multi: pick(TASKS) }
    : item === 'experience'
    ? {
      title: 'Where was your last job?', sub: 'Companies like to see where you have worked.', hasHelp: false,
      input: {
        label: 'Company', value: company, placeholder: 'Enter company name', inputMode: 'text', onChange: setCompany, onEnter: noop,
        suggestions: sugg.map((c) => ({ label: c, initial: initialsOf(c), onClick: () => setCompany(c) })),
      },
      year: { list: years, value: from, onChange: setFrom, label: 'Year you started' },
    }
    : item === 'photo'
    ? {
      title: 'Add a profile photo', sub: 'A clear photo of your face helps companies recognise you.', hasHelp: false,
      photo: { has, initials, camDenied: false, onTake: () => setHas(true), onUpload: () => setHas(true), onRemove: () => setHas(false) },
    }
    : {
      title: 'Record a short video', sub: 'Profiles with a video are contacted more often.', hasHelp: false,
      video: {
        stage: has ? 'has' : stage,
        onRecord: () => setStage('test'),
        perms: [{ label: 'Camera', kind: 'cam', status: 'granted' }, { label: 'Microphone', kind: 'mic', status: micOff ? 'denied' : 'granted' }],
        deniedTitle: micOff ? 'Microphone is blocked, so companies cannot hear you' : null,
        fix: ['iPhone: Settings → Safari → Microphone → Allow', 'Android/Chrome: tap the lock icon next to the address → Microphone → Allow'],
        onAsk: () => { setMicOff(false); setStage('test') }, askLabel: micOff ? 'Try again' : 'Allow camera and microphone',
        onStart: () => setHas(true), onNoSound: () => { setMicOff(true); setStage('prep') }, onAgain: () => { setHas(false); setStage('test') },
        tips: ['Your name and where you live', `Your experience as ${role}`, 'What work you are looking for'],
      },
    }

  const ready = item === 'experience' ? company.trim().length > 1 && !!from
    : item === 'courses' || item === 'tasks' ? picked.length > 0
    : has
  const save: PrimaryAction = {
    show: true, arrow: false, disabled: !ready, tone: ready ? 'brand' : 'disabled', onClick: onSave,
    label: `Save ${SAVE[item]} · +${UPLOAD_POINTS} PowerPoints`,
  }

  return (
    <div className="absolute inset-0 z-[9] flex flex-col bg-white" style={{ animation: 'pmFade .25s ease-out both' }}>
      <div className="flex h-[60px] flex-none items-center px-5">
        <img src={logo} alt="PowerMatch" className="h-6" />
      </div>
      <div className="flex min-h-[68px] flex-none items-center gap-3 border-b border-gray-200 py-2.5 pr-4 pl-3">
        <button onClick={onBack} aria-label="Back" className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent"><ArrowLeft size={22} color="#344054" /></button>
        <span className="min-w-0 flex-1 truncate text-lg leading-[26px] font-semibold text-gray-900">{HEADER[item]}</span>
      </div>
      <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto px-5 pt-6 pb-8">
        <StepBody view={view} mobile onHelp={noop} onBenefit={noop} />
      </div>
      <div className="flex flex-none flex-col gap-2 border-t border-gray-200 px-5 pt-4 pb-6">
        <PrimaryButton p={save} className="h-[52px]" />
      </div>
    </div>
  )
}
