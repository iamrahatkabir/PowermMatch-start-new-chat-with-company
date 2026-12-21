'use client'
// About page (all versions, `?page=about`). Built on powermatch.io/about (same business): why PowerMatch exists, told
// through the founder. 1. hero (home hero gradient), 2. Las's film: a wide photo card with Watch Las's Story (the same
// video as the home founder section), 3. why we built it (powermatch.io's words, for recruiters), 4. the story in four
// steps (proofMilestones) as cards with a product-style visual at the bottom (owner's reference, light mode), 5. markets and a client quote (the revenue is in the Proof card) from powermatch.io.
// The Final CTA under it comes from RecruitersSite. Only facts from the owner, Las or powermatch.io; no platform fee.
import { useState } from 'react'
import { Check, FileText, Inbox, Play, Quote, SendHorizontal } from 'lucide-react'
import type { RecruitersSiteContent } from './types'
import { HERO_BG } from './Hero'
import { SITE_CONTAINER } from './frame'
import { SiteButton } from './SiteButton'
import { VideoModal } from './FounderSpotlight'
import { Reveal } from './HowItWorksPage'

type Props = {
  content: RecruitersSiteContent
  onStart: () => void
  founderPhotoSrc?: string
  founderVideoSrc?: string
}

/** From powermatch.io/about, said for recruiters */
const WHY = [
  { title: 'Fewer middlemen', text: 'Construction hiring had too many layers between the people who need work done and the people who do it.' },
  { title: 'Less admin', text: 'Paper CVs, inboxes and manual routines. We moved contracts, time tracking and payroll onto one platform.' },
  { title: 'No buzzwords', text: 'A system that works the way construction works. Faster decisions, better matches, people who show up.' },
]

/** A real client quote from powermatch.io/about */
const CLIENT_QUOTE = {
  text: 'We have used PowerMatch several times now, and it has worked every time. They find people who are the right fit both professionally and personally, and you can feel that on site.',
  name: 'Kenneth Jensby',
  role: 'Owner, Jensby & Kiær',
}

