# Profile Web View V2

> Now part of **Profile Completion Final** (`../README.md`), shown side by side; the version files and `parts/FullScreenPreview.tsx` mentioned below were replaced by `../A.tsx`, `../B.tsx` and `../parts/SideBySide.tsx`.

Copied from Profile Completion Web View on 07.12.2026 to iterate on. It has its **own copy** of the flow (`flow/`, `parts/FullScreenPreview.tsx`), so changes here don't touch the original. Images are still shared from `public/profile-completion/`.

Profile creation on desktop (1440), full screen, opened as if the candidate came from the **Create profile button**. Same screens and logic as Profile Completion and Next Steps (see `../profile-completion/README.md`).

| Version | File | What it is |
|---|---|---|
| A | `A.tsx` | `<FullScreenPreview device="web" source="direct" />` from `parts/FullScreenPreview.tsx` (this folder's copy) |


## V2 reward screens
The last step uses `FullScreenPreview createdScreen` → `DesktopScreen createdScreen` (`flow/ui/Screens.tsx`), UI in `flow/ui/ProfileCreatedWeb.tsx`:

| Version | File | What it is |
|---|---|---|
| A | `A.tsx` | `ProfileCreatedWebPage` (`done`): full page under the header. Left: coin, "You're all set, {name}", +1,000 PowerPoints, What happens next (`NextSteps` from `ProfileCreatedMobile.tsx`), gift card / subscription if any, QR code "Scan to redeem your PowerPoints" (stays at the bottom). Right: benefits (`BenefitsList columns={2}`), scrolls. Coins fall once. |
| B | `B.tsx` (`createdScreen="sheet"`) | `ProfileCreatedWebModal` (`done`, `onClose`): pop-up over Check your answers, dimmed. Coin, "You earned 1,000 PowerPoints", What happens next, benefits; the QR code stays at the bottom; X or click outside closes. Coins fall once. |

Desktop has no Redeem button: a QR code to scan with the phone (`flow/ui/QrCode.tsx`, real QR via `qrcode.react`; opens `APP_STORE_URL`, the PowerMatch app on the App Store; props `value`, `size`, `label`). "Get notified" step: in the PowerMatch mobile app.

Look: yellow hero / header fade into white (`GLOW`), the page's yellow band fades out on the reward screens (`FADE_OUT` in `Screens.tsx`), QR footer on a warm gradient (`QR_BG`). Coins: `CoinRain wide` (3 waves of 1.5× coins, fall distance `--fall` 980px).
