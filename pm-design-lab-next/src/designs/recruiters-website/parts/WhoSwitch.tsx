'use client'
// Lab toolbar buttons to compare the How It Works "Who does what" looks (prototype only). Not used now: Table was picked
// (18.12.2026). To compare again: render <WhoSwitch> in A/B/C on the How It Works page and pass its value to RecruitersSite `whoLook`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { WHO_COMPARE, WHO_LOOKS, type WhoLook } from '../site/WhoDoesWhat'

export function WhoSwitch({ value, onChange }: { value: WhoLook; onChange: (v: WhoLook) => void }) {
  return (
    <ToolbarActions>
      {WHO_COMPARE.map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Who: {WHO_LOOKS[k]}</button>
      ))}
    </ToolbarActions>
  )
}
