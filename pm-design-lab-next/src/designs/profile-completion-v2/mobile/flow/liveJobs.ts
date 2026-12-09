// Dummy live jobs across Denmark + map tile math for the "Matching jobs for you" loading map
// (Profile Completion Mobile View B, shown after the pop-over is closed).

export type LiveJob = { id: string; title: string; area: string; pay: number; role: string; lat: number; lon: number }

export const LIVE_JOBS: LiveJob[] = [
  { id: 'cph1', title: 'Carpenter', area: 'København', pay: 275, role: 'carpenter', lat: 55.6815, lon: 12.5770 },
  { id: 'cph2', title: 'Electrician', area: 'Valby', pay: 280, role: 'electrician', lat: 55.6600, lon: 12.5050 },
  { id: 'cph3', title: 'Plumber', area: 'Lyngby', pay: 285, role: 'plumber', lat: 55.7700, lon: 12.5040 },
  { id: 'hel', title: 'Bricklayer', area: 'Helsingør', pay: 270, role: 'bricklayer', lat: 56.0360, lon: 12.6130 },
  { id: 'hil', title: 'Painter', area: 'Hillerød', pay: 245, role: 'painter', lat: 55.9270, lon: 12.3000 },
  { id: 'ros', title: 'Concrete worker', area: 'Roskilde', pay: 260, role: 'concrete', lat: 55.6420, lon: 12.0800 },
  { id: 'nae', title: 'Welder', area: 'Næstved', pay: 285, role: 'welder', lat: 55.2300, lon: 11.7600 },
  { id: 'hol', title: 'Machine operator', area: 'Holbæk', pay: 255, role: 'machine', lat: 55.7170, lon: 11.7130 },
  { id: 'ode', title: 'Carpenter', area: 'Odense', pay: 270, role: 'carpenter', lat: 55.4040, lon: 10.4020 },
  { id: 'sve', title: 'Landscaping gardener', area: 'Svendborg', pay: 240, role: 'landscaping', lat: 55.0600, lon: 10.6100 },
  { id: 'kol', title: 'Ventilation technician', area: 'Kolding', pay: 280, role: 'venttech', lat: 55.4900, lon: 9.4720 },
  { id: 'fre', title: 'Warehouse & logistics', area: 'Fredericia', pay: 215, role: 'warehouse2', lat: 55.5650, lon: 9.7520 },
  { id: 'vej', title: 'Electrician', area: 'Vejle', pay: 275, role: 'electrician', lat: 55.7090, lon: 9.5360 },
  { id: 'esb', title: 'Industrial technician', area: 'Esbjerg', pay: 290, role: 'industrial', lat: 55.4760, lon: 8.4590 },
  { id: 'son', title: 'CNC operator', area: 'Sønderborg', pay: 260, role: 'cnc', lat: 54.9090, lon: 9.7920 },
  { id: 'hor', title: 'Bricklayer', area: 'Horsens', pay: 270, role: 'bricklayer', lat: 55.8610, lon: 9.8500 },
  { id: 'aar1', title: 'Carpenter', area: 'Aarhus', pay: 275, role: 'carpenter', lat: 56.1570, lon: 10.2110 },
  { id: 'aar2', title: 'Refrigeration technician', area: 'Aarhus N', pay: 295, role: 'refrigeration', lat: 56.1850, lon: 10.1900 },
  { id: 'sil', title: 'Painter', area: 'Silkeborg', pay: 250, role: 'painter', lat: 56.1700, lon: 9.5450 },
  { id: 'her', title: 'Plumber', area: 'Herning', pay: 280, role: 'plumber', lat: 56.1390, lon: 8.9730 },
  { id: 'hst', title: 'Welder', area: 'Holstebro', pay: 285, role: 'welder', lat: 56.3600, lon: 8.6160 },
  { id: 'vib', title: 'Machine operator', area: 'Viborg', pay: 255, role: 'machine', lat: 56.4530, lon: 9.4020 },
  { id: 'ran', title: 'Concrete worker', area: 'Randers', pay: 260, role: 'concrete', lat: 56.4610, lon: 10.0360 },
  { id: 'aal', title: 'Electrician', area: 'Aalborg', pay: 280, role: 'electrician', lat: 57.0480, lon: 9.9190 },
  { id: 'hjo', title: 'Carpenter', area: 'Hjørring', pay: 265, role: 'carpenter', lat: 57.4640, lon: 9.9820 },
  { id: 'fhv', title: 'Sewer pipe layer', area: 'Frederikshavn', pay: 270, role: 'sewer', lat: 57.4410, lon: 10.5370 },
]

