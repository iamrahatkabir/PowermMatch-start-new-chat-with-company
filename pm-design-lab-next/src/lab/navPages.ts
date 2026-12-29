// Which design each navigation bar item opens (keys from src/ds/pmNav.ts), so the platform pages are connected.
// Items that are not listed have no page yet. When a new version of a page is made, point its item here.
type NavPage = { slug: string; /** View inside the design, read from ?view= */ view?: string }

const settings = (view: string): NavPage => ({ slug: 'settings', view })

const NAV_PAGES: Record<string, NavPage> = {
  'inbox-all': { slug: 'inbox-v2' },
  'inbox-notifications': { slug: 'inbox-v2', view: 'inbox-notifications' },
  time: { slug: 'time-registration-v2' },
  payroll: { slug: 'payroll-v3' },
  contracts: { slug: 'contracts-v3' },
  invoicing: { slug: 'invoice-v2' },
  candidates: { slug: 'employees' },
  companies: { slug: 'companies' },
  'jobs-all': { slug: 'jobs' },
  'jobs-applicants': { slug: 'notes-candidate-profile' }, // no candidate list yet, so the profile
  settings: { slug: 'settings' },
  'numbers-hours': settings('numbers-hours'),
  'queues-wrap-up': settings('queues-wrap-up'),
  'user-management': settings('user-management'),
  'compliance-data': settings('compliance-data'),
}

/** URL of a nav item's page, or null when it has none. A hidden toolbar stays hidden on the next page. */
export function navPageUrl(key: string, toolbar: boolean): string | null {
  const page = NAV_PAGES[key]
  if (!page) return null
  const q = new URLSearchParams()
  if (page.view) q.set('view', page.view)
  if (!toolbar) q.set('toolbar', '0')
  return `/d/${page.slug}${q.size ? `?${q}` : ''}`
}