export function AboutPage({ content, onStart, founderPhotoSrc = '/recruiters-website/founder-las.webp', founderVideoSrc }: Props) {
  const { founder } = content
  const revenue = content.proofRevenue ?? { value: '650M+ DKK', label: 'Revenue' }
  const [playing, setPlaying] = useState(false)

  return (
    <>
      {/* 1. hero + 2. founder film, on the hero gradient */}
      <section className="relative -mt-16 pt-16" style={{ background: HERO_BG }}>
        <style>{`@keyframes pma-in { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
@media (prefers-reduced-motion: reduce) { .pma-in { animation: none !important } }`}</style>
        <div className={`${SITE_CONTAINER} pb-20 pt-16 sm:pt-24`}>
          <div className="text-center">
            <h1 className="pma-in mx-auto max-w-4xl font-display text-[44px] font-semibold leading-[1.05] tracking-tight text-gray-900 sm:text-[64px]" style={{ animation: 'pma-in .6s ease-out .05s both' }}>
              We built our own agency first
            </h1>
            <p className="pma-in mx-auto mt-6 max-w-2xl text-lg text-gray-700 sm:text-xl" style={{ animation: 'pma-in .6s ease-out .1s both' }}>
              PowerMatch started as our own recruitment and staffing business. Now the platform we run it on is open to recruiters who want an agency of their own.
            </p>
            <div className="pma-in mt-9" style={{ animation: 'pma-in .6s ease-out .15s both' }}>
              <SiteButton size="lg" onClick={onStart}>Start Your Agency</SiteButton>
            </div>
          </div>

          {/* founder film */}
          <Reveal className="mt-16 sm:mt-20">
            <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-900">
              <img src={founderPhotoSrc} alt={founder.name} className="aspect-[4/5] w-full object-cover object-[50%_20%] sm:aspect-[16/9] lg:aspect-[21/9]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(16_24_40/0.85)_0%,rgb(16_24_40/0.45)_45%,transparent_75%)] max-sm:bg-[linear-gradient(0deg,rgb(16_24_40/0.9)_0%,rgb(16_24_40/0.3)_60%,transparent_100%)]" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:justify-center sm:p-12 lg:p-16">
                <p className="max-w-lg font-display text-2xl font-semibold leading-snug text-white sm:text-3xl lg:text-4xl">&ldquo;{founder.quote}&rdquo;</p>
                <p className="mt-4 text-sm text-white/70">{founder.name}, {founder.role}</p>
                <button type="button" onClick={() => setPlaying(true)}
                  className="mt-8 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-base font-semibold text-gray-900 shadow-lg hover:bg-gray-100">
                  <Play size={16} className="fill-current" />Watch {founder.name}&apos;s Story
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. why we built it */}
      <section className="bg-white py-20 sm:py-28">
        <div className={`${SITE_CONTAINER} grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
          <Reveal>
            <h2 className="font-display text-3xl font-semibold leading-tight text-marketing-deep sm:text-[40px]">Construction hiring was broken for too long</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              {founder.story.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 self-center sm:grid-cols-3 lg:grid-cols-1">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="flex h-full gap-5 rounded-2xl border border-gray-200 bg-white p-6 sm:flex-col lg:flex-row lg:items-start">
                  <span className="font-display text-sm font-semibold tabular-nums text-gray-400">0{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-gray-900">{w.title}</span>
                    <span className="mt-1 block text-base text-gray-600">{w.text}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. the story in four steps */}
      <section className="bg-white py-20 sm:py-28">
        <div className={SITE_CONTAINER}>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold text-marketing-deep sm:text-[40px] sm:leading-tight">From our own agency to yours</h2>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">The platform was not built in a lab. It was built to run a real business.</p>
          </Reveal>
          <StoryCards steps={content.proofMilestones} revenue={revenue.value} share={`${content.model.shareMin}–${content.model.shareMax}%`} />
        </div>
      </section>

      {/* 5. numbers + client quote */}
      <section className="bg-white py-20 sm:py-28">
        <div className={`${SITE_CONTAINER} grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}>
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-8">
              <p className="text-sm font-medium text-gray-500">Markets</p>
              <div className="mt-10">
                <p className="font-display text-5xl font-semibold tabular-nums text-gray-900">{content.markets.length}</p>
                <p className="mt-3 text-sm text-gray-600">{content.markets.join(', ')}</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={0.06}>
            <figure className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-8">
              <Quote size={24} className="text-brand-deep" />
              <blockquote className="mt-6 text-lg leading-relaxed text-gray-900">&ldquo;{CLIENT_QUOTE.text}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="block font-semibold text-gray-900">{CLIENT_QUOTE.name}</span>
                <span className="text-gray-500">{CLIENT_QUOTE.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {playing && <VideoModal title={`${founder.name}'s story`} src={founderVideoSrc ?? founder.videoUrl} onClose={() => setPlaying(false)} />}
    </>
  )
}

/* ---------- the story: four cards, text on top, a small product-style visual at the bottom ---------- */

type Step = { label: string; title: string; text: string }

