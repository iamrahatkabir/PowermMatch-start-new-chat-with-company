'use client'
// Platform section, motion version: the four product screenshots (public/recruiters-website/screens/*.webp) rebuilt
// 1:1 in HTML so they can move. Same layout, data and look as the screenshots; only the motion is new:
// Companies: a new company lands at the top · Inbox: the candidate answers and you reply · Employees: contracts get
// signed one by one · Commission: the month counts up to what is paid out.
// Drawn on a fixed 1000 × 620 canvas (half the screenshot size) and scaled to the frame, like an image.
// Starts once on screen, loops. Reduced motion: the end state. The platform fee (flat fee, "% of the margin") is left out.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowDown, ArrowUp, BadgePercent, Bell, BriefcaseBusiness, Building2, Calendar, Check, ChevronDown, ChevronUp, ChevronsUpDown,
  CircleDollarSign, Clock, Download, Ellipsis, FilePen, Grid3x3, Headphones, History, Inbox, Link2, ListFilter, Moon, PanelLeft,
  Phone, PhoneCall, Plus, Search, Send, Settings, Sparkles, Star, Sticker, Undo2, Upload, UserCog, UserRound, Users, type LucideIcon,
} from 'lucide-react'
import { cx } from '@/lib/cx'
import type { AgencyTab } from './AgencyPreview'
import { useLoop } from './useLoop'

const W = 1000
const H = 620

const KEYFRAMES = `
@keyframes pms-row { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
@keyframes pms-drop { from { opacity: 0; transform: translateY(-16px) } to { opacity: 1; transform: none } }
@keyframes pms-pop { 0% { opacity: 0; transform: scale(.6) } 70% { transform: scale(1.08) } 100% { opacity: 1; transform: scale(1) } }
@keyframes pms-flash { from { background: color-mix(in srgb, var(--color-brand) 45%, white) } to { background: white } }
@keyframes pms-dot { 0%, 80%, 100% { opacity: .25 } 40% { opacity: 1 } }
@keyframes pms-caret { 50% { opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .pms-scene, .pms-scene * { animation-duration: .01s !important; animation-delay: 0s !important; transition: none !important } }
`
const EASE = 'cubic-bezier(.2,.7,.2,1)'
const anim = (name: string, delay = 0, duration = 0.45): CSSProperties => ({ animation: `${name} ${duration}s ${EASE} ${delay}s both` })
const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
const ease = (t: number, a: number, b: number) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3)
const kr = (n: number) => Math.round(n).toLocaleString('en-US')

/** `speed` > 1 plays the scene faster; `eager` starts it as soon as a sliver is on screen and skips the quiet start
 *  (the hero uses both; owner 21.12.2026: it felt slow, should start the moment you reach it) */
export function PlatformScene({ tab, speed = 1, eager = false }: { tab: AgencyTab; speed?: number; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.7)
  const { t: clock, round } = useLoop(box, 12 / speed, eager ? { threshold: 0.1, startAt: 1.9 / speed } : {})
  const t = clock * speed

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={box} className="pms-scene relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${W} / ${H}` }}>
      <style>{KEYFRAMES}</style>
      <div className="absolute left-0 top-0 origin-top-left text-left text-gray-900" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {tab === 'sales' && <CompaniesScreen key={round} t={t} />}
        {tab === 'inbox' && <InboxScreen key={round} t={t} />}
        {tab === 'employees' && <EmployeesScreen key={round} t={t} />}
        {tab === 'commissions' && <CommissionScreen key={round} t={t} />}
      </div>
    </div>
  )
}

/* ---------- app chrome (sidebar, header, call bar), as in the screenshots ---------- */

