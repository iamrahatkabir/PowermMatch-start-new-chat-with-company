'use client'
// Real, scannable QR code (qrcode.react). Default link: the PowerMatch app on the App Store.
import { QRCodeSVG } from 'qrcode.react'

/** PowerMatch app on the App Store */
export const APP_STORE_URL = 'https://apps.apple.com/pk/app/powermatch-hr-management/id6553982278'

type Props = {
  /** link the code opens (default: App Store) */
  value?: string
  /** size in px */
  size?: number
  /** what the code is for (screen readers) */
  label?: string
  className?: string
}

export function QrCode({ value = APP_STORE_URL, size = 120, label = 'QR code to get the PowerMatch app', className }: Props) {
  return <QRCodeSVG value={value} size={size} level="M" marginSize={0} fgColor="#101828" bgColor="#FFFFFF" title={label} className={className} />
}
