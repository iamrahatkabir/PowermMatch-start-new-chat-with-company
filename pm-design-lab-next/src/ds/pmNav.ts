import { Bell, Database, PhoneCall, PhoneForwarded, User, type LucideIcon } from 'lucide-react'

// The items of the platform navigation bar (owner's Figma). `icon` is a file in public/nav, or a Lucide icon
// for the few items that are not in the Figma.
export type NavBadge = { count: number; tone: 'error' | 'warning' | 'neutral' }
export type NavItem = {
  key: string
  label: string
  icon: string | LucideIcon
  badge?: NavBadge
  children?: NavItem[]
  /** Sub-items are only listed while one of them is the open page (Admin settings) */
  childrenWhenActive?: boolean
}

export const PM_NAV: NavItem[] = [
  { key: 'overview', label: 'Overview', icon: 'menu' },
  {
    key: 'inbox', label: 'Inbox', icon: 'inbox', badge: { count: 43, tone: 'error' }, children: [
      { key: 'inbox-all', label: 'All', icon: 'messages-3' },
      { key: 'inbox-calls', label: 'All calls', icon: 'call' },
      { key: 'inbox-missed', label: 'Missed calls', icon: 'call-remove', badge: { count: 2, tone: 'error' } },
      { key: 'inbox-emails', label: 'Emails', icon: 'mail', badge: { count: 29, tone: 'warning' } },
      { key: 'inbox-chats', label: 'Chats', icon: 'messages-2', badge: { count: 12, tone: 'neutral' } },
      { key: 'inbox-sms', label: 'SMS', icon: 'message' },
      { key: 'inbox-upcoming', label: 'Upcoming', icon: 'calendar-02' },
      { key: 'inbox-archive', label: 'Archive', icon: 'archive' },
      // Not in the Figma: kept because it is the only way to the notification settings page
      { key: 'inbox-notifications', label: 'Notifications', icon: Bell },
    ],
  },
  { key: 'interviews', label: 'Job Interviews', icon: 'calendar-day' },
  { key: 'time', label: 'Time Tracking', icon: 'clock' },
  { key: 'payroll', label: 'Payroll', icon: 'money-send' },
  { key: 'contracts', label: 'Contracts', icon: 'contract' },
  { key: 'invoicing', label: 'Invoicing', icon: 'document-text' },
  {
    key: 'team', label: 'Team', icon: 'profile-2user', children: [
      { key: 'candidates', label: 'Candidates', icon: 'user-tick' },
      { key: 'companies', label: 'Companies', icon: 'building' },
    ],
  },
  {
    key: 'jobs', label: 'Jobs', icon: 'briefcase', children: [
      { key: 'jobs-all', label: 'Jobs', icon: 'briefcase' },
      { key: 'jobs-applicants', label: 'Applicants', icon: 'user-search' },
    ],
  },
  {
    key: 'power-journey', label: 'Power journey', icon: 'dataflow-02-down', children: [
      { key: 'journeys', label: 'Journeys', icon: 'dataflow-04' },
      { key: 'numbers', label: 'Numbers', icon: 'call-queue' },
    ],
  },
  { key: 'career-page', label: 'Career page', icon: 'global' },
  {
    key: 'settings', label: 'Admin settings', icon: 'settings', childrenWhenActive: true, children: [
      { key: 'numbers-hours', label: 'Numbers & hours', icon: PhoneForwarded },
      { key: 'queues-wrap-up', label: 'Queues & wrap-up', icon: PhoneCall },
      { key: 'user-management', label: 'User management', icon: User },
      { key: 'compliance-data', label: 'Compliance & data', icon: Database },
    ],
  },
]

const PIN_KEY = 'pm-nav-pinned'

/** Whether the nav was left pinned open; shared by every page. Storage can be blocked, then it starts collapsed. */
export function readNavPinned(): boolean {
  try {
    return window.localStorage.getItem(PIN_KEY) === '1'
  } catch {
    return false
  }
}

export function saveNavPinned(pinned: boolean) {
  try {
    window.localStorage.setItem(PIN_KEY, pinned ? '1' : '0')
  } catch {
    // not remembered, the nav still works
  }
}
