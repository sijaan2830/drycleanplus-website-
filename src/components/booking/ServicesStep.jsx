import React, { useState } from 'react';
import { Plus, Minus, Clock, Package, Check } from 'lucide-react';
import { Sheet, NextBar } from './ui';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const THEME = {
  dryclean: ['linear-gradient(135deg,#FFE4E6,#FECDD3)', '/icons/dry cleaning.png', 'Suits, dresses and delicate fabrics.'],
  duvet: ['linear-gradient(135deg,#FEF3C7,#FDE68A)', '/icons/Duvets & Bedding.png', 'Duvets, pillows and bulky bedding.'],
  household: ['linear-gradient(135deg,#DCFCE7,#BBF7D0)', '/icons/Household Items.png', 'Curtains, cushions, rugs and more.'],
  laundry: ['linear-gradient(135deg,#DBEAFE,#BFDBFE)', '/icons/Laundry & Ironing.png', 'Everyday laundry, washed and pressed.'],
  wash: ['linear-gradient(135deg,#EDE9FE,#DDD6FE)', '/icons/Laundry & Ironing.png', 'Everyday laundry, bedsheets and towels.'],
};
const ACCENT = { dryclean: '#BE123C', duvet: '#B45309', household: '#047857', laundry: '#1D4ED8', wash: '#6D28D9' };
export const themeOf = (n = '') => { n = n.toLowerCase(); const k = n.includes('duvet') || n.includes('bed') ? 'duvet' : n.includes('household') || n.includes('home') ? 'household' : n.includes('iron') || n.includes('laundry') ? 'laundry' : n.includes('wash') || n.includes('fold') ? 'wash' : 'dryclean'; return { k, bg: THEME[k][0], icon: THEME[k][1], desc: THEME[k][2], accent: ACCENT[k] }; };
const slow = (k) => k === 'duvet' || k === 'household';

export default function ServicesStep({ services, cartItems, addToCart, removeFromCart, bag, setBag, onNext, onPrices }) {
  const [openId, setOpenId] = useState(null);
  const svc = services.find((s) => s.id === openId);
  const nameOf = (s) => s.name || s.title || 'Service';
  const inSvc = (s) => cartItems.filter((i) => i.category === nameOf(s));
  const qtyOf = (id) => cartItems.find((i) => i.id === id)?.quantity || 0;
  const minPrice = (s) => { const v = (s.items || []).map((x) => num(x.price)).filter(Boolean); return v.length ? Math.min(...v) : 0; };
  const count = cartItems.reduce((n, i) => n + i.quantity, 0);
  const th = svc ? themeOf(nameOf(svc)) : null;
  const svcTotal = svc ? inSvc(svc).reduce((t, i) => t + i.quantity * Number(i.price), 0) : 0;

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 3 · Services</span>
      <h1>What shall we clean?</h1>
      <p className="lead">Tap a service to add items — you’ll see the exact price before you book. Full <button onClick={onPrices}>price list</button>.</p>

      <div className="bk-svcs">
        {services.map((s) => { const t = themeOf(nameOf(s)), sel = inSvc(s), n = sel.reduce((a, i) => a + i.quantity, 0), tot = sel.reduce((a, i) => a + i.quantity * Number(i.price), 0), from = minPrice(s); return (
          <button key={s.id} className={`bk-svc ${n ? 'on' : ''}`} onClick={() => setOpenId(s.id)}>
            <span className="tile" style={{ background: t.bg }}>
              <img alt="" src={t.icon} />
              {slow(t.k) && <span className="bk-badge"><Clock size={12} /> 48H</span>}
              <i className={`bk-radio ${n ? 'on' : ''}`}>{n > 0 && <Check size={13} strokeWidth={3} />}</i>
            </span>
            <span className="tx"><b>{nameOf(s)}</b><p>{s.description || t.desc}</p>
              {n > 0 ? <span className="sum"><Check size={13} strokeWidth={3} /> {n} item{n > 1 ? 's' : ''} · £{tot.toFixed(2)}</span> : <span className="from">{from ? `From £${from.toFixed(2)}` : 'View items'}</span>}</span>
          </button>); })}
        {!services.length && [0, 1, 2, 3].map((i) => <div key={i} className="dc-skel" style={{ height: 230, borderRadius: 22 }} />)}
      </div>

      <button className={`bk-bag ${bag ? 'on' : ''}`} onClick={() => setBag(!bag)}>
        <span className="ic"><Package size={26} /></span>
        <span style={{ flex: 1 }}><b>Not sure? Just send a bag</b><p>We count, photograph and price everything at the facility. You approve by SMS before we clean.</p></span>
        <i className={`bk-radio ${bag ? 'on' : ''}`}>{bag && <Check size={13} strokeWidth={3} />}</i>
      </button>

      <NextBar onClick={onNext} disabled={!count && !bag} hint={count ? `${count} item${count > 1 ? 's' : ''} selected` : bag ? 'Bag will be priced on arrival' : 'Select at least one service to continue'} />

      <Sheet open={!!svc} title={svc ? nameOf(svc) : ''} info={<span className="bk-i">i</span>} onClose={() => setOpenId(null)}
        footer={<button className="bk-cta" onClick={() => setOpenId(null)}>{svcTotal ? `DONE · £${svcTotal.toFixed(2)}` : 'DONE'}</button>}>
        {svc && <>
          <div className="bk-items">
            {(svc.items || []).map((it) => { const id = `${svc.id}-${it.name}`, n = qtyOf(id), item = { id, name: it.name, price: num(it.price), category: nameOf(svc) }; return (
              <div key={id} className={`bk-item ${n ? 'in' : ''}`}>
                <div className="nm"><b>{it.name}</b>{it.description ? <small>{it.description}</small> : it.unit ? <small>per {it.unit}</small> : null}</div>
                <span className="pr">£{num(it.price).toFixed(2)}</span>
                {n ? <span className="bk-qty"><button aria-label="Remove one" onClick={() => removeFromCart(id)}><Minus size={15} /></button><b>{n}</b><button aria-label="Add one" onClick={() => addToCart(item)}><Plus size={15} /></button></span>
                  : <button className="bk-add" aria-label={`Add ${it.name}`} onClick={() => addToCart(item)}><Plus size={18} /></button>}
              </div>); })}
            {!(svc.items || []).length && <p className="dc-mut">No items in this service yet.</p>}
          </div>
          {th.k === 'wash' && <div className="bk-info"><div className="tx"><b>What if I have more?</b><p>Send as much as you need — anything over the bag size is charged at the same rate per kilo. No surprises.</p></div><div className="art"><img alt="" src="/images/app_assets/price_wash.png" /></div></div>}
          {th.k === 'dryclean' && <div className="bk-info"><div className="tx"><b>Can’t find an item?</b><p>Add what you can — anything unlisted is priced on arrival and confirmed with you by SMS before cleaning.</p></div><div className="art"><img alt="" src="/images/app_assets/price_dryclean.png" /></div></div>}
        </>}
      </Sheet>
    </div>
  );
}
