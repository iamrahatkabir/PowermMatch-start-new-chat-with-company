'use client'
// Lab toolbar buttons to compare the two Your Journey styles (prototype only).
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'

export type JourneyStyle = 'steps' | 'scroll'

const OPTIONS: [JourneyStyle, string][] = [['steps', 'Journey: Steps'], ['scroll', 'Journey: Scroll']]

export function JourneySwitch({ value, onChange }: { value: JourneyStyle; onChange: (v: JourneyStyle) => void }) {
  return (
    <ToolbarActions>
      {OPTIONS.map(([k, label]) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>{label}</button>
      ))}
    </ToolbarActions>
  )
}
