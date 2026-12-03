# Profile Completion Mobile View

Profile creation on the phone (390), full screen, opened as if the candidate came from the **Create profile button**. Same screens and logic as Profile Completion and Next Steps (see `../profile-completion/README.md`).

| Version | File | What it is |
|---|---|---|
| A | `A.tsx` | `<FullScreenPreview device="mobile" source="direct" background="dots" />` from `profile-completion/parts/FullScreenPreview.tsx`; last step = full "Profile created" page (`flow/ui/ProfileCreatedMobile.tsx`: `done`, `logo`, `onRedeem` → "Redeem coins in the app" opens the app store, `onViewMatches` → "View matches" opens `LiveJobsLoading`) |
| B | `B.tsx` | Same, with `createdScreen="sheet"`: last step = pop-over over the "Matching jobs for you" map (`flow/ui/ProfileCreatedSheet.tsx`: `done`, `onRedeem`, `onClose`). "Redeem in the app" → `openStore()` in `flow/storeLink.ts` (App Store on Apple devices, Google Play otherwise). The map stays 8 s after closing, then Jobs for You. Map: `flow/ui/LiveJobsLoading.tsx` ("Matching jobs for you" over a moving map of Denmark: Google Maps when `NEXT_PUBLIC_GOOGLE_MAPS_KEY` is set in `.env.local`, otherwise / on error OpenStreetMap with dummy job pins from `flow/liveJobs.ts`; props `jobs`, `width`, `height`) |

After "Matching jobs for you" (8 seconds) both versions show **Jobs for You**: `flow/ui/JobsForYou.tsx` (props `matches`, `pageSize`, `logo`, `onOpenJob`, `onFilter`, `onSort`, `onMenu`; data `JobMatch` + `searchMatches()` in `flow/matches.ts`). If the photo or video was skipped, a pop-up asks for it (`flow/ui/UploadPrompt.tsx`, +`UPLOAD_POINTS` = 100 PowerPoints each): 5 s after entering (`FIRST_PROMPT_SECONDS`), then every 2 min (`REPROMPT_SECONDS`) until both are added. Timing lives in `JobsForYou.tsx` (prop `missing`).
