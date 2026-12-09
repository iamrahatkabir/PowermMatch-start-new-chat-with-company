'use client'
// PROTOTYPE ONLY — the phone (mobile/flow) and the desktop page (web/flow) side by side, scaled to fit the window.
// Each screen runs its own copy of the flow, so they can be clicked through on their own.
// The lab toolbar's version (A / B) sets how "Profile created" looks on both; "Skip to end" jumps both to Check your answers.
import { useEffect, useState } from 'react'
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { useProfileFlow as useMobileFlow } from '../mobile/flow/useProfileFlow'
import { MobileScreen } from '../mobile/flow/ui/Screens'
import { useProfileFlow as useWebFlow } from '../web/flow/useProfileFlow'
import { DesktopScreen, FlowKeyframes } from '../web/flow/ui/Screens'

type Props = {
  /** 'page' = full "Profile created" page (A), 'sheet' = pop-over / pop-up (B) */
  createdScreen: 'page' | 'sheet'
}

const DOTS = { backgroundColor: '#FFFFFF', backgroundImage: 'radial-gradient(#D0D5DD 1px, transparent 1px)', backgroundSize: '16px 16px' }

const PHONE = { w: 392, h: 846 }
const DESK = { w: 1442, h: 902 }
const GAP = 40
/** room for the screen labels above and the lab toolbar below */
const PAD = { x: 64, y: 140 }

const fit = (W: number, H: number) =>
  Math.round(Math.min(1, (W - PAD.x) / (PHONE.w + GAP + DESK.w), (H - PAD.y) / Math.max(PHONE.h, DESK.h)) * 1000) / 1000

function Label({ children }: { children: string }) {
  return <span className="mb-3 block text-[13px] font-semibold tracking-[0.06em] text-gray-500 uppercase">{children}</span>
}

export function SideBySide({ createdScreen }: Props) {
  const mobile = useMobileFlow({ source: 'direct' })
  const web = useWebFlow({ source: 'direct' })
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const onResize = () => setScale(fit(window.innerWidth, window.innerHeight))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pb-16" style={DOTS}>
      {/* web's keyframes (same as mobile's, plus the longer coin fall for desktop) */}
      <FlowKeyframes />
      <ToolbarActions>
        <button type="button" className={TOOLBAR_BUTTON} title="Go to the last step with demo answers, on both screens"
          onClick={() => { mobile.onDemo(); web.onDemo() }}>Skip to end</button>
      </ToolbarActions>
      <div className="flex flex-none items-start" style={{ gap: GAP, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        <div className="flex flex-col">
          <Label>Mobile</Label>
          <MobileScreen flow={mobile} createdScreen={createdScreen} />
        </div>
        <div className="flex flex-col">
          <Label>Web</Label>
          <DesktopScreen flow={web} createdScreen={createdScreen} />
        </div>
      </div>
    </div>
  )
}
