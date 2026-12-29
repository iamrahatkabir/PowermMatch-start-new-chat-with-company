'use client'
import { useState } from 'react'
import { PmAppShell } from '@/ds'
import { defaultTimeRange, timeInRange } from '@/mock'
import { TimePage } from '../time/TimePage'

// Prototype only: keeps the dates in state and reads the mock data
export function TimePreview() {
  const [range, setRange] = useState(defaultTimeRange)
  return (
    <PmAppShell active="time" navCollapsed flush>
      <TimePage range={range} onRangeChange={setRange} {...timeInRange(range)} />
    </PmAppShell>
  )
}
