import { forwardRef } from 'react'
import type { LucideIcon } from 'lucide-react'

// PowerMatch notes icon (owner's note-text.svg). Works like a Lucide icon: `size`, `className`, colored by the text color.
// Same line thickness as the Lucide icons next to it (2px on a 24px grid = 1.33 here).
export const PmNoteIcon: LucideIcon = forwardRef(function PmNoteIcon({ size = 24, color = 'currentColor', strokeWidth = 1.33, absoluteStrokeWidth: _, children, ...rest }, ref) {
  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={strokeWidth} strokeMiterlimit={10} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M5.33333 1.33301V3.33301M10.6667 1.33301V3.33301M5.33333 7.33301H10.6667M5.33333 10.6663H8M14 5.66634V11.333C14 13.333 13 14.6663 10.6667 14.6663H5.33333C3 14.6663 2 13.333 2 11.333V5.66634C2 3.66634 3 2.33301 5.33333 2.33301H10.6667C13 2.33301 14 3.66634 14 5.66634Z" />
      {children}
    </svg>
  )
})