type NavKey = 'calendar' | 'inbox' | 'companies' | 'jobs' | 'applicants' | 'employees' | 'contracts' | 'hours' | 'reports' | 'commission' | 'team' | 'activity' | 'settings'
const NAV: { group?: string; items: [NavKey, string, LucideIcon][] }[] = [
  { items: [['calendar', 'Calendar', Calendar], ['inbox', 'Inbox', Inbox]] },
  { group: 'Sales', items: [['companies', 'Companies', Building2], ['jobs', 'Jobs', BriefcaseBusiness]] },
  { group: 'People', items: [['applicants', 'Applicants', Users], ['employees', 'Employees', UserRound], ['contracts', 'Contracts', FilePen]] },
  { group: 'Agency', items: [['hours', 'Hours', Clock], ['reports', 'Reports', BadgePercent], ['commission', 'Commission', CircleDollarSign], ['team', 'Team', UserCog], ['activity', 'Activity log', History], ['settings', 'Settings', Settings]] },
]

function Logo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path d="M5 6c1 7 5 12 11 12 2.5 0 4.5-1.5 5-4" fill="none" stroke="var(--color-brand)" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M8 4.5c3 0 5.5 2 6 5" fill="none" stroke="var(--color-brand-dark)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function Shell({ active, title, actions, children }: { active: NavKey; title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col bg-white text-[10px]">
      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[170px] shrink-0 flex-col border-r border-gray-200">
          <div className="flex h-[39px] shrink-0 items-center gap-2 border-b border-gray-200 px-3">
            <Logo />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[10px] font-medium">Nordstaff Vikar</span>
              <span className="block truncate text-[8px] text-gray-600">Denmark · Construction ...</span>
            </span>
            <ChevronsUpDown size={9} className="text-gray-500" />
          </div>
          <div className="px-1.5 pt-2.5">
            <span className="flex h-[21px] items-center justify-center gap-1 rounded-full bg-brand text-[10px] font-medium"><Headphones size={10} />Open dialer</span>
          </div>
          <nav className="flex-1 px-1.5 pt-2">
            {NAV.map((g, gi) => (
              <div key={gi} className={gi ? 'mt-3' : ''}>
                {g.group && <p className="mb-1 px-1.5 text-[8.5px] text-gray-600">{g.group}</p>}
                {g.items.map(([key, label, Icon]) => (
                  <span key={key} className={cx('flex h-[22.5px] items-center gap-2 rounded-lg px-1.5 text-[10px]', key === active && 'bg-gray-100', key === 'reports' ? 'text-gray-400' : 'text-gray-700')}>
                    <Icon size={11} strokeWidth={1.6} className="shrink-0" />{label}
                  </span>
                ))}
              </div>
            ))}
          </nav>
          <div className="mx-1.5 flex h-[44px] shrink-0 items-center gap-2 border-t border-gray-200 px-1.5">
            <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-[8px] text-gray-600">LS</span>
            <span className="flex-1 leading-tight"><span className="block text-[9.5px] font-medium">Las Sabir</span><span className="block text-[8px] text-gray-600">Super admin</span></span>
            <ChevronUp size={10} className="text-gray-500" />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-[39px] shrink-0 items-center gap-2 border-b border-gray-200 px-2.5">
            <span className="flex size-[22px] items-center justify-center rounded-full bg-gray-50"><PanelLeft size={10} className="text-gray-700" /></span>
            <span className="text-[10px]">{title}</span>
            <span className="ml-auto flex items-center gap-2">{actions}<Bell size={10} className="ml-2 mr-1 text-gray-700" /></span>
          </header>
          <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
        </div>
      </div>
      {/* call bar */}
      <div className="flex h-[39px] shrink-0 items-center border-t border-gray-200 px-2">
        <span className="flex h-[30px] w-[135px] items-center gap-2 rounded-lg border border-gray-200 px-1">
          <span className="flex size-[22px] items-center justify-center rounded-full bg-success-500 text-white"><Phone size={10} /></span>
          <span className="flex-1 leading-tight"><span className="block text-[7px] text-success-700">Available</span><span className="block text-[9.5px]">No call right now</span></span>
          <ChevronDown size={9} className="text-gray-500" />
        </span>
        <span className="ml-[221px] flex items-center gap-1.5">
          <span className="flex h-[22px] items-center gap-1 rounded-full border border-gray-200 px-2 text-[9.5px] text-gray-700"><Phone size={9} />93 70 85 15</span>
          <span className="flex size-[26px] items-center justify-center rounded-full bg-success-500 text-white"><Phone size={11} /></span>
          <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><Grid3x3 size={10} /></span>
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><Clock size={10} /></span>
          <span className="flex h-[20px] items-center gap-1 rounded-full border border-warning-200 bg-warning-50 px-2 text-[9px] text-warning-700"><PhoneCall size={9} />Test number on · +45 71 42 88 92</span>
          <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><Moon size={10} /></span>
          <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><Headphones size={10} /></span>
        </span>
      </div>
    </div>
  )
}

