// Live map + address lookup.
//
// Google Maps is used when VITE_GOOGLE_MAPS_API_KEY is set (in .env). The key needs the
// "Maps JavaScript API" and "Geocoding API" enabled in Google Cloud. Without a key — or if
// Google rejects it — everything falls back to free OpenStreetMap tiles + Nominatim, so
// customers never see a broken map.
//
// The postcode (and the London check) always comes from postcodes.io — nothing hardcoded.
import { lookupPostcode, isFullPostcode } from './postcode';

export const GOOGLE_MAPS_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

let gmapsPromise = null;
let googleDenied = false; // set when Google rejects the key or geocoding

export function loadGoogleMaps() {
  if (!GOOGLE_MAPS_KEY || googleDenied) return Promise.reject(new Error('no-google'));
  if (window.google?.maps?.Map) return Promise.resolve(window.google.maps);
  if (gmapsPromise) return gmapsPromise;
  gmapsPromise = new Promise((resolve, reject) => {
    window.__dcGmapsReady = () => resolve(window.google.maps);
    // Google calls this global when the key is invalid / not allowed for this site
    window.gm_authFailure = () => { googleDenied = true; window.dispatchEvent(new Event('dc-gmaps-failed')); };
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_KEY)}&v=weekly&callback=__dcGmapsReady`;
    s.async = true;
    s.onerror = () => { gmapsPromise = null; googleDenied = true; reject(new Error('google-load-failed')); };
    document.head.appendChild(s);
  });
  return gmapsPromise;
}
export const googleUsable = () => !!GOOGLE_MAPS_KEY && !googleDenied;

/* ---------- street address under a point ---------- */
const comp = (r, t) => r.address_components.find((c) => c.types.includes(t))?.long_name || '';

async function streetFromGoogle(lat, lon) {
  const g = window.google?.maps;
  if (!g?.Geocoder || googleDenied) throw new Error('no-google');
  const { results } = await new g.Geocoder().geocode({ location: { lat, lng: lon } });
  if (!results?.length) return null;
  const r = results.find((x) => x.types.some((t) => ['street_address', 'premise', 'subpremise'].includes(t))) || results[0];
  const line1 = [comp(r, 'street_number'), comp(r, 'route')].filter(Boolean).join(' ') || comp(r, 'premise');
  const pcRes = results.find((x) => comp(x, 'postal_code')) || r;
  return { line1, postcode: comp(pcRes, 'postal_code'), formatted: r.formatted_address.replace(/, UK$/, '') };
}

async function streetFromOSM(lat, lon, signal) {
  const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`, { signal, headers: { 'Accept-Language': 'en-GB' } });
  const j = await r.json();
  const a = j?.address || {};
  const road = a.road || a.pedestrian || a.footway || a.residential || '';
  const line1 = [a.house_number, road].filter(Boolean).join(' ') || a.building || a.amenity || '';
  const area = a.suburb || a.neighbourhood || a.quarter || a.city_district || '';
  return { line1, postcode: a.postcode || '', formatted: [line1, area, a.city || a.town || a.county || ''].filter(Boolean).join(', ') };
}

async function nearestPostcode(lat, lon, signal) {
  const r = await fetch(`https://api.postcodes.io/postcodes?lon=${lon}&lat=${lat}&limit=1&radius=500`, { signal });
  const j = await r.json();
  return j.result?.[0] || null;
}

/**
 * Everything we know about the point under the pin:
 * { lat, lon, postcode, region, admin_ward, admin_district, line1, formatted }
 * `postcode`/`region` come from postcodes.io (used for the London check).
 */
export async function reverseAddress(lat, lon, { signal } = {}) {
  const streetP = (googleUsable() ? streetFromGoogle(lat, lon).catch((e) => { if (String(e?.code || e).includes('REQUEST_DENIED')) googleDenied = true; return streetFromOSM(lat, lon, signal); }) : streetFromOSM(lat, lon, signal)).catch(() => null);
  const [street, near] = await Promise.all([streetP, nearestPostcode(lat, lon, signal).catch(() => null)]);
  let pc = near;
  // prefer the exact building postcode from the address lookup when it's a full one
  if (street?.postcode && isFullPostcode(street.postcode) && (!pc || pc.postcode.replace(/\s/g, '') !== street.postcode.replace(/\s/g, '').toUpperCase())) {
    pc = (await lookupPostcode(street.postcode).catch(() => null)) || pc;
  }
  return { lat, lon, ...(pc || { postcode: null }), line1: street?.line1 || '', formatted: street?.formatted || '' };
}
