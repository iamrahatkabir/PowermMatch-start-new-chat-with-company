'use client'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { PmLogo } from '@/ds'
import { designs } from './registry'
import { CATEGORIES, CATEGORY_CREATED, DEFAULT_CATEGORY } from './categories'

// Gallery: designs grouped by category (src/lab/categories.ts), one row per design (name only); click opens its first version.
export function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
      <div className="mb-8 flex items-center gap-3">
        <PmLogo />
        <span className="text-sm font-medium text-gray-500">Design Lab</span>
      </div>
      {!designs.length && <p className="text-sm text-gray-500">No designs yet. Run <code>npm run new &lt;slug&gt;</code>.</p>}
      <div className="flex flex-col gap-10">
        {CATEGORIES.map((cat) => {
          const items = designs.filter((d) => (d.category ?? DEFAULT_CATEGORY) === cat)
          return (
            <section key={cat}>
              <div className="mb-3 flex items-baseline gap-3">
                <h2 className="min-w-0 truncate text-sm font-semibold text-gray-700">
                  {cat} <span className="font-normal text-gray-500">({items.length})</span>
                </h2>
                {CATEGORY_CREATED[cat] && <span className="shrink-0 whitespace-nowrap text-xs text-gray-500">Created {CATEGORY_CREATED[cat]}</span>}
              </div>
              {!items.length && <p className="rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-4 text-sm text-gray-500">No designs yet</p>}
              <div className="grid gap-3 sm:grid-cols-2">
                {items.map((d) => (
                  // Just the name; the versions are in the toolbar once the design is open (starts on the first one)
                  <Link key={d.slug} href={`/d/${d.slug}?v=${d.defaultVersion ?? d.keys[0] ?? 'A'}`} className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 hover:bg-gray-50">
                    <span className="min-w-0 truncate text-base font-semibold text-gray-900">{d.title}</span>
                    {d.created && <span className="shrink-0 whitespace-nowrap text-xs text-gray-500">Created {d.created}</span>}
                    <span className="flex-1" />
                    <ChevronRight size={18} className="shrink-0 text-gray-400" />
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