/** Cities the camera glides to, in order (job ids) */
export const MAP_TOUR = ['cph1', 'ros', 'nae', 'ode', 'kol', 'esb', 'her', 'aar1', 'aal', 'ran', 'hor', 'vej']

/** Zoom 9: whole cities visible, town names readable */
export const MAP_ZOOM = 9
export const TILE = 256

/** Web Mercator: lat/lon → world pixels at a zoom level (same as map tiles) */
export function project(lat: number, lon: number, zoom = MAP_ZOOM) {
  const scale = TILE * 2 ** zoom
  const r = (lat * Math.PI) / 180
  return {
    x: ((lon + 180) / 360) * scale,
    y: ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * scale,
  }
}

/** World pixels → lat/lon (inverse of project) */
export function unproject(x: number, y: number, zoom = MAP_ZOOM) {
  const scale = TILE * 2 ** zoom
  const n = Math.PI - (2 * Math.PI * y) / scale
  return { lat: (180 / Math.PI) * Math.atan(Math.sinh(n)), lon: (x / scale) * 360 - 180 }
}

/**
 * Tiles covering all points plus a margin (in tiles) so the phone never sees past the edge.
 * Positions are local px (top-left of the block = 0,0).
 */
export function tileGrid(points: { lat: number; lon: number }[] = LIVE_JOBS, zoom = MAP_ZOOM, marginX = 1, marginY = 2) {
  const px = points.map((p) => project(p.lat, p.lon, zoom))
  const x0 = Math.floor(Math.min(...px.map((p) => p.x)) / TILE) - marginX
  const x1 = Math.floor(Math.max(...px.map((p) => p.x)) / TILE) + marginX
  const y0 = Math.floor(Math.min(...px.map((p) => p.y)) / TILE) - marginY
  const y1 = Math.floor(Math.max(...px.map((p) => p.y)) / TILE) + marginY
  const tiles: { key: string; x: number; y: number; left: number; top: number }[] = []
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) tiles.push({ key: `${x}-${y}`, x, y, left: (x - x0) * TILE, top: (y - y0) * TILE })
  const local = (lat: number, lon: number) => {
    const p = project(lat, lon, zoom)
    return { left: p.x - x0 * TILE, top: p.y - y0 * TILE }
  }
  return { tiles, width: (x1 - x0 + 1) * TILE, height: (y1 - y0 + 1) * TILE, zoom, local }
}

/** OpenStreetMap standard tiles (free, no key; light prototype use only, attribution must be shown on the map).
 *  For production use the app's own map provider (Google Maps needs an API key). */
