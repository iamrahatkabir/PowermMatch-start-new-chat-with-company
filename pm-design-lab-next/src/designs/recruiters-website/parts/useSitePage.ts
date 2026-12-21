'use client'
// Prototype only: keeps the website's page in the address bar (?page=contact), so a page can be linked and survives a refresh.
import { useCallback } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { SitePage } from '../site/types'

export function useSitePage(): [SitePage, (page: SitePage) => void] {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get('page')
  const page: SitePage = raw === 'contact' || raw === 'how-it-works' || raw === 'about' ? raw : 'home'
  const setPage = useCallback((next: SitePage) => {
    const q = new URLSearchParams(params.toString())
    if (next === 'home') q.delete('page')
    else q.set('page', next)
    router.replace(`${pathname}?${q.toString()}`, { scroll: false })
  }, [params, router, pathname])
  return [page, setPage]
}
