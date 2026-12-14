// Plain logic for the powermatch.io website (no React).
import type { BusinessModel, Trade } from './types'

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

/** Estimated monthly earnings for a number of active workers:
 *  workers × fee per hour × hours a day × days a month × recruiter share */
export function estimateMonthly(activeWorkers: number, calc: BusinessModel['calc']): number {
  return activeWorkers * calc.hourlyFee * calc.hoursPerDay * calc.daysPerMonth * (calc.recruiterShare / 100)
}

/** Short DKK: 60,000 → "60k" */
export const shortK = (n: number): string => `${Math.round(n / 1000)}k`
