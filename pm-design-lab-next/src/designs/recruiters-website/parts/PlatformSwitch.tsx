'use client'
// Lab toolbar buttons to compare the two Platform section versions in version A (prototype only).
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'

export type PlatformLook = 'static' | 'motion'

const OPTIONS: [PlatformLook, string][] = [['static', 'Platform: Static'], ['motion', 'Platform: Motion']]

export function PlatformSwitch({ value, onChange }: { value: PlatformLook; onChange: (v: PlatformLook) => void }) {
  return (
    <ToolbarActions>
      {OPTIONS.map(([k, label]) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>{label}</button>
      ))}
    </ToolbarActions>
  )
}
