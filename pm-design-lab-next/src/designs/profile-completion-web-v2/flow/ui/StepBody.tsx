'use client'
// Profile Completion and Next Steps — the question area of one step ("Step By Step Body V2").
// Renders whatever parts the StepView has: title, role tiles, options, inputs, pay, photo, video, review, welcome, done…
import { useState, type ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { asset } from '../data'
import type { BenefitKey, Option, StepView } from '../types'
import { Shop, Subscriptions, Swipe, Wheel } from './BenefitAnimations'
import { AlertCircle, Calculator, Camera, Check, ChevronDown, Gallery, Mic, Pin, Play, Plus, Spinner, TickSmall, VideoCam } from './icons'

type Props = {
  view: StepView
  /** Mobile layout: 2 role tiles per row, 1 review column, stacked welcome steps */
  mobile: boolean
  onHelp: () => void
  onBenefit: (key: BenefitKey) => void
}

const OPT = 'flex min-h-[52px] w-full cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-left text-[15px] leading-[22px] text-gray-900'
const optTone = (on: boolean) => (on ? 'border-[#17B26A] bg-[#F6FEF9]' : 'border-gray-200 bg-white')
const boxTone = (on: boolean) => (on ? 'border-[#079455] bg-[#079455]' : 'border-gray-300 bg-white')
const INPUT_WRAP = 'flex h-12 overflow-hidden rounded-lg border bg-white shadow-xs'
const OUTLINE_BTN = 'flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-gray-300 bg-white text-[15px] leading-5 font-semibold text-gray-700'
const LINK = 'cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-[#155EEF]'

function Notice({ tone, title, children }: { tone: 'warning'; title: string; children: ReactNode }) {
  return (
    <div className={cx('flex items-start gap-2.5 rounded-lg border px-3.5 py-3', tone === 'warning' && 'border-warning-200 bg-warning-50')}>
      <AlertCircle size={18} color="#DC6803" style={{ marginTop: 1 }} />
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-[#93370D]">{title}</span>
        <span className="text-sm text-warning-700 text-pretty">{children}</span>
      </div>
    </div>
  )
}

function Options({ opts, radio }: { opts: Option[]; radio?: boolean }) {
  return (
    <div className="flex flex-col gap-2.5">
      {opts.map((o) => (
        <button key={o.label} onClick={o.onClick} className={cx(OPT, optTone(o.on))}>
          <span className={cx('flex size-5 flex-none items-center justify-center border', radio ? 'rounded-full' : 'rounded-md', boxTone(o.on))}>
            {o.on && (radio ? <span className="size-2 rounded-full bg-white" /> : <TickSmall />)}
          </span>
          <span className="flex-1">{o.label}</span>
        </button>
      ))}
    </div>
  )
}

function SuccessBadge({ size = 64 }: { size?: number }) {
  return (
    <span className="flex items-center justify-center rounded-full border-8 border-success-50 bg-[#DCFAE6]" style={{ width: size, height: size }}>
      <Check size={28} color="#079455" width={2.2} />
    </span>
  )
}

/** Welcome: one benefit card with an animation that plays on hover / focus */
/** Benefit card (welcome step; also the "PowerMatch Benefits" row on Jobs for You) */
export function BenefitCard({ title, text, tint, onHover, onLeave, children }: { title: string; text: string; tint: string; onHover?: () => void; onLeave?: () => void; children: ReactNode }) {
  return (
    <div tabIndex={0} onMouseEnter={onHover} onFocus={onHover} onMouseLeave={onLeave} onBlur={onLeave}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl outline-none"
      style={{ background: `linear-gradient(180deg,#FFFFFF 40%,${tint})`, boxShadow: 'inset 0 0 0 1px #EAECF0' }}>
      <div className="flex h-14 items-center border-b border-gray-100 px-6 py-4"><span className="text-base leading-normal font-semibold text-gray-800">{title}</span></div>
      <div className="flex flex-1 flex-col gap-4 px-6 pt-4 pb-6">
        <span className="min-h-[39px] text-sm leading-[1.4] text-gray-600 text-pretty">{text}</span>
        <div className="relative h-[184px]">{children}</div>
      </div>
    </div>
  )
}

export function StepBody({ view: vm, mobile, onHelp, onBenefit }: Props) {
  const [hover, setHover] = useState<'shop' | 'subs' | 'swipe' | 'wheel' | null>(null)
  const hv = (k: typeof hover) => () => setHover(k)
  const off = () => setHover(null)
  const showTitle = !!vm.title && !vm.welcome
  const pay = vm.pay
  const vd = vm.video

  return (
    <div className="flex flex-col gap-5 text-gray-900">
      {showTitle && (
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-base font-semibold">{vm.title}</span>
            {vm.hasHelp && <button onClick={onHelp} className={cx(LINK, 'whitespace-nowrap')}>What is this?</button>}
          </div>
          {vm.sub && <p className="m-0 text-sm text-gray-600 text-pretty">{vm.sub}</p>}
        </div>
      )}

      {vm.tiles && (
        <div className={cx('grid gap-3', mobile ? 'grid-cols-2' : 'grid-cols-4')}>
          {vm.tiles.map((t) => (
            <button key={t.label} onClick={t.onClick}
              className={cx('relative flex min-h-[164px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border px-2.5 py-4 text-center text-sm text-gray-700', optTone(t.on))}>
              <img src={t.img} alt="" className="h-20 w-[92px] object-contain" />
              <span className="text-balance">{t.label}</span>
              {t.on && (
                <span className="absolute top-2.5 right-2.5 flex size-[22px] items-center justify-center rounded-full border-[1.5px] border-[#079455]">
                  <TickSmall color="#079455" width={1.6} />
                </span>
              )}
            </button>
          ))}
          <button onClick={vm.onRequestTile}
            className="flex min-h-[164px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-white px-2.5 py-4 text-center text-sm text-gray-700">
            <span className="flex h-20 w-[92px] items-center justify-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-gray-100"><Plus size={24} color="#344054" /></span>
            </span>
            <span className="text-balance">Can&apos;t find your job title?</span>
          </button>
        </div>
      )}

      {vm.added && (
        <div className="flex flex-col gap-2.5">
          {vm.added.map((r, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5">
              <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-gray-100 text-[13px] leading-none font-semibold text-gray-600">{r.initial}</span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-[15px] leading-[22px] font-semibold">{r.title}</span>
                <span className="text-sm text-gray-600">{r.sub}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {vm.choice && <Options opts={vm.choice} radio />}
      {vm.multi && <Options opts={vm.multi} />}

      {vm.groups && (
        <div className="flex flex-col gap-6">
          {vm.groups.map((g) => (
            <div key={g.title} className="flex flex-col gap-2.5">
              <span className="text-sm font-semibold text-gray-700">{g.title}</span>
              <Options opts={g.opts} />
            </div>
          ))}
        </div>
      )}

      {vm.input && (
        <div className="flex flex-col gap-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-gray-700">{vm.input.label}</span>
            <div className={cx(INPUT_WRAP, 'border-gray-300')}>
              {vm.input.prefix && <span className="flex items-center border-r border-gray-300 px-3.5 text-base text-gray-600">{vm.input.prefix}</span>}
              <input value={vm.input.value} onChange={(e) => vm.input?.onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') vm.input?.onEnter() }}
                placeholder={vm.input.placeholder} inputMode={vm.input.inputMode}
                className="min-w-0 flex-1 border-0 px-3.5 text-base text-gray-900 outline-none" />
            </div>
          </label>
          {vm.input.checks && (
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {vm.input.checks.map((c) => (
                <span key={c.label} className={cx('flex items-center gap-1.5 text-sm', c.ok ? 'text-[#067647]' : 'text-gray-600')}>
                  {c.ok ? <Check size={16} color="#079455" /> : <span className="m-px size-3.5 rounded-full border-[1.5px] border-gray-300" />}
                  {c.label}
                </span>
              ))}
            </div>
          )}
          {vm.input.warn && (
            <Notice tone="warning" title="That does not look like a valid address. Are you sure?">Check the spelling. If it is correct, you can still continue.</Notice>
          )}
          {vm.input.suggestions.length > 0 && (
            <div className="flex flex-col rounded-lg border border-gray-200 bg-white p-1.5 shadow-lg">
              {vm.input.suggestions.map((g) => (
                <button key={g.label} onClick={g.onClick} className="flex cursor-pointer items-center gap-2.5 rounded-md border-0 bg-white px-2.5 py-2 text-left text-[15px] leading-[22px] text-gray-900 hover:bg-gray-50">
                  <span className="flex size-7 flex-none items-center justify-center rounded-md bg-gray-100 text-[11px] leading-none font-semibold text-gray-600">{g.initial}</span>
                  <span className="truncate">{g.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {vm.year && (
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-gray-700">{vm.year.label ?? 'Year'}</span>
          <div className="relative">
            <select value={vm.year.value} onChange={(e) => vm.year?.onChange(e.target.value)}
              className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white pr-10 pl-3.5 text-base text-gray-900 outline-none focus:shadow-focus">
              <option value="">Select year</option>
              {vm.year.list.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <ChevronDown size={18} color="#667085" style={{ position: 'absolute', right: 14, top: 15, pointerEvents: 'none' }} />
          </div>
        </label>
      )}

      {pay && (
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-gray-700">{pay.label}</span>
            <div className="flex gap-2.5">
              <div className={cx(INPUT_WRAP, 'flex-1', pay.high ? 'border-error-500' : 'border-gray-300')}>
                <input value={pay.rate} onChange={(e) => pay.onRate(e.target.value)} placeholder="0" inputMode="numeric" className="min-w-0 flex-1 border-0 px-3.5 text-base text-gray-900 outline-none" />
                <span className="flex items-center border-l border-gray-300 px-3.5 text-[15px] leading-5 whitespace-nowrap text-gray-600">DKK/hour</span>
              </div>
              {pay.showCalc && (
                <button onClick={pay.onCalc} className="flex h-12 cursor-pointer items-center gap-2 rounded-lg border-0 bg-gray-100 px-4 text-[15px] leading-5 font-medium whitespace-nowrap text-gray-700">
                  <Calculator size={18} />Calculate salary
                </button>
              )}
            </div>
          </div>
          {pay.idle && <span className="text-sm text-gray-600">{pay.idleText}</span>}
          {(pay.sug || pay.inRange) && (
            <div className="rounded-lg border border-success-200 bg-success-50 px-3.5 py-3 text-sm text-[#067647]">{pay.sug ? pay.sugText : pay.inText}</div>
          )}
          {pay.low && <div className="rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-600">{pay.lowText}</div>}
          {pay.high && (
            <div className="flex flex-col gap-2.5 rounded-lg border border-error-200 bg-error-50 px-3.5 py-3">
              <span className="text-sm text-error-700">{pay.highText}</span>
              <button onClick={pay.onUse} className="h-9 cursor-pointer self-start rounded-lg border border-gray-300 bg-white px-3 text-sm font-semibold whitespace-nowrap text-gray-700">{pay.useLabel}</button>
            </div>
          )}
        </div>
      )}

      {vm.photo && (
        <div className="flex flex-col gap-5">
          <div className="flex justify-center">
            <div className={cx('flex size-40 rounded-full border-4 p-[5px]', vm.photo.has ? 'border-brand' : 'border-gray-200')}>
              <div className={cx('flex flex-1 items-center justify-center rounded-full text-[44px] leading-none font-semibold', vm.photo.has ? 'bg-brand-bg' : 'bg-gray-50')}>
                {vm.photo.has ? vm.photo.initials : (
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#98A2B3" strokeWidth={1.4} strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
                )}
              </div>
            </div>
          </div>
          {!vm.photo.has && (
            <div className="flex flex-col gap-2.5">
              <button onClick={vm.photo.onTake} className={OUTLINE_BTN}><Camera />Take a photo</button>
              <button onClick={vm.photo.onUpload} className={OUTLINE_BTN}><Gallery />Upload from gallery</button>
            </div>
          )}
          {vm.photo.camDenied && (
            <Notice tone="warning" title="Camera access is turned off">Upload a photo from your gallery instead, or allow the camera in your settings and try again.</Notice>
          )}
          {vm.photo.has && <button onClick={vm.photo.onRemove} className={cx(OUTLINE_BTN, 'h-11 self-center px-4')}>Change photo</button>}
        </div>
      )}

      {vd && (
        <div className="flex flex-col gap-4">
          {vd.stage === 'idle' && (
            <>
              <div className="flex h-60 flex-col items-center justify-center gap-2.5 rounded-xl bg-gray-900">
                <button onClick={vd.onRecord} className="flex size-[68px] cursor-pointer items-center justify-center rounded-full border-4 border-white bg-transparent">
                  <span className="size-[50px] rounded-full bg-error-500" />
                </button>
                <span className="text-[15px] leading-[22px] font-medium text-white">Tap to record</span>
              </div>
              <div className="flex flex-col gap-2.5 rounded-xl border border-gray-200 p-4">
                <span className="text-[15px] leading-[22px] font-semibold">What to say</span>
                {vd.tips.map((t) => <div key={t} className="flex items-center gap-2.5 text-sm text-gray-600"><Check size={18} color="#079455" />{t}</div>)}
              </div>
            </>
          )}
          {vd.stage === 'prep' && (
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-base font-semibold">Before you record</span>
                <span className="text-sm text-gray-600 text-pretty">We need your camera and microphone. Your phone asks you next. Tap <b className="text-gray-900">Allow</b> on both, otherwise companies cannot see or hear you.</span>
              </div>
              <div className="flex flex-col rounded-[10px] border border-gray-200">
                {vd.perms.map((p, i) => {
                  const st = p.status === 'granted' ? { label: 'Allowed', cls: 'bg-success-50 text-[#067647]' } : p.status === 'denied' ? { label: 'Blocked', cls: 'bg-error-50 text-error-700' } : { label: 'Needs access', cls: 'bg-gray-100 text-gray-700' }
                  return (
                    <div key={p.label} className={cx('flex items-center gap-3 px-3.5 py-3', i > 0 && 'border-t border-gray-200')}>
                      <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-gray-100">{p.kind === 'cam' ? <VideoCam color="#344054" /> : <Mic color="#344054" />}</span>
                      <span className="flex-1 text-[15px] leading-[22px] font-medium">{p.label}</span>
                      <span className={cx('rounded-full px-2.5 py-0.5 text-[13px] leading-5 font-medium whitespace-nowrap', st.cls)}>{st.label}</span>
                    </div>
                  )
                })}
              </div>
              {vd.deniedTitle && (
                <div className="flex flex-col gap-2 rounded-lg border border-error-200 bg-error-50 px-3.5 py-3 text-sm text-error-700">
                  <span className="font-semibold">{vd.deniedTitle}</span>
                  <span className="text-pretty">Turn it on, then come back and press Try again:</span>
                  {vd.fix.map((f) => <span key={f}>{f}</span>)}
                </div>
              )}
              <button onClick={vd.onAsk} className="h-12 cursor-pointer rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold text-gray-900 hover:bg-brand-dark">{vd.askLabel}</button>
            </div>
          )}
          {vd.stage === 'test' && (
            <div className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-base font-semibold">Check your sound</span>
                <span className="text-sm text-gray-600">Say something out loud. The bars should move.</span>
              </div>
              <div className="flex h-[120px] items-center justify-center gap-[5px] rounded-[10px] bg-gray-900">
                {[18, 34, 52, 40, 70, 58, 86, 64, 44, 72, 50, 30, 42, 22].map((h, i) => <span key={i} className="w-1.5 rounded-[3px] bg-[#17B26A]" style={{ height: h }} />)}
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#067647]"><Check size={18} color="#079455" />Camera and microphone are working</div>
              <button onClick={vd.onStart} className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-brand text-base leading-5 font-semibold text-gray-900 hover:bg-brand-dark">
                <span className="size-3 rounded-full bg-error-500" />Start recording
              </button>
              <button onClick={vd.onNoSound} className={cx(LINK, 'self-center')}>The bars are not moving</button>
            </div>
          )}
          {vd.stage === 'has' && (
            <>
              <div className="flex h-60 flex-col items-center justify-center gap-2.5 rounded-xl bg-gray-900">
                <span className="flex size-14 items-center justify-center rounded-full bg-white/15"><Play /></span>
                <span className="text-[15px] leading-[22px] font-medium text-white">Your video · 0:42</span>
              </div>
              <button onClick={vd.onAgain} className={cx(OUTLINE_BTN, 'h-11 self-center px-4')}>Record again</button>
            </>
          )}
        </div>
      )}

      {vm.notes && (
        <div className="flex flex-col gap-1.5">
          <textarea value={vm.notes.value} onChange={(e) => vm.notes?.onChange(e.target.value)} placeholder="Write here…" rows={6}
            className="min-h-40 w-full resize-y rounded-lg border border-gray-300 px-3.5 py-3 text-[15px] leading-[22px] text-gray-900 shadow-xs outline-none" />
          <span className="self-end text-[13px] leading-[18px] text-gray-500">{vm.notes.count}</span>
        </div>
      )}

      {vm.code && (
        <div className="flex flex-col gap-3">
          <input value={vm.code.value} onChange={(e) => vm.code?.onChange(e.target.value)} placeholder="0000" inputMode="numeric" maxLength={4}
            className="h-14 w-[200px] rounded-lg border border-gray-300 pl-3.5 text-center text-[26px] leading-8 font-semibold tracking-[14px] text-gray-900 shadow-xs outline-none" />
          <div className="flex gap-4">
            <button onClick={vm.code.onResend} className={LINK}>Resend code</button>
            <button onClick={vm.code.onChangeNumber} className={LINK}>Change number</button>
          </div>
        </div>
      )}

      {vm.review && (
        <div className={cx('grid gap-3', mobile ? 'grid-cols-1' : 'grid-cols-2')}>
          {vm.review.map((r) => (
            <div key={r.title} className="flex items-start gap-3 rounded-xl border border-gray-200 px-4 py-3.5">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[13px] leading-[18px] font-medium text-gray-500">{r.title}</span>
                <span className="text-[15px] leading-[22px] font-medium break-words text-gray-900">{r.value}</span>
              </div>
              <button onClick={r.onEdit} className={cx(LINK, 'flex-none')}>Edit</button>
            </div>
          ))}
        </div>
      )}

      {vm.gdpr && (
        <div data-gdpr="1" className="flex flex-col gap-3">
          <div key={vm.gdpr.shake} onClick={vm.gdpr.onToggle} role="checkbox" aria-checked={vm.gdpr.on}
            className={cx('flex cursor-pointer items-start gap-3 rounded-xl border p-4', vm.gdpr.err ? 'border-error-500 bg-error-50' : optTone(vm.gdpr.on))}
            style={{ animation: vm.gdpr.err ? 'pmShake .45s cubic-bezier(.36,.07,.19,.97)' : 'none' }}>
            <span className={cx('mt-px flex size-[22px] flex-none items-center justify-center rounded-md border-[1.5px]', vm.gdpr.err ? 'border-error-500 bg-white' : boxTone(vm.gdpr.on))}>
              {vm.gdpr.on && <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 7.5l2.5 2.5L11 4.5" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </span>
            <span className="text-[15px] leading-[22px] text-gray-700 text-pretty">
              I accept the{' '}
              <a onClick={(e) => { e.stopPropagation(); vm.gdpr?.onTerms() }} className="cursor-pointer font-semibold text-gray-900 underline">terms of use</a>
              {' '}and the{' '}
              <a onClick={(e) => { e.stopPropagation(); vm.gdpr?.onPrivacy() }} className="cursor-pointer font-semibold text-gray-900 underline">privacy policy</a>
            </span>
          </div>
          {vm.gdpr.err && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-[#D92D20]"><AlertCircle size={16} color="#D92D20" />Accept the terms to create your profile</span>
          )}
          <span className="text-[13px] leading-[18px] text-gray-500 text-pretty">We only share your profile with companies you are matched with. You can delete it at any time.</span>
        </div>
      )}

      {vm.reqDoneText && (
        <div className="flex flex-col items-center gap-4 pt-4 text-center">
          <SuccessBadge />
          <span className="text-[22px] leading-[30px] font-semibold">Thanks, we got your request</span>
          <p className="m-0 max-w-[380px] text-[15px] leading-[22px] text-gray-600 text-pretty">{vm.reqDoneText}</p>
        </div>
      )}

      {vm.welcome && (
        <div className="flex flex-col gap-7">
          {vm.welcome.reward && (
            <div className="flex items-center gap-3.5 rounded-xl border border-brand-light bg-brand-bg p-3.5">
              <span className="flex size-16 flex-none items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white">
                <img src={vm.welcome.reward.img} alt="" className="object-contain" style={{ width: vm.welcome.reward.size, height: vm.welcome.reward.size }} />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[13px] leading-[18px] font-medium text-gray-500">{vm.welcome.reward.kind}</span>
                <span className="text-lg leading-[26px] font-semibold">{vm.welcome.reward.title}</span>
                <span className="flex items-center gap-1.5 text-[13px] leading-[18px] font-medium text-[#067647]"><Check size={14} color="#079455" width={2.6} />Reserved for you</span>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-3.5">
            <span className="text-base font-semibold">{vm.welcome.benTitle}</span>
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))' }}>
              <BenefitCard title="PowerShop (Gift Cards)" text="The more you work, the more PowerPoints you earn. Turn them into gift cards." tint="#F3F8FF" onHover={hv('shop')} onLeave={off}>
                <Shop onBenefit={onBenefit} />
              </BenefitCard>
              <BenefitCard title="Free Subscriptions" text="Free subscriptions of Wolt+, TV2 Play, Wash World & More..." tint="#FFF5EE" onHover={hv('subs')} onLeave={off}>
                <Subscriptions playing={hover === 'subs'} onBenefit={onBenefit} />
              </BenefitCard>
              <BenefitCard title="Salary Swipe" text="Withdraw part of your earned salary early, whenever you need it." tint="#EEFBF3" onHover={hv('swipe')} onLeave={off}>
                <Swipe playing={hover === 'swipe'} onClick={() => onBenefit('swipe')} />
              </BenefitCard>
              <BenefitCard title="Spin Wheel" text="Spin weekly for a chance to win Vacation, PS5s, boots, Points etc...." tint="#FEFBE6" onHover={hv('wheel')} onLeave={off}>
                <div className="h-full"><Wheel playing={hover === 'wheel'} onClick={() => onBenefit('wheel')} /></div>
              </BenefitCard>
            </div>
          </div>
          <div className="flex flex-col gap-3.5">
            <span className="text-base font-semibold">How it works</span>
            {mobile ? (
              <div className="flex flex-col gap-2">
                {vm.welcome.steps.map((st) => (
                  <div key={st.n} className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-gray-100 bg-white p-2.5">
                    <img src={st.img} alt="" className="block size-[88px] flex-none rounded-[10px] object-cover" />
                    <div className="flex min-w-0 flex-col items-start gap-1">
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700">Step {st.n}</span>
                      <span className="text-base leading-[22px] font-semibold text-gray-900">{st.t}</span>
                      <span className="text-sm text-gray-600 text-pretty">{st.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 items-start gap-4">
                {vm.welcome.steps.map((st) => (
                  <div key={st.n} className="flex min-w-0 flex-col gap-2.5">
                    <img src={st.img} alt="" className="block aspect-[855/900] w-full rounded-2xl object-cover" />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[15px] leading-[22px] font-semibold">{st.n}. {st.t}</span>
                      <span className="text-sm text-gray-600 text-pretty">{st.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {vm.done && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-3 overflow-hidden rounded-2xl bg-brand px-5 pt-6">
            <div className="flex flex-[1_1_280px] flex-col items-center gap-1.5 self-center pb-1 text-center">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[13px] leading-5 font-semibold text-[#067647]"><Check size={14} color="#079455" width={2.6} />{vm.done.chip}</span>
              <span className="text-2xl font-semibold text-balance">{vm.done.title}</span>
              <span className="max-w-[320px] text-[15px] leading-[22px] text-gray-700 text-pretty">{vm.done.text}</span>
            </div>
            <div className="relative h-[250px] w-44 flex-none overflow-hidden rounded-t-[28px]">
              <img src={asset('benefits/app-card.png')} alt="" className="absolute top-[-18px] left-[-77px] w-[330px] max-w-none" />
            </div>
          </div>
          {vm.done.reward && (
            <div className="flex items-center gap-3.5 rounded-xl border border-brand-light bg-brand-bg p-3.5">
              <span className="flex size-14 flex-none items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white">
                <img src={vm.done.reward.img} alt="" className="object-contain" style={{ width: vm.done.reward.size, height: vm.done.reward.size }} />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] leading-[18px] font-medium text-gray-500">Waiting for you in the app</span>
                <span className="text-[17px] leading-6 font-semibold">{vm.done.reward.title}</span>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="flex flex-none">
              {['wolt', 'tv2', 'wash'].map((k, i) => (
                <img key={k} src={asset(`benefits/logo-${k}.png`)} alt="" className={cx('size-9 rounded-full border-2 border-white', i > 0 && '-ml-2.5')} />
              ))}
            </div>
            <span className="text-sm text-gray-600">Plus free subscriptions, gift cards and more</span>
          </div>
          {mobile ? (
            <span className="text-center text-[13px] leading-[18px] text-gray-500">Log in to the app with {vm.done.phone}</span>
          ) : (
            <div className="flex items-center gap-5 rounded-2xl border border-gray-200 p-5">
              <img src={asset('benefits/qr.png')} alt="QR code" className="size-28 flex-none rounded-lg border border-gray-200" />
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-semibold">Scan to get the app</span>
                <span className="text-sm text-gray-600">Log in with {vm.done.phone}. No password needed.</span>
              </div>
            </div>
          )}
        </div>
      )}

      {vm.alt && (
        <>
          <button onClick={vm.alt.onClick}
            className={cx('flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-dashed border-gray-300 bg-white text-[15px] leading-5 font-medium', vm.alt.muted ? 'text-gray-400' : 'text-gray-700')}>
            {vm.alt.loading && <Spinner size={18} color="#98A2B3" />}
            {vm.alt.pin && <Pin size={18} />}
            {vm.alt.label}
          </button>
          {vm.alt.denied && (
            <Notice tone="warning" title="We could not get your location">Location access is turned off. Type your address above, or allow location in your settings and try again.</Notice>
          )}
          {vm.alt.found && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-[#067647]"><Check size={16} color="#079455" />We found your location. Check it and continue.</span>
          )}
        </>
      )}
    </div>
  )
}
