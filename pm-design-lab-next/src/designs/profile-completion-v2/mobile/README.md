# Profile Mobile View V2

> Now part of **Profile Completion Final** (`../README.md`), shown side by side; the version files and `parts/FullScreenPreview.tsx` mentioned below were replaced by `../A.tsx`, `../B.tsx` and `../parts/SideBySide.tsx`.

Copied from Profile Completion Mobile View on 04.12.2026 to iterate on. It has its **own copy** of the flow (`flow/`, `parts/FullScreenPreview.tsx`), so changes here don't touch the original. Images are still shared from `public/profile-completion/`. Paths below like `flow/ui/…` mean this folder's copy.

Profile creation on the phone (390), full screen, opened as if the candidate came from the **Create profile button**. Same screens and logic as Profile Completion and Next Steps (see `../profile-completion/README.md`).

| Version | File | What it is |
|---|---|---|
| A | `A.tsx` | `<FullScreenPreview device="mobile" source="direct" background="dots" />` from `parts/FullScreenPreview.tsx`; last step = full "Profile created" page (`flow/ui/ProfileCreatedMobile.tsx`: `done`, `logo`, `onRedeem` → "Redeem coins in the app" opens the app store). Below the details: "Benefits you will get from PowerMatch" (`flow/ui/BenefitsList.tsx`), scrolls; the button stays at the bottom. |
| B | `B.tsx` | Same, with `createdScreen="sheet"`: last step = pop-over over the last screen (Check your answers), with falling coins (`flow/ui/ProfileCreatedSheet.tsx`: `done`, `onRedeem`, `onClose` = X / tap outside). "Redeem in the app" → `openStore()` in `flow/storeLink.ts` (App Store on Apple devices, Google Play otherwise). Below the text: "What happens next" (`NextSteps`, exported from `ProfileCreatedMobile.tsx`, same as A), then the benefits list; scrolls. |

The flow ends at the reward screen. V2 has no matching map, Jobs for You or its pop-ups (removed 04.12.2026; they are still in the original Mobile View).
