'use client'
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/lib/cx'
import { PM_NAV, readNavPinned, saveNavPinned, type NavBadge, type NavItem } from './pmNav'

// The platform navigation bar (owner's Figma). Collapsed it is a 73px column of icons.
// Hovering opens it on top of the page without moving anything; the arrow next to the logo pins it open,
// which pushes the page to the right. The pinned state is remembered across pages.
// `active` is any item key in pmNav.ts; clicking an item calls onSelect(key).
type Props = { active?: string; onSelect?: (key: string) => void }

// Short pauses so passing over the nav, or slipping off its edge, doesn't make it flicker
const OPEN_DELAY = 80
const CLOSE_DELAY = 150

const BADGE_TONE: Record<NavBadge['tone'], string> = {
  error: 'bg-error-50 text-error-500',
  warning: 'bg-warning-50 text-warning-600',
  neutral: 'bg-gray-50 text-gray-600',
}

export function PmSidebar({ active, onSelect }: Props) {
  const [pinned, setPinned] = useState(readNavPinned)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const nav = useRef<HTMLElement>(null)
  const expanded = pinned || hovered || focused

  useEffect(() => () => clearTimeout(timer.current), [])
  // The open menu is taller than most screens: keep the open page's item in view
  useEffect(() => {
    if (expanded) nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
  }, [expanded, active])

  function hover(value: boolean) {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHovered(value), value ? OPEN_DELAY : CLOSE_DELAY)
  }

  function togglePin() {
    clearTimeout(timer.current)
    setPinned(!pinned)
    saveNavPinned(!pinned)
    setHovered(false)
  }

  function clickItem(item: NavItem, hasGroup: boolean) {
    if (!hasGroup) onSelect?.(item.key)
    else if (expanded) setClosed((c) => ({ ...c, [item.key]: !c[item.key] }))
    else setHovered(true)
  }

  return (
    // This box is the room the nav takes in the page; the nav itself can be wider and then overlaps
    <div className={cx('relative z-30 hidden shrink-0 transition-[width] duration-200 ease-pm motion-reduce:transition-none lg:block', pinned ? 'w-60' : 'w-[73px]')}>
      <aside
        className={cx(
          'absolute inset-y-0 left-0 border-r border-gray-200 bg-white transition-[width,box-shadow] duration-200 ease-pm motion-reduce:transition-none',
          expanded ? 'w-60' : 'w-[73px]',
          expanded && !pinned && 'shadow-xl',
        )}
        onMouseEnter={() => hover(true)}
        onMouseLeave={() => hover(false)}
        onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocused(true) }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
      >
        <div className="flex h-full flex-col overflow-hidden">
          <div className="flex h-16 shrink-0 items-center gap-1.5 border-b border-gray-200 px-4">
            <img src="/nav/logomark.svg" alt="PowerMatch" width={32} height={32} className="shrink-0" />
            <img src="/nav/logotype.svg" alt="" width={115} height={32} className={cx('shrink-0 transition-opacity duration-200', !expanded && 'opacity-0')} />
          </div>
          <nav ref={nav} aria-label="Main" className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overflow-x-hidden p-4 [scrollbar-width:none]">
            {PM_NAV.map((item) => {
              const childActive = !!item.children?.some((c) => c.key === active)
              const hasGroup = !!item.children && (!item.childrenWhenActive || childActive)
              const open = hasGroup && !closed[item.key]
              return (
                <div key={item.key} className="flex shrink-0 flex-col gap-2">
                  <NavButton
                    item={item}
                    expanded={expanded}
                    // Collapsed, the group's icon stands for the open page inside it
                    active={item.key === active || (childActive && (!expanded || !open))}
                    open={hasGroup ? open : undefined}
                    onClick={() => clickItem(item, hasGroup)}
                  />
                  {open && expanded && (
                    <div className="ml-5 flex gap-2">
                      <div className="w-px shrink-0 rounded-full bg-gray-200" />
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        {item.children?.map((c) => (
                          <NavButton key={c.key} item={c} expanded active={c.key === active} onClick={() => onSelect?.(c.key)} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
        <button
          type="button"
          className={cx('absolute -right-4 top-4 flex size-8 items-center justify-center rounded-full border border-gray-200 bg-white transition-opacity duration-200 hover:bg-gray-50', !expanded && 'pointer-events-none opacity-0')}
          title={pinned ? 'Collapse menu' : 'Keep menu open'}
          aria-label={pinned ? 'Collapse menu' : 'Keep menu open'}
          aria-pressed={pinned}
          onClick={togglePin}
        >
          <img src="/nav/chevron-right.svg" alt="" width={16} height={16} className={cx('transition-transform duration-200', pinned && 'rotate-180')} />
        </button>
      </aside>
    </div>
  )
}

type NavButtonProps = { item: NavItem; expanded: boolean; active: boolean; open?: boolean; onClick: () => void }

function NavButton({ item, expanded, active, open, onClick }: NavButtonProps) {
  const { icon: Icon, label, badge } = item
  return (
    <button
      type="button"
      className={cx('relative flex h-9 w-full shrink-0 items-center gap-2 rounded-lg px-3 text-sm', active ? 'bg-gray-100 text-black' : 'text-gray-700 hover:bg-gray-50')}
      aria-label={expanded ? undefined : label}
      aria-current={active && open === undefined ? 'page' : undefined}
      aria-expanded={expanded ? open : undefined}
      onClick={onClick}
    >
      {typeof Icon === 'string'
        ? <img src={`/nav/${Icon}.svg`} alt="" width={16} height={16} className="shrink-0" />
        : <Icon size={16} strokeWidth={1} className="shrink-0" />}
      {expanded ? (
        <>
          <span className="truncate">{label}</span>
          {open !== undefined && <img src="/nav/chevron-up.svg" alt="" width={16} height={16} className={cx('-ml-1 shrink-0 transition-transform', !open && 'rotate-180')} />}
          {badge && <span className={cx('ml-auto min-w-[18px] shrink-0 rounded-full px-[5px] text-center text-xs font-medium', BADGE_TONE[badge.tone])}>{badge.count > 99 ? '99+' : badge.count}</span>}
        </>
      ) : badge ? <img src="/nav/dot.svg" alt="" width={8} height={8} className="absolute left-[22px] top-[7px]" /> : null}
    </button>
  )
}
