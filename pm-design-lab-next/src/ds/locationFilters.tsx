import { MapPin, Radius } from 'lucide-react'
import { DISTANCE_UNITS, distanceOptions, readDistance, searchLocations, typedDistance, type Distance, type DistanceUnit, type Place } from '@/lib/locations'
import type { PmFilter } from './PmFilterBar'

const icon = { size: 20, strokeWidth: 1.5, className: 'text-gray-600' }

type Options = {
  /** Chosen locations: towns, or any text typed in the filter (e.g. a street) */
  towns: string[]
  /** Kilometres or minutes around them; no amount = only the locations themselves */
  distance: Distance
  onChange: (change: { towns?: string[]; distance?: Distance }) => void
  /** Towns in the list (townOptions) */
  options: { value: string; label: string }[]
  /** Towns that can be searched, also when nothing is there */
  places: Place[]
  /** canMeasure(): a chosen location has a known position */
  measurable: boolean
}

/** The Location and Distance filters for PmFilterBar. Any location and any distance can be typed. */
export function locationFilters({ towns, distance, onChange, options, places, measurable }: Options): PmFilter[] {
  return [
    {
      label: 'Location',
      icon: <MapPin {...icon} />,
      options,
      searchable: true,
      searchPlaceholder: 'Search any location',
      searchOptions: (text) => searchLocations(text, options, places),
      value: towns,
      onChange: (list) => onChange({ towns: list }),
    },
    {
      label: 'Distance',
      icon: <Radius {...icon} />,
      options: distanceOptions(distance),
      searchable: true,
      searchPlaceholder: distance.unit === 'km' ? 'Type any distance in km' : 'Type any time in minutes',
      searchOptions: (text) => typedDistance(text, distance.unit),
      // 20 km and 20 min are not the same, so switching starts over
      modes: { options: DISTANCE_UNITS, value: distance.unit, onChange: (unit) => onChange({ distance: { amount: null, unit: unit as DistanceUnit } }) },
      value: distance.amount === null ? [] : [`${distance.amount} ${distance.unit}`],
      // One distance at a time: the last one ticked
      onChange: (list) => onChange({ distance: list.length ? readDistance(list[list.length - 1]) : { ...distance, amount: null } }),
      // Measured from the chosen locations, so it waits until there is one
      note: measurable ? undefined : towns.length ? 'Choose a town to measure from' : 'Choose a location to measure from',
    },
  ]
}
