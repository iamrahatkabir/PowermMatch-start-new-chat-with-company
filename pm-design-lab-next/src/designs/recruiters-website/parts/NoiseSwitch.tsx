'use client'
// Lab toolbar toggle: Final CTA card with or without the noise grain (prototype only). Not used now: noise on is the default (15.12.2026).
// To bring the toggle back: render <NoiseSwitch> in A/B/C and pass its value to RecruitersSite `ctaNoise`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'

export function NoiseSwitch({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <ToolbarActions>
      {([true, false] as const).map((v) => (
        <button key={String(v)} type="button" onClick={() => onChange(v)}
          className={v === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>CTA noise: {v ? 'On' : 'Off'}</button>
      ))}
    </ToolbarActions>
  )
}
