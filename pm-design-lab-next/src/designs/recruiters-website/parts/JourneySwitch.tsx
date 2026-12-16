'use client'
// Lab toolbar buttons to compare Journey section layouts (prototype only). Not used now: Story (motion right) was picked (16.12.2026).
// To bring the comparison back: render <JourneySwitch> in A/B/C and pass its value to RecruitersSite `journeyLayout`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { JOURNEY_LAYOUTS, type JourneyLayout } from '../site/JourneyShowcase'

export function JourneySwitch({ value, onChange }: { value: JourneyLayout; onChange: (v: JourneyLayout) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(JOURNEY_LAYOUTS) as JourneyLayout[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Journey: {JOURNEY_LAYOUTS[k]}</button>
      ))}
    </ToolbarActions>
  )
}
