// Shared card shell for "How your agency makes money" (BusinessModelMotion.tsx): the soft card backgrounds
// (same as the Your Journey visuals), the card layout and the little window dots.
import type { CSSProperties, ReactNode } from 'react'
import { cx } from '@/lib/cx'

export const BG = {
  share: { background: 'radial-gradient(60% 55% at 90% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 0% 0%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
  leads: { background: 'radial-gradient(60% 55% at 0% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 90% 0%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
  monthly: { background: 'radial-gradient(60% 55% at 50% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 50% 0%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
  risk: { background: 'radial-gradient(60% 55% at 0% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 100% 0%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
  hourly: { background: 'radial-gradient(60% 55% at 100% 100%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 0% 0%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
  growth: { background: 'radial-gradient(60% 55% at 100% 0%, color-mix(in srgb, var(--color-brand) 45%, white) 0%, transparent 100%), radial-gradient(60% 55% at 0% 100%, color-mix(in srgb, var(--color-marketing-accent) 10%, white) 0%, transparent 100%), linear-gradient(180deg, #F8FAFF 0%, #FFFDF0 100%)' },
} satisfies Record<string, CSSProperties>

export function Card({ title, text, dark, style, className, children }: { title: string; text: string; dark?: boolean; style: CSSProperties; className?: string; children: ReactNode }) {
  return (
    <div style={style} className={cx('flex min-h-[440px] flex-col overflow-hidden rounded-2xl border p-6 sm:p-8 lg:min-h-[500px]', dark ? 'border-marketing-deep' : 'border-gray-200', className)}>
      <h3 className={cx('text-xl font-semibold', dark ? 'text-white' : 'text-gray-900')}>{title}</h3>
      <p className={cx('mt-2 max-w-md text-base', dark ? 'text-white/75' : 'text-gray-600')}>{text}</p>
      <div className="mt-auto pt-8">{children}</div>
    </div>
  )
}

export function WindowDots() {
  return (
    <div className="flex gap-1.5 border-b border-gray-100 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
    </div>
  )
}
