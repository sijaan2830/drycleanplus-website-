// UK postcode input helpers & accurate multi-tier address geocoder.
//
// A UK postcode is an "outward" code (2–4 chars, e.g. WS1, B18, NG1, S70, TS18) followed by
// an "inward" code that is always 3 chars: one digit + two letters (e.g. 7BD, 1AA).
// While the user types we:
//   • capitalise everything and drop anything that isn't a letter, digit or space
//   • collapse repeated spaces
//   • insert the space automatically once the letters form a complete postcode

const FULL = /^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/;

export function formatPostcode(raw = '') {
  const up = String(raw).toUpperCase().replace(/[^A-Z0-9 ]/g, '').replace(/\s+/g, ' ').replace(/^ /, '');
  const m = up.replace(/ /g, '').match(FULL);
  return m ? `${m[1]} ${m[2]}` : up;
}

export const isFullPostcode = (v = '') => FULL.test(formatPostcode(v).replace(/ /g, ''));

export function toTitleCase(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/(^|[\s\-\,\.\/])([a-z])/g, (_, boundary, char) => boundary + char.toUpperCase());
}

// onChange handler body: formats the field in place and keeps the caret after the
// same number of letters/digits, so editing mid-text never jumps to the end.
export function postcodeInput(e) {
  const el = e.target;
  const before = el.value;
  const next = formatPostcode(before);
  if (next !== before) {
    const caret = el.selectionStart ?? before.length;
    const typedBefore = before.slice(0, caret);
    const n = typedBefore.replace(/[^A-Za-z0-9]/g, '').length;
    let pos = 0, seen = 0;
    while (pos < next.length && seen < n) { if (/[A-Z0-9]/.test(next[pos])) seen += 1; pos += 1; }
    if (next[pos] === ' ' && (typedBefore.endsWith(' ') || pos === next.length - 4)) pos += 1;
    el.value = next;
    try { el.setSelectionRange(pos, pos); } catch { /* some input types don't support selection */ }
  }
  return next;
}

export function upperInput(e) { return postcodeInput(e); }

export const postcodeInputProps = { autoCapitalize: 'characters', autoCorrect: 'off', spellCheck: false, maxLength: 8 };

// ---------- live lookup (postcodes.io — free, no API key, reliable UK geocoding) ----------
export async function lookupPostcode(pc) {
  if (!pc) return null;
  const clean = String(pc).trim().replace(/\s+/g, '').toUpperCase();
  try {
    const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}`);
    const j = await r.json();
    return j.status === 200 ? j.result : null;
  } catch {
    return null;
  }
}

let proxyFailed = false;
const clientPostcodeCache = new Map();

function getCachedAddresses(clean) {
  if (clientPostcodeCache.has(clean)) {
    return clientPostcodeCache.get(clean);
  }
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const raw = sessionStorage.getItem(`pc_cache_${clean}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          clientPostcodeCache.set(clean, parsed);
          return parsed;
        }
      }
    } catch {}
  }
  return null;
}

function setCachedAddresses(clean, list) {
  if (!Array.isArray(list) || list.length === 0) return;
  clientPostcodeCache.set(clean, list);
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      sessionStorage.setItem(`pc_cache_${clean}`, JSON.stringify(list));
    } catch {}
  }
}

