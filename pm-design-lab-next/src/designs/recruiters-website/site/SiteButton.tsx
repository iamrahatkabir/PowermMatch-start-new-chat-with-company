// powermatch.io button for version C (reference style): soft rounded corners, a light top highlight on the
// brand-yellow primary, white bordered secondary. Hover changes color only.
import type { ButtonHTMLAttributes } from 'react'
import { cx } from '@/lib/cx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'lg'
}

const VARIANTS = {
  primary:
    'border-brand-dark bg-brand text-gray-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_1px_2px_rgba(16,24,40,0.08),0_4px_12px_-2px_color-mix(in_srgb,var(--color-brand-deep)_45%,transparent)] hover:bg-brand-dark',
  secondary: 'border-gray-300 bg-white text-gray-900 shadow-xs hover:bg-gray-50',
}

const SIZES = {
  md: 'h-10 gap-2 rounded-[10px] px-4 text-sm',
  lg: 'h-14 gap-2.5 rounded-xl px-7 text-base',
}

export function SiteButton({ variant = 'primary', size = 'md', className, children, type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap border font-semibold transition-colors focus-visible:shadow-focus focus-visible:outline-none',
        VARIANTS[variant], SIZES[size], className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
