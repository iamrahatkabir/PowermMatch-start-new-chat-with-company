'use client'
// Lab toolbar buttons to compare Final CTA card gradients (prototype only). Not used now: Dusk was picked (15.12.2026).
// To bring the comparison back: render <CtaSwitch> in A/B/C and pass its value to RecruitersSite `ctaLook`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { CTA_LOOKS, type CtaLook } from '../site/FinalCtaShowcase'

export function CtaSwitch({ value, onChange }: { value: CtaLook; onChange: (v: CtaLook) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(CTA_LOOKS) as CtaLook[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>CTA: {CTA_LOOKS[k].label}</button>
      ))}
    </ToolbarActions>
  )
}
