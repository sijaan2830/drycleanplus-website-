import React, { useState } from 'react';
import { Search, ShoppingBag, Truck, Plus, Minus, Crown } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const THEME = {
  dryclean: ['linear-gradient(135deg,#FFA3A8,#FF7B86)', '#FFF1F2', '/icons/dry cleaning.png', 'price_dryclean'],
  duvet: ['linear-gradient(135deg,#FFE58C,#FFCB4F)', '#FEF9C3', '/icons/Duvets & Bedding.png', 'price_duvet'],
  household: ['linear-gradient(135deg,#C9F78E,#A6EB60)', '#ECFDF5', '/icons/Household Items.png', 'price_household'],
  laundry: ['linear-gradient(135deg,#A9E3FF,#7BCBFB)', '#EFF6FF', '/icons/Laundry & Ironing.png', 'price_laundry'],
  wash: ['linear-gradient(135deg,#DCD0FF,#B9A8FF)', '#F3E8FF', '/images/app_assets/price_wash.png', 'price_wash'],
};
const theme = (n = '') => { n = n.toLowerCase(); const k = n.includes('duvet') ? 'duvet' : n.includes('household') ? 'household' : n.includes('laundry') || n.includes('iron') ? 'laundry' : n.includes('wash') ? 'wash' : 'dryclean'; const t = THEME[k]; return { g: t[0], soft: t[1], icon: t[2], art: `/images/app_assets/${t[3]}.png` }; };
const FREE_AT = 30;

