// How an admin offer reads on a card: "10% off", "£5 off", the code and when it ends.
const IMGS = ['/images/app_assets/price_wash.png', '/images/app_assets/price_dryclean.png', '/images/app_assets/price_household.png', '/images/app_assets/price_duvet.png'];
const COLOURS = ['', 'blue', 'gold'];

export const offerAmount = (o) => {
  const v = Number(o.discountValue) || 0;
  if (!v) return '';
  return o.discountType === 'fixed' ? `£${Number.isInteger(v) ? v : v.toFixed(2)} off` : `${Number.isInteger(v) ? v : v.toFixed(1)}% off`;
};

export const offerEnds = (o) => {
  if (!o.expiresAt) return '';
  const days = Math.ceil((o.expiresAt - Date.now()) / 86400000);
  if (days <= 1) return 'Ends today';
  if (days <= 7) return `Ends in ${days} days`;
  return `Ends ${new Date(o.expiresAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
};

// admin image if it is a web link, else one of our illustrations; colours rotate so cards differ
export const offerImage = (o, i) => (/^https?:\/\//.test(o.image || '') ? o.image : IMGS[i % IMGS.length]);
export const offerColour = (i) => COLOURS[i % COLOURS.length];

/** Find a typed promo code among the live offers. */
export const findOffer = (offers, code) => {
  const k = String(code || '').trim().toUpperCase();
  return k ? offers.find((o) => String(o.discountCode || '').toUpperCase() === k) || null : null;
};
