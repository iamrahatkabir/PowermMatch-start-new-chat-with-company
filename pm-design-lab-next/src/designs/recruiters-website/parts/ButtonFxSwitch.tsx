'use client'
// Lab toolbar buttons to compare Final CTA button effects (prototype only). Not used now: Beam was picked (15.12.2026).
// To bring the comparison back: render <ButtonFxSwitch> in A/B/C and pass its value to RecruitersSite `ctaButtonFx`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { BUTTON_FX, type ButtonFx } from '../site/CtaButtonFx'

export function ButtonFxSwitch({ value, onChange }: { value: ButtonFx; onChange: (v: ButtonFx) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(BUTTON_FX) as ButtonFx[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Button: {BUTTON_FX[k]}</button>
      ))}
    </ToolbarActions>
  )
}
