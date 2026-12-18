'use client'
// Lab toolbar buttons to compare the How It Works money journey looks (prototype only). Not used now: Simple was picked
// (18.12.2026). To bring the comparison back: render <MoneyFlowSwitch> in A/B/C on the How It Works page and pass its
// value to RecruitersSite `moneyFlowLook`.
import { TOOLBAR_BUTTON, ToolbarActions } from '@/lab/ToolbarSlot'
import { MONEY_FLOW_LOOKS, type MoneyFlowLook } from '../site/MoneyFlow'

export function MoneyFlowSwitch({ value, onChange }: { value: MoneyFlowLook; onChange: (v: MoneyFlowLook) => void }) {
  return (
    <ToolbarActions>
      {(Object.keys(MONEY_FLOW_LOOKS) as (keyof typeof MONEY_FLOW_LOOKS)[]).map((k) => (
        <button key={k} type="button" onClick={() => onChange(k)}
          className={k === value ? `${TOOLBAR_BUTTON} bg-gray-700 text-white` : TOOLBAR_BUTTON}>Flow: {MONEY_FLOW_LOOKS[k]}</button>
      ))}
    </ToolbarActions>
  )
}