export default function PricesPage() {
  const { servicesList = [], isDataLoading, cartItems, addToCart, removeFromCart, totalItemCount, subtotal, grandTotal, isPlusMember, openBookingWizard } = useCart();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState('');
  const svc = servicesList[Math.min(tab, servicesList.length - 1)];
  const th = theme(svc?.name || svc?.title);
  const qtyOf = (id) => cartItems.find((i) => i.id === id)?.quantity || 0;
  const term = q.trim().toLowerCase();
  const rows = term
    ? servicesList.flatMap((s) => (s.items || []).filter((i) => i.name?.toLowerCase().includes(term)).map((i) => ({ s, i })))
    : (svc?.items || []).map((i) => ({ s: svc, i }));
  const left = Math.max(0, FREE_AT - subtotal);

  return (
    <div className="dc-page"><div className="dc-wrap" style={{ maxWidth: 980, paddingBottom: '8rem' }}>
      <div className="dc-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.85rem' }}>
          <div>
            <h1 className="dc-h1">Prices & services</h1>
            <p style={{ opacity: .88, margin: 0 }}>Clear, upfront pricing. Tap + to build your order.</p>
          </div>
          <button
            type="button"
            className="dc-btn"
            style={{
              background: '#FDE047',
              color: '#0B1F5B',
              fontWeight: 800,
              padding: '.65rem 1.15rem',
              fontSize: '.85rem',
              boxShadow: '0 8px 18px -6px rgba(0,0,0,.35)',
              alignSelf: 'center'
            }}
            onClick={() => openBookingWizard()}
          >
            <Plus size={16} strokeWidth={2.5} /> Need a collection?
          </button>
        </div>
        <label className="dc-search"><Search size={18} /><input placeholder="Search any item — shirt, duvet, curtains…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </div>

      {!term && <div className="dc-cats">
        {servicesList.map((s, i) => { const t = theme(s.name || s.title); const min = Math.min(...(s.items || []).map((x) => num(x.price)).filter(Boolean)); return (
          <button key={s.id || i} className={`dc-cat ${i === tab ? 'on' : ''}`} onClick={() => setTab(i)}>
            <span className="ic" style={{ background: t.g }}><img alt="" src={t.icon} /></span>
            <b>{s.name || s.title}</b><small>{isFinite(min) ? `From £${min.toFixed(2)}` : 'View prices'}</small></button>); })}
        {!servicesList.length && [0, 1, 2, 3].map((i) => <div key={i} className="dc-skel" style={{ flex: '0 0 150px', height: 116 }} />)}
      </div>}

      {!term && svc && <div className="dc-banner" style={{ background: th.g }}>
        <div><h2 style={{ font: '900 1.5rem Outfit', margin: 0 }}>{svc.name || svc.title}</h2>
          <p style={{ margin: '.3rem 0 .6rem', fontSize: '.9rem', opacity: .85, maxWidth: 420 }}>{svc.description}</p>
          <span className="dc-pill" style={{ background: 'rgba(255,255,255,.65)', color: '#0B1F5B' }}>{(svc.items || []).length} items</span></div>
        <img loading="lazy" alt="" src={th.art} /></div>}
      {term && <p className="dc-mut" style={{ margin: '1rem 0 .6rem' }}>{rows.length} result{rows.length === 1 ? '' : 's'} for “{q}”</p>}

      <div className="dc-items">
        {rows.map(({ s, i }) => {
          const svcId = s?.id || s?.name || 'svc';
          const id = `${svcId}-${i.name}`;
          const n = qtyOf(id);
          const t = theme(s?.name || s?.title);
          const item = { id, name: i.name, price: num(i.price), category: s?.name || s?.title };
          return (
            <div
              className={`dc-item ${n > 0 ? 'in' : ''}`}
              key={id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                width: '100%',
                maxWidth: '100%',
                minWidth: 0,
                boxSizing: 'border-box'
              }}
            >
              <span className="ic" style={{ background: t.soft, flexShrink: 0 }}><img alt="" loading="lazy" src={t.icon} /></span>
              <div className="nm" style={{ flex: '1 1 auto', minWidth: 0, overflow: 'hidden' }}>
                <b style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{i.name}</b>
                <span className="pr" style={{ display: 'block' }}>£{num(i.price).toFixed(2)}</span>
              </div>
              {n > 0 ? (
                <span
                  className="dc-qty"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '6px',
                    backgroundColor: '#EEF4FF',
                    border: '1px solid #D6E4FF',
                    borderRadius: '999px',
                    padding: '3px 6px',
                    flexShrink: 0
                  }}
                >
                  <button
                    type="button"
                    aria-label="Remove one"
                    onClick={() => removeFromCart(id)}
                    style={{
                      width: '28px',
                      height: '28px',
                      minWidth: '28px',
                      minHeight: '28px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: '#ffffff',
                      color: '#1C61E4',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      padding: 0,
                      boxShadow: '0 2px 5px rgba(11,31,91,.15)'
                    }}
                  >
                    <Minus size={15} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                  </button>
                  <b style={{ minWidth: '20px', textAlign: 'center', fontWeight: 900, fontSize: '0.92rem', color: '#0B1F5B', display: 'inline-block' }}>
                    {n}
                  </b>
                  <button
                    type="button"
                    aria-label="Add one"
                    onClick={() => addToCart(item)}
                    style={{
                      width: '28px',
                      height: '28px',
                      minWidth: '28px',
                      minHeight: '28px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: '#ffffff',
                      color: '#1C61E4',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      padding: 0,
                      boxShadow: '0 2px 5px rgba(11,31,91,.15)'
                    }}
                  >
                    <Plus size={15} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  className="dc-add"
                  aria-label={`Add ${i.name}`}
                  onClick={() => addToCart(item)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    borderRadius: '13px',
                    backgroundColor: '#1C61E4',
                    color: '#ffffff',
                    border: 'none',
                    cursor: 'pointer',
                    flexShrink: 0,
                    padding: 0,
                    boxShadow: '0 6px 14px -4px rgba(28,97,228,.6)'
                  }}
                >
                  <Plus size={19} strokeWidth={2.6} color="#ffffff" style={{ stroke: '#ffffff', display: 'block' }} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      {!rows.length && <div className="dc-card dc-mut" style={{ textAlign: 'center' }}>{isDataLoading ? 'Loading live prices…' : 'No items found.'}</div>}

      {totalItemCount > 0 && <div className="dc-cartbar"><div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '.8rem' }}>
          <b><ShoppingBag size={17} style={{ verticalAlign: -3 }} /> {totalItemCount} item{totalItemCount > 1 ? 's' : ''} · £{grandTotal.toFixed(2)}</b>
          <button className="dc-btn" style={{ background: '#FDE047', color: '#0B1F5B', boxShadow: 'none' }} onClick={() => openBookingWizard()}>Continue</button></div>
        <div className="dc-prog"><i style={{ width: `${isPlusMember ? 100 : Math.min(100, (subtotal / FREE_AT) * 100)}%` }} /></div>
        <small style={{ opacity: .85, display: 'flex', alignItems: 'center', gap: '.3rem', marginTop: '.35rem' }}>
          {isPlusMember ? <><Crown size={13} /> VIP: free delivery</> : left > 0 ? <><Truck size={13} /> Add £{left.toFixed(2)} more for free delivery</> : <><Truck size={13} /> You’ve unlocked free delivery</>}</small>
      </div></div>}
    </div></div>
  );
}
