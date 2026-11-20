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

// Secure street/building address lookup via our serverless proxy /api/postcode (powered by Postcoder)
export async function lookupPostcoderAddresses(pc) {
  if (!pc) return [];
  try {
    const r = await fetch(`/api/postcode?postcode=${encodeURIComponent(String(pc).trim())}`);
    if (!r.ok) return [];
    const j = await r.json();
    return Array.isArray(j?.addresses) ? j.addresses : [];
  } catch (err) {
    console.warn('lookupPostcoderAddresses failed:', err);
    return [];
  }
}

// Coverage comes from the lookup itself: the ONS region for every Greater London postcode is "London".
export const isLondon = (d) => !!d && d.region === 'London';

// The fields the booking flow needs from a lookup result.
export const placeFromLookup = (d) => ({
  postalCode: d.postcode,
  lat: d.latitude,
  lon: d.longitude,
  area: [d.admin_ward, d.admin_district].filter(Boolean).join(', '),
});

export const samePostcode = (a = '', b = '') => a.replace(/\s+/g, '').toUpperCase() === b.replace(/\s+/g, '').toUpperCase();
