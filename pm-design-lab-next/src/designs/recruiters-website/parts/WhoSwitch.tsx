'use client'
// Lab toolbar buttons to compare the How It Works "Who does what" looks (prototype only; shown on the How It Works page).
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { WHO_LOOKS, type WhoLook } from '../site/WhoDoesWhat'

export function WhoSwitch({ value, onChange }: { value: WhoLook; onChange: (v: WhoLook) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(WHO_LOOKS) as WhoLook[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Who: {WHO_LOOKS[k]}</button>
      ))}
    </ToolbarActions>
  )
}
