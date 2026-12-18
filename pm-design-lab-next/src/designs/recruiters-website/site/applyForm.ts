// Start Your Agency application: the trades a recruiter can pick and the form's checks (plain logic, no UI).

export type TradeKey =
  | 'carpenter' | 'bricklayer' | 'electrician' | 'plumber' | 'painter' | 'concrete'
  | 'scaffolder' | 'roofer' | 'tiler' | 'welder' | 'laborer' | 'other'

/** Assumption: the owner named carpenters, bricklayers and plumbers; the rest is a common Danish construction list to confirm */
export const TRADES: { key: TradeKey; label: string }[] = [
  { key: 'carpenter', label: 'Carpenter' },
  { key: 'bricklayer', label: 'Bricklayer' },
  { key: 'electrician', label: 'Electrician' },
  { key: 'plumber', label: 'Plumber' },
  { key: 'painter', label: 'Painter' },
  { key: 'concrete', label: 'Concrete' },
  { key: 'scaffolder', label: 'Scaffolder' },
  { key: 'roofer', label: 'Roofer' },
  { key: 'tiler', label: 'Tiler' },
  { key: 'welder', label: 'Welder' },
  { key: 'laborer', label: 'Laborer' },
  { key: 'other', label: 'Other' },
]

/** Countries for the phone number's country code: the markets PowerMatch works in (Las, 15.12.2026). Denmark first, it is the default. */
export const COUNTRIES = [
  { code: 'DK', name: 'Denmark', dial: '+45' },
  { code: 'NO', name: 'Norway', dial: '+47' },
  { code: 'SE', name: 'Sweden', dial: '+46' },
  { code: 'DE', name: 'Germany', dial: '+49' },
  { code: 'GB', name: 'United Kingdom', dial: '+44' },
  { code: 'IE', name: 'Ireland', dial: '+353' },
  { code: 'CA', name: 'Canada', dial: '+1' },
  { code: 'US', name: 'United States', dial: '+1' },
  { code: 'AU', name: 'Australia', dial: '+61' },
] as const

export type CountryCode = (typeof COUNTRIES)[number]['code']

export const countryByCode = (code: CountryCode) => COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0]

/** The number with its country code, e.g. "+45 12 34 56 78" */
export const fullPhone = (a: Pick<Application, 'country' | 'phone'>) => `${countryByCode(a.country).dial} ${a.phone.trim()}`

/** `phone` is the number without the country code; `country` picks the code */
export type Application = { name: string; email: string; country: CountryCode; phone: string; trades: TradeKey[] }
export type ApplicationErrors = Partial<Record<keyof Application, string>>

export const EMPTY_APPLICATION: Application = { name: '', email: '', country: 'DK', phone: '', trades: [] }

/** Returns one message per field that is wrong; an empty object means the form can be sent */
export function validateApplication(a: Application): ApplicationErrors {
  const errors: ApplicationErrors = {}
  if (a.name.trim().length < 2) errors.name = 'Enter your full name'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email.trim())) errors.email = 'Enter a valid email'
  const digits = a.phone.replace(/\D/g, '')
  if (digits.length < 6 || digits.length > 14) errors.phone = 'Enter a valid phone number'
  if (a.trades.length === 0) errors.trades = 'Pick at least one industry'
  return errors
}
