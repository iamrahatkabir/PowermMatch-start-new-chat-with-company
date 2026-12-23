# Profile Completion Final

Profile creation from the **Create profile button**, with the phone (390) and the desktop page (1440) side by side, scaled to fit the window. Made 09.12.2026 by merging Profile Mobile View V2 and Profile Web View V2 (those two designs are gone; their code lives here).

**B is the version in use.** A is kept but hidden (`hidden: ['A']` in `meta.ts`; remove that line to show it again).

| Version | File | What it is |
|---|---|---|
| A | `A.tsx` | `<SideBySide createdScreen="page" />`: "Profile created" is a full page on both screens |
| B | `B.tsx` | `<SideBySide createdScreen="sheet" />`: "Profile created" is a pop-over (phone) / pop-up (desktop) over Check your answers |

- `parts/SideBySide.tsx` (prototype only): runs both flows, each on its own (click through either screen). The toolbar's A / B switches both; "Skip to end" takes both to Check your answers with demo answers.
- `mobile/` = phone flow (was Profile Mobile View V2). See `mobile/README.md`. Screen: `MobileScreen` in `mobile/flow/ui/Screens.tsx`.
- `web/` = desktop flow (was Profile Web View V2). See `web/README.md`. Screen: `DesktopScreen` in `web/flow/ui/Screens.tsx`.
- The two flows are separate copies: a change to one screen doesn't change the other. Images come from `public/profile-completion/`.
- Phone "Redeem" buttons open the hosted app prototype (`APP_PROTOTYPE_URL`, `openAppPrototype()` in `mobile/flow/storeLink.ts`) for stakeholder demos; switch back to `openStore()` for the real store links.