// Postcoder address lookup: tries serverless proxy first, with direct Postcoder & Nominatim fallback
export async function lookupPostcoderAddresses(pc) {
  if (!pc) return [];
  const clean = String(pc).trim().replace(/[^A-Za-z0-9 ]/g, '').replace(/\s+/g, ' ').toUpperCase();
  if (!clean) return [];

  // Check cache first to save Postcoder credits
  const cached = getCachedAddresses(clean);
  if (cached && cached.length > 0) {
    return cached;
  }

  const isStaticOrServer = typeof window === 'undefined' || (
    typeof window !== 'undefined' && (
      window.location.hostname.includes('render.com') ||
      window.location.hostname === 'drycleanplus.co.uk'
    )
  );

  // 1) Try server proxy first if on client with serverless support
  if (!proxyFailed && !isStaticOrServer) {
    try {
      const r = await fetch(`/api/postcode?postcode=${encodeURIComponent(clean)}`);
      if (r.ok) {
        const j = await r.json();
        if (Array.isArray(j?.addresses) && j.addresses.length > 0) {
          setCachedAddresses(clean, j.addresses);
          return j.addresses;
        }
      } else {
        proxyFailed = true;
      }
    } catch (err) {
      proxyFailed = true;
      console.warn('Proxy lookup failed, attempting direct lookup:', err);
    }
  }

  // 2) Direct Postcoder call (fallback on static hosts or client side)
  const apiKey = 'PCW77-79WWM-3NFEZ-PTNG9';
  try {
    const directUrl = `https://ws.postcoder.com/pcw/${encodeURIComponent(apiKey)}/address/uk/${encodeURIComponent(clean)}?format=json&lines=3&addtags=latitude,longitude,uprn,udprn`;
    const res = await fetch(directUrl);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const results = data.map((item, idx) => {
          const line1 = item.addressline1 || [item.number || item.premise, item.street].filter(Boolean).join(' ') || item.buildingname || '';
          const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || (item.street && item.street !== line1 ? item.street : '');
          const rawTown = item.posttown || item.dependentlocality || '';
          const city = rawTown ? toTitleCase(rawTown) : '';
          const county = item.county ? toTitleCase(item.county) : '';
          const postcode = (item.postcode || clean).trim().toUpperCase();
          const summary = item.summaryline || [line1, line2, city, postcode].filter(Boolean).join(', ');
          const lat = item.latitude ? parseFloat(item.latitude) : null;
          const lon = item.longitude ? parseFloat(item.longitude) : null;

          return {
            id: `pc_${idx}_${postcode.replace(/\s+/g, '')}_${item.udprn || item.uprn || idx}`,
            summary,
            line1,
            line2,
            line3: item.addressline3 || '',
            premise: item.premise || item.number || '',
            number: item.number || '',
            street: item.street || '',
            buildingName: item.buildingname || '',
            subBuildingName: item.subbuildingname || '',
            organisation: item.organisation || '',
            department: item.department || '',
            dependentLocality: item.dependentlocality || '',
            posttown: item.posttown || '',
            city,
            county,
            postalCode: postcode,
            latitude: lat,
            longitude: lon,
            lat,
            lon
          };
        });
        setCachedAddresses(clean, results);
        return results;
      }
    }
  } catch (err) {
    console.warn('Direct Postcoder lookup failed:', err);
  }

  // 3) Multi-tier fallback: postcodes.io + OpenStreetMap Nominatim
  try {
    if (clean.length >= 5) {
      const pio = await lookupPostcode(clean);
      if (pio) {
        const city = toTitleCase(pio.admin_district || pio.parish || pio.region || '');
        const county = toTitleCase(pio.admin_county || pio.region || '');
        const locality = pio.admin_ward || '';
        const lat = pio.latitude;
        const lon = pio.longitude;

        // Try OpenStreetMap Nominatim for street/building level results
        let streetResults = [];
        try {
          const nomRes = await fetch(
            `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(clean)}&countrycodes=gb&format=jsonv2&addressdetails=1&limit=10`,
            { headers: { 'Accept-Language': 'en-GB' } }
          );
          if (nomRes.ok) {
            const nomData = await nomRes.json();
            if (Array.isArray(nomData) && nomData.length > 0) {
              streetResults = nomData
                .map((nd, idx) => {
                  const addr = nd.address || {};
                  const road = addr.road || addr.pedestrian || addr.footway || addr.residential || '';
                  const house = addr.house_number || addr.house_name || '';
                  const building = addr.building || addr.amenity || '';
                  const streetLine = [house, road].filter(Boolean).join(' ') || building || road;
                  if (!streetLine) return null;

                  const nomCity = toTitleCase(addr.city || addr.town || addr.village || city);
                  const nomCounty = toTitleCase(addr.state_district || addr.county || county);
                  const itemLat = nd.lat ? parseFloat(nd.lat) : lat;
                  const itemLon = nd.lon ? parseFloat(nd.lon) : lon;
                  const summary = [streetLine, locality && locality !== nomCity ? locality : '', nomCity, pio.postcode].filter(Boolean).join(', ');

                  return {
                    id: `osm_${idx}_${clean.replace(/\s+/g, '')}`,
                    summary,
                    line1: streetLine,
                    line2: locality && locality !== nomCity ? locality : '',
                    line3: '',
                    premise: house,
                    number: house,
                    street: road,
                    buildingName: building,
                    organisation: '',
                    city: nomCity,
                    county: nomCounty,
                    postalCode: pio.postcode,
                    latitude: itemLat,
                    longitude: itemLon,
                    lat: itemLat,
                    lon: itemLon
                  };
                })
                .filter(Boolean);
            }
          }
        } catch {
          // Ignore Nominatim errors, proceed with postcodes.io
        }

        if (streetResults.length > 0) {
          return streetResults;
        }

        const line1 = locality || city;
        const line2 = locality && locality !== city ? city : '';
        const summary = [locality, city, pio.postcode].filter(Boolean).join(', ');

        return [{
          id: `pio_0_${clean.replace(/\s+/g, '')}`,
          summary,
          line1,
          line2,
          line3: '',
          premise: '',
          number: '',
          street: '',
          buildingName: '',
          organisation: '',
          city,
          county,
          postalCode: pio.postcode,
          latitude: lat,
          longitude: lon,
          lat,
          lon
        }];
      }
    }

    // Outcodes lookup (e.g. "B18", "WS1", "NG1", "S70", "TS18", "LS1")
    const outRes = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(clean)}`);
    if (outRes.ok) {
      const outData = await outRes.json();
      if (outData.status === 200 && outData.result) {
        const r = outData.result;
        const wards = Array.isArray(r.admin_ward) ? r.admin_ward : [r.admin_ward].filter(Boolean);
        const rawDistrict = (Array.isArray(r.admin_district) ? r.admin_district[0] : r.admin_district) || '';
        const city = toTitleCase(rawDistrict);
        const county = toTitleCase((Array.isArray(r.admin_county) ? r.admin_county[0] : r.admin_county) || '');

        return wards.slice(0, 15).map((ward, idx) => ({
          id: `pio_out_${clean}_${idx}`,
          summary: [ward, city, r.outcode].filter(Boolean).join(', '),
          line1: ward,
          line2: city,
          line3: '',
          premise: '',
          number: '',
          street: ward,
          buildingName: '',
          organisation: '',
          city,
          county,
          postalCode: r.outcode,
          latitude: r.latitude,
          longitude: r.longitude,
          lat: r.latitude,
          lon: r.longitude
        }));
      }
    }
  } catch (err) {
    console.warn('postcodes.io fallback failed:', err);
  }

  return [];
}

// Active service hubs (Walsall, Newark-on-Trent, Barnsley, Stockton-on-Tees + surrounding 0-20 mi radius)
export const COVERED_POSTCODE_PREFIXES = [
  // 1. Walsall / West Midlands (WS, B, WV, DY, CV, ST, TF)
  'WS', 'B', 'WV', 'DY', 'CV', 'ST', 'TF',
  // 2. Newark-on-Trent / Nottinghamshire & Lincolnshire (NG, LN, DN)
  'NG', 'LN', 'DN',
  // 3. Barnsley / South & West Yorkshire (S, WF, LS, HD, HX, BD)
  'S', 'WF', 'LS', 'HD', 'HX', 'BD',
  // 4. Stockton-on-Tees / Teesside & County Durham (TS, DL, DH, SR)
  'TS', 'DL', 'DH', 'SR',
  // 5. Greater London (SW, W, EC, WC, E, N, NW, SE, TW, UB, HA, EN, IG, RM, DA, BR, CR, SM, KT)
  'SW', 'W', 'EC', 'WC', 'E', 'N', 'NW', 'SE', 'TW', 'UB', 'HA', 'EN', 'IG', 'RM', 'DA', 'BR', 'CR', 'SM', 'KT'
];

export const COVERED_HUBS = [
  {
    name: 'Walsall & West Midlands',
    hub: 'Walsall',
    cities: 'Birmingham, Wolverhampton, Dudley, West Bromwich, Solihull, Sutton Coldfield, Cannock, Lichfield, Coventry, Tamworth, Stafford, Kidderminster, Redditch, Telford, Stourbridge, Halesowen'
  },
  {
    name: 'Newark-on-Trent & Nottinghamshire',
    hub: 'Newark-on-Trent',
    cities: 'Nottingham, Lincoln, Grantham, Mansfield, West Bridgford, Arnold, Southwell, Hucknall, Worksop, Retford, Bingham, Sleaford, Sutton-in-Ashfield'
  },
  {
    name: 'Barnsley & South Yorkshire',
    hub: 'Barnsley',
    cities: 'Sheffield, Leeds, Wakefield, Rotherham, Huddersfield, Doncaster, Bradford, Halifax, Dewsbury, Pontefract'
  },
  {
    name: 'Stockton-on-Tees & Teesside',
    hub: 'Stockton-on-Tees',
    cities: 'Middlesbrough, Stockton-on-Tees, Darlington, Hartlepool, Durham, Billingham, Thornaby-on-Tees, Yarm, Redcar, Newton Aycliffe, Bishop Auckland, Northallerton, Guisborough'
  }
];

export function isCoveredArea(d) {
  if (!d) return false;
  const pc = (typeof d === 'string' ? d : (d.postcode || d.postalCode || '')).trim().toUpperCase();
  if (!pc) return true; // allow by default if not yet parsed

  // Extract outward letters: e.g. "NG1 1AA" -> "NG", "B18 7BD" -> "B", "S70" -> "S", "WS1" -> "WS"
  const match = pc.match(/^([A-Z]{1,2})\d/);
  if (!match) return true;
  const prefix = match[1];
  return COVERED_POSTCODE_PREFIXES.includes(prefix);
}

// Backwards-compatible alias for existing call sites
export const isLondon = (d) => isCoveredArea(d);

// The fields the booking flow needs from a lookup result.
export const placeFromLookup = (d) => ({
  postalCode: d.postcode,
  lat: d.latitude,
  lon: d.longitude,
  city: toTitleCase(d.admin_district || d.parish || d.region || ''),
  county: toTitleCase(d.admin_county || d.region || ''),
  area: [d.admin_ward, d.admin_district].filter(Boolean).join(', '),
});

export const samePostcode = (a = '', b = '') => a.replace(/\s+/g, '').toUpperCase() === b.replace(/\s+/g, '').toUpperCase();
