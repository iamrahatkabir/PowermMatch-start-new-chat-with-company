'use client'
// Outbound call, inbound call or voicemail in a conversation: title, recording player and AI summary (owner's Figma 13125:35794).
// The arrow opens CallDialog with the transcript.
import { useEffect, useState } from 'react'
import { ChevronRight, Pause, PhoneIncoming, PhoneOutgoing, Play, Voicemail } from 'lucide-react'
import { PmAvatar } from '@/ds'
import type { TranscriptLine } from '@/mock'
import { cx } from '@/lib/cx'
import { CallDialog } from './CallDialog'

export type CallKind = 'outbound' | 'inbound' | 'voicemail'

const kinds = {
  outbound: { label: 'Outbound call', Icon: PhoneOutgoing },
  inbound: { label: 'Inbound call', Icon: PhoneIncoming },
  voicemail: { label: 'Voicemail', Icon: Voicemail },
}

// Bar heights (px) from the Figma waveform
const bars = [
  16, 28, 16, 24, 16, 28, 16, 24, 16, 29, 29, 29, 16, 16, 24, 16, 24, 24, 8, 24, 16, 10, 16, 24, 16, 10,
  16, 24, 16, 10, 16, 24, 16, 10, 16, 24, 16, 10, 16, 24, 16, 10, 16, 24, 16, 10, 16, 24, 16, 10, 16, 24,
]
// Calls have two speakers: green and gray parts. A voicemail has one, so it is all green
const isSecondSpeaker = (i: number) => (i >= 17 && i < 24) || (i >= 32 && i < 40) || i >= 48

const toSeconds = (t: string) => t.split(':').reduce((sum, part) => sum * 60 + Number(part), 0)
const two = (n: number) => String(n).padStart(2, '0')
/** 172 → "02:52", 4365 → "1:12:45" */
const toTime = (s: number) => (s >= 3600 ? `${Math.floor(s / 3600)}:` : '') + `${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`

type Props = {
  kind: CallKind
  /** "mm:ss" or "h:mm:ss" */
  duration: string
  /** Where the recording starts, "mm:ss" */
  position?: string
  summary?: string
  time?: string
  /** Who called: our agent (outbound, also shown under the card) or the contact */
  author?: string
  authorPhoto?: string
  transcript?: TranscriptLine[]
  /** The parent keeps which card plays, so only one plays at a time */
  playing: boolean
  onPlayingChange: (playing: boolean) => void
}

export function CallCard({ kind, duration, position = '00:00', summary, time, author, authorPhoto, transcript, playing, onPlayingChange }: Props) {
  const { label, Icon } = kinds[kind]
  const out = kind === 'outbound'
  const total = toSeconds(duration)
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(() => toSeconds(position))

  // Prototype: no real audio, the time and waveform just move
  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setAt((s) => Math.min(s + 1, total)), 1000)
    return () => clearInterval(t)
  }, [playing, total])
  useEffect(() => {
    if (playing && at >= total) onPlayingChange(false)
  }, [playing, at, total, onPlayingChange])

  function toggle() {
    if (!playing && at >= total) setAt(0) // finished: start over
    onPlayingChange(!playing)
  }

  // Drawn in the card and in the pop-up, so both always show the same position
  const player = (
    <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white py-2 pl-2 pr-3">
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-700 outline-none hover:bg-gray-100 focus-visible:shadow-focus" onClick={toggle}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="flex h-[29px] min-w-0 flex-1 items-center justify-between overflow-hidden" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className={cx('w-0.5 shrink-0 rounded-full', i * total >= at * bars.length ? 'bg-gray-200' : kind !== 'voicemail' && isSecondSpeaker(i) ? 'bg-gray-400' : 'bg-success-500')}
            style={{ height: h }}
          />
        ))}
      </div>
      <span className="shrink-0 text-xs tabular-nums text-gray-700">{toTime(at)} / {toTime(total)}</span>
    </div>
  )

  return (
    <div className={cx('flex w-full max-w-[420px] flex-col gap-1.5', out && 'items-end self-end')}>
      <div className={cx('flex w-full flex-col gap-2 rounded-xl p-3', out ? 'rounded-br bg-info-25' : 'rounded-bl bg-gray-25')}>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Icon size={20} className="shrink-0 text-gray-600" />{label}
          <button type="button" aria-label={`Open ${label.toLowerCase()}`} className="ml-auto flex size-[34px] items-center justify-center rounded-lg text-gray-600 outline-none hover:bg-gray-100 focus-visible:shadow-focus" onClick={() => setOpen(true)}>
            <ChevronRight size={20} />
          </button>
        </div>
        {player}
        {summary && <p className="text-xs leading-[18px] text-gray-900 [overflow-wrap:anywhere]">{summary}</p>}
      </div>
      <div className="flex max-w-full items-center gap-1.5 text-xs text-gray-500">
        {out && author && <><PmAvatar name={author} src={authorPhoto} size={16} /><span className="truncate">{author}</span><span>•</span></>}
        <span className="shrink-0">{time}</span>
      </div>
      <CallDialog open={open} onOpenChange={setOpen} title={label} icon={Icon} time={time} caller={author ? { name: author, photo: authorPhoto } : undefined} player={player} summary={summary} transcript={transcript} />
    </div>
  )
}
