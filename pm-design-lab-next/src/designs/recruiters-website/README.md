# PowerMatch.io Website

Website for the external recruiter platform (powermatch.io). Audience: aspiring entrepreneurs with no recruitment experience. Message: build your own independent recruitment agency on PowerMatch; the platform runs tech, contracts, payroll and operations. PowerMatch is shown as a platform, not an agency; our own agency is the proof of concept. Founder-led (Las). Public, so responsive (checked at 375px and desktop). Gallery category: PowerMatch External Recruiters Website.

## Files
| File | What |
|---|---|
| `A.tsx` | Version A preview wrapper (yellow gradient hero): mock content + opens the placeholder form |
| `B.tsx` | Version B preview wrapper: same page with `heroStyle="soft"` |
| `C.tsx` | Version C preview wrapper: same page with `heroStyle="spotlight"` |
| `site/HeroSpotlight.tsx` | Version C hero (owner's third reference): light brand-yellow glow, two-line headline with a dark-to-gold gradient at the end of line 1, reference-style buttons, full-width product image (dummy), then the shared client band (`ClientBand.tsx`). Header uses the same buttons |
| `site/SiteButton.tsx` | Version C button: brand-yellow primary with a soft top highlight, white bordered secondary, 12px corners |
| `site/RecruitersSite.tsx` | The page: sticky header, sections, footer (no sticky mobile CTA bar, owner removed it) |
| `site/Hero.tsx` | Hero: light brand-yellow → white gradient, yellow `PmButton` CTAs, dotted lines + outline clouds, big centered headline, pill CTAs, product image in a browser frame (dummy `public/recruiters-website/hero-placeholder.svg`), scrolling client logo strip |
| `site/AgencyPreview.tsx` | Version A's mini platform: Sales, Inbox, Employees, Commissions (`AGENCY_TABS`). Commissions never shows the platform fee |
| `site/PlatformTour.tsx` | All versions (`platformStyle` defaults to "scroll"; "tabs" = the older click tabs `PlatformTabs` in sections.tsx, unused). `screens` prop: real screenshot per tab (all four: Sales, Inbox, Employees, Commissions, `public/recruiters-website/screens/`), others use the mini platform. Platform section in Mixpanel's layout (white, lined frame, tab rail, title + text + button, yellow gradient panel), scroll-driven on desktop (pins, 1 screen per tab, `lg:h-[400vh]` track + sticky panel); clickable tabs below lg |
| `site/frame.ts` | `FRAME_WIDTH`: version A's lined frame width, shared by header, client band and Platform section |
| `parts/FontCompare.tsx` | Not used now (owner kept Onest; version D removed, add a D.tsx rendering it to bring it back). Was version D: version A twice side by side at 1440 px scaled to fit, Onest left, Inter + Poppins right (`?font=inter`), scrolling together |
| `site/AboutPage.tsx` | About page: `AboutPage({ content, onStart, founderPhotoSrc?, founderVideoSrc? })`. Hero, founder film card (Watch Las's Story → `VideoModal`), why we built it, the story in four steps (`proofMilestones`) as 2×2 cards with product-style visuals (revenue in the Proof card), markets + a client quote from powermatch.io. Opened with `page='about'` |
| `site/HowItWorksPage.tsx` | How It Works page: `HowItWorksPage({ content, onStart, journeyLayout })`. Hero, money flow, the six points with the BusinessModelMotion scenes, Who does what, then the Final CTA (the journey section was removed 18.12.2026; still on Home). Opened with `page='how-it-works'` |
| `site/WhoDoesWhat.tsx` | How It Works "Who does what" section. Prop `look` (`WHO_LOOKS`: table (default, owner's pick 18.12.2026) = plain list with green check / gray cross, hub = Connected, tiles, surface = Iceberg, handoff, autopilot; all but table kept unused). Same tasks in every look (`TASKS`, who: you / pm). Toolbar `parts/WhoSwitch.tsx` kept but hidden; `RecruitersSite` / `HowItWorksPage` prop `whoLook` |
| `site/MoneyFlow.tsx` | How It Works hero: animated money journey (company → PowerMatch → you). Props `model`, `worker?`, `workersOnSite?` (`{ photos, total }`: overlapping photos + "+N" in the company card), `client?` (`{ name, logo }`, mock `flowClient`: the company card's client), `look` (`MONEY_FLOW_LOOKS`: simple (default, owner's pick 18.12.2026: plain cards; one light in the Beam colours travels without a break around the company, along the line, around PowerMatch, along the next line and around You (`useTrail`); rows on PowerMatch and You turn green as it passes), pipeline, chevrons, trail; `line` = first try; all but simple kept unused). Toolbar `parts/MoneyFlowSwitch.tsx` kept but hidden; `RecruitersSite` / `HowItWorksPage` prop `moneyFlowLook` |
| `site/ContactPage.tsx` | Contact page: `ContactPage({ contact })` (email, phone, office, reply time). Opened with `page='contact'` on `RecruitersSite` (props `page`, `onNavigate(page)`; `SitePage` = 'home' \| 'how-it-works' \| 'contact'). Preview keeps it in `?page=contact` (`parts/useSitePage.ts`) |
| `site/SiteFooter.tsx` | Footer (all versions), copied from the owner's PowerMatch footer: Product / Company / Legal / Candidates links (placeholders), logo, phone, email, address, © 2027 + CVR, Instagram / LinkedIn / Facebook buttons |
| `site/ClientBand.tsx` | Band under every hero (A/B/C): Trustpilot score + moving client logos on the frame lines. Props `trustRating`, `clientLogos` |
| `site/TrustpilotBadge.tsx` | Trustpilot rating under the hero buttons (all versions); data `trustRating` {score, reviews, url} |
| `site/BrowserFrame.tsx` | Screenshot in a macOS-style browser window; used by all three heroes |
| `site/HeroSoft.tsx` | Version B hero: white with soft brand-yellow glows (top right, bottom left), centered headline, dark + outline buttons, product screenshot, then the shared client band (`ClientBand.tsx`) |
| `site/sections.tsx` | Platform tour (B, C), Business model re-export, Proof (our agency), Founder, FAQ, Final CTA, `StartButton` |
| `site/CalculatorBrand.tsx` | Earnings Estimate (white, yellow accents). Props: `model`, `onStart` |
| `site/PlatformPreview.tsx` | Clickable mini platform (Dashboard / Jobs / Workers / Payroll), used in the hero (live hours counter) and the platform tour |
| `site/smoothScroll.ts` | Smooth page scrolling (Lenis): `useSmoothScroll()` in RecruitersSite, `scrollToY` / `scrollToId` for every programmatic scroll |
| `site/JourneyShowcase.tsx` | Your Journey (all versions), `layout` storyRight (default, the owner's pick: story mirrored, content left, 7 s steps, phase only above the title); list / timeline / story kept in code, off the toolbar (`JOURNEY_LAYOUTS`; page prop `journeyLayout`; `parts/JourneySwitch.tsx` unused): step list + interactive scenes (cursor, count-ups, drag, hover chart, mouse tilt), auto-advances. Props: `steps`, `jobs`, `workers`, `onStart` | Not pinned: steps play one after another on a 5 s timer (scenes sped up to fit) while in view (yellow progress line), every screen size; clicking a step jumps to it.
| `site/ProofGlobe.tsx` | Proven first (all versions): title + button on one line, revenue and stats in one row of columns, globe below. Draggable globe (d3-geo + world-atlas) with our markets in yellow and their flags; props `stats`, `markets`, `onStart`. Add a market in `MARKETS` (country id, lon/lat, flag) |
| `site/FounderSpotlight.tsx` | Founder section (all versions): one card, yellow glow with Meet Las + title + quote, Las's photo (`public/recruiters-website/founder-las.webp`) fading in on the right with Watch Las's Story, bottom strip with the Start button. Props `founder`, `photoSrc?`, `videoSrc?`, `onStart` |
| `site/CtaButtonFx.tsx` | Final CTA Start button with an effect (`fx`: beam default, the owner's pick, lit at once and running while in view; none, shine, glow, arrow kept in code, off the toolbar; `BUTTON_FX`), page prop `ctaButtonFx`; `parts/ButtonFxSwitch.tsx` toolbar unused, ready to bring back |
| `site/FinalCtaShowcase.tsx` | Final call to action (all versions): big brand-yellow gradient card, PowerMatch mark in a white tile, headline, white Start button, and the hero's animated Companies screen rising out of the bottom (cropped). Props `onStart`, `look` (`CTA_LOOKS`: dusk default, the owner's pick; sunrise, lime, yellow kept in code, off the toolbar; page prop `ctaLook`; `parts/CtaSwitch.tsx` toolbar unused, ready to bring back), `logoTile` (`LOGO_TILES`: dark default, the owner's pick; frosted, outline, bare, solid kept in code, off the toolbar; page prop `ctaLogoTile`; `parts/LogoTileSwitch.tsx` unused), `noise` (grain over the gradient, on by default, the owner's pick; page prop `ctaNoise`; `parts/NoiseSwitch.tsx` toolbar unused) |
| `site/BusinessModelMotion.tsx` | How your agency makes money (all versions): bento grid, every card loops a short scene while on screen. Card shell (`BG`, `Card`, `WindowDots`) in `site/bentoCard.tsx` |
| `site/PlatformScenes.tsx` | Platform section (A, scroll-pinned tour), the only version: the 4 screenshots rebuilt 1:1 in HTML (1000×620 canvas scaled to the frame) and animated: new company lands, candidate replies and you answer, contracts get signed, commission counts up. Flat fee, "% of the margin", CVR and address left out, soft panel background. Clock in `site/useLoop.ts` (shared with BusinessModelMotion) |
| `site/logic.ts` | DKK formatting, `monthlyEarnings`, `monthlyHours`, `growthCurve` |
| `site/types.ts` | Data shapes |
| `site/StartAgencyDialog.tsx` | Start Your Agency pop-up (shadcn Dialog). Props `open`, `onOpenChange(open)`, `onSubmit?(application)`. Fields: name, email, phone, industries (multi-select chips with trade icons); thank-you screen after sending. Only the X closes it (no outside click, no Esc); the page behind is locked while it is open |
| `site/PhoneField.tsx` | Phone number with a country code picker (flag + code, searchable) in one field. Props `id`, `country`, `phone`, `onCountryChange`, `onPhoneChange`, `invalid`, `describedBy` |
| `site/applyForm.ts` | `TRADES`, `COUNTRIES` (our 9 markets with dial codes, Denmark default), `Application` type `{ name, email, country, phone, trades: TradeKey[] }` (phone without the code), `fullPhone()`, `validateApplication()` |

## Props
`RecruitersSite({ content, onStartAgency?, onLogin?, founderPhotoSrc?, founderVideoSrc?, heroStyle? })`
- `content: RecruitersSiteContent` — `model`, `clientLogos` + `clientsLine` (hero strip), `journey`, `proofStats`, `proofMilestones`, `founder` (+ optional `linkedinUrl`), `workers`, `jobs`, `faqs`, `markets`
- `model: BusinessModel` — `shareMin`/`shareMax` (20–30% of the hourly fee, by industry), `teamEarningsMin`/`Max` (60,000–110,000 DKK a month, our own full-time recruiters), `calc` {hourlyFee 200, hoursPerDay 8, daysPerMonth 25, recruiterShare 30} (calculator formula, not shown on the site), `previewSharePerHour` (mock dashboard only)
- `onStartAgency()` — every "Start Your Agency" button. Will open the qualification form on the platform (built later; not everyone qualifies)
- `onLogin()` — Log In
- `heroStyle` — `'gradient'` (A, default), `'soft'` (B) or `'spotlight'` (C)
- Hero product image: every hero shows the animated Companies screen (`PlatformScene tab="sales"` from `site/PlatformScenes.tsx`) in a browser frame titled Companies. `public/recruiters-website/hero-product.webp` is no longer used
- `founderPhotoSrc` / `founderVideoSrc` — Las's photo (also the video poster) and video; placeholder until set

## Rules from Las (14.12.2026)

- Font (owner, 16.12.2026): Onest for everything, body and headings (`site/siteFont.ts`, only inside this site). Page prop `font='inter'` shows the old Inter + Poppins, for version D's compare.
- Section spacing (owner, 15.12.2026): 160 px between every two sections, desktop and mobile: each section `py-20` (80 + 80); Platform tour `pt-40` because the hero has no bottom padding; footer `pt-20`.
- Buttons (owner, 15.12.2026): the big hero button size (`SiteButton size="lg"`) is used in the hero and the Final CTA card (owner allowed). Every other section uses the header-size `SiteButton`.

- Commission is paid out **monthly**; recruiters see their earnings in Reports and Commissions (owner, 14.12.2026). Never say weekly.
- Recruiter keeps 20–30% of the fee per worked hour, depending on the industry. Las: don't show the exact logic. Owner set the calculator formula on 14.12.2026: workers × 200 DKK/h × 8 h × 25 days × 30%; the formula itself is not shown on the site.
- Full time, not a side hustle. Our recruiters earn 60.000–110.000 DKK a month.
- There is a platform fee, but don't show it on the site (it comes in the onboarding form). Never say "free".
- No financial risk for the recruiter: PowerMatch carries it, finds the clients and brings the leads.
- Proof = our own agency only (no external recruiter success stories yet). Numbers can be public.
- Founder story: recruitment was broken, so we built PowerMatch to make it efficient; that is how our agency grew. Founder-led brand, PowerMatch name stays.
- Markets: Denmark, Sweden, Germany, UK, US and more.

## Behaviour
- Hero inspired by the owner's reference (light, airy, centered). Header is see-through over the hero and turns white on scroll. Marquee and float animations stop with reduced motion.
- Calculator: active workers 1–30 (default 10, presets 5/10/20/30) → estimated month and year (`estimateMonthly`), plus a bar comparing it with our team's 60k–110k.
- Business model: flow (client → PowerMatch → your agency), 20–30% share bar, active-workers growth chart (illustration, no DKK).
- Journey: 5 steps on the left, an interactive scene per step on the right (JourneyShowcase), auto-advances.
- Founder: "Watch Las's Story" plays `founderVideoSrc`; LinkedIn link if set.
- FAQ by topic (Experience, Risk & Cost, Earnings, Operations, Getting Started).
- CTA after every section and in the header (no sticky bar on mobile).

## Placeholders to confirm
Hero product image, client logos (dummy company names), agency stats (`proofStats`), quote wording, Las's photo, video, role and LinkedIn link.

- Width (owner, 17.12.2026): every section's content sits on the navbar's edges. Use `SITE_CONTAINER` (or `FRAME_WIDTH` for full cards) from `site/frame.ts`, never a separate max-w container. FAQ is two columns on desktop.
- Navigation (owner, 18.12.2026): header links only open pages (How It Works, Contact), never scroll to a section.
