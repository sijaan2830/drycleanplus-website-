import React, { useState } from 'react';
import { Clock, Check, MessageSquarePlus, Pencil, Info, Ticket, X, Scale } from 'lucide-react';
import { Sheet, NextBar } from './ui';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const THEME = {
  dryclean: ['linear-gradient(135deg,#FFE4E6,#FECDD3)', '/icons/dry cleaning.png', 'Suits, dresses and delicate fabrics.'],
  duvet: ['linear-gradient(135deg,#FEF3C7,#FDE68A)', '/icons/Duvets & Bedding.png', 'Duvets, pillows and bulky bedding.'],
  household: ['linear-gradient(135deg,#DCFCE7,#BBF7D0)', '/icons/Household Items.png', 'Curtains, cushions, rugs and more.'],
  laundry: ['linear-gradient(135deg,#DBEAFE,#BFDBFE)', '/icons/Laundry & Ironing.png', 'Everyday laundry, washed and pressed.'],
  special: ['linear-gradient(135deg,#FDECD4,#F5D3A8)', '/icons/Special Items.png', 'Leather and suede, deep cleaned and polished.'],
  wash: ['linear-gradient(135deg,#EDE9FE,#DDD6FE)', '/icons/Laundry & Ironing.png', 'Everyday laundry, bedsheets and towels.'],
};
const ACCENT = { special: '#92400E', dryclean: '#BE123C', duvet: '#B45309', household: '#047857', laundry: '#1D4ED8', wash: '#6D28D9' };
// Card colours shared with the admin console and the customer app (light, strong).
// The admin saves a picked one on the section as `cardColors: ['#FFA3A8', '#FF7B86']`.
export const CARD_PALETTE = [
  ['#FFA3A8', '#FF7B86'], ['#FFE58C', '#FFCB4F'], ['#A9E3FF', '#7BCBFB'], ['#C9F78E', '#A6EB60'], ['#DCD0FF', '#B9A8FF'],
  ['#FFD9A8', '#F5B66B'], ['#A8F0D5', '#5EDBB0'], ['#FFC4AD', '#FF9E7A'], ['#AFC8FF', '#6C9BFF'], ['#F5C2FA', '#E58BF0'],
];
const isHex = (v) => /^#?[0-9a-f]{6}$/i.test(String(v || '').trim());
const mix = (hex, to, t) => { const h = hex.replace('#', ''), a = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), b = [1, 3, 5].map((i) => parseInt(to.slice(i, i + 2), 16)); return `#${a.map((x, i) => Math.round(x + (b[i] - x) * t).toString(16).padStart(2, '0')).join('')}`; };
// Same automatic rule as the app and admin: a new section name always gets the same colour everywhere.
export const autoCardColors = (name = '') => {
  let h = 0; for (const c of name.toLowerCase().trim()) h = (h * 31 + c.charCodeAt(0)) & 0x7fffffff;
  return CARD_PALETTE[h % CARD_PALETTE.length];
};
// same name rules as the app (widgets/service_price_card.dart) so both pick the same look
const known = (n) => n.includes('special') || n.includes('leather') || n.includes('suede') ? 'special' : n.includes('dry clean') ? 'dryclean' : n.includes('duvet') || n.includes('bedding') ? 'duvet' : n.includes('laundry') || n.includes('ironing') ? 'laundry' : n.includes('household') ? 'household' : n.includes('wash') ? 'wash' : '';
const tint = ([light, strong]) => ({ bg: `linear-gradient(135deg,${mix(light, '#FFFFFF', 0.55)},${light})`, accent: mix(strong, '#000000', 0.45) });
/* Look of a service card. `svc` is the service (or the list to find it in): a colour picked
   in the admin wins, then our own sections' look, then an automatic palette colour. */
export const themeOf = (name = '', svc = null) => {
  const s = Array.isArray(svc) ? svc.find((x) => (x.name || x.title) === name) : svc;
  const n = name.toLowerCase(), k = known(n), base = THEME[k || 'dryclean'];
  const picked = Array.isArray(s?.cardColors) && s.cardColors.length > 1 && s.cardColors.every(isHex) ? s.cardColors.map((c) => (c.startsWith('#') ? c : `#${c}`)) : null;
  const look = picked ? tint(picked) : k ? { bg: base[0], accent: ACCENT[k] } : tint(autoCardColors(name));
  return { k: k || 'custom', icon: base[1], desc: k ? base[2] : 'Collected, cleaned and returned with care.', ...look };
};
const slow = (k) => k === 'duvet' || k === 'household';
export const nameOf = (s) => s.name || s.title || 'Service';

/* Step 3 — pick the services you need (same as the customer app). No item counting:
   everything goes in one bag, our facility counts and prices it. */
