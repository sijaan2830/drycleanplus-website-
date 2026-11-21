// Defaults for everything the admin console controls in `settings/website`.
// The website uses these until the admin saves their own values.
export const SITE_DEFAULTS = {
  bookingsOpen: true,
  bookingsClosedMessage: 'We\u2019re fully booked right now \u2014 please check back soon or call us.',
  deliveryFee: 4.5,
  freeDeliveryThreshold: 30,
  heroBadge: 'Collections available today across West Midlands, Nottinghamshire, Yorkshire & Teesside',
  heroTitle: 'Clean clothes,',
  heroHighlight: 'without the chores.',
  heroSubtitle: 'You get on with your day \u2014 we collect, clean and return your clothes in 24 hours, right to your door.',
  areas: ['Birmingham', 'Nottingham', 'Sheffield', 'Leeds', 'Wolverhampton', 'Newark-on-Trent', 'Barnsley', 'Stockton-on-Tees', 'Middlesbrough', 'Darlington', 'Dudley', 'Walsall', 'Wakefield', 'Lincoln', 'Rotherham', 'Doncaster', 'Hartlepool', 'Durham', 'Solihull', 'Coventry'],
  phone: '+44 7424 866802',
  email: '',
  whatsapp: '',
  address: '',
  appStoreUrl: 'https://apps.apple.com/pk/app/drycleanplus/id6797293315',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app',
};

export const telHref = (phone) => `tel:${String(phone || '').replace(/[^+\d]/g, '')}`;
export const money = (n) => `\u00a3${Number(n || 0) % 1 === 0 ? Number(n || 0).toFixed(0) : Number(n || 0).toFixed(2)}`;

/** Merge saved settings over the defaults, ignoring empty values. */
export function mergeSite(saved = {}) {
  const out = { ...SITE_DEFAULTS };
  for (const [k, v] of Object.entries(saved || {})) {
    if (v === null || v === undefined) continue;
    if (typeof v === 'string' && v.trim() === '' && typeof SITE_DEFAULTS[k] === 'string' && SITE_DEFAULTS[k] !== '') continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v;
  }
  out.deliveryFee = Number(out.deliveryFee) || 0;
  out.freeDeliveryThreshold = Number(out.freeDeliveryThreshold) || 0;
  return out;
}
