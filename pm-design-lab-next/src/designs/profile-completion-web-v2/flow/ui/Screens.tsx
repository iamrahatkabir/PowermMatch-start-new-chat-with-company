'use client'
// Profile Completion and Next Steps — the two screens around the question:
// MobileScreen (390 × 844 phone) and DesktopScreen (1440 × 900 web page). Both take the same ProfileFlow.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '@/lib/cx'
import type { ProfileFlow } from '../useProfileFlow'
import type { StepView } from '../types'
import { BenefitDetail, ExitModal, HelpModal, PolicySheet } from './Modals'
import { StepBody } from './StepBody'
import { CoinRain, ProfileCreatedMobile } from './ProfileCreatedMobile'
import { ProfileCreatedSheet } from './ProfileCreatedSheet'
import { ProfileCreatedWebModal, ProfileCreatedWebPage } from './ProfileCreatedWeb'
import { LiveJobsLoading } from './LiveJobsLoading'
import { JobsForYou, type JobsResult } from './JobsForYou'
import { PrimaryButton } from './PrimaryButton'
import { openStore } from '../storeLink'
import { ArrowLeft, ChatBubbles, Check, ChevronDown, ChevronRight, HelpCircle, Mic, Star, VideoCam } from './icons'

const LOGO = '/brand/logo-mark.svg'

/** Animations used by the flow (sheet slide-up, fade, consent shake, subscription pulse) */
export function FlowKeyframes() {
  return (
    <style>{`
@keyframes pmSheetUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes pmFade{from{opacity:0}to{opacity:1}}
@keyframes pmShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
@keyframes pmPop{0%{transform:scale(.4) rotate(-20deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes pmRing{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.7);opacity:0}}
@keyframes pmCoinFall{0%{transform:translateY(-60px) rotate(0);opacity:1}85%{opacity:1}100%{transform:translateY(var(--fall,860px)) rotate(var(--spin));opacity:0}}
@keyframes pmSpin{to{transform:rotate(360deg)}}
@keyframes pmShine{0%{background-position:100% 0}45%,100%{background-position:0% 0}}
@keyframes pmTwinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0)}15%{opacity:1;transform:scale(1) rotate(45deg)}30%{opacity:0;transform:scale(.3) rotate(90deg)}}
@keyframes pmPinPop{0%{opacity:0;transform:scale(.4)}100%{opacity:1;transform:scale(1)}}
@keyframes pmPulse{0%,70%,100%{transform:scale(1)}35%{transform:scale(1.05)}}
.pm-noscrollbar{scrollbar-width:none}.pm-noscrollbar::-webkit-scrollbar{display:none}`}</style>
  )
}

/** Chat, FAQ and About cards (desktop right column; under the role question on mobile) */
function HelpCards({ flow, web }: { flow: ProfileFlow; web?: boolean }) {
  const card = cx('flex flex-col border border-gray-200', web ? 'rounded-2xl bg-white p-[22px]' : 'rounded-xl p-[18px]')
  return (
    <div className="flex flex-col gap-4">
      <div className={cx(card, 'flex-row items-start gap-3.5')}>
        <span className={cx('flex flex-none items-center justify-center rounded-[10px] bg-brand', web ? 'size-[46px]' : 'size-11')}><ChatBubbles size={22} color="#101828" /></span>
        <div className="flex flex-col gap-0.5">
          <span className="text-base font-semibold">Need help? Chat with us</span>
          <span className="text-sm text-gray-600">Our chatbot answers most questions instantly.</span>
        </div>
      </div>
      <div className={card}>
        <span className="pb-2 text-base font-semibold">Frequently asked questions</span>
        {flow.faq.map((f, i) => (
          <div key={f.q} className={cx('flex flex-col', i > 0 && 'border-t border-gray-200')}>
            <button onClick={f.onClick} className="flex cursor-pointer items-center justify-between gap-3 border-0 bg-transparent py-3 text-left text-sm font-medium text-gray-900">
              {f.q}<ChevronDown size={16} color="#667085" style={{ transform: `rotate(${f.open ? 180 : 0}deg)` }} />
            </button>
            {f.open && <p className="m-0 mb-3 text-sm text-gray-600">{f.a}</p>}
          </div>
        ))}
      </div>
      <div className={cx(card, 'gap-2')}>
        <span className="text-base font-semibold">About us</span>
        <p className="m-0 text-sm text-gray-600">PowerMatch is a Danish staffing platform. We match skilled workers with companies using our own scoring algorithm.</p>
        <span className="text-[13px] leading-[18px] text-gray-400">© PowerMatch ApS · CVR-nr: 40021892</span>
      </div>
    </div>
  )
}

