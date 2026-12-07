'use client'
// PROTOTYPE ONLY — one screen (phone or desktop) on its own, scaled to fit the window, like "Open … full screen".
// Used by the Profile Completion Mobile View and Web View designs.
import { useEffect, useState } from 'react'
import { useProfileFlow } from '../flow/useProfileFlow'
import { DesktopScreen, FlowKeyframes, MobileScreen, type CreatedScreen } from '../flow/ui/Screens'
import type { JobsResult } from '../flow/ui/JobsForYou'
import type { SourceKey } from '../flow/types'
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'

type Props = {
  device: 'mobile' | 'web'
  /** Where the candidate came from; default "Create profile button" */
  source?: SourceKey
  /** Page behind the screen: dark (default) or white with gray dots */
  background?: 'dark' | 'dots'
  /** How the last step looks (default 'page', the full "Profile created" page; 'sheet' = pop-over / pop-up) */
  createdScreen?: CreatedScreen
}

/** Lab switch for what "Jobs for You" shows after the matching map */
const RESULTS: [JobsResult, string, string][] = [
  ['matches', 'Matches', 'Jobs were found'],
  ['missing', 'Missing info', 'No jobs: the candidate has not filled in enough details'],
  ['none', 'No matches yet', 'No jobs right now: we notify them by SMS and email'],
]

const DOTS = { backgroundColor: '#FFFFFF', backgroundImage: 'radial-gradient(#D0D5DD 1px, transparent 1px)', backgroundSize: '16px 16px' }

const fit = (device: Props['device'], W: number, H: number) =>
  Math.round((device === 'mobile' ? Math.min(1.15, (H - 48) / 846, (W - 32) / 392) : Math.min((W - 32) / 1442, (H - 32) / 902)) * 1000) / 1000

export function FullScreenPreview({ device, source = 'direct', background = 'dark', createdScreen = 'page' }: Props) {
  const flow = useProfileFlow({ source })
  const [scale, setScale] = useState(1)
  const [result, setResult] = useState<JobsResult>('matches')
  useEffect(() => {
    const onResize = () => setScale(fit(device, window.innerWidth, window.innerHeight))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [device])

  return (
    <div className={`fixed inset-0 flex items-center justify-center overflow-hidden ${background === 'dark' ? 'bg-gray-900' : ''}`}
      style={background === 'dots' ? DOTS : undefined}>
      <FlowKeyframes />
      {/* Lab toolbar: jump to the last step (Check your answers) with demo answers */}
      <ToolbarActions>
        <button type="button" className={TOOLBAR_BUTTON} title="Go to the last step with demo answers" onClick={flow.onDemo}>Skip to end</button>
        {device === 'mobile' && <>
          <span className="mx-1 h-5 w-px flex-none bg-gray-700" aria-hidden />
          <span className="px-1 text-xs whitespace-nowrap text-gray-400">Jobs</span>
          {RESULTS.map(([k, label, title]) => (
            <button key={k} type="button" title={title} onClick={() => setResult(k)}
              className={k === result ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>{label}</button>
          ))}
        </>}
      </ToolbarActions>
      <div className="flex-none" style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        {device === 'mobile' ? <MobileScreen flow={flow} createdScreen={createdScreen} jobsResult={result} /> : <DesktopScreen flow={flow} createdScreen={createdScreen} />}
      </div>
    </div>
  )
}
