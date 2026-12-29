'use client'
import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { PmAppHeader } from './PmAppHeader'
import { useOpenPage } from './PmNavContext'
import { PmSidebar } from './PmSidebar'
import { PmTopBar } from './PmTopBar'

// Product chrome: full-height navigation bar on the left, top header + main area next to it.
// `title` adds a page title bar (`actions` = nodes on its right); `flush` removes main padding for
// full-height screens (inbox, chat).
// A clicked nav item opens its page (PmNavContext). onNav(key) runs first; return true when the page shows that item
// itself (a view inside it), and nothing else opens. `className` is added to the outer element (e.g. to change its height).
type Props = {
  title?: string
  subtitle?: string
  actions?: ReactNode
  active?: string
  flush?: boolean
  onNav?: (key: string) => boolean
  className?: string
  children?: ReactNode
}

export function PmAppShell({ title, subtitle, actions, active, flush, onNav, className, children }: Props) {
  const openPage = useOpenPage()
  return (
    <div className={cx('flex h-screen bg-white', className)}>
      <PmSidebar active={active} onSelect={(key) => { if (!onNav?.(key)) openPage(key) }} />
      <div className="flex min-w-0 flex-1 flex-col">
        <PmAppHeader />
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-gray-50">
          {title && <PmTopBar title={title} subtitle={subtitle} actions={actions} />}
          <main className={cx('min-h-0 flex-1', !flush && 'p-4 sm:p-8')}>{children}</main>
        </div>
      </div>
    </div>
  )
}