/** Reward screens (V2): the yellow band at the top fades into the page instead of a hard edge */
const FADE_OUT = 'linear-gradient(to bottom, #000 45%, transparent 100%)'

const SCRIM = 'absolute inset-0 bg-gray-700/45'
const IOS = { fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Text',var(--font-sans)" }
const CHROME = { fontFamily: "system-ui,-apple-system,'Segoe UI',var(--font-sans)" }

/** Seconds the "Matching jobs for you" map shows before "Jobs for You" */
const MATCHING_SECONDS = 8

/** "Matching jobs for you" live map, then the "Jobs for You" list.
 *  `hold`: keep showing the map (e.g. while the reward pop-over is open); the 8 seconds start when it ends. */
function MatchingThenJobs({ done, hold = false, result = 'matches' }: { done?: NonNullable<StepView['done']>; hold?: boolean; result?: JobsResult }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (hold) return
    const t = setTimeout(() => setReady(true), MATCHING_SECONDS * 1000)
    return () => clearTimeout(t)
  }, [hold])
  return ready ? <JobsForYou key={result} result={result} phone={done?.phone} logo="/brand/logo-symbol.svg" missing={done?.missing} initials={done?.initials} role={done?.role} stepLogo={LOGO} onDownloadApp={openStore} /> : <LiveJobsLoading area={done?.city} start={done?.start} job={done?.job} />
}

/** How the last step ("Profile created") looks on the phone */
export type CreatedScreen = 'original' | 'page' | 'sheet'

/**
 * `createdScreen`: 'original' = the first done step; 'page' = full page (ProfileCreatedMobile);
 * 'sheet' = pop-over (ProfileCreatedSheet) over the last screen the candidate saw (Check your answers), dimmed.
 */
