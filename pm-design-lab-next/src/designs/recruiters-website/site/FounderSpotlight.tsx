'use client'
// Founder section (all versions): one card. Top: a soft white gradient with "Why we built PowerMatch", the quote and
// "Las Sabir, Founder and CEO of PowerMatch" on the left, Las's photo fading in on the right with a "Watch Las's Story" button. Bottom strip: short line + Start button.
// The button opens the video in a pop-up: `videoSrc` or `founder.videoUrl` (a YouTube embed link or a video file).
import { SITE_CONTAINER } from './frame'
import { useEffect, useState } from 'react'
import { Play, X } from 'lucide-react'
import { SiteButton } from './SiteButton'
import type { Founder } from './types'

type Props = { founder: Founder; photoSrc?: string; videoSrc?: string; onStart?: () => void }

const GLOW = [
  'radial-gradient(55% 90% at 12% 55%, var(--color-gray-50) 0%, transparent 100%)',
  'linear-gradient(90deg, white 0%, var(--color-gray-25) 60%)',
].join(', ')
/** Photo fades in from the left so it melts into the card */
const FADE = 'linear-gradient(90deg, transparent 0%, black 38%)'

export function FounderSection({ founder, photoSrc = '/recruiters-website/founder-las.webp', videoSrc, onStart }: Props) {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="founder" className="bg-white py-20">
      <div className={SITE_CONTAINER}>
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="relative grid grid-cols-1 lg:min-h-[440px] lg:grid-cols-2" style={{ background: GLOW }}>
            {/* photo / video: on top on mobile, right half on desktop */}
            <div className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]">
              <img src={photoSrc} alt={founder.name} className="size-full object-cover object-[50%_20%] lg:[mask-image:var(--pmf-fade)]" style={{ ['--pmf-fade' as string]: FADE }} />
              <button type="button" onClick={() => setPlaying(true)}
                className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-5 py-3 text-base font-semibold text-gray-900 shadow-lg hover:bg-gray-50 lg:bottom-auto lg:left-[54.5%] lg:top-1/2 lg:-translate-y-1/2">
                <Play size={16} className="fill-current" />Watch {founder.name}&apos;s Story
              </button>
            </div>

            <div className="relative px-6 py-10 sm:px-10 lg:py-16 lg:pl-14 xl:pl-20">
              <h2 className="font-display text-3xl font-semibold leading-[1.15] text-gray-900 sm:text-4xl xl:text-5xl">Why we built PowerMatch</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-600">&ldquo;{founder.quote}&rdquo;</p>
              {/* who Las is */}
              <div className="mt-8 flex items-center gap-3">
                <img src={photoSrc} alt="" className="size-12 shrink-0 rounded-full border border-gray-200 object-cover object-[50%_20%]" />
                <div className="min-w-0">
                  <p className="text-base font-semibold text-gray-900">{founder.fullName ?? founder.name}</p>
                  <p className="text-sm text-gray-600">{founder.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-gray-200 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div className="min-w-0">
              <p className="text-lg font-semibold text-gray-900">Build your agency with {founder.name}&apos;s team</p>
              <p className="mt-1 text-sm text-gray-600">Short application · Takes 1 minute</p>
            </div>
            <SiteButton onClick={onStart} className="w-full shrink-0 sm:w-auto">Start Your Agency</SiteButton>
          </div>
        </div>
      </div>
      {playing && <VideoModal title={`${founder.name}'s story`} src={videoSrc ?? founder.videoUrl} onClose={() => setPlaying(false)} />}
    </section>
  )
}

/** Pop-up player: a YouTube embed link plays in an iframe, any other link as a video file. Esc or the backdrop closes it. */
export function VideoModal({ title, src, onClose }: { title: string; src?: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = overflow }
  }, [onClose])

  const youtube = !!src && /youtube(-nocookie)?\.com\/embed\//.test(src)
  const embed = youtube && src ? `${src}${src.includes('?') ? '&' : '?'}autoplay=1&rel=0` : src

  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/70 p-4 sm:p-8" onClick={onClose}>
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close video"
          className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white text-gray-900 hover:bg-gray-100"><X size={18} /></button>
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-xl">
          {!embed
            ? <p className="flex size-full items-center justify-center text-sm text-white/80">Video coming soon</p>
            : youtube
            ? <iframe src={embed} title={title} className="size-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            : <video src={embed} controls autoPlay className="size-full" />}
        </div>
      </div>
    </div>
  )
}
