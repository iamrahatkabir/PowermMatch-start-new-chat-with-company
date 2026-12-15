// Product screenshot inside a macOS-style browser window (red/yellow/green macOS traffic-light dots, tabs, address bar).
// Shared by every hero version.
import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'

type Props = {
  src: string
  alt?: string
  /** Image size, so the frame keeps the screenshot's shape */
  width?: number
  height?: number
  url?: string
  tabs?: string[]
  /** Slimmer browser bar, for smaller frames (Platform section) */
  compact?: boolean
  className?: string
  /** Replaces the plain image, e.g. an animated PlatformScene (Platform section, motion version) */
  children?: ReactNode
}

export function BrowserFrame({ src, alt = 'The PowerMatch platform', width = 2000, height = 1239, url = 'app.powermatch.io/dashboard', tabs = ['Dashboard', 'Jobs', 'Payroll'], compact, className, children }: Props) {
  return (
    <div className={cx('overflow-hidden rounded-xl border border-gray-200 bg-white', className)}>
      <div className={cx('flex items-center border-b border-gray-200 bg-gray-50', compact ? 'gap-2 px-2.5 py-1' : 'gap-3 px-3 py-2 sm:px-4')}>
        <div className={cx('flex shrink-0', compact ? 'gap-1' : 'gap-1.5')}>{['bg-[#FF5F57]', 'bg-[#FEBC2E]', 'bg-[#28C840]'].map((c) => <span key={c} className={cx('rounded-full', c, compact ? 'size-2' : 'size-2.5')} />)}</div>
        <div className="hidden items-center gap-1 sm:flex">
          {tabs.map((t, i) => (
            <span key={t} className={cx('whitespace-nowrap rounded-md', compact ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs', i === 0 ? 'border border-gray-200 bg-white font-medium text-gray-900' : 'text-gray-500')}>{t}</span>
          ))}
        </div>
        <div className={cx('min-w-0 flex-1 truncate rounded-md border border-gray-200 bg-white text-left text-gray-500', compact ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs')}>{url}</div>
      </div>
      {children ?? <img src={src} alt={alt} width={width} height={height} className="block h-auto w-full" />}
    </div>
  )
}
