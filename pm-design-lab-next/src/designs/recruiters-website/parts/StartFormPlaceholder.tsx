'use client'
// Prototype only: what "Start Your Agency" opens until the real qualification form exists on the platform.
import { X } from 'lucide-react'
import { PmButton } from '@/ds'

export function StartFormPlaceholder({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/70 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="start-title" className="relative w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Close" onClick={onClose} className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-50"><X size={18} /></button>
        <p className="text-xs font-semibold text-gray-500">Prototype</p>
        <h2 id="start-title" className="mt-1 text-lg font-semibold text-gray-900">Qualification Form</h2>
        <p className="mt-2 text-sm text-gray-600">Every "Start Your Agency" button opens the qualification form on the platform. The form asks a few questions to see if someone qualifies for a call. It will be designed later.</p>
        <div className="mt-6 flex justify-end"><PmButton onClick={onClose}>Got It</PmButton></div>
      </div>
    </div>
  )
}
