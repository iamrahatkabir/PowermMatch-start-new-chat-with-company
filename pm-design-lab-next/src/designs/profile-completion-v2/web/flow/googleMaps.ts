// Loads the Google Maps JavaScript API once (key from NEXT_PUBLIC_GOOGLE_MAPS_KEY in .env.local, never committed).
// Without a key the loading map falls back to OpenStreetMap tiles.

export const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? ''

let loading: Promise<typeof google.maps> | null = null

export function loadGoogleMaps(key = GOOGLE_MAPS_KEY): Promise<typeof google.maps> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Google Maps needs a browser'))
  if (window.google?.maps?.Map) return Promise.resolve(window.google.maps)
  if (loading) return loading
  loading = new Promise((resolve, reject) => {
    const cb = `pmGmapsReady${Date.now()}`
    const w = window as unknown as Record<string, unknown>
    w[cb] = () => { delete w[cb]; resolve(window.google.maps) }
    // Google calls this when the key is wrong or not allowed for this site
    w.gm_authFailure = () => reject(new Error('Google Maps key was refused'))
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&callback=${cb}&loading=async&v=weekly`
    s.async = true
    s.onerror = () => { loading = null; reject(new Error('Google Maps failed to load')) }
    document.head.appendChild(s)
  })
  return loading
}

/** Calm, light map style: fewer labels and icons, muted roads, soft water */
export const MAP_STYLE: google.maps.MapTypeStyle[] = [
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#F5E9A8' }] },
  { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#FFFFFF' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#BFDFF2' }] },
  { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#EEF3E6' }] },
  { featureType: 'administrative', elementType: 'labels.text.fill', stylers: [{ color: '#475467' }] },
]
