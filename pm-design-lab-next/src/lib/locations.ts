// Location and distance filtering, shared by lists of things that are somewhere (Jobs, Candidates).
// The filters themselves are locationFilters() in src/ds/locationFilters.tsx.

/** A town that can be searched, also when nothing is there */
export type Place = { name: string; position: [lat: number, lng: number]; /** Other names it is found by */ aliases?: string[] }

export type Located = {
  town?: string
  /** Not shown, only searched */
  address?: string
  /** Latitude and longitude; not shown, used by the Distance filter */
  position?: [lat: number, lng: number]
}

export type DistanceUnit = 'km' | 'min'
/** Kilometres, or minutes by car. amount null = no distance chosen; the unit is kept for when one is */
export type Distance = { amount: number | null; unit: DistanceUnit }
export const NO_DISTANCE: Distance = { amount: null, unit: 'km' }

export const DISTANCE_UNITS: { value: DistanceUnit; label: string }[] = [{ value: 'km', label: 'Kilometers' }, { value: 'min', label: 'Minutes' }]

/** 1-25 km, or 5-60 min in steps of 5 */
const AMOUNTS: Record<DistanceUnit, number[]> = {
  km: Array.from({ length: 25 }, (_, i) => i + 1),
  min: Array.from({ length: 12 }, (_, i) => (i + 1) * 5),
}
const amountOption = (amount: number, unit: DistanceUnit) => ({ value: `${amount} ${unit}`, label: `${amount} ${unit}` })

/** The list for the unit, plus the chosen distance when it was typed and is not in the list */
export const distanceOptions = ({ amount, unit }: Distance) =>
  (amount === null || AMOUNTS[unit].includes(amount) ? AMOUNTS[unit] : [amount, ...AMOUNTS[unit]]).map((n) => amountOption(n, unit))

/** Any distance typed in the search field: "60" (in the current unit), "60 km", "45 min" or "7,5" */
export function typedDistance(text: string, unit: DistanceUnit) {
  const match = text.trim().toLowerCase().match(/^(\d{1,3}(?:[.,]\d)?)\s*(k|km|m|mi|min|mins|minutes?)?$/)
  const amount = Number(match?.[1].replace(',', '.'))
  return amount > 0 ? [amountOption(amount, !match?.[2] ? unit : match[2].startsWith('k') ? 'km' : 'min')] : []
}

/** '45 min' (an option's value) → { amount: 45, unit: 'min' } */
export function readDistance(value: string): Distance {
  const [amount, unit] = value.split(' ')
  return { amount: Number(amount), unit: unit === 'min' ? 'min' : 'km' }
}

/** Århus = Aarhus = arhus, Køge = koge */
const fold = (text: string) => text.trim().toLowerCase().replace(/å|aa/g, 'a').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/\s+/g, ' ')

const placeOf = (name: string, places: Place[]) => places.find((p) => fold(p.name) === fold(name))

/** Where a chosen location is: from the known places, else something in that town */
const positionOf = (town: string, items: Located[], places: Place[]) =>
  placeOf(town, places)?.position ?? items.find((x) => x.town === town && x.position)?.position

/** Whether a distance can be measured from one of the chosen locations */
export const canMeasure = (towns: string[], items: Located[], places: Place[]) => towns.some((town) => !!positionOf(town, items, places))

/** Locations for the searched text: known places first. When nothing is found, the text itself (a street, a postcode…) */
export function searchLocations(text: string, towns: { value: string; label: string }[], places: Place[]) {
  const query = fold(text)
  const matches = (names: string[]) => names.some((n) => fold(n).includes(query))
  const found = [
    ...towns.filter((t) => matches([t.label])),
    ...places.filter((p) => matches([p.name, ...(p.aliases ?? [])])).map((p) => ({ value: p.name, label: p.name })),
  ].filter((o, i, all) => all.findIndex((x) => x.value === o.value) === i)
  return found.length ? found : [{ value: text.trim(), label: text.trim() }]
}

/** Straight line between two points, in kilometres */
function kmBetween([lat1, lng1]: [number, number], [lat2, lng2]: [number, number]) {
  const rad = Math.PI / 180
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2
    + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(a))
}

/** Prototype only: a rough driving time (roads are longer than a straight line, about 65 km/h). A map service gives the real one */
const minutesByCar = (km: number) => (km < 1 ? 2 : 4 + km * 1.2)

/** Returns a test: in one of the chosen locations, or within the distance of one. No locations = everything */
export function locationTest(items: Located[], towns: string[], distance: Distance, places: Place[]) {
  const centers = towns.map((town) => positionOf(town, items, places)).filter((p) => !!p)
  // A known town matches whole words of the town; any other text is also looked for in the address
  const inTown = (x: Located, town: string) =>
    placeOf(town, places)
      ? ` ${fold(x.town ?? '')} `.includes(` ${fold(town)} `)
      : fold(`${x.town ?? ''} ${x.address ?? ''}`).includes(fold(town))
  const reach = (km: number) => (distance.unit === 'min' ? minutesByCar(km) : km)
  return (x: Located) =>
    !towns.length
    || towns.some((town) => inTown(x, town))
    || (distance.amount !== null && !!x.position && centers.some((p) => reach(kmBetween(p, x.position!)) <= distance.amount!))
}

/** Towns in the list, plus chosen locations that are not in it, A–Z */
export const townOptions = (items: Located[], chosen: string[]) =>
  [...new Set([...items.flatMap((x) => x.town ?? []), ...chosen])]
    .sort((a, b) => a.localeCompare(b, 'da'))
    .map((town) => ({ value: town, label: town }))
