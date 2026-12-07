// Where "Redeem in the app" sends the candidate: App Store on Apple devices, Google Play otherwise.
// TODO: replace the search links with the real PowerMatch app pages when they exist.
export const STORE_LINKS = {
  appStore: 'https://apps.apple.com/dk/search?term=PowerMatch',
  playStore: 'https://play.google.com/store/search?q=PowerMatch&c=apps',
} as const

export const isAppleDevice = (userAgent: string) => /iPhone|iPad|iPod|Macintosh/i.test(userAgent)

export const storeLink = (userAgent: string) => (isAppleDevice(userAgent) ? STORE_LINKS.appStore : STORE_LINKS.playStore)

export function openStore() {
  window.open(storeLink(navigator.userAgent), '_blank', 'noopener')
}
