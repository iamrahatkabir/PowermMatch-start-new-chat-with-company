// Plain logic for the powermatch.io website (no React).
import type { Trade } from './types'

export const TRADE_LABEL: Record<Trade, string> = {
  carpenter: 'Carpenter',
  electrician: 'Electrician',
  plumber: 'Plumber',
  painter: 'Painter',
  bricklayer: 'Bricklayer',
  other: 'Scaffolder',
}

/** English number format: 12,345 */
export const formatNumber = (n: number): string => Math.round(n).toLocaleString('en-US')
export const formatDkk = (n: number): string => `${formatNumber(n)} DKK`

/** Estimated monthly earnings range for a number of active workers (estimate only; real share depends on industry) */
export function estimateRange(activeWorkers: number, perWorkerLow: number, perWorkerHigh: number): { low: number; high: number } {
  // round to the nearest 1,000 so it reads as an estimate, not a precise promise
  const r = (n: number) => Math.round(n / 1000) * 1000
  return { low: r(activeWorkers * perWorkerLow), high: r(activeWorkers * perWorkerHigh) }
}

/** "60,000–110,000 DKK" */
export const dkkRange = (low: number, high: number): string => `${formatNumber(low)}–${formatNumber(high)} DKK`

/** Short DKK: 60,000 → "60k" */
export const shortK = (n: number): string => `${Math.round(n / 1000)}k`