export const tileUrl = (z: number, x: number, y: number) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`
export const MAP_ATTRIBUTION = '© OpenStreetMap contributors'

export type MapPoint = { lat: number; lon: number }

/** Known Danish cities (English / Danish names) → map position */
const CITY_POINTS: Record<string, MapPoint> = {
  copenhagen: { lat: 55.6761, lon: 12.5683 }, 'københavn': { lat: 55.6761, lon: 12.5683 }, frederiksberg: { lat: 55.6786, lon: 12.5333 },
  hellerup: { lat: 55.7310, lon: 12.5700 }, valby: { lat: 55.6600, lon: 12.5050 }, lyngby: { lat: 55.7700, lon: 12.5040 },
  'kongens lyngby': { lat: 55.7700, lon: 12.5040 }, hvidovre: { lat: 55.6420, lon: 12.4730 }, glostrup: { lat: 55.6660, lon: 12.4030 },
  ballerup: { lat: 55.7310, lon: 12.3630 }, taastrup: { lat: 55.6510, lon: 12.2920 }, amager: { lat: 55.6500, lon: 12.6000 },
  'helsingør': { lat: 56.0360, lon: 12.6130 }, 'hillerød': { lat: 55.9270, lon: 12.3000 }, roskilde: { lat: 55.6420, lon: 12.0800 },
  'køge': { lat: 55.4580, lon: 12.1820 }, 'næstved': { lat: 55.2300, lon: 11.7600 }, 'holbæk': { lat: 55.7170, lon: 11.7130 },
  slagelse: { lat: 55.4030, lon: 11.3540 }, odense: { lat: 55.4040, lon: 10.4020 }, svendborg: { lat: 55.0600, lon: 10.6100 },
  kolding: { lat: 55.4900, lon: 9.4720 }, fredericia: { lat: 55.5650, lon: 9.7520 }, vejle: { lat: 55.7090, lon: 9.5360 },
  esbjerg: { lat: 55.4760, lon: 8.4590 }, 'sønderborg': { lat: 54.9090, lon: 9.7920 }, horsens: { lat: 55.8610, lon: 9.8500 },
  aarhus: { lat: 56.1570, lon: 10.2110 }, 'århus': { lat: 56.1570, lon: 10.2110 }, silkeborg: { lat: 56.1700, lon: 9.5450 },
  herning: { lat: 56.1390, lon: 8.9730 }, holstebro: { lat: 56.3600, lon: 8.6160 }, viborg: { lat: 56.4530, lon: 9.4020 },
  randers: { lat: 56.4610, lon: 10.0360 }, aalborg: { lat: 57.0480, lon: 9.9190 }, 'hjørring': { lat: 57.4640, lon: 9.9820 },
  frederikshavn: { lat: 57.4410, lon: 10.5370 },
}

/** Rough area by postal code (first digit) when the city is not in the list */
const POSTAL_AREAS: [number, number, MapPoint][] = [
  [1000, 2999, CITY_POINTS.copenhagen], [3000, 3699, CITY_POINTS['hillerød']], [3700, 3799, { lat: 55.1, lon: 14.9 }],
  [4000, 4999, CITY_POINTS.roskilde], [5000, 5999, CITY_POINTS.odense], [6000, 6999, CITY_POINTS.kolding],
  [7000, 7999, CITY_POINTS.vejle], [8000, 8999, CITY_POINTS.aarhus], [9000, 9999, CITY_POINTS.aalborg],
]

/** Where the matching map starts for a candidate: their city, else their postal-code area, else null (default tour) */
export function startPointOf(city: string, address: string): MapPoint | null {
  const known = CITY_POINTS[city.trim().toLowerCase()]
  if (known) return known
  const zip = Number((address.match(/(?:^|[\s,])(\d{4})(?=[\s,]|$)/) ?? [])[1] ?? 0)
  return POSTAL_AREAS.find(([a, b]) => zip >= a && zip <= b)?.[2] ?? null
}

/** Tour of Denmark (no city known): camera stops MAP_TOUR, city to city */
export function tourPoints(jobs: LiveJob[]): MapPoint[] {
  return MAP_TOUR.map((id) => jobs.find((j) => j.id === id)).filter((j): j is LiveJob => !!j).map((j) => ({ lat: j.lat, lon: j.lon }))
}

/** Zoom 13: one city fills the phone, streets and districts readable */
export const CITY_ZOOM = 13

/** km east / north of a point → lat/lon */
const offset = (p: MapPoint, eastKm: number, northKm: number): MapPoint => ({
  lat: p.lat + northKm / 111.32,
  lon: p.lon + eastKm / (111.32 * Math.cos((p.lat * Math.PI) / 180)),
})

/** Dummy jobs spread around the candidate's city (km from its centre) */
const CITY_JOBS: [number, number, string, string, number][] = [
  [0, 0, 'Carpenter', 'carpenter', 275], [-1.6, 1.2, 'Electrician', 'electrician', 280], [1.2, 1.9, 'Plumber', 'plumber', 285],
  [-2.4, -0.6, 'Bricklayer', 'bricklayer', 270], [0.9, -1.4, 'Painter', 'painter', 245], [-0.8, -2.6, 'Concrete worker', 'concrete', 260],
  [2.0, -0.2, 'Welder', 'welder', 285], [-1.2, 3.0, 'Machine operator', 'machine', 255], [1.6, 3.6, 'Carpenter', 'carpenter', 270],
  [-2.8, 2.2, 'Ventilation technician', 'venttech', 280], [0.4, -3.6, 'Warehouse & logistics', 'warehouse2', 215], [-0.3, 1.6, 'Sewer pipe layer', 'sewer', 270],
]

/** Camera loop inside the city (km from its centre) */
const CITY_TOUR: [number, number][] = [[0, 0], [-1.6, 1.4], [0.8, 2.4], [1.4, -0.6], [-0.6, -2.2], [-2.2, -0.4]]

/** Jobs and camera stops for the map when the candidate's city is known: the map stays inside that city */
export function cityMap(start: MapPoint, area: string): { jobs: LiveJob[]; stops: MapPoint[] } {
  return {
    jobs: CITY_JOBS.map(([e, n, title, role, pay], i) => ({ id: `city-${i}`, title, area, pay, role, ...offset(start, e, n) })),
    stops: CITY_TOUR.map(([e, n]) => offset(start, e, n)),
  }
}