export function MobileScreen({ flow: live, createdScreen = 'original', jobsResult = 'matches' }: { flow: ProfileFlow; createdScreen?: CreatedScreen; jobsResult?: JobsResult }) {
  // keep the last screen before "done" so the pop-over can sit on top of it
  const before = useRef(live)
  if (!live.isDone) before.current = live
  const sheet = createdScreen === 'sheet' && live.isDone && !!live.view.done
  const [sheetOpen, setSheetOpen] = useState(true)
  // 'page': "View matches" opens the live map loading screen
  const [matchesOpen, setMatchesOpen] = useState(false)
  useEffect(() => { if (live.isDone) { setSheetOpen(true); setMatchesOpen(false) } }, [live.isDone])
  const flow = sheet ? before.current : live
  const { view, primary } = flow
  return (
    <div className="relative flex h-[844px] w-[390px] flex-col overflow-hidden rounded-[28px] border border-gray-300 bg-white text-gray-900 shadow-xl">
      {createdScreen === 'page' && flow.isDone && view.done ? <ProfileCreatedMobile done={view.done} logo={LOGO} onRedeem={openStore} /> : <>
      <div className="flex h-[60px] flex-none items-center justify-between px-5">
        <img src={LOGO} alt="PowerMatch" className="h-6" />
        {flow.showProgress && <span className="text-[13px] leading-[18px] font-medium tracking-[0.02em] text-gray-400">{flow.stepLabel}</span>}
      </div>
      <div className="h-[3px] flex-none bg-gray-100"><div className="h-full bg-brand" style={{ width: flow.pct }} /></div>
      {!flow.isDone && (
        <div className="flex min-h-[68px] flex-none items-center gap-3 border-b border-gray-200 py-2.5 pr-4 pl-3">
          {flow.canBack && (
            <button onClick={flow.onBack} aria-label="Back" className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent"><ArrowLeft size={22} color="#344054" /></button>
          )}
          <div className={cx('flex min-w-0 flex-1 flex-col', !flow.canBack && 'pl-2')}>
            <span className={cx('font-semibold text-gray-900', flow.isWelcome ? 'text-base' : 'text-lg leading-[26px]')}>{flow.headerMobile}</span>
            {flow.headerSub && <span className="text-[13px] leading-[18px] text-gray-600">{flow.headerSub}</span>}
          </div>
          {flow.isFirst ? (
            <button onClick={flow.onOpenHow} className="flex h-9 flex-none cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-gray-100 px-3 text-sm font-medium whitespace-nowrap text-gray-700"><VideoCam size={18} />How it works</button>
          ) : (
            <button className="flex h-9 flex-none cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-gray-100 px-3 text-sm font-medium whitespace-nowrap text-gray-700">Need help<HelpCircle size={18} /></button>
          )}
        </div>
      )}
      <div className="pm-noscrollbar min-h-0 flex-1 overflow-auto px-5 pt-6 pb-8">
        <div className="flex flex-col gap-8">
          <StepBody view={view} mobile onHelp={flow.onHelp} onBenefit={flow.onBenefit} />
          {flow.isFirst && <HelpCards flow={flow} />}
        </div>
      </div>
      {primary.show && (
        <div className="flex flex-none flex-col gap-2 border-t border-gray-200 px-5 pt-4 pb-6">
          <PrimaryButton p={primary} className="h-[52px]" />
        </div>
      )}
      </>}

      {flow.media && (
        <div className="absolute inset-0 z-[5] flex items-center justify-center bg-black/35">
          <div className="w-[270px] overflow-hidden rounded-[14px] bg-[#F2F2F7]/95 text-center" style={IOS}>
            <div className="flex flex-col gap-1 px-4 pt-[18px] pb-3.5">
              <span className="text-[17px] leading-[22px] font-semibold text-black">{flow.media.title}</span>
              <span className="text-[13px] leading-[18px] text-black">{flow.media.sub}</span>
            </div>
            <div className="flex border-t-[0.5px] border-[#3C3C435C]">
              <button onClick={flow.onMediaDeny} className="h-11 flex-1 cursor-pointer border-0 border-r-[0.5px] border-[#3C3C435C] bg-transparent text-[17px] leading-[22px] text-[#007AFF]">Don&apos;t Allow</button>
              <button onClick={flow.onMediaAllow} className="h-11 flex-1 cursor-pointer border-0 bg-transparent text-[17px] leading-[22px] font-semibold text-[#007AFF]">Allow</button>
            </div>
          </div>
        </div>
      )}
      {flow.locationAsk && (
        <div className="absolute inset-0 z-[5] flex items-center justify-center bg-black/35">
          <div className="w-[270px] overflow-hidden rounded-[14px] bg-[#F2F2F7]/95 text-center" style={IOS}>
            <div className="flex flex-col gap-1 px-4 pt-[18px] pb-3.5">
              <span className="text-[17px] leading-[22px] font-semibold text-black">Allow &quot;PowerMatch&quot; to use your location?</span>
              <span className="text-[13px] leading-[18px] text-black">We use your location to find jobs close to you.</span>
            </div>
            {(['Allow Once', 'Allow While Using App', "Don't Allow"] as const).map((l) => (
              <button key={l} onClick={l === "Don't Allow" ? flow.onLocationDeny : flow.onLocationAllow}
                className="block h-11 w-full cursor-pointer border-0 border-t-[0.5px] border-[#3C3C435C] bg-transparent text-[17px] leading-[22px] text-[#007AFF]">{l}</button>
            ))}
          </div>
        </div>
      )}
      {flow.help && (
        <>
          <div onClick={flow.onCloseHelp} className={SCRIM} />
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-xl"><HelpModal help={flow.help} onClose={flow.onCloseHelp} /></div>
        </>
      )}
      {flow.benefit && (
        <>
          <div onClick={flow.onCloseBenefit} className={cx(SCRIM, 'z-[6]')} />
          <div className="absolute inset-x-0 bottom-0 z-[7] max-h-[90%] overflow-auto rounded-t-[20px] bg-white" style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)' }}>
            <BenefitDetail b={flow.benefit} onClose={flow.onCloseBenefit} />
          </div>
        </>
      )}
      {flow.policy && (
        <>
          <div onClick={flow.onClosePolicy} className={cx(SCRIM, 'z-[8]')} style={{ animation: 'pmFade .2s ease' }} />
          <div className="absolute inset-x-0 bottom-0 z-[9] flex h-[85%] flex-col rounded-t-[20px] bg-white" style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)', animation: 'pmSheetUp .32s cubic-bezier(.2,.8,.2,1)' }}>
            <PolicySheet policy={flow.policy} onClose={flow.onClosePolicy} onAccept={flow.onAcceptPolicy} />
          </div>
        </>
      )}
      {/* B: the matching map is behind the pop-over right away; it stays 8 s after the pop-over closes, then Jobs for You */}
      {sheet && live.view.done && <MatchingThenJobs done={live.view.done} hold={sheetOpen} result={jobsResult} />}
      {sheet && live.view.done && sheetOpen && <ProfileCreatedSheet done={live.view.done} onRedeem={openStore} onClose={() => setSheetOpen(false)} />}
      {createdScreen === 'page' && live.isDone && matchesOpen && <MatchingThenJobs done={live.view.done} result={jobsResult} />}
    </div>
  )
}

