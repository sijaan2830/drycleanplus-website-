// UK postcode input helpers.
//
// A UK postcode is an "outward" code (2–4 chars, e.g. SW1A, E1, EC1A) followed by
// an "inward" code that is always 3 chars: one digit + two letters (e.g. 1AA, 6AN).
// While the user types we:
//   • capitalise everything and drop anything that isn't a letter, digit or space
//   • collapse repeated spaces
//   • insert the space automatically once the letters form a complete postcode
//     ("sw1a1aa" → "SW1A 1AA", "e16an" → "E1 6AN")
// Part-typed postcodes are left as typed, so the space never jumps around mid-typing.

const FULL = /^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/;

export function formatPostcode(raw = '') {
  const up = String(raw).toUpperCase().replace(/[^A-Z0-9 ]/g, '').replace(/\s+/g, ' ').replace(/^ /, '');
  const m = up.replace(/ /g, '').match(FULL);
  return m ? `${m[1]} ${m[2]}` : up;
}

export const isFullPostcode = (v = '') => FULL.test(formatPostcode(v).replace(/ /g, ''));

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

// Kept for older call sites: capitalise only.
export function upperInput(e) { return postcodeInput(e); }

// Spread onto postcode <input>s: capital-letter keyboard on phones, no autocorrect,
// and a max of 8 characters ("SW1A 1AA").
export const postcodeInputProps = { autoCapitalize: 'characters', autoCorrect: 'off', spellCheck: false, maxLength: 8 };

// ---------- live lookup (postcodes.io — free, no API key, no hardcoded data) ----------
export async function lookupPostcode(pc) {
  const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(String(pc).trim())}`);
  const j = await r.json();
  return j.status === 200 ? j.result : null;
}

let proxyFailed = false;

// Postcoder address lookup: tries serverless proxy first, with direct Postcoder fallback if host is static (e.g. Render/Netlify)
export async function lookupPostcoderAddresses(pc) {
  if (!pc) return [];
  const clean = String(pc).trim().replace(/[^A-Za-z0-9 ]/g, '').replace(/\s+/g, ' ').toUpperCase();
  if (!clean) return [];

  // If on static production host (Render/Netlify) or proxy previously failed, skip directly to live Postcoder
  const isStaticHost = typeof window !== 'undefined' && (
    window.location.hostname.includes('render.com') ||
    window.location.hostname === 'drycleanplus.co.uk'
  );

  // 1) Try server proxy first if not static host
  if (!proxyFailed && !isStaticHost) {
    try {
      const r = await fetch(`/api/postcode?postcode=${encodeURIComponent(clean)}`);
      if (r.ok) {
        const j = await r.json();
        if (Array.isArray(j?.addresses) && j.addresses.length > 0) {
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

  // 2) Direct Postcoder fallback (ensures live mobile production on Render / static hosts works 100%)
  const apiKey = 'PCWCR-RNJ3T-ZFB4U-8F9Q5';
  try {
    const directUrl = `https://ws.postcoder.com/pcw/${encodeURIComponent(apiKey)}/address/uk/${encodeURIComponent(clean)}?format=json&lines=3&addtags=latitude,longitude,uprn,udprn`;
    const res = await fetch(directUrl);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.map((item, idx) => {
          const line1 = item.addressline1 || item.premise || item.number || '';
          const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || item.street || '';
          const summary = item.summaryline || [line1, line2, item.posttown, item.postcode].filter(Boolean).join(', ');
          const lat = item.latitude ? parseFloat(item.latitude) : null;
          const lon = item.longitude ? parseFloat(item.longitude) : null;

          return {
            id: `pc_${idx}_${(item.postcode || clean).replace(/\s+/g, '')}`,
            summary,
            line1,
            line2,
            line3: item.addressline3 || '',
            premise: item.premise || item.number || '',
            number: item.number || '',
            street: item.street || '',
            buildingName: item.buildingname || '',
            organisation: item.organisation || '',
            city: item.posttown || 'London',
            county: item.county || 'Greater London',
            postalCode: item.postcode || clean,
            latitude: lat,
            longitude: lon,
            lat,
            lon
          };
        });
      }
    }
  } catch (err) {
    console.warn('Direct Postcoder lookup failed:', err);
  }

  // 3) Multi-tier fallback: postcodes.io for outcodes or single postcode
  try {
    if (clean.length >= 5) {
      const pio = await lookupPostcode(clean);
      if (pio) {
        return [{
          id: `pio_0_${clean}`,
          summary: `${pio.admin_ward || 'London'}, ${pio.admin_district || 'London'}, ${pio.postcode}`,
          line1: pio.admin_ward || pio.admin_district || 'London',
          line2: pio.admin_district || 'London',
          city: 'London',
          county: pio.region || 'Greater London',
          postalCode: pio.postcode,
          lat: pio.latitude,
          lon: pio.longitude,
          latitude: pio.latitude,
          longitude: pio.longitude
        }];
      }
    }

    const outRes = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(clean)}`);
    if (outRes.ok) {
      const outData = await outRes.json();
      if (outData.status === 200 && outData.result) {
        const r = outData.result;
        const wards = Array.isArray(r.admin_ward) ? r.admin_ward : [r.admin_ward].filter(Boolean);
        const district = (Array.isArray(r.admin_district) ? r.admin_district[0] : r.admin_district) || 'London';
        return wards.slice(0, 15).map((ward, idx) => ({
          id: `pio_out_${clean}_${idx}`,
          summary: `${ward}, ${district}, ${r.outcode}`,
          line1: ward,
          line2: district,
          city: 'London',
          county: 'Greater London',
          postalCode: r.outcode,
          lat: r.latitude,
          lon: r.longitude,
          latitude: r.latitude,
          longitude: r.longitude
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
  'TS', 'DL', 'DH', 'SR'
];

export const COVERED_HUBS = [
  {
    name: 'Walsall & West Midlands',
    hub: 'Walsall',
    cities: 'Birmingham, Wolverhampton, Dudley, West Bromwich, Solihull, Sutton Coldfield, Cannock, Lichfield, Coventry, Tamworth'
  },
  {
    name: 'Newark-on-Trent & Nottinghamshire',
    hub: 'Newark-on-Trent',
    cities: 'Nottingham, Lincoln, Grantham, Mansfield, West Bridgford, Arnold, Southwell, Hucknall, Worksop, Retford'
  },
  {
    name: 'Barnsley & South Yorkshire',
    hub: 'Barnsley',
    cities: 'Sheffield, Leeds, Wakefield, Rotherham, Huddersfield, Doncaster, Bradford, Halifax, Dewsbury, Pontefract'
  },
  {
    name: 'Stockton-on-Tees & Teesside',
    hub: 'Stockton-on-Tees',
    cities: 'Middlesbrough, Stockton, Darlington, Hartlepool, Durham, Billingham, Thornaby, Yarm, Redcar, Newton Aycliffe'
  }
];

export function isCoveredArea(d) {
  if (!d) return false;
  const pc = (typeof d === 'string' ? d : (d.postcode || d.postalCode || '')).trim().toUpperCase();
  if (!pc) return true; // allow by default if not yet parsed

  // Extract outward letters: e.g. "NG1 1AA" -> "NG", "B1 1AA" -> "B", "S70" -> "S"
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
  area: [d.admin_ward, d.admin_district].filter(Boolean).join(', '),
});

export const samePostcode = (a = '', b = '') => a.replace(/\s+/g, '').toUpperCase() === b.replace(/\s+/g, '').toUpperCase();
