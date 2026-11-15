import React, { useState } from 'react';
import { Search, ShoppingBag, Truck, Plus, Minus, Crown, Check, Clock, Tag, Package, ChevronDown, ChevronRight, X, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { themeOf } from '../booking/ServicesStep';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const FREE_AT = 30;
const nameOf = (s) => s?.name || s?.title || 'Service';
const turnaround = (s) => { const k = themeOf(nameOf(s)).k; return k === 'duvet' || k === 'household' ? '48h turnaround' : '24h turnaround'; };
const fromPrice = (s) => { const v = (s?.items || []).map((x) => num(x.price)).filter(Boolean); return v.length ? Math.min(...v) : 0; };

const FAQ = [
  ['Are there any hidden fees?', 'No. You see the full price before you book. The only extra is a £4.50 collection & delivery fee on orders under £30 — it’s free above that, and always free for DrycleanPlus+ members.'],
  ['When do I pay?', 'You pay on delivery, by card or cash, once your clean items are back with you. Nothing is charged when you book.'],
  ['What if my item isn’t listed?', 'Add what you can, or just send it in a bag. Unlisted items are priced at our facility and confirmed with you by SMS before we clean anything.'],
];

/* Prices & services — used on the public site and inside the customer portal */
export default function PricesPage() {
  const { servicesList = [], isDataLoading, cartItems, addToCart, removeFromCart, totalItemCount, subtotal, grandTotal, isPlusMember, openBookingWizard, setIsCartOpen } = useCart();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState('');
  const [faq, setFaq] = useState(-1);
  const svc = servicesList[Math.min(tab, Math.max(0, servicesList.length - 1))];
  const term = q.trim().toLowerCase();
  const qtyOf = (id) => cartItems.find((i) => i.id === id)?.quantity || 0;
  const left = Math.max(0, FREE_AT - subtotal);

  // one group when browsing a service; grouped by service when searching
  const groups = term
    ? servicesList.map((s) => ({ s, items: (s.items || []).filter((i) => i.name?.toLowerCase().includes(term)) })).filter((g) => g.items.length)
    : svc ? [{ s: svc, items: svc.items || [] }] : [];
  const hits = groups.reduce((n, g) => n + g.items.length, 0);
  const pick = (i) => { setTab(i); setQ(''); };

  // plain render helper (not a component) so buttons keep focus between renders
  const row = (s, i) => {
    const id = `${s?.id || nameOf(s)}-${i.name}`, n = qtyOf(id);
    const item = { id, name: i.name, price: num(i.price), category: nameOf(s) };
    const meta = [i.unit && `per ${i.unit}`, i.turnaround, i.description].filter(Boolean).join(' · ');
    return (
      <div className={`pr-row ${n ? 'in' : ''}`} key={i.name}>
        <div className="nm"><b>{i.name}{i.popular && <em>Popular</em>}</b>{meta && <small>{meta}</small>}</div>
        <span className="pr-price">£{num(i.price).toFixed(2)}</span>
        {n ? (
          <span className="pr-qty">
            <button type="button" aria-label={`Remove one ${i.name}`} onClick={() => removeFromCart(id)}><Minus size={15} strokeWidth={2.6} /></button>
            <b>{n}</b>
            <button type="button" aria-label={`Add one ${i.name}`} onClick={() => addToCart(item)}><Plus size={15} strokeWidth={2.6} /></button>
          </span>
        ) : <button type="button" className="pr-add" aria-label={`Add ${i.name}`} onClick={() => addToCart(item)}><Plus size={18} strokeWidth={2.6} /></button>}
      </div>
    );
  };

  return (
    <div className={`pr ${totalItemCount ? 'has-bar' : ''}`}>
      {/* ===== hero ===== */}
      <section className="pr-hero">
        <div className="pr-c">
          <span className="pr-kicker"><Tag size={14} />Transparent pricing</span>
          <h1>Prices & services</h1>
          <p>Clear prices up front. Add items to see your total — you only pay when your clean clothes are back with you.</p>
          <label className="pr-search">
            <Search size={19} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search any item — shirt, duvet, curtains…" aria-label="Search items" />
            {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search"><X size={17} /></button>}
          </label>
          <div className="pr-ticks"><span><Check size={15} strokeWidth={3} />Free delivery over £30</span><span><Check size={15} strokeWidth={3} />24h turnaround</span><span><Check size={15} strokeWidth={3} />Pay on delivery</span></div>
        </div>
      </section>

      {/* ===== services + price list ===== */}
      <div className="pr-c pr-body">
        <aside className="pr-side" aria-label="Services">
          <div className="pr-side-lbl">Services</div>
          <div className="pr-tabs" role="tablist">
            {servicesList.map((s, i) => { const t = themeOf(nameOf(s)), from = fromPrice(s), on = !term && i === tab; return (
              <button key={s.id || i} role="tab" aria-selected={on} className={`pr-tab ${on ? 'on' : ''}`} onClick={() => pick(i)}>
                <span className="ic" style={{ background: t.bg }}><img src={t.icon} alt="" loading="lazy" /></span>
                <span className="tx"><b>{nameOf(s)}</b><small>{from ? `from £${from.toFixed(2)}` : 'See prices'}</small></span>
                <ChevronRight size={17} className="ch" />
              </button>); })}
            {!servicesList.length && [0, 1, 2, 3].map((i) => <div key={i} className="pr-skel" />)}
          </div>
        </aside>

        <main className="pr-main">
          {!term && svc && (
            <div className="pr-head" style={{ background: themeOf(nameOf(svc)).bg, '--acc': themeOf(nameOf(svc)).accent }}>
              <div className="pr-head-tx">
                <span className="pr-head-k">Our service</span>
                <h2>{nameOf(svc)}</h2>
                {svc.description && <p>{svc.description}</p>}
                <div className="pr-chips">
                  <span><Clock size={14} />{turnaround(svc)}</span>
                  <span><Package size={14} />{(svc.items || []).length} items</span>
                  {fromPrice(svc) > 0 && <span><Tag size={14} />from £{fromPrice(svc).toFixed(2)}</span>}
                </div>
              </div>
              <div className="pr-head-art" aria-hidden="true"><i /><img src={themeOf(nameOf(svc)).icon} alt="" /></div>
            </div>)}
          {term && <p className="pr-results">{hits} result{hits === 1 ? '' : 's'} for “{q.trim()}”</p>}

          {groups.map(({ s, items }) => (
            <div className="pr-group" key={s.id || nameOf(s)}>
              {term && <div className="pr-group-h">{nameOf(s)}</div>}
              <div className="pr-list">{items.map((i) => row(s, i))}</div>
            </div>))}

          {!hits && <div className="pr-empty">{isDataLoading ? 'Loading live prices…' : term ? <>No items match “{q.trim()}”. Try another word, or <button onClick={() => openBookingWizard()}>send it in a bag</button> and we’ll price it for you.</> : 'No items in this service yet.'}</div>}
        </main>
      </div>

      {/* ===== how pricing works ===== */}
      <section className="pr-info">
        <div className="pr-c">
          <h2 className="pr-h2">How our pricing works</h2>
          <div className="pr-cards">
            {[[Tag, 'Fixed price per item', 'Dry cleaning, ironing and household items each have a set price — no weighing, no surprises.'],
              [Package, 'Bag services', 'Wash & fold is priced per bag. Send more and extra weight is charged at the same rate.'],
              [Truck, 'Free delivery over £30', 'Orders under £30 have a £4.50 collection & delivery fee. DrycleanPlus+ members never pay it.']].map(([I, h, d]) => (
              <div className="pr-card" key={h}><i><I size={22} /></i><b>{h}</b><p>{d}</p></div>))}
          </div>

          <div className="pr-bag">
            <span className="ic"><Sparkles size={24} /></span>
            <div><b>Not sure what to pick? Just send a bag.</b><p>We count, check and price everything at our facility, then text you the total before we clean.</p></div>
            <button onClick={() => openBookingWizard()}>Schedule pickup</button>
          </div>

          <div className="pr-faq">
            {FAQ.map(([qq, a], i) => (
              <div key={qq} className={`pr-q ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}><span>{qq}</span><ChevronDown size={19} /></button>
                {faq === i && <p>{a}</p>}
              </div>))}
          </div>
        </div>
      </section>

      {/* ===== basket bar ===== */}
      {totalItemCount > 0 && (() => {
        const pct = isPlusMember ? 100 : Math.min(100, (subtotal / FREE_AT) * 100);
        const free = isPlusMember || left <= 0;
        return (
          <div className="pr-bar"><div className="pr-bar-card">
            <div className="pr-bar-top">
              <button type="button" className="pr-bar-bag" onClick={() => setIsCartOpen?.(true)} aria-label={`View basket, ${totalItemCount} items`}>
                <ShoppingBag size={20} /><em>{totalItemCount}</em>
              </button>
              <div className="pr-bar-t">
                <small>Estimated total</small>
                <b>£{grandTotal.toFixed(2)}</b>
              </div>
              <button type="button" className="pr-bar-go" onClick={() => openBookingWizard()}>Continue<ChevronRight size={18} strokeWidth={2.6} /></button>
            </div>
            <div className={`pr-bar-free ${free ? 'ok' : ''}`}>
              <span className="pr-bar-tx">
                {isPlusMember ? <><Crown size={14} />DrycleanPlus+ — free delivery</>
                  : free ? <><Check size={14} strokeWidth={3} />Free delivery unlocked</>
                  : <><Truck size={14} />Add <b>£{left.toFixed(2)}</b> for free delivery</>}
              </span>
              <span className="pr-bar-track" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
            </div>
          </div></div>);
      })()}
    </div>
  );
}