/** Chrome-style permission bubble at the top left of the desktop page */
function BrowserPrompt({ icon, text, onBlock, onAllow }: { icon: ReactNode; text: string; onBlock: () => void; onAllow: () => void }) {
  const btn = 'h-8 cursor-pointer rounded-2xl border border-[#DADCE0] bg-white px-4 text-sm font-medium text-[#1A73E8]'
  return (
    <div className="absolute top-2 left-24 z-[5] flex w-80 flex-col gap-3 rounded-lg bg-white px-4 pt-4 pb-3.5" style={{ ...CHROME, boxShadow: '0 4px 16px rgba(0,0,0,0.24),0 0 0 1px rgba(0,0,0,0.06)' }}>
      <span className="text-sm text-[#202124]">powermatch.dk wants to</span>
      <span className="flex items-center gap-2.5 text-sm text-[#202124]">{icon}{text}</span>
      <div className="flex justify-end gap-2">
        <button onClick={onBlock} className={btn}>Block</button>
        <button onClick={onAllow} className={btn}>Allow</button>
      </div>
    </div>
  )
}

/**
 * `createdScreen` (Profile Web View V2): 'original' = the first done step; 'page' = full reward page (ProfileCreatedWebPage);
 * 'sheet' = reward pop-up (ProfileCreatedWebModal) over the last screen the candidate saw (Check your answers), dimmed.
 */