export default function ServicesStep({ services, picked, setPicked, requests, setRequests, pack, onRemovePack, onNext }) {
  const [pricesOf, setPricesOf] = useState(null); // service shown in the price sheet
  const [reqOf, setReqOf] = useState(null); // service whose special request is being edited
  const [draft, setDraft] = useState('');
  const toggle = (n) => setPicked(picked.includes(n) ? picked.filter((x) => x !== n) : [...picked, n]);
  const openReq = (n) => { setDraft(requests[n] || ''); setReqOf(n); };
  const saveReq = (text) => { const r = { ...requests }; if (text.trim()) r[reqOf] = text.trim(); else delete r[reqOf]; setRequests(r); setReqOf(null); };
  const svc = services.find((s) => nameOf(s) === pricesOf);
  const th = svc ? themeOf(nameOf(svc), svc) : null;

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 3 · Services</span>
      <h1>What can we clean for you?</h1>
      <p className="lead">{pack ? 'Your prepaid pack is added. Add any other services you need in the same bag.' : 'Pick one or more. Just pack everything in a bag — we count, check and price it at our facility.'}</p>

      {pack && <div className="bk-pack"><span className="ic"><Ticket size={22} /></span>
        <span style={{ flex: 1 }}><b>{pack.name}</b><small>{pack.count} {pack.label} · prepaid pack</small></span>
        <b className="amt">£{pack.price.toFixed(2)}</b>
        <button type="button" aria-label="Remove pack" onClick={onRemovePack}><X size={17} /></button></div>}

      <div className="bk-svcs">
        {services.map((s) => { const n = nameOf(s), t = themeOf(n, s), on = picked.includes(n), req = requests[n]; return (
          <div key={s.id || n} role="button" tabIndex={0} aria-pressed={on} className={`bk-svc ${on ? 'on' : ''}`} onClick={() => toggle(n)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(n))}>
            <span className="tile" style={{ background: t.bg }}>
              <img alt="" src={s.imageUrl || t.icon} />
              {slow(t.k) && <span className="bk-badge"><Clock size={12} /> 48H</span>}
              <i className={`bk-radio ${on ? 'on' : ''}`}>{on && <Check size={13} strokeWidth={3} />}</i>
            </span>
            <span className="tx"><b>{n}</b><p>{on ? <span className="added">Service added</span> : (s.description || t.desc)}</p>
              <button type="button" className="bk-svc-link" onClick={(e) => { e.stopPropagation(); setPricesOf(n); }}>Prices &amp; more</button>
              {on && <button type="button" className={`bk-req ${req ? 'has' : ''}`} onClick={(e) => { e.stopPropagation(); openReq(n); }}>
                {req ? <><span>“{req}”</span><Pencil size={14} /></> : <><MessageSquarePlus size={16} />Add special request</>}
              </button>}
            </span>
          </div>); })}
        {!services.length && [0, 1, 2, 3].map((i) => <div key={i} className="dc-skel" style={{ height: 230, borderRadius: 22 }} />)}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#F0FDF4', border: '1.5px solid #86EFAC', borderRadius: '14px', padding: '12px 16px', margin: '14px 0 10px', color: '#166534', fontWeight: '700', fontSize: '0.88rem' }}>
        <Scale size={20} color="#16A34A" style={{ flex: 'none' }} />
        <span>Weighed right at your doorstep for fair, exact pricing.</span>
      </div>

      <div className="bk-note"><Info size={20} /><p>Not sure which to pick? Choose the closest — our team sorts everything at the facility, and you see the final price before you pay.</p></div>

      <NextBar onClick={onNext} disabled={!picked.length && !pack} hint={picked.length ? `${picked.length} service${picked.length > 1 ? 's' : ''} · priced at our facility` : pack ? `${pack.name} · £${pack.price.toFixed(2)}` : 'Select at least one service to continue'} />

      {/* price list for one service (read only, like the app) */}
      <Sheet open={!!svc} title={pricesOf || ''} onClose={() => setPricesOf(null)}
        footer={svc && <button className="bk-cta" onClick={() => { toggle(pricesOf); setPricesOf(null); }}>{picked.includes(pricesOf) ? 'REMOVE THIS SERVICE' : 'SELECT THIS SERVICE'}</button>}>
        {svc && <>
          <p className="dc-mut" style={{ margin: '0 0 .8rem', fontSize: '.88rem' }}>Guide prices — your bag is counted at the facility and you only pay for what’s inside.</p>
          <div className="bk-items">
            {(svc.items || []).map((it) => (
              <div key={it.name} className="bk-item">
                <div className="nm"><b>{it.name}</b>{it.description ? <small>{it.description}</small> : it.unit ? <small>per {it.unit}</small> : null}</div>
                <span className="bk-pr">£{num(it.price).toFixed(2)}</span>
              </div>))}
            {!(svc.items || []).length && <p className="dc-mut">Prices for this service are confirmed at the facility.</p>}
          </div>
          {th.k === 'wash' && <div className="bk-info"><div className="tx"><b>What if I have more?</b><p>Send as much as you need — anything over the bag size is charged at the same rate per kilo. No surprises.</p></div><div className="art"><img alt="" src="/images/app_assets/price_wash.png" /></div></div>}
          {th.k === 'dryclean' && <div className="bk-info"><div className="tx"><b>Can’t find an item?</b><p>Pack it anyway — anything unlisted is priced at the facility and shown to you before you pay.</p></div><div className="art"><img alt="" src="/images/app_assets/price_dryclean.png" /></div></div>}
        </>}
      </Sheet>

      {/* special cleaning request for one service */}
      <Sheet open={!!reqOf} title="Add special request" onClose={() => setReqOf(null)}
        footer={<button className="bk-cta" disabled={!draft.trim() && !requests[reqOf]} onClick={() => saveReq(draft)}>{draft.trim() ? 'ADD' : 'REMOVE REQUEST'}</button>}>
        <p className="dc-mut" style={{ margin: '0 0 .5rem', fontWeight: 700, fontSize: '.84rem' }}>{reqOf}</p>
        <textarea className="bk-req-in" autoFocus maxLength={300} rows={5} value={draft} onChange={(e) => setDraft(e.target.value)}
          placeholder="Any special cleaning instructions — e.g. “No starch on shirts”, “Stain on the left sleeve”." />
        <small className="dc-mut" style={{ display: 'block', textAlign: 'right', fontSize: '.75rem' }}>{draft.length}/300</small>
      </Sheet>
    </div>
  );
}