function Segments({ items, tight }: { items: [string, number, boolean?][]; tight?: boolean }) {
  return (
    <span className="flex h-[22px] items-center rounded-[11px] bg-gray-100 p-0.5">
      {items.map(([label, n, on]) => (
        <span key={label} className={cx(cx('flex h-full items-center whitespace-nowrap rounded-[10px] text-[10px]', tight ? 'gap-1 px-1.5' : 'gap-1.5 px-2'), on ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600')}>
          {label}<span className={cx('min-w-[13px] rounded-full px-1 text-center text-[8px] tabular-nums', on ? 'bg-gray-100' : 'bg-gray-200')}>{n}</span>
        </span>
      ))}
    </span>
  )
}

function SearchBox({ width, label = 'Search...' }: { width: number; label?: string }) {
  return <span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2 text-[10px] text-gray-500" style={{ width }}><Search size={10} />{label}</span>
}

function Pill({ children, tone = 'gray', style }: { children: ReactNode; tone?: 'gray' | 'success' | 'brand' | 'warning'; style?: CSSProperties }) {
  const tones = { gray: 'border border-gray-200 bg-white', success: 'bg-success-50 text-success-700', brand: 'bg-brand', warning: 'bg-warning-50 text-warning-700' }
  return <span className={cx('inline-flex h-[13px] shrink-0 items-center whitespace-nowrap rounded-full px-1.5 text-[8.5px]', tones[tone])} style={style}>{children}</span>
}

function TotalBar({ count }: { count: number }) {
  return <div className="absolute bottom-[39px] left-[170px] right-0 flex h-[20px] items-center border-t border-gray-200 bg-white px-3 text-[8.5px] text-gray-600"><b className="mr-1 font-medium tabular-nums text-gray-900">{count}</b>total</div>
}

/* ---------- Companies: a new company lands at the top ---------- */

type Company = { name: string; sub: string; contact: string; employees: string; factor: string }
/** Factor: 1.75 at least, 2.10 at most (owner, 15.12.2026) */
const COMPANIES: Company[] = [
  { name: 'Bagger Byg ApS', sub: 'Construction · Roskilde', contact: 'Jens Ravn', employees: '2', factor: '× 1.85' },
  { name: 'Greve Rengøringsservice ApS', sub: 'Cleaning · Greve', contact: 'Allan Bruun', employees: '1', factor: '× 1.75' },
  { name: 'Holbæk El & Sikring ApS', sub: 'Electrical installation · Holbæk', contact: 'Camilla Frost', employees: '1', factor: '× 2.10' },
  { name: 'Køge Havn Logistik ApS', sub: 'Logistics · Køge', contact: 'Ulla Winge', employees: '2', factor: '× 1.90' },
  { name: 'Roskilde Bygge & Anlæg A/S', sub: 'Construction · Roskilde', contact: 'Lise Mark', employees: '1', factor: '× 1.80' },
  { name: 'Roskilde Montage ApS', sub: 'Roskilde', contact: 'Ole Bjerre', employees: '1', factor: '× 1.95' },
  { name: 'Vestkyst Lager ApS', sub: 'Warehouse and logistics · Tranbjerg J', contact: 'Lone Krogh', employees: '1', factor: '× 1.75' },
]
const NEW_COMPANY: Company = { name: 'Aarhus Tømrer & Snedker ApS', sub: 'Construction · Aarhus', contact: 'Mikkel Lund', employees: '0', factor: '× 2.00' }
const COMPANY_GRID = 'grid grid-cols-[323px_1fr_60px_84px_116px] items-center'

function CompaniesScreen({ t }: { t: number }) {
  const landed = t >= 3
  const active = t >= 5.2
  const rows = landed ? [NEW_COMPANY, ...COMPANIES] : COMPANIES
  return (
    <Shell active="companies" title="Companies" actions={<>
      <span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2.5 text-[10px]"><Send size={10} />Send sign-up link</span>
      <span className="flex h-[22px] items-center gap-1.5 rounded-full bg-brand px-2.5 text-[10px] transition-shadow duration-300"
        style={t >= 2.2 && t < 3 ? { boxShadow: '0 0 0 3px color-mix(in srgb, var(--color-brand) 45%, transparent)' } : undefined}><Plus size={10} />New company</span>
    </>}>
      <div className="flex items-center px-2.5 py-2.5">
        <Segments items={[['All', rows.length], ['Active', COMPANIES.length + (active ? 1 : 0), true], ['Paused', 0], ['Inactive', 0], ['Archived', 0]]} />
        <span className="ml-auto flex gap-1.5"><SearchBox width={203} /><span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2.5"><ListFilter size={10} />Filters</span></span>
      </div>
      <div className={cx(COMPANY_GRID, 'h-[28px] border-y border-gray-200 px-3 text-gray-600')}>
        <span className="flex items-center gap-1 text-gray-900">Company <ArrowUp size={9} /></span><span>Contact</span><span className="text-right">Employees</span><span className="pl-3">Factor</span><span className="pl-[40px]">Status</span>
      </div>
      {rows.map((c, i) => {
        const fresh = c === NEW_COMPANY
        return (
          <div key={c.name} className={cx(COMPANY_GRID, 'h-[45.3px] border-b border-gray-200 px-3')}
            style={fresh ? { animation: `pms-drop .55s ${EASE} both, pms-flash 2.8s ease-out .3s both` } : anim('pms-row', 0.1 + i * 0.08)}>
            <span className="min-w-0 leading-tight"><span className="block truncate text-[10px] font-medium">{c.name}</span><span className="block truncate text-[8.5px] text-gray-600">{c.sub}</span></span>
            <span className="truncate">{c.contact}</span>
            <span className="text-right tabular-nums">{c.employees}</span>
            <span className="pl-3">{c.factor}</span>
            <span className="pl-[40px]">
              {fresh && !active ? <Pill tone="brand" style={anim('pms-pop', 0.3)}>New</Pill> : <Pill style={fresh ? anim('pms-pop') : undefined}>Active</Pill>}
            </span>
          </div>
        )
      })}
      <TotalBar count={rows.length} />
    </Shell>
  )
}

/* ---------- Inbox: the candidate answers and you reply ---------- */

type Conv = { initials: string; name: string; time: string; preview: string }
const CONVS: Conv[] = [
  { initials: 'DP', name: 'Dina Petrović', time: '07:14', preview: 'You: Hej Dina, sidste uge lukker i dag...' },
  { initials: 'CL', name: 'Casper Lykkegaard', time: '07:14', preview: 'You: Hej Casper, sidste uge lukker i d...' },
  { initials: 'OB', name: 'Oskar Brix', time: '07:14', preview: 'You: Hej Oskar, sidste uge lukker i da...' },
  { initials: 'AV', name: 'Alexandra Voss', time: '07:14', preview: 'You: Hej Alexandra, sidste uge lukker...' },
  { initials: 'KS', name: 'Kenneth Sloth', time: '07:14', preview: 'You: Hej Kenneth, sidste uge lukker i ...' },
  { initials: 'WC', name: 'Walk18 C Maja', time: 'Sat 12 Dec', preview: 'You: Hej Walk18, din samtale hos Ves...' },
]
const OPEN = { name: '+45 12 99 00 01', time: 'Thu 10 Dec' }
const THEIR_REPLY = 'Hej, ja tak! Jeg vil gerne have jobbet. Hvornår kan jeg starte?'
const OUR_REPLY = 'Super! Du starter mandag kl. 07:00 hos Roskilde Montage ApS.'

function InboxScreen({ t }: { t: number }) {
  const typingThem = t >= 1.6 && t < 3.2
  const theyReplied = t >= 3.2
  const typed = t < 4.2 ? '' : OUR_REPLY.slice(0, Math.round(OUR_REPLY.length * clamp((t - 4.2) / 2.2)))
  const sent = t >= 7
  const preview = sent ? `You: ${OUR_REPLY}` : theyReplied ? THEIR_REPLY : 'You: Hej Amina, en påmindelse: svar ...'
  return (
    <Shell active="inbox" title="Inbox">
      <div className="flex h-full">
        {/* list */}
        <div className="w-[215px] shrink-0 border-r border-gray-200">
          <div className="space-y-2 border-b border-gray-200 px-2.5 py-2.5">
            <Segments tight items={[['Mine', 0], ['Unassigned', 7], ['All', 7, true]]} />
            <span className="flex gap-1.5"><SearchBox width={143} label="Search" />
              <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><ListFilter size={10} /></span>
              <span className="flex size-[22px] items-center justify-center rounded-full border border-gray-200"><Plus size={10} /></span></span>
          </div>
          {CONVS.map((c, i) => <ConvRow key={c.name} c={c} style={anim('pms-row', 0.1 + i * 0.07)} />)}
          <ConvRow c={{ initials: '?', name: OPEN.name, time: theyReplied ? '07:21' : OPEN.time, preview }} selected unread={theyReplied && !typed} style={anim('pms-row', 0.55)} />
        </div>
        {/* thread */}
        <div className="flex min-w-0 flex-1 flex-col border-r border-gray-200">
          <div className="flex h-[39px] shrink-0 items-center border-b border-gray-200 px-3">
            <span className="text-[10px] font-medium">{OPEN.name}</span>
            <span className="ml-auto flex gap-4 text-gray-700"><Phone size={10} /><Moon size={10} /><Check size={10} /><Ellipsis size={10} /><PanelLeft size={10} /></span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-3 pt-4">
            <p className="text-center text-[8.5px] text-gray-600">{OPEN.time}</p>
            <Bubble you>Hej Amina, en påmindelse: svar venligst på tilbuddet om jobbet som Assembly worker hos Roskilde Montage ApS senest 11. dec. 2026. Åbn den her: https://karriere.powermatchdev.com/c/-rvgVxTVGO2h2TWcwvpDAoPaR8diVdr-?via=sms Venlig hilsen Construction &amp; industry</Bubble>
            {typingThem && (
              <span className="flex w-fit items-center gap-1 rounded-xl bg-white px-3 py-2.5 ring-1 ring-gray-200" style={anim('pms-row', 0, 0.3)}>
                {[0, 0.15, 0.3].map((d) => <span key={d} className="size-1.5 rounded-full bg-gray-400" style={{ animation: `pms-dot 1s ${d}s infinite` }} />)}
              </span>
            )}
            {theyReplied && <Bubble style={anim('pms-row')}>{THEIR_REPLY}</Bubble>}
            {sent && <Bubble you style={anim('pms-row')}>{OUR_REPLY}</Bubble>}
          </div>
          <div className="mx-2.5 mb-2.5 rounded-xl border border-gray-200 px-3 pb-2 pt-3 shadow-xs">
            <p className="h-[26px] text-[10px]">
              {typed && !sent
                ? <>{typed}<span className="ml-px inline-block h-[11px] w-px translate-y-0.5 bg-gray-900" style={{ animation: 'pms-caret 1s step-end infinite' }} /></>
                : <span className="text-gray-500">Write to {OPEN.name}</span>}
            </p>
            <div className="flex items-center gap-3 text-gray-600">
              <span className="flex items-center gap-1 text-gray-800"><Send size={10} />SMS<ChevronDown size={9} /></span>
              <Link2 size={10} className="text-gray-300" /><Sticker size={10} /><Sparkles size={10} />
              <span className={cx('ml-auto flex h-[22px] items-center gap-1.5 rounded-full px-2.5 transition-colors duration-300', typed && !sent ? 'bg-brand text-gray-900' : 'bg-gray-100 text-gray-600')}>Send<Send size={9} /><span className="h-3 w-px bg-gray-300" /><ChevronDown size={9} /></span>
            </div>
          </div>
        </div>
        {/* details */}
        <div className="w-[237px] shrink-0">
          <div className="flex h-[46px] items-center gap-2 border-b border-gray-200 px-3">
            <span className="flex size-[28px] items-center justify-center rounded-full border border-gray-200 text-gray-600">?</span>
            <span className="leading-tight"><span className="block font-medium">{OPEN.name}</span><span className="block text-[8.5px] text-gray-600">Not in the system</span></span>
          </div>
          <div className="space-y-3.5 border-b border-gray-200 px-3 py-3.5">
            <p className="text-[8.5px] text-gray-700">Conversation</p>
            <Detail label="Status"><span className={cx('rounded-full px-1.5 py-0.5 transition-colors', sent ? 'bg-success-50 text-success-700' : 'bg-gray-100')}>{sent ? 'Done' : 'Open'}</span>{!sent && <span className="ml-2 text-gray-500">Mark done</span>}</Detail>
            <Detail label="Assigned"><span className="flex items-center gap-1 text-gray-700"><UserRound size={10} />{theyReplied ? 'Las Sabir' : 'Nobody yet'}<ChevronDown size={9} /></span></Detail>
            <Detail label="Follow-up"><span className="flex items-center gap-1"><Star size={10} />Mark</span></Detail>
            <Detail label="Topics"><span className="text-gray-600">+ Add</span></Detail>
          </div>
          <div className="space-y-3 border-b border-gray-200 px-3 py-3.5">
            <p className="text-[8.5px] text-gray-700">Caller</p>
            <Detail label="Number">{OPEN.name}</Detail>
          </div>
          <div className="px-3 py-3.5">
            <p className="text-[8.5px] text-gray-700">Who is this?</p>
            <p className="mt-2.5 text-gray-600">Link the number; its history moves with it.</p>
            <span className="mt-2 inline-flex h-[20px] items-center gap-1 rounded-full border border-gray-200 px-2"><Link2 size={9} />Link to...</span>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function ConvRow({ c, selected, unread, style }: { c: Conv; selected?: boolean; unread?: boolean; style?: CSSProperties }) {
  return (
    <div className={cx('flex h-[41px] items-center gap-2 px-2.5', selected && 'bg-gray-50')} style={style}>
      <span className="flex size-[25px] shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-[8px] text-gray-600">{c.initials}</span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="flex items-baseline"><span className={cx('truncate text-[10px]', unread && 'font-semibold')}>{c.name}</span><span className="ml-auto shrink-0 pl-1 text-[8.5px] text-gray-600">{c.time}</span></span>
        <span className={cx('flex items-center gap-1 text-[8.5px]', unread ? 'font-medium text-gray-900' : 'text-gray-600')}><Undo2 size={8} className="shrink-0" /><span className="truncate">{c.preview}</span>{unread && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-brand-deep" />}</span>
      </span>
    </div>
  )
}

function Bubble({ you, children, style }: { you?: boolean; children: ReactNode; style?: CSSProperties }) {
  return <div className={cx('max-w-[258px] break-words rounded-xl px-2.5 py-2 text-[10px] leading-[14px]', you ? 'self-end bg-gray-100' : 'self-start bg-white ring-1 ring-gray-200')} style={style}>{children}</div>
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return <div className="flex items-center"><span className="w-[66px] shrink-0 text-gray-600">{label}</span><span className="flex items-center">{children}</span></div>
}

/* ---------- Employees: contracts get signed one by one ---------- */

const EMPLOYEES: [string, string, string, string, string, string][] = [
  ['AV', 'Alexandra Voss', 'Køge Havn Logistik ApS', 'Lagermedarbejder', '14 Nov 2026', '175 kr/h'],
  ['KS', 'Kenneth Sloth', 'Roskilde Bygge & Anlæg A/S', 'Byggemedhjælper', '30 Oct 2026', '172 kr/h'],
  ['DP', 'Dina Petrović', 'Greve Rengøringsservice ApS', 'Rengøringsassistent', '20 Oct 2026', '158 kr/h'],
  ['CL', 'Casper Lykkegaard', 'Køge Havn Logistik ApS', 'Lagermedarbejder', '15 Oct 2026', '177 kr/h'],
  ['PD', 'Peter Dam', 'Vestkyst Lager ApS', 'Lagermedarbejder', '5 Oct 2026', '175 kr/h'],
  ['OB', 'Oskar Brix', 'Holbæk El & Sikring ApS', 'Elektriker', '30 Sept 2026', '208 kr/h'],
  ['TN', 'Tomasz Nowak', 'Roskilde Montage ApS', 'Byggemedhjælper', '21 Sept 2026', '168 kr/h'],
]
const EMP_GRID = 'grid grid-cols-[147px_172px_123px_89px_50px_60px_102px_1fr] items-center'

function EmployeesScreen({ t }: { t: number }) {
  const signedAt = (i: number) => 1.6 + i * 0.6
  const working = EMPLOYEES.filter((_, i) => t >= signedAt(i)).length
  return (
    <Shell active="employees" title="Employees" actions={<span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2.5"><Upload size={10} />Export</span>}>
      <div className="flex items-center px-2.5 py-2.5">
        <Segments items={[['Signed', EMPLOYEES.length - working], ['Working', working, true], ['Ending', 0], ['Ended', 0], ['Archived', 0]]} />
        <span className="ml-auto flex gap-1.5"><SearchBox width={203} />
          <span className="flex h-[22px] w-[90px] items-center justify-between rounded-full border border-gray-200 px-2.5 text-gray-600">Company<ChevronDown size={9} /></span>
          <span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2.5"><ListFilter size={10} />Filters</span></span>
      </div>
      <div className={cx(EMP_GRID, 'h-[28px] border-y border-gray-200 px-3 text-gray-600')}>
        <span>Name</span><span>Company</span><span>Job</span><span className="flex items-center gap-1 text-gray-900">Start <ArrowDown size={9} /></span><span>End</span><span>Wage</span><span>Hours this week</span><span>Contract</span>
      </div>
      {EMPLOYEES.map(([ini, name, company, job, start, wage], i) => {
        const signed = t >= signedAt(i)
        return (
          <div key={name} className={cx(EMP_GRID, 'h-[45.3px] border-b border-gray-200 px-3')} style={anim('pms-row', 0.1 + i * 0.08)}>
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="flex size-[17px] shrink-0 items-center justify-center rounded-full border border-gray-200 text-[7.5px] text-gray-600">{ini}</span>
              <span className="truncate font-medium">{name}</span>
            </span>
            <span className="truncate pr-2">{company}</span><span className="truncate pr-2">{job}</span>
            <span className="text-gray-600">{start}</span><span className="text-gray-600">–</span><span>{wage}</span>
            <span><Pill>To review</Pill></span>
            <span>{signed ? <Pill tone="success" style={anim('pms-pop')}>Signed</Pill> : <Pill tone="warning">Sent</Pill>}</span>
          </div>
        )
      })}
      <TotalBar count={EMPLOYEES.length} />
    </Shell>
  )
}

/* ---------- Commission: the month counts up to what is paid out ---------- */

const COMMISSION: [string, string, number, number, number][] = [
  ['Alexandra Voss', 'Køge Havn Logistik ApS', 200, 75000, 35000],
  ['Casper Lykkegaard', 'Køge Havn Logistik ApS', 200, 75400, 35400],
  ['Kenneth Sloth', 'Roskilde Bygge & Anlæg A/S', 184, 68448, 31648],
  ['Oskar Brix', 'Holbæk El & Sikring ApS', 176, 71808, 36608],
  ['Dina Petrović', 'Greve Rengøringsservice ApS', 168, 60144, 26544],
]
const COM_GRID = 'grid grid-cols-[105px_118px_95px_100px_103px_78px_55px_1fr] items-center'

function CommissionScreen({ t }: { t: number }) {
  const rows = COMMISSION.map(([name, company, hours, invoiced, pay], i) => {
    const k = ease(t, 0.6 + i * 0.25, 2.6 + i * 0.25)
    return { name, company, hours: hours * k, invoiced: invoiced * k, pay: pay * k, margin: (invoiced - pay) * k, commission: (invoiced - pay) * 0.3 * k }
  })
  const sum = (key: 'hours' | 'invoiced' | 'pay' | 'margin' | 'commission') => rows.reduce((s, r) => s + r[key], 0)
  const done = t >= 4.4
  return (
    <Shell active="commission" title="Commission"
      actions={<span className="flex h-[22px] items-center gap-1.5 rounded-full border border-gray-200 px-2.5"><Download size={10} />Download statement</span>}>
      <div className="px-4 pt-5">
        <div className="overflow-hidden rounded-2xl border border-gray-200">
          <div className="border-b border-gray-200 px-2 py-2">
            <span className="inline-flex h-[22px] items-center rounded-[11px] bg-gray-100 p-0.5 text-[10px]">
              <span className="flex h-full items-center gap-2 px-2 text-gray-600">December 2026 <span className="text-[8px] font-medium text-gray-900">Estimate</span></span>
              <span className="flex h-full items-center gap-2 rounded-[10px] bg-white px-2 shadow-xs">November 2026
                <span className={cx('rounded px-1 text-[8px] transition-colors duration-500', done ? 'bg-success-50 text-success-700' : 'bg-warning-50 text-warning-700')}>{done ? 'Paid out' : 'To pay'}</span></span>
            </span>
          </div>
          <div className={cx(COM_GRID, 'h-[26px] border-b border-gray-200 px-2.5 text-gray-700')}>
            <span className="flex items-center gap-1 text-gray-900">Employee <ArrowUp size={9} /></span><span>Company</span><span>What</span><span>Invoiced</span><span>Pay costs</span><span>Margin</span><span>%</span><span className="text-right">Commission</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.name} className={cx(COM_GRID, 'h-[22.5px] border-b border-gray-100 px-2.5 tabular-nums')} style={anim('pms-row', 0.1 + i * 0.08)}>
              <span className="truncate">{r.name}</span><span className="truncate pr-1">{r.company}</span>
              <span>{kr(r.hours)} hours</span><span>{kr(r.invoiced)} DKK</span><span>{kr(r.pay)} DKK</span><span>{kr(r.margin)} kr</span><span>30%</span>
              <span className="text-right">{kr(r.commission)} kr</span>
            </div>
          ))}
          <div className={cx(COM_GRID, 'h-[28px] border-b border-gray-200 bg-gray-50 px-2.5 font-medium tabular-nums')}>
            <span>Total</span><span /><span>{kr(sum('hours'))} hours</span><span>{kr(sum('invoiced'))} DKK</span><span>{kr(sum('pay'))} kr</span><span>{kr(sum('margin'))} kr</span><span>30%</span>
            <span className="text-right">{kr(sum('commission'))} kr</span>
          </div>
          <div className={cx('flex h-[28px] items-center justify-between px-2.5 font-medium tabular-nums transition-colors duration-500', done ? 'bg-brand-bg' : 'bg-gray-50')}>
            <span>To pay</span>
            <span className="flex items-center gap-2">{done && <Pill tone="success" style={anim('pms-pop')}><Check size={8} strokeWidth={3} className="mr-0.5" />Paid monthly</Pill>}{kr(sum('commission'))} kr</span>
          </div>
          <p className="border-t border-gray-200 px-2.5 py-1.5 text-[8px] text-gray-600">21 Oct – 20 Nov 2026 · statement SB-2026-0001 sent 2 Dec · pays out 2 Dec 2026</p>
        </div>
        <div className="mt-4 rounded-2xl border border-gray-200 px-2.5 py-3" style={anim('pms-row', 0.5)}>
          <p className="font-medium">Partner details</p>
          <div className="mt-3 grid grid-cols-3 gap-x-4 gap-y-3">
            <Info label="Company">Nordstaff Vikar ApS</Info>
            <Info label="Partner since">1 Sept 2026</Info>
            <Info label="Statements">Made, sent and paid by PowerMatch (self-billing)</Info>
            <Info label="VAT">Not registered: no VAT</Info>
            <Info label="Pays out">The 21st to the 20th, paid at the end of the month</Info>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function Info({ label, children }: { label: string; children: ReactNode }) {
  return <div><p className="text-[8px] text-gray-600">{label}</p><p className="mt-0.5 truncate">{children}</p></div>
}
