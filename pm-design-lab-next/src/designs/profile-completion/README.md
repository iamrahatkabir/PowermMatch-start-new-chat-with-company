# Profile Completion and Next Steps (developer handoff)

Candidate profile creation, one question per screen, on mobile (390) and desktop (1440). Ported 1:1 from the owner's `Profile Creation Step by Step V2.html`.

## Where the code is

| Version | Entry | What it is |
|---|---|---|
| A | `A.tsx` → `parts/ProfileCompletionLab.tsx` | Step by step V2: phone and desktop side by side, both driven by one flow |

```
flow/
  types.ts            ← data shapes: Question, Answers, StepView (what a step shows), PrimaryAction, ExitView…
  data.ts             ← fixed content: roles, tasks, courses, licenses, help texts (WHY), FAQ, benefits (BENINFO), policies, demo answers
  flow.ts             ← plain logic: nextQuestion(q, answers), checkAddress(), initials(), digits()
  storeLink.ts        ← openStore(): App Store on Apple devices, Google Play otherwise (search links until real app pages exist)
  googleMaps.ts       ← loadGoogleMaps() (key: NEXT_PUBLIC_GOOGLE_MAPS_KEY in .env.local, not in git), MAP_STYLE
  matches.ts          ← dummy job matches (JobMatch), salaryLabel, distanceLabel, searchMatches
  liveJobs.ts         ← dummy live jobs across Denmark, MAP_TOUR (cities the camera visits), MAP_ZOOM, project() + tileGrid(points) for map tiles, tileUrl, MAP_ATTRIBUTION
  useProfileFlow.ts   ← all state + actions; returns a ProfileFlow (current StepView, primary button, header, crumbs, popups)
  ui/StepBody.tsx     ← the question area (role tiles, options, inputs, pay, photo, video, review, consent, welcome, done)
  ui/Screens.tsx      ← MobileScreen and DesktopScreen around the StepBody (header, progress, breadcrumbs, help cards, popups)
  ui/ProfileCreatedMobile.tsx ← phone "Profile created" screen, only in the Mobile View design (`<MobileScreen createdScreen />`): +1,000 PowerPoints, what happens next, app download
  ui/ProfileCreatedSheet.tsx ← phone "Profile created" pop-over (Mobile View B): coin, +PowerPoints, Redeem in the app, close
  ui/LiveJobsLoading.tsx ← "Matching jobs for you" loading screen: moving Denmark map (Google Maps with a key, else OpenStreetMap tiles) + dummy job pins
  ui/JobsForYou.tsx   ← "Jobs for You" list after matching: search, filter/sort buttons, match cards, See more matches; `result` = matches · missing (checklist instead of jobs) · none (still matching, SMS + email)
  ui/BenefitsCarousel.tsx ← "PowerMatch Benefits" swipe row (auto-scrolls, mouse drag); not used now, removed from Jobs for You
  ui/BenefitsList.tsx ← the benefit cards one under another (PowerMatch Tiers + the 4 welcome cards) (Profile created A + B, Download the app pop-up)
  ui/AppBenefitsSheet.tsx ← "Download the app" pop-up from the sticky button on Jobs for You (4 benefit cards, scroll)
  ui/UploadStep.tsx   ← photo / video page opened from the upload pop-up (same step UI as the flow + Save)
  ui/PrimaryButton.tsx ← big bottom button of the flow (shared)
  ui/UploadPrompt.tsx ← pop-up on Jobs for You (on entry, then every 2 min): add skipped photo/video, +100 PowerPoints each
  ui/Modals.tsx       ← HelpModal, BenefitDetail, ExitModal (spin wheel / reserved reward), PolicySheet
  ui/BenefitAnimations.tsx ← PowerShop carousel, subscriptions, Salary Swipe, Spin wheel
  ui/icons.tsx        ← inline icons
parts/ProfileCompletionLab.tsx ← PROTOTYPE ONLY: control bar (Fill demo data, Reset, Came from, Show exit popup)
parts/FullScreenPreview.tsx    ← PROTOTYPE ONLY: one screen scaled to the window; used by the Mobile View and Web View designs; adds "Skip to end" to the lab toolbar (flow.onDemo)
```
Images: `public/profile-completion/` (roles, benefits, welcome steps). Logo: `/brand/logo-mark.svg`.

## Using it

```tsx
const flow = useProfileFlow({ source: 'gift', giftCard: 'IKEA', subscription: 'Wolt+' })
<MobileScreen flow={flow} />   // or <DesktopScreen flow={flow} />
```
`source`: `direct` (Create profile button) · `spin` · `gift` · `sub`. It changes the welcome title, the reserved reward and the exit popup.

## Flow

welcome → role (or "Can't find your job title?" → reqTitle → reqPhone → reqDone) → address → dist → svend/svendYear (trades) or school → courses → company → from → current/to → tasks → subtasks → (next company or none) → prefTasks → avoidTasks → lic → licTypes → car → payPref → pay → photo → video → notes → name → phone → code → review → done.

- 12 sections (`SECT`) drive the progress bar, "STEP n OF 12" and the desktop breadcrumbs.
- Review: Edit jumps to a question; the flow returns to review when that group (`group()`) ends.
- Create profile without ticking the terms shakes the consent box and shows an error.
- Desktop: moving the mouse out at the top opens the "before you go" popup once (spin wheel for direct visitors, reserved reward otherwise; finish or text me a link).
- Camera, microphone and location prompts are simulated (iOS alerts on mobile, Chrome bubbles on desktop).
