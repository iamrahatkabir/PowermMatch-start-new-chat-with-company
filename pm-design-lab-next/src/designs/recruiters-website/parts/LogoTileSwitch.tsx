'use client'
// Lab toolbar buttons to compare the Final CTA logo tile (prototype only). Not used now: Dark was picked (15.12.2026).
// To bring the comparison back: render <LogoTileSwitch> in A/B/C and pass its value to RecruitersSite `ctaLogoTile`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { LOGO_TILES, type LogoTileStyle } from '../site/FinalCtaShowcase'

export function LogoTileSwitch({ value, onChange }: { value: LogoTileStyle; onChange: (v: LogoTileStyle) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(LOGO_TILES) as LogoTileStyle[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Logo: {LOGO_TILES[k]}</button>
      ))}
    </ToolbarActions>
  )
}