function StoryCards({ steps, revenue, share }: { steps: Step[]; revenue: string; share: string }) {
  const visuals = [<ProblemVisual key="p" />, <FixVisual key="f" />, <ProofVisual key="r" revenue={revenue} />, <TodayVisual key="t" share={share} />]
  return (
    <div className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-2">
      {steps.map((m, i) => (
        <Reveal key={m.label} delay={(i % 2) * 0.06} className="h-full">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-gray-50">
            <div className="px-6 pt-7 sm:px-9 sm:pt-9">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-gray-900 sm:text-[28px]">{m.title}</h3>
                <span className="flex shrink-0 items-center gap-2 whitespace-nowrap pt-1 text-sm font-medium text-gray-500">
                  <span className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums bg-gray-100 text-gray-700`}>{i + 1}</span>
                  {m.label}
                </span>
              </div>
              <p className="mt-3 max-w-md text-base text-gray-600 sm:text-lg">{m.text}</p>
            </div>
            {/* the visual sits on the bottom edge */}
            <div aria-hidden className="mt-auto pt-8"><div className="relative flex h-64 items-end px-6 sm:px-9">{visuals[i] ?? null}</div></div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/** 1. The problem: a pile of paper CVs and an overflowing inbox */
function ProblemVisual() {
  return (
    <div className="relative h-full w-full">
      {[{ r: -8, x: '6%', y: 54 }, { r: 5, x: '22%', y: 38 }, { r: -3, x: '38%', y: 64 }].map((p, i) => (
        <div key={i} className="absolute w-44 rounded-xl border border-gray-200 bg-white p-4" style={{ left: p.x, top: p.y, transform: `rotate(${p.r}deg)` }}>
          <span className="flex items-center gap-2 text-xs text-gray-500"><FileText size={14} />CV_final_v{i + 2}.pdf</span>
          {[90, 70, 80, 55].map((w) => <span key={w} className="mt-2.5 block h-1.5 rounded-full bg-gray-200" style={{ width: `${w}%` }} />)}
        </div>
      ))}
      <div className="absolute right-0 top-4 w-52 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <span className="flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center gap-2"><Inbox size={16} />Inbox</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-gray-700">128</span>
        </span>
        <span className="mt-3 block text-base font-semibold text-gray-900">Applications nobody reads</span>
      </div>
    </div>
  )
}

/** 2. The fix: one platform, each job ticked off */
function FixVisual() {
  const rows = ['Worker placed', 'Contract signed', 'Hours approved', 'Payroll sent']
  return (
    <div className="w-full max-w-sm translate-y-6 rounded-t-2xl border border-b-0 border-gray-200 bg-white p-5 pb-10">
      <span className="flex items-center gap-2 text-sm font-medium text-gray-500"><img src="/brand/logo-symbol.svg" alt="" className="h-4 w-auto" />PowerMatch</span>
      <ul className="mt-4 space-y-2">
        {rows.map((r) => (
          <li key={r} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2.5 text-sm font-medium text-gray-900">
            {r}
            <span className="flex size-5 items-center justify-center rounded-full bg-success-500 text-white"><Check size={12} strokeWidth={3} /></span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 3. The proof: bars that grow, the last one in brand yellow, with the revenue on top */
function ProofVisual({ revenue }: { revenue: string }) {
  const bars = [28, 40, 52, 66, 100]
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-0 bottom-0 flex h-full items-end gap-2.5">
        {bars.map((h, i) => (
          <span key={h} className={`flex-1 rounded-t-xl ${i === bars.length - 1 ? 'bg-brand' : 'bg-gray-200'}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="absolute left-0 top-2 w-56 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <span className="flex items-center gap-2 text-sm text-gray-500"><img src="/brand/logo-symbol.svg" alt="" className="h-3.5 w-auto" />Our own agency</span>
        <span className="mt-2 block whitespace-nowrap font-display text-3xl font-semibold tabular-nums text-gray-900">{revenue}</span>
        <span className="mt-1 block text-sm text-gray-500">Revenue, run on the platform</span>
      </div>
    </div>
  )
}

/** 4. Today: your agency, ready to start */
function TodayVisual({ share }: { share: string }) {
  return (
    <div className="flex w-full flex-col items-end gap-3 pb-6">
      <div className="w-full max-w-xs rounded-2xl border border-gray-200 bg-white p-4">
        <span className="text-sm text-gray-500">Your agency</span>
        <span className="mt-1 flex items-baseline justify-between gap-3">
          <span className="text-base font-semibold text-gray-900">Your share</span>
          <span className="font-display text-2xl font-semibold tabular-nums text-gray-900">{share}</span>
        </span>
        <span className="mt-1 block text-sm text-gray-500">Of every hour worked, paid monthly</span>
      </div>
      <div className="flex w-full max-w-sm items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 pl-4">
        <span className="min-w-0 flex-1 truncate text-base text-gray-900">I want to start my own agency</span>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-gray-900"><SendHorizontal size={16} /></span>
      </div>
    </div>
  )
}
