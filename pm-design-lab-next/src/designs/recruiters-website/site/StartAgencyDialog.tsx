'use client'
// "Start Your Agency" pop-up: name, email, phone and the construction industries the recruiter wants to work in.
// Built from shadcn Dialog, Input, Label and ToggleGroup, styled with PowerMatch tokens. Self-contained: open + onOpenChange in,
// onSubmit(application) out. Checks live in applyForm.ts.
import { useEffect, useState, type ReactNode } from 'react'
import {
  BrickWall, CircleCheck, Construction, Flame, Grid2x2, Hammer, HardHat, House, PaintRoller, Plus, Shovel, Wrench, Zap,
  type LucideIcon,
} from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cx } from '@/lib/cx'
import { SiteButton } from './SiteButton'
import { PhoneField } from './PhoneField'
import { setSmoothScrollPaused } from './smoothScroll'
import { onest, SITE_FONT_STYLE } from './siteFont'
import { EMPTY_APPLICATION, TRADES, fullPhone, validateApplication, type Application, type ApplicationErrors, type TradeKey } from './applyForm'

const TRADE_ICONS: Record<TradeKey, LucideIcon> = {
  carpenter: Hammer, bricklayer: BrickWall, electrician: Zap, plumber: Wrench, painter: PaintRoller, concrete: Shovel,
  scaffolder: Construction, roofer: House, tiler: Grid2x2, welder: Flame, laborer: HardHat, other: Plus,
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Called with the checked application; the pop-up then shows its thank-you screen */
  onSubmit?: (application: Application) => void
}

export function StartAgencyDialog({ open, onOpenChange, onSubmit }: Props) {
  const [form, setForm] = useState<Application>(EMPTY_APPLICATION)
  const [errors, setErrors] = useState<ApplicationErrors>({})
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)

  // the page behind the pop-up stays still while it is open
  useEffect(() => {
    if (!open) return
    setSmoothScrollPaused(true)
    return () => setSmoothScrollPaused(false)
  }, [open])

  const set = <K extends keyof Application>(key: K, value: Application[K]) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (tried) setErrors(validateApplication(next)) // after the first try, errors clear as soon as a field is fixed
      return next
    })
  }

  const submit = () => {
    const found = validateApplication(form)
    setTried(true)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`apply-${Object.keys(found)[0]}`)?.focus()
      return
    }
    onSubmit?.(form)
    setSent(true)
  }

  const change = (next: boolean) => {
    onOpenChange(next)
    if (!next && sent) { setForm(EMPTY_APPLICATION); setErrors({}); setTried(false); setSent(false) } // start fresh after a sent form
  }

  return (
    <Dialog open={open} onOpenChange={change}>
      {/* the pop-up renders outside the page, so it sets the site font (Onest) itself */}
      {/* only the X closes it (owner): clicks outside and Esc are ignored so a half-filled form isn't lost */}
      <DialogContent
        data-lenis-prevent
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        style={SITE_FONT_STYLE}
        className={`${onest.variable} font-sans max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-xl ring-0 sm:max-w-xl sm:p-8 [&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4`}
      >
        {sent ? <Thanks name={form.name} email={form.email} phone={fullPhone(form)} onClose={() => change(false)} /> : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); submit() }}>
            <DialogTitle className="pr-8 font-display text-2xl font-semibold text-gray-900">Start your own agency</DialogTitle>
            <DialogDescription className="mt-2 text-base text-gray-600">Tell us a little about you. It takes 1 minute, and we will contact you.</DialogDescription>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="apply-name" label="Full name" error={errors.name} className="sm:col-span-2">
                <Input id="apply-name" autoComplete="name" placeholder="Mette Jensen" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'apply-name-error' : undefined} className={INPUT} />
              </Field>
              <Field id="apply-email" label="Email" error={errors.email}>
                <Input id="apply-email" type="email" autoComplete="email" inputMode="email" placeholder="mette@company.dk" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'apply-email-error' : undefined} className={INPUT} />
              </Field>
              <Field id="apply-phone" label="Phone number" error={errors.phone}>
                <PhoneField id="apply-phone" country={form.country} phone={form.phone} onCountryChange={(c) => set('country', c)} onPhoneChange={(v) => set('phone', v)} invalid={!!errors.phone} describedBy={errors.phone ? 'apply-phone-error' : undefined} />
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-medium text-gray-700">Which industries do you want to work in? <span className="font-normal text-gray-500">(pick one or more)</span></legend>
              <ToggleGroup
                id="apply-trades"
                type="multiple"
                value={form.trades}
                onValueChange={(v) => set('trades', v as TradeKey[])}
                aria-invalid={!!errors.trades}
                aria-describedby={errors.trades ? 'apply-trades-error' : undefined}
                className="mt-3 grid w-full grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {TRADES.map((t) => {
                  const Icon = TRADE_ICONS[t.key]
                  return (
                    <ToggleGroupItem key={t.key} value={t.key} aria-label={t.label}
                      className={cx(
                        'group h-11 w-full min-w-0 justify-start gap-2 rounded-lg border bg-white px-3 text-sm font-medium text-gray-700 shadow-xs transition-colors hover:bg-gray-50 hover:text-gray-900 focus-visible:shadow-focus focus-visible:ring-0',
                        'data-[state=on]:border-brand-dark data-[state=on]:bg-brand-bg data-[state=on]:text-gray-900',
                        errors.trades ? 'border-error-500' : 'border-gray-200',
                      )}>
                      <Icon size={16} className="shrink-0 text-gray-500 group-data-[state=on]:text-gray-900" />
                      <span className="truncate">{t.label}</span>
                    </ToggleGroupItem>
                  )
                })}
              </ToggleGroup>
              {errors.trades && <p id="apply-trades-error" className="mt-2 text-sm text-error-700">{errors.trades}</p>}
            </fieldset>

            <SiteButton type="submit" size="lg" className="mt-8 w-full">Send Application</SiteButton>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

const INPUT = 'h-11 rounded-lg border-gray-300 bg-white px-3.5 text-base text-gray-900 shadow-xs placeholder:text-gray-400 focus-visible:border-gray-400 focus-visible:ring-0 focus-visible:shadow-focus aria-invalid:border-error-500 aria-invalid:ring-0 md:text-base'

function Field({ id, label, error, className, children }: { id: string; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cx('min-w-0', className)}>
      <Label htmlFor={id} className="mb-1.5 text-sm font-medium text-gray-700">{label}</Label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-error-700">{error}</p>}
    </div>
  )
}

function Thanks({ name, email, phone, onClose }: { name: string; email: string; phone: string; onClose: () => void }) {
  const first = name.trim().split(/\s+/)[0]
  return (
    <div className="flex flex-col items-center py-4 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brand-bg"><CircleCheck size={28} className="text-gray-900" /></span>
      <DialogTitle className="mt-5 font-display text-2xl font-semibold text-gray-900">Thanks, <span className="break-all">{first}</span></DialogTitle>
      <DialogDescription className="mt-2 max-w-sm text-base text-gray-600">
        We have your application. Our team will contact you on <span className="font-medium break-all text-gray-900">{phone.trim()}</span> or <span className="font-medium break-all text-gray-900">{email.trim()}</span>.
      </DialogDescription>
      <SiteButton variant="secondary" className="mt-8" onClick={onClose}>Close</SiteButton>
    </div>
  )
}
