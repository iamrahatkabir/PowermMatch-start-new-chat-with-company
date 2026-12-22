'use client'
// Pop-up with a call's or voicemail's details: recording, summary and transcript (owner's Figma 11782:9507).
import type { ReactNode } from 'react'
import { X, type LucideIcon } from 'lucide-react'
import { PmAvatar } from '@/ds'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import type { TranscriptLine } from '@/mock'
import { cx } from '@/lib/cx'
import { useMenuFocus } from '@/lib/useMenuFocus'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** "Outbound call", "Inbound call" or "Voicemail" */
  title: string
  icon: LucideIcon
  time?: string
  /** Who called: our agent (outbound) or the contact (inbound, voicemail) */
  caller?: { name: string; photo?: string }
  /** The recording player; the card passes its own, so both show the same position */
  player: ReactNode
  summary?: string
  transcript?: TranscriptLine[]
}

export function CallDialog({ open, onOpenChange, title, icon: Icon, time, caller, player, summary, transcript = [] }: Props) {
  const focus = useMenuFocus()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        {...focus}
        aria-describedby={undefined}
        // Focus the pop-up itself, so no button inside opens with a focus ring
        onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus() }}
        showCloseButton={false}
        className="no-scrollbars flex max-h-[min(760px,calc(100dvh-2rem))] flex-col gap-0 overflow-hidden rounded-3xl bg-white p-0 text-gray-900 shadow-xl ring-0 sm:max-w-[520px]"
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-gray-100 py-6 pl-6 pr-16">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600"><Icon size={24} /></span>
          <div className="min-w-0">
            <DialogTitle className="text-base font-medium leading-6 text-gray-900">{title}</DialogTitle>
            <div className="mt-1 flex items-center gap-2 text-xs leading-[18px] text-gray-700">
              <span className="shrink-0">{time}</span>
              {caller && (
                <>
                  <span className="size-1 shrink-0 rounded-full bg-gray-400" />
                  <span className="flex min-w-0 items-center gap-1"><PmAvatar name={caller.name} src={caller.photo} size={16} /><span className="truncate">{caller.name}</span></span>
                </>
              )}
            </div>
          </div>
        </div>
        <DialogClose aria-label="Close" className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-lg text-gray-600 outline-none hover:bg-gray-50 focus-visible:shadow-focus">
          <X size={20} />
        </DialogClose>

        {/* Bottom padding = the fade's height, so the last line can be scrolled clear of it */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pb-20 pt-6">
          <Section title="Recording">{player}</Section>
          {summary && (
            <Section title="Summary" divider>
              <p className="rounded-xl bg-gray-50 p-3 text-sm leading-5 text-gray-700 [overflow-wrap:anywhere]">{summary}</p>
            </Section>
          )}
          {/* Not ready yet (or no speech): say so instead of an empty section */}
          <Section title="Transcript" divider>
            {transcript.length ? (
              <div className="flex flex-col gap-5 text-sm leading-5">
                {transcript.map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className={cx('w-[72px] shrink-0 font-medium [overflow-wrap:anywhere]', line.dir === 'in' ? 'text-success-500' : 'text-gray-400')}>{line.speaker}</span>
                    <p className="min-w-0 flex-1 text-gray-700 [overflow-wrap:anywhere]">{line.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No transcript for this recording</p>
            )}
          </Section>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-white" />
      </DialogContent>
    </Dialog>
  )
}

function Section({ title, divider, children }: { title: string; divider?: boolean; children: ReactNode }) {
  return (
    <section className={cx('shrink-0', divider && 'border-t border-gray-200 pt-4')}>
      <h3 className="mb-3 text-xs font-medium leading-[18px] text-gray-400">{title}</h3>
      {children}
    </section>
  )
}
