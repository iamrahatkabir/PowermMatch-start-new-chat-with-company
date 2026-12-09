// Big bottom button of the profile flow (Next / Create profile / Save …), shared by Screens and UploadStep.
import { cx } from '@/lib/cx'
import type { PrimaryAction } from '../types'
import { ArrowRight } from './icons'

const primaryTone = (p: PrimaryAction) =>
  p.tone === 'brand' ? 'bg-brand text-gray-900 hover:bg-brand-dark cursor-pointer' : p.tone === 'muted' ? 'bg-gray-100 text-gray-700 cursor-pointer' : 'bg-gray-100 text-gray-400 cursor-not-allowed'

export function PrimaryButton({ p, className }: { p: PrimaryAction; className: string }) {
  return (
    <button onClick={p.onClick} disabled={p.disabled} className={cx('flex items-center justify-center gap-2 rounded-[10px] border-0 text-base leading-5 font-semibold whitespace-nowrap', primaryTone(p), className)}>
      {p.label}{p.arrow && <ArrowRight />}
    </button>
  )
}
