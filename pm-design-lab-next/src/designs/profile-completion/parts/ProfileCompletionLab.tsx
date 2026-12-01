'use client'
// PROTOTYPE ONLY — the design canvas: control bar (demo data, reset, "Came from", exit popup)
// and the phone and desktop screens side by side. Full-screen views are their own designs
// (Profile Completion Mobile View / Web View, see FullScreenPreview.tsx).
import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { useProfileFlow } from '../flow/useProfileFlow'
import { DesktopScreen, FlowKeyframes, MobileScreen } from '../flow/ui/Screens'
import type { SourceKey } from '../flow/types'

const SOURCES: [SourceKey, string][] = [['direct', 'Create profile button'], ['spin', 'Spin wheel'], ['gift', 'Gift card (IKEA)'], ['sub', 'Subscription (Wolt+)']]
const CHIP = 'h-8 cursor-pointer rounded-full px-3 text-[13px] leading-[18px] font-medium whitespace-nowrap'
const DASHED = cx(CHIP, 'border border-dashed border-gray-400 bg-transparent text-gray-700')

export function ProfileCompletionLab() {
  const flow = useProfileFlow()
  const frame = (label: string, node: ReactNode) => (
    <div className="flex flex-none flex-col gap-3">
      <span className="text-sm font-semibold text-gray-600">{label}</span>
      {node}
    </div>
  )

  return (
    <div className="flex min-h-screen min-w-max flex-col gap-8 bg-gray-100 p-12 text-gray-900">
      <FlowKeyframes />
      <div className="flex max-w-[1900px] flex-col gap-3">
        <span className="text-sm font-semibold text-gray-700">Create profile · step by step (one question per screen)</span>
        <div className="flex flex-wrap gap-1.5">
          <button onClick={flow.onDemo} className={DASHED}>Fill demo data</button>
          <button onClick={flow.onRestart} className={DASHED}>Reset</button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="pr-1 text-[13px] leading-[18px] font-medium text-gray-600">Came from</span>
          {SOURCES.map(([key, label]) => (
            <button key={key} onClick={() => flow.setSource(key)}
              className={cx(CHIP, 'border', flow.source === key ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300 bg-white text-gray-700')}>{label}</button>
          ))}
          <button onClick={flow.onShowExit} className={DASHED}>Show exit popup (desktop)</button>
        </div>
      </div>

      <div className="flex items-start gap-20">
        {frame('Mobile · 390', <MobileScreen flow={flow} />)}
        {frame('Web · 1440', <DesktopScreen flow={flow} />)}
      </div>
    </div>
  )
}
