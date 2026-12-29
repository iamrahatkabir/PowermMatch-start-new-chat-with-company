# PowerMatch Design Lab

## How to reply
**Short answers.** The owner wants to read replies quickly.
- A few short bullets or 1–3 sentences. Plain, simple words.
- Say what changed (or the answer) and anything they must decide. Nothing else.
- No intros, no recap of the request, no file-by-file details unless asked.
- Link the page to look at (http://localhost:3000/d/<slug>?v=X).

## Track every change
After each task, add a dated entry at the top of `CHANGELOG.md`: what changed, which design/version, the owner's instruction in a few words. Update this file when a rule or structure changes, and the design's `README.md` when its versions, props or behaviour change. Keep entries short.

## One version by default
Build **one** version (variant A) of any design. Only create more variants (B, C, …, switchable in the toolbar) when the user explicitly asks for more versions.

Next.js 16 (App Router) + React 19 + **TypeScript** (strict) + Tailwind v4 sandbox for designing PowerMatch UI in several variants and comparing them. Frontend only, dummy data, no backend. Every design renders client-side only.
Everything you need is in this file. **Do not** read `src/ds/*`, `src/lab/*`, `app/*`, `src/styles/globals.css`
or the design system artifact unless a task changes them — their APIs are summarised below.

## Layout
- `src/designs/<slug>/meta.ts` — `const meta: DesignMeta = { title, question, variants: { A: 'label', … }, order? }` (`DesignMeta` from `@/lab/types`). `toolbar: false` hides the version toolbar (Settings). `hidden: ['A']` keeps a version in the code without showing it (no toolbar button; its link opens the default version). `defaultVersion: 'B'` opens that version from the gallery instead of the first. `category` puts it in a gallery section (list in `src/lab/categories.ts`: PowerMatch Platform (default), PowerMatch External Recruiters Website; a new category also gets its created date in `CATEGORY_CREATED`, shown in the gallery). `created: 'dd.mm.yyyy'` shows a new design's created date next to its name in the gallery and puts it **at the top of its section** (newest first, before `order`); set it on every new design (owner: new designs always go on top). `order` puts an undated design higher in the gallery (1 = top, after dated designs); designs without either follow A–Z by title. Now: 1 Notes in inbox, 2 Notes in profile, 3 Applicant/Candidate profile notes, 4 Company profile notes.
- `src/designs/<slug>/A.tsx`, `B.tsx`, … — one page per variant, `export default function VariantA()`. Discovered automatically: `npm run dev` regenerates `src/lab/designs.generated.ts` (don't edit it) whenever a design or variant file is added; `npm run registry` does it by hand.
- `src/designs/<slug>/parts/*.tsx` — pieces shared by that design's variants. A variant imports the parts it keeps and replaces only the part being tested.
- Files that use hooks or event handlers start with `'use client'`.
- `src/mock/index.ts` — shared mock data. Import from `@/mock`; add to it rather than inventing data inline. Inbox data types (`Conversation`, `ThreadItem`, `Attachment`, …) are in `src/mock/inbox-types.ts`, also exported from `@/mock`.
- **Types:** every component has typed props (`type Props = {…}`), callbacks typed (`onX?: (v: string) => void`). No `any`, no `@ts-ignore`. Run `npx tsc --noEmit` before finishing a task; it must be clean.
- `npm run new <slug> [count]` scaffolds a design; `npm run new <slug> +` copies the last variant to the next letter.
- Secrets (API keys) go in `.env.local` (git-ignored), e.g. `NEXT_PUBLIC_GOOGLE_MAPS_KEY` for the Profile Completion loading map. Never put keys in code or the changelog.
- `npm run dev` → http://localhost:3000. If 3000 is taken (the owner's separate PowerMatch Design Lab app also uses it), run `PORT=3001 npm run dev`.
- Routes: `/` gallery · `/d/<slug>?v=B` one variant (toolbar; keys 1–9, ← →, H hides it; drag its grip to move it, double-click the grip to reset). A design can add its own toolbar buttons with `<ToolbarActions>` + `TOOLBAR_BUTTON` from `@/lab/ToolbarSlot`. `&toolbar=0` opens a variant with the toolbar hidden (for showing one inside a frame)

## Design for the worst case
Always design for edge cases, not just the happy path: long names, long text, many items, many selections, empty states, missing photos, big numbers. Long text truncates with … (or wraps where reading matters), badges/chips/buttons never wrap or get squeezed (`shrink-0`, `whitespace-nowrap`), lists scroll, rows show "+N" when they overflow. Put at least one worst-case example in the mock data and check it on desktop (1280px and 1440px) before finishing.

## Working rules (keep token use low)
- New variant: run the scaffold script, then edit only that variant file + `meta.ts`. Read at most one sibling variant, and only if the task says to build on it.
- Variants never import another variant file — share through `parts/`.
- **Developer handoff structure** (every design): put each version's actual UI in its own self-contained component (props in, `onX` callbacks out, no prototype store or mock imports), plain logic in its own `.ts` file, and keep `A.tsx`, `B.tsx`… as thin preview wrappers. Prototype-only code stays in `parts/`. Each design gets a `README.md` saying which file is which version, its props/callbacks and data shapes. Example: `src/designs/inbox/`.
- **Pages are connected through the navigation bar:** a clicked item opens its design, mapped in `src/lab/navPages.ts`. A new platform page (or a new version of one) must be added there. From other places use `useOpenPage()` from `@/ds` (`openPage('companies')`). `PmAppShell`'s `onNav(key)` runs first; a design uses it to switch views inside itself (e.g. inbox: All ↔ Notification settings) and returns true when it handled the key. Don't create a separate design for a page that belongs to an existing area — add it as a view of that design.
- Inbox design: see `src/designs/inbox/README.md`. Versions live in `start-chat/StartChat*.tsx`; the prototype store is `parts/useInbox.ts` (`useCreateInbox()` + `<InboxProvider store>`, `useInbox()` → `startWithContact`, `startWithPerson`, `switchContact`, `send`, `update(fn)` for any other state change).
- Notes in inbox design (`src/designs/notes-inbox/`): reuses the inbox (`inbox/parts` + `StartChatSections`); notes UI in `notes-inbox/notes/` (NoteBubble, NoteComposer with @mentions, NoteThreadPanel) plugged in through InboxLayout's `renderNote` / `renderNoteComposer` / `renderLockedComposer` / `renderSidePanel`. Rule: chat/email/SMS need the ticket assigned to you; notes don't. Versions: A AI note type (set after posting, editable), B AI note type v2 (automatic, badge inside the note at the bottom right), C Manual note type (dropdown), D Manual note type v2 (chips next to Save note); all wrap `parts/NotesInbox.tsx`. See its `README.md`.
- Notes in profile design (`src/designs/notes-profile/`): candidate profile page with a Notes tab (`profile/CandidateProfile.tsx`, `notes/ProfileNotes.tsx`); reuses `MentionText` / `NoteComposer` / `ClampedText` / note type pieces from notes-inbox. Versions: A AI v2 (corner badge), B AI note type (badge next to the time), C Manual dropdown, D Manual chips; all wrap `parts/NotesProfile.tsx`. See its `README.md`.
- Applicant/Candidate profile notes (`src/designs/notes-candidate-profile/`) and Company profile notes (`src/designs/notes-company-profile/`): internal profile pages (app shell) with the same notes as Notes in profile; notes state `notes-profile/parts/ProfileNotesSection.tsx`. Both built from the owner's screenshots: breadcrumb + header (`profile/ApplicantHeader.tsx` / `profile/CompanyHeader.tsx`), tabs with counts (`notes-profile/profile/ProfileTabs.tsx`), full-width notes; shared page layout `notes-profile/parts/ProfileNotesPage.tsx`. Mock: `notesPerson`, `PERSON_STATUSES`, `personNotes`, `notesCompany`, `companyProfileNotes`.
- New inbox (`src/designs/new-inbox/`, PowerMatch Platform): copy of Notes in inbox (21.12.2026) for redesigning the inbox input field. One version; the channel shows under messages as icon and text (`inbox/ChannelLabel.tsx`). Notes = Notes in inbox A, emails = Emails A, channel tabs in the input (a dropdown was tried and taken out). Own copies of `notes/`, `parts/NotesInbox.tsx` and the composer (`inbox/ConversationThread.tsx` + `inbox/InboxLayout.tsx`); the rest still comes from `inbox/parts`. Change the composer here, not in `inbox/parts`. See its `README.md`.
- Inbox V2 (`src/designs/inbox-v2/`, PowerMatch Platform): copy of New inbox (23.12.2026) for improving the inbox as a whole. Versions: A messages left and right, B all on the left, C block state (opens on a blocked chat). Same structure, own copies of `inbox/`, `notes/`, `parts/`; the contact panels and store still come from `inbox/parts` (copy a file here before changing it). See its `README.md`.
- Payroll v3 (`src/designs/payroll-v3/`, PowerMatch Platform): monthly candidate payment, from the owner's Figma. Page `payroll/PayrollPage.tsx`, logic `payroll/logic.ts`. See its `README.md`.
- Invoice v2 (`src/designs/invoice-v2/`, PowerMatch Platform): invoice list, from the owner's Figma. Page `invoice/InvoicePage.tsx`, logic `invoice/logic.ts`. See its `README.md`.
- Contracts v3 (`src/designs/contracts-v3/`, PowerMatch Platform): contract list, from the owner's Figma. Page `contracts/ContractsPage.tsx`, logic `contracts/logic.ts`. See its `README.md`.
- Time Registration v2 (`src/designs/time-registration-v2/`, PowerMatch Platform): hours per employee per weekday, from the owner's screenshot. Page `time/TimePage.tsx`, logic `time/logic.ts`. See its `README.md`.
- Employees inside Team (`src/designs/employees/`, PowerMatch Platform): employee list (Team → Employees), from the owner's screenshot. Page `employees/EmployeesPage.tsx`, logic `employees/logic.ts`. See its `README.md`.
- Companies inside Team (`src/designs/companies/`, PowerMatch Platform): company list (Team → Companies), from the owner's screenshot, same style as Employees. Page `companies/CompaniesPage.tsx`, logic `companies/logic.ts`. See its `README.md`.
- Candidates inside Jobs (`src/designs/candidates/`, PowerMatch Platform): candidate list (Jobs → Candidates), from the owner's screenshot, same style as Jobs. Page `candidates/CandidatesPage.tsx`, logic `candidates/logic.ts`. See its `README.md`.
- Jobs inside Jobs (`src/designs/jobs/`, PowerMatch Platform): job list (Jobs → Jobs), from the owner's screenshot, same style as Companies. Page `jobs/JobsPage.tsx`, logic `jobs/logic.ts`. See its `README.md`.
- Test designs (`src/designs/test-designs/`): sandbox for trying designs only. When the owner says one is final, move it to the design it belongs to (as a version or a view there), remove it from Test designs, and note the move in the changelog. Experiments here may reuse pieces from any design but nothing else may import from test-designs. Now: A–D = copy of Notes in inbox A–D (own copy of its notes UI in `test-designs/notes-inbox/`) testing tags: companies / candidates / applicants tagged on a note show it on their profile too (see its README).
- Profile Completion and Next Steps (`src/designs/profile-completion/`): candidate profile creation, one question per screen, phone + desktop side by side (candidate-facing, so mobile matters). A = Step by step V2, ported from the owner's HTML. Logic in `flow/useProfileFlow.ts` + `flow/flow.ts`, UI in `flow/ui/`, images in `public/profile-completion/`. See its `README.md`.
- Profile Completion Mobile View (`profile-completion-mobile/`) and Web View (`profile-completion-web/`): one screen full screen (phone / desktop), came from the Create profile button. Both are thin wrappers around `profile-completion/parts/FullScreenPreview.tsx` (adds a "Skip to end" toolbar button → review step with demo answers; Mobile View alone shows the new "Profile created" step via `MobileScreen createdScreen`: A = page `flow/ui/ProfileCreatedMobile.tsx`, B = pop-over `flow/ui/ProfileCreatedSheet.tsx`); change the flow in `profile-completion/flow/`.
- Profile Completion Final (`profile-completion-v2/`): **A is final, B is hidden** (`hidden: ['B']` in `meta.ts`; don't delete B). Phone + desktop side by side (`parts/SideBySide.tsx`); toolbar A (reward page) / B (reward pop-up) and "Skip to end" drive both. Made 09.12.2026 by merging Profile Mobile View V2 and Profile Web View V2: `mobile/flow/` (phone, ends at the reward screen) and `web/flow/` (desktop, reward page/pop-up in `web/flow/ui/ProfileCreatedWeb.tsx`, QR to the App Store). Separate copies of the flow: edit `mobile/` for the phone, `web/` for desktop. See its `README.md`.
- PowerMatch.io Website (`src/designs/recruiters-website/`, category PowerMatch External Recruiters Website): public site for the external recruiter platform (start your own agency; responsive, mobile matters). Versions differ only in the hero: A yellow gradient (`site/Hero.tsx`), B soft yellow glows (`site/HeroSoft.tsx`), C spotlight (`site/HeroSpotlight.tsx`, full-width product image, `site/SiteButton.tsx` buttons), picked with `heroStyle`. Everything else is the same in all three: header, Trustpilot + client logos band under the hero (`site/ClientBand.tsx`), scroll-pinned Platform tour with animated product screens (`site/PlatformScenes.tsx`), all sections below. Page `site/RecruitersSite.tsx`, sections `site/sections.tsx`, scroll-pinned platform tour `site/PlatformTour.tsx` (all versions, `platformStyle` default 'scroll'), clickable mini platform `site/PlatformPreview.tsx`, logic `site/logic.ts`, mock `recruitersSite` (`src/mock/recruiters.ts`). CTAs call `onStartAgency`, which opens the application pop-up `site/StartAgencyDialog.tsx` (name, email, phone with country code + flag picker `site/PhoneField.tsx`, industries; logic `site/applyForm.ts`). Pages: Home, How It Works (`site/HowItWorksPage.tsx`, `?page=how-it-works`), About (`site/AboutPage.tsx`, `?page=about`) and Contact (`site/ContactPage.tsx`, `?page=contact`); `RecruitersSite` props `page` + `onNavigate`. Header links only open pages, never scroll to sections (owner). Its font is Onest for body and headings (`site/siteFont.ts`), not Inter/Poppins; the Onest vs Inter side-by-side compare (`parts/FontCompare.tsx`) is kept but unused. See its `README.md`.
- Admin Settings design (`src/designs/settings/`): merged in from the separate PowerMatch Design Lab app; see its `README.md`. It keeps its own UI kit in `settings/ui/` (modal, select, toast, `useUnsavedChanges`…) — use those inside Settings, `@/ds` elsewhere (its chrome is the shared `PmAppShell`). "Save changes" only appears when something changed.
- Rule for company chats: a conversation with a contact person always opens under the **company's** name; the contact is shown as "Current" in Company info. If 2+ designs need the same new piece, add a `Pm*` component in `src/ds/`, export it from `src/ds/index.ts`, and add one line to the table below.
- Don't run `npm run build` or take screenshots after every edit. Verify once at the end of a task, or when asked.

## New components: shadcn/ui
When a design needs a component that isn't in `@/ds` (or the design's own UI kit), take it from **shadcn/ui** (https://ui.shadcn.com/docs/components) instead of building it by hand. Keep using the `Pm*` components below for what they already cover.
- Installed (style `radix-nova`, `components.json`). Add one with `npx shadcn@latest add <name>`; files go in `src/components/ui/` and import `cn` from the `cn` package (shadcn's class merger; `@/lib/utils` re-exports it). Import as `@/components/ui/<name>`.
- **Colors are PowerMatch only:** shadcn's color variables (`--primary`, `--border`, …) are mapped to our tokens at the bottom of `src/styles/globals.css` (primary → `brand` with `gray-900` text, background → white, muted → `gray-50`/`gray-500`, border/input → `gray-200`/`gray-300`, ring → `gray-400`, destructive → `error-500`). Never add shadcn's default palette (slate, zinc, …) or its dark mode. Our radius, Inter font and brand rules still apply; if `shadcn init`/`add` ever rewrites `globals.css` or `app/layout.tsx` (fonts, radius), undo that part.
- Added so far: `button` (from init; prefer `PmButton` for buttons), `dropdown-menu`, `tooltip` (wrap with `TooltipProvider` locally; not in the layout), `toggle`, `toggle-group`, `pagination`, `tabs`, `popover`, `calendar` (react-day-picker), `checkbox` (checked = gray-600 via className in notes filters), `hover-card`, `dialog` (overlay is our `bg-gray-900/70` scrim; when re-adding shadcn parts answer "no" to overwriting it), `input`, `label`, `command` (+ `input-group`, `textarea`). Add a line here when a shadcn component is added.

## Components (`import { PmButton, … } from '@/ds'`)
Controlled inputs use `value` + `onChange(value)`; named slots are props that take nodes (`actions`, `prefix`, `suffix`).

| Component | Props |
|---|---|
| `PmAppShell` | Real product chrome: the navigation bar (owner's Figma, full height, `PmSidebar`, items in `src/ds/pmNav.ts`, icons in `public/nav/`) + top header. The nav is the same on every platform page: 73px of icons; hover opens it **over** the page; the arrow next to the logo pins it open and **pushes** the page (remembered across pages in localStorage). `active` = nav key: overview · inbox-all · inbox-calls · inbox-missed · inbox-emails · inbox-chats · inbox-sms · inbox-upcoming · inbox-archive · inbox-notifications · interviews · time · payroll · contracts · invoicing · candidates · companies · jobs-all · jobs-applicants · journeys · numbers · career-page · Admin settings pages: numbers-hours · queues-wrap-up · user-management · compliance-data. `title`/`subtitle` add a page title bar; `flush` = no padding, full height (for multi-column screens). `onNav(key)`, `actions`, `className` (outer element), children |
| `PmButton` | `variant` primary·secondary·outline (transparent, bordered)·ghost·danger·dark, `size` sm·md·lg, `icon` (icon name), `block` |
| `PmInput` | `value` + `onChange`, `label`, `placeholder`, `type`, `error`, `hint`, `prefix`, `suffix` |
| `PmSelect` | `value` + `onChange`, `label`, `options: [{ value, label }]` |
| `PmStatusPill` | `tone` success·warning·error·info·neutral·brand, `dot` (default true), `bordered` (outlined style used in side panels) |
| `PmMatchChip` | `score` (always green) |
| `PmAvatar` | `name` (initials) or `src`, `size` (px), `palette` 0–3 |
| `PmFilterBar` | The filter row for lists (owner's Figma): search field (optional), checkbox filters, Clear filter, chips below. `query` + `onQueryChange` + `searchPlaceholder` (leave out for no search field), `filters: [{ label, icon, options, value: string[], onChange, single?, searchable?, searchPlaceholder?, searchOptions?, modes? }]`, `single` = only one choice: no checkboxes, a check icon on the right (always use it when several can't be chosen), `quickFilters: [{ label, value: boolean, onChange }]` (optional on/off checkboxes on a second row), `onClear`, `actions` (right side). Used by Payroll v3, Invoice v2, Time Registration v2, Contracts v3, Employees, Companies, Jobs and Candidates |
| `locationFilters()` | The Location and Distance filters for `PmFilterBar` (any town, street or distance can be typed; distance in kilometers or minutes); logic in `src/lib/locations.ts` (`locationTest`, `canMeasure`, `townOptions`). Used by Jobs and Candidates |
| `PmSortMenu` | Sort button + menu: `fields: [{ value, label }]`, `value: { field \| null, direction }` + `onChange` |
| `PmLoadMore` | Loader under a list that loads more on scroll: `onLoad`; give it a new `key` after each load. Used by Employees, Companies, Jobs and Candidates |
| `PmToggle` | `checked` + `onChange(boolean)`, `label` (accessible name). Yellow when on |
| `PmCard` | `padding` (Tailwind class, default `p-5`), `className` |
| `PmTabs` | `value` + `onChange(key)`, `tabs: [{ key, label, count? }]` |
| `PmSectionHeader` | `icon`, `title`, `subtitle`, `actions` |
| `PmIconTile` | `icon`, `tone` brand·gray, `size` |
| `PmIcon` | `name`, `size` (default 20) |
| `PmNoteIcon` | The notes icon (owner's). Use it for every note, never a Lucide note icon. Same props as a Lucide icon (`size`, `className`) |
| `PmAppHeader` / `PmSidebar` / `PmTopBar` / `PmLogo` | used inside `PmAppShell`; use them directly only for custom layouts |

Mock data (`@/mock`) — each status map is `{ key: { tone, label } }`, ready for `PmStatusPill`:
- `candidates` + `STATUS` · `jobs` + `JOB_STATUS` · `companies`
- `interviews` + `INTERVIEW_STATUS` · `contracts` + `CONTRACT_STATUS` · `timesheets` + `TIMESHEET_STATUS` (these reference `candidateId` / `jobId`)
- `notifications`, `todos`, `kpis`, `currentUser`
- Notes (`src/mock/notes.ts`): `noteColleagues`, `notesThread`, `profileCandidate`, `profileNotes`, `notesPerson`, `personNotes`, `notesCompany`, `companyProfileNotes`
- Notification settings (`src/mock/notifications.ts`): `notificationSounds`, `notificationSettings`
- Inbox (`src/mock/inbox.ts`): `clientCompanies` (with `contacts`, `jobs`, `invoices`), `contactDirectory` (candidates/applicants), `conversations` + `CONVERSATION_KIND`, `threads` (by conversation id), `agents`, `candidateProfile`, `PROFILE_STATUS`
- Payroll (`src/mock/payroll.ts`): `payrollPeriods`, `defaultPayrollRange`
- Invoices (`src/mock/invoices.ts`): `invoiceList`
- Contracts v3 (`src/mock/contracts-v3.ts`): `contractList`, `contractRecruiters`
- Employees (`src/mock/employees.ts`): `employeeList`
- Companies (`src/mock/companies.ts`): `companyList` (not the older, shorter `companies`)
- Candidates (`src/mock/candidates.ts`): `candidateList` (not the older, shorter `candidates`)
- Jobs (`src/mock/jobs.ts`): `jobList` (not the older, shorter `jobs`) · `danishPlaces` (`src/mock/places.ts`): towns with positions
- Time registration (`src/mock/time.ts`): `timeInRange(range)`, `defaultTimeRange`
- Helpers: `candidateById(id)`, `jobById(id)`, `dkk(n)`

UI icons: **Lucide** (`import { Phone, Mail } from 'lucide-react'`, use `size={16|18|20}`, colored via `text-gray-600`). Join classes with `cx()` from `@/lib/cx`. This matches the current product.
Legacy brand icons (`PmIcon name=`): arrow-down arrow-right billing briefcase building calendar calendar-outline check chevron-right clock clock-outline clock-yellow close companies contracts dashboard document featured-icon help interviews jobs logout menu notification plus plus-avatar report settings star user.

## Tokens → Tailwind classes
The default Tailwind palette is **removed**. Only these colors exist:
- `brand` #F8E965 · `brand-dark` (hover) · `brand-light` · `brand-bg` #FEFCE9 (icon tiles, active nav) · `brand-deep` (selected day) · `brand-text` (text on brand-bg)
- `gray-25…900` (Untitled UI). Headings `text-gray-900`, body `text-gray-600`, labels `text-gray-700`, muted `text-gray-500`
- `warning-600` (nav count) · `success|warning|error|info-50/200/500/700` (plus `info-25` for light call cards) — status pills and inline icons only
- `marketing`, `marketing-deep`, `marketing-accent` — landing pages only, never product UI
- `white`, `black`, `transparent`, `current`

Type (Inter): `text-xs` 12/18 · `text-sm` 14/20 · `text-base` 16/24 · `text-lg` 18/28 · `text-xl` 20/30 · `text-2xl` 24/32 · `text-3xl` 30/38. Headings `font-semibold`. Marketing: `font-display` + `text-display-1` (56) / `text-display-2` (44). Input text: `input-text`.
Radius: `rounded-lg` 8 (buttons, inputs) · `rounded-xl` 12 (inner cards) · `rounded-2xl` 16 (outer cards) · `rounded-full` (pills, avatars).
Shadow: `shadow-xs` (buttons) · `shadow-sm` (cards, rarely) · `shadow-lg`/`shadow-xl` (popovers, modals) · `shadow-focus` (focus ring). Modal scrim: `bg-gray-900/70`.
Spacing: the default 4px scale. Card padding `p-4`–`p-6`, gaps `gap-4`–`gap-6`, page padding `p-4 sm:p-8`.

## Brand rules
- **Date pickers:** a two-month range calendar (shadcn Calendar, Cancel / Apply) only, no quick presets (Today, Last 7 days…). Applies to every design.
- **Tables:** never pagination; more rows load while scrolling (`PmLoadMore`), as in the live product (owner).
- Yellow is ≤5% of a screen: primary CTA, logo, active nav, small "New" badges, icon tiles. Match scores are green.
- Page background `bg-gray-50`, surfaces white, **always** a 1px `border-gray-200` (or `border-gray-300` on inputs). No shadow-only cards, no gradients, no glassmorphism.
- Hover changes color only (no lift or scale). Focus is the soft gray ring, never a colored ring.
- Copy: **English** everywhere (nav: Dashboard, Jobs, Employees, Interviews, Contracts, Time Tracking, Reports). Danish people, places and company names are fine. Title Case labels, 1–3 words, no trailing periods, no exclamation marks, **no emoji**. DKK, `dd.mm.yyyy`, 24h time.
- Real trade icons matter (Carpenter, Bricklayer, Electrician, Plumber, Painter); don't swap in generic briefcases when a trade is the subject.
- Layout: 64px top header, navigation bar 73px collapsed / 240px open (hidden < lg), active nav item `bg-gray-100 text-black`. The nav can be pinned open, so wide tables size their columns by container (`@container`, `@min-[…]:`), not by window width, forms as a 2-column grid collapsing to 1.
- **Desktop only for internal tools.** Screens for internal agents/recruiters (inbox, notes, settings…) are designed and checked on desktop only (1280px+); ignore mobile. Mobile (375px) matters only for designs for companies, applicants or candidates.

## Sharing
- `npm run build` builds the app; deploy the folder to Vercel to share review links.
- Source of truth for tokens: the PowerMatch design system artifact (https://claude.ai/artifact/P53rwd7rZwvNk1kqUknKoD). Re-sync only when it changes.



