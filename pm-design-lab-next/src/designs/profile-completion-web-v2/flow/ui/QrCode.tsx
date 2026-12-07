// Dummy QR code (placeholder until the real app download link is ready): 25 × 25 modules with the 3 corner
// finder squares and a fixed random-looking pattern. Not scannable. Replace with a real QR of the app link.

const N = 25

/** Small fixed pseudo-random generator so the pattern is the same on every render */
function pattern(): boolean[] {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  return Array.from({ length: N * N }, () => rnd() > 0.52)
}
const CELLS = pattern()

/** inside one of the 3 finder squares (7 × 7 + 1 module white border) */
const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8)

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={7} height={7} fill="#101828" />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="#101828" />
    </g>
  )
}

type Props = {
  /** size in px */
  size?: number
  /** what the code is for (screen readers) */
  label?: string
  className?: string
}

export function QrCode({ size = 120, label = 'QR code to get the PowerMatch app', className }: Props) {
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} role="img" aria-label={label} className={className} shapeRendering="crispEdges">
      <rect x={-1} y={-1} width={N + 2} height={N + 2} fill="#fff" />
      {CELLS.map((on, i) => {
        const x = i % N
        const y = Math.floor(i / N)
        return on && !inFinder(x, y) ? <rect key={i} x={x} y={y} width={1} height={1} fill="#101828" /> : null
      })}
      <Finder x={0} y={0} />
      <Finder x={N - 7} y={0} />
      <Finder x={0} y={N - 7} />
    </svg>
  )
}