export function DesktopScreen({ flow: live, createdScreen = 'original' }: { flow: ProfileFlow; createdScreen?: CreatedScreen }) {
  // keep the last screen before "done" so the pop-up can sit on top of it
  const before = useRef(live)
  if (!live.isDone) before.current = live
  const modal = createdScreen === 'sheet' && live.isDone && !!live.view.done
  const [modalOpen, setModalOpen] = useState(true)
  useEffect(() => { if (live.isDone) setModalOpen(true) }, [live.isDone])
  const flow = modal ? before.current : live
  const { view, primary } = flow
  const page = createdScreen === 'page' && flow.isDone && view.done
  return (
    <div onMouseLeave={flow.onExitIntent} className="relative h-[900px] w-[1440px] overflow-hidden rounded-xl border border-gray-300 bg-gray-50 text-gray-900 shadow-xl">
      <div className="absolute inset-x-0 top-0 h-[236px] overflow-hidden bg-brand"
        style={live.isDone ? { WebkitMaskImage: FADE_OUT, maskImage: FADE_OUT } : undefined}>
        <span className="absolute top-[-90px] right-[-60px] size-[260px] rounded-full bg-[#F5DF55]" />
        <span className="absolute top-[120px] right-20 size-[150px] rounded-full bg-[#F9EC7A]" />
      </div>
      <div className="relative mx-auto flex w-[1216px] flex-col">
        <div className="flex h-[84px] items-center justify-between">
          <img src={LOGO} alt="PowerMatch" className="h-7 brightness-0" />
          <div className="flex flex-col items-end gap-1">
            <span className="flex items-center gap-1.5 text-[15px] leading-5 font-semibold text-gray-900"><Star />Trustpilot</span>
            <span className="flex items-center gap-1.5 text-[13px] leading-[18px] text-gray-600">
              739 reviews · 4.5
              <span className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => <span key={i} className="flex size-[18px] items-center justify-center bg-[#00B67A]"><Star size={12} color="#fff" /></span>)}
              </span>
            </span>
          </div>
        </div>
        {page ? <ProfileCreatedWebPage done={page} /> : <>
        <div className="flex items-center gap-0.5 overflow-hidden"
          style={{
            height: flow.isWelcome ? 0 : 64, opacity: flow.isWelcome ? 0 : 1, transform: `translateY(${flow.isWelcome ? -8 : 0}px)`,
            transition: 'height .45s cubic-bezier(.4,0,.2,1),opacity .35s ease .1s,transform .45s cubic-bezier(.4,0,.2,1)',
          }}>
          {flow.crumbs.map((c, i) => (
            <div key={c.label} className="flex items-center gap-1.5">
              <span className={cx('flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium whitespace-nowrap', c.current ? 'bg-white' : 'bg-transparent', c.current || c.done ? 'text-gray-900' : 'text-gray-700')}>
                {c.done && <Check size={14} color="#079455" width={2.6} />}{c.label}
              </span>
              {i < flow.crumbs.length - 1 && <ChevronRight size={16} color="#344054" />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_356px] items-start gap-6 pt-2">
          <div className="flex h-[690px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="flex h-[84px] flex-none items-center justify-between gap-4 border-b border-gray-200 px-7">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className={cx('truncate font-semibold text-gray-900', flow.isWelcome ? 'text-lg' : 'text-2xl')}>{flow.header}</span>
                {flow.headerSub && <span className="text-[15px] leading-[22px] text-gray-600">{flow.headerSub}</span>}
              </div>
              {flow.isFirst && (
                <button onClick={flow.onOpenHow} className="flex h-10 flex-none cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-gray-100 px-3.5 text-sm font-medium whitespace-nowrap text-gray-700"><VideoCam size={18} />How it works</button>
              )}
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-7">
              <div className="mx-auto" style={{ maxWidth: flow.wideBody ? 'none' : 560 }}>
                <StepBody view={view} mobile={false} onHelp={flow.onHelp} onBenefit={flow.onBenefit} />
              </div>
            </div>
            {primary.show && (
              <div className="flex h-24 flex-none items-center justify-between border-t border-gray-200 px-7">
                <div>
                  {flow.canBack && (
                    <button onClick={flow.onBack} className="flex h-11 cursor-pointer items-center gap-2 border-0 bg-transparent px-3 text-base leading-5 font-medium text-gray-700"><ArrowLeft />Back</button>
                  )}
                </div>
                <PrimaryButton p={primary} className="h-12 px-8" />
              </div>
            )}
          </div>
          <HelpCards flow={flow} web />
        </div>
        </>}
      </div>

      {flow.media && (
        <BrowserPrompt icon={<Mic size={18} color="#5F6368" width={2} />} text={flow.media.web} onBlock={flow.onMediaDeny} onAllow={flow.onMediaAllow} />
      )}
      {flow.locationAsk && (
        <BrowserPrompt
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="#5F6368"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>}
          text="Know your location" onBlock={flow.onLocationDeny} onAllow={flow.onLocationAllow} />
      )}
      {flow.help && (
        <>
          <div onClick={flow.onCloseHelp} className={SCRIM} />
          <div className="absolute top-1/2 left-1/2 w-[480px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-xl"><HelpModal help={flow.help} onClose={flow.onCloseHelp} /></div>
        </>
      )}
      {flow.benefit && (
        <>
          <div onClick={flow.onCloseBenefit} className={cx(SCRIM, 'z-[6]')} />
          <div className="pointer-events-none absolute inset-0 z-[7] flex items-center justify-center">
            <div className="pointer-events-auto w-[440px] overflow-hidden rounded-2xl bg-white shadow-xl"><BenefitDetail b={flow.benefit} onClose={flow.onCloseBenefit} /></div>
          </div>
        </>
      )}
      {flow.policy && (
        <>
          <div onClick={flow.onClosePolicy} className={cx(SCRIM, 'z-[8]')} style={{ animation: 'pmFade .2s ease' }} />
          <div className="pointer-events-none absolute inset-0 z-[9] flex items-end justify-center">
            <div className="pointer-events-auto flex h-[82%] w-[640px] flex-col rounded-t-[20px] bg-white" style={{ boxShadow: '0 -8px 24px rgba(16,24,40,0.12)', animation: 'pmSheetUp .32s cubic-bezier(.2,.8,.2,1)' }}>
              <PolicySheet policy={flow.policy} onClose={flow.onClosePolicy} onAccept={flow.onAcceptPolicy} />
            </div>
          </div>
        </>
      )}
      {flow.exit && (
        <>
          <div onClick={flow.exit.onClose} className="absolute inset-0 z-[8] bg-gray-700/55" />
          <div className="absolute top-1/2 left-1/2 z-[9] w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-xl"><ExitModal x={flow.exit} /></div>
        </>
      )}
      {page && <CoinRain wide />}
      {modal && live.view.done && modalOpen && <ProfileCreatedWebModal done={live.view.done} onClose={() => setModalOpen(false)} />}
    </div>
  )
}
