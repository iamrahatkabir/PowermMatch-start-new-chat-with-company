'use client'
import { useEffect, useRef } from 'react'
import { LoaderCircle } from 'lucide-react'

/** Loader under an infinite list: calls onLoad each time it scrolls into view. Give it a new `key` after each load. */
export function PmLoadMore({ onLoad }: { onLoad: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const load = useRef(onLoad)
  useEffect(() => { load.current = onLoad })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      // Prototype only: a short wait, as if the rows came from the server
      timer = setTimeout(() => load.current(), 400)
    })
    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); clearTimeout(timer) }
  }, [])

  return (
    <div ref={ref} role="status" className="flex h-12 shrink-0 items-center justify-center text-gray-500">
      <LoaderCircle size={20} strokeWidth={1.5} className="animate-spin" aria-hidden />
      <span className="sr-only">Loading more</span>
    </div>
  )
}
