// Profile Completion and Next Steps — inline icons used by the flow (same strokes as the design file)
import type { CSSProperties } from 'react'

type P = { size?: number; color?: string; width?: number; className?: string; style?: CSSProperties }
const line = (p: P, w = 2) => ({
  width: p.size ?? 20, height: p.size ?? 20, viewBox: '0 0 24 24', fill: 'none', stroke: p.color ?? 'currentColor',
  strokeWidth: p.width ?? w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className: p.className, style: { flex: 'none', ...p.style },
})

export const Check = (p: P) => <svg {...line(p, 2.4)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
export const ArrowRight = (p: P) => <svg {...line(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const ArrowLeft = (p: P) => <svg {...line(p)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
export const Close = (p: P) => <svg {...line(p)}><path d="M6 6l12 12M18 6L6 18" /></svg>
export const ChevronDown = (p: P) => <svg {...line(p)}><path d="M6 9l6 6 6-6" /></svg>
export const ChevronRight = (p: P) => <svg {...line(p)}><path d="M9 6l6 6-6 6" /></svg>
export const VideoCam = (p: P) => <svg {...line(p, 1.8)}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10.5l5-3v9l-5-3" /></svg>
export const HelpCircle = (p: P) => <svg {...line(p, 1.8)}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 17h.01" /></svg>
export const ChatBubbles = (p: P) => <svg {...line(p, 1.8)}><path d="M8 14a6 6 0 1 1 3.2 5.3L7 20l.8-3.4A6 6 0 0 1 8 14z" /><path d="M14.5 5.5a6 6 0 0 1 6 8.6" /></svg>
export const Pin = (p: P) => <svg {...line(p, 1.8)}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
export const AlertCircle = (p: P) => <svg {...line(p)}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>
export const Camera = (p: P) => <svg {...line(p, 1.8)}><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
export const Gallery = (p: P) => <svg {...line(p, 1.8)}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></svg>
export const Calculator = (p: P) => <svg {...line(p, 1.8)}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h4" /></svg>
export const Mic = (p: P) => <svg {...line(p, 1.8)}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
export const Bell = (p: P) => <svg {...line(p, 1.8)}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></svg>
export const Handshake = (p: P) => <svg {...line(p, 1.8)}><path d="M3 11l4-4 4 2 3-2 7 4" /><path d="M7 7v7l5 5 2-2 2 1 3-3V11" /><path d="M11 15l2 2M13 13l2 2" /></svg>
export const Plus = (p: P) => <svg {...line(p)}><path d="M12 5v14M5 12h14" /></svg>
export const Cash = (p: P) => <svg {...line(p, 1.8)}><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg>
export const Message = (p: P) => <svg {...line(p, 1.8)}><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z" /></svg>
export const Spinner = (p: P) => (
  <svg {...line(p, 2.2)}>
    <path d="M12 3a9 9 0 1 0 9 9"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" /></path>
  </svg>
)
export const Star = ({ size = 18, color = '#00B67A' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: 'none' }}><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill={color} /></svg>
)
export const Play = ({ size = 24, color = '#fff' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M8 5v14l11-7z" /></svg>
)
/** Small check used inside selected tiles / checkboxes (12px box) */
export const TickSmall = ({ color = '#fff', width = 1.8 }: { color?: string; width?: number }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.3 2.3 4.7-5" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></svg>
)
