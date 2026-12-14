// Product screenshot inside a macOS-style browser window (red/yellow/green macOS traffic-light dots, tabs, address bar).
// Shared by every hero version.
import { cx } from '@/lib/cx'

type Props = {
  src: string
  alt?: string
  /** Image size, so the frame keeps the screenshot's shape */
  width?: number
  height?: number
  url?: string
  tabs?: string[]
  className?: string
}

export function BrowserFrame({ src, alt = 'The PowerMatch platform', width = 2000, height = 1239, url = 'app.powermatch.io/dashboard', tabs = ['Dashboard', 'Jobs', 'Payroll'], className }: Props) {
  return (
    <div className={cx('overflow-hidden rounded-xl border border-gray-200 bg-white', className)}>
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-3 py-2 sm:px-4">
        <div className="flex shrink-0 gap-1.5"><span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" /></div>
        <div className="hidden items-center gap-1 sm:flex">
          {tabs.map((t, i) => (
            <span key={t} className={cx('whitespace-nowrap rounded-md px-3 py-1 text-xs', i === 0 ? 'border border-gray-200 bg-white font-medium text-gray-900' : 'text-gray-500')}>{t}</span>
          ))}
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-gray-200 bg-white px-3 py-1 text-left text-xs text-gray-500">{url}</div>
      </div>
      <img src={src} alt={alt} width={width} height={height} className="block h-auto w-full" />
    </div>
  )
}
