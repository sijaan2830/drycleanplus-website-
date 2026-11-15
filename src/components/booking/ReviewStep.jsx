import React, { useState } from 'react';
import { CreditCard, Banknote, Crown, Check, AlertCircle } from 'lucide-react';
import { Radio, NextBar } from './ui';
import { themeOf } from './ServicesStep';
import { DAYS, handoffLabel, REPEAT } from './SlotsStep';
import { fmtAddr } from './AddressStep';

export const TIPS = [0, 2, 3, 5];
export const PROMOS = { DRYCLEAN10: { pct: 10, min: 20, label: '10% off' } };

export default function ReviewStep({ cartItems, bag, address, contact, t, money, promo, setPromo, tip, setTip, vipAsk, setVipAsk, isPlusMember, pay, setPay, goto, onConfirm, busy, err }) {
  const [promoOpen, setPromoOpen] = useState(!!promo.code), [code, setCode] = useState(promo.code || ''), [promoErr, setPromoErr] = useState('');
  const groups = Object.values(cartItems.reduce((g, i) => { (g[i.category] ||= { name: i.category, items: [], total: 0 }); g[i.category].items.push(i); g[i.category].total += i.quantity * Number(i.price); return g; }, {}));
  const apply = () => {
    const k = code.trim().toUpperCase(), p = PROMOS[k];
    if (!p) return setPromoErr('That code isn’t valid.');
    if (money.subtotal < p.min) return setPromoErr(`Spend £${p.min} or more to use ${k}.`);
    setPromo({ code: k, pct: p.pct }); setPromoErr('');
  };
  const priced = !(bag && !cartItems.length);

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 5 · Review</span>
      <h1>Review and confirm</h1>
      <p className="lead">{priced ? 'You pay when your clean items are back with you. ' : 'Your bag is counted and priced at the facility — you approve by SMS first. '}<button type="button" onClick={() => goto(2)}>Learn more</button></p>

      <div className="bk-total"><b>{priced ? 'Estimated total' : 'Total'}</b><span>{priced ? `~£${money.total.toFixed(2)}` : 'Priced on arrival'}</span></div>
      {groups.map((g) => <div className="bk-line" key={g.name}><span>{g.name}</span><b>£{g.total.toFixed(2)}</b></div>)}
      {bag && <div className="bk-line"><span>Collection bag</span><b>Priced on arrival</b></div>}
      {money.vip > 0 && <div className="bk-line"><span>VIP Plus+ discount</span><b style={{ color: '#059669' }}>−£{money.vip.toFixed(2)}</b></div>}
      {money.promo > 0 && <div className="bk-line"><span>Promo {promo.code}</span><b style={{ color: '#059669' }}>−£{money.promo.toFixed(2)}</b></div>}
      <div className="bk-line"><span>Collection & Delivery</span>{money.delivery ? <b>£{money.delivery.toFixed(2)}</b> : <span className="bk-free">FREE</span>}</div>
      {tip > 0 && <div className="bk-line"><span>Driver tip</span><b>£{tip.toFixed(2)}</b></div>}
      {!isPlusMember && money.delivery > 0 && <p className="dc-mut" style={{ fontSize: '.82rem', margin: '.3rem 0 0' }}>Add £{(30 - money.subtotal).toFixed(2)} more for free collection & delivery.</p>}

      <div className="bk-card" style={{ marginTop: '1.2rem' }}>
        <div className="bk-promo"><span>Promo code</span>{promo.code ? <span className="bk-free" style={{ fontSize: '.84rem' }}>{promo.code} applied</span> : <button className="bk-edit" onClick={() => setPromoOpen(!promoOpen)}>Enter</button>}</div>
        {promoOpen && !promo.code && <><div className="bk-promo-in"><input value={code} onChange={(e) => { setCode(e.target.value); setPromoErr(''); }} placeholder="DRYCLEAN10" onKeyDown={(e) => e.key === 'Enter' && apply()} /><button className="bk-edit solid" onClick={apply}>Apply</button></div>{promoErr && <small style={{ color: '#DC2626', fontWeight: 700, display: 'block', marginTop: '.4rem' }}>{promoErr}</small>}</>}
        {promo.code && <button className="bk-link" style={{ fontSize: '.86rem', padding: '.4rem 0 0' }} onClick={() => { setPromo({ code: '', pct: 0 }); setCode(''); }}>Remove code</button>}
      </div>

      <h2>Tip your driver</h2>
      <div className="bk-card">
        <div className="bk-tips">{TIPS.map((v) => <button key={v} className={`bk-tip ${tip === v ? 'on' : ''}`} onClick={() => setTip(v)}>{v ? `£${v.toFixed(2)}` : 'No'}</button>)}</div>
        <div className="bk-tip-hint" style={{ '--x': tip === 3 ? '62.5%' : tip === 2 ? '37.5%' : tip === 5 ? '87.5%' : '12.5%' }}>{tip ? '100% of your tip goes to the driver.' : 'Most customers in your area tip £3.00.'}</div>
      </div>

      {!isPlusMember && <>
        <h2>Subscribe & save</h2>
        <div className={`bk-vip ${vipAsk ? 'on' : ''}`}>
          <button className="bk-vip-h" onClick={() => setVipAsk(!vipAsk)}><Radio on={vipAsk} /><b><Crown size={16} color="#D97706" style={{ verticalAlign: -2, marginRight: 4 }} />DrycleanPlus+</b><span>15% off / order</span></button>
          <div className="bk-vip-b"><span><b>Save 15%</b> and get free delivery on every order.</span><span className="bk-i" title="Our team will call to set this up">i</span></div>
        </div>
        {vipAsk && <p className="dc-mut" style={{ fontSize: '.84rem' }}>Great — we’ll add VIP Plus+ to this order and our team will confirm your membership by phone.</p>}
      </>}

      <h2>Order details</h2>
      <div className="bk-card">
        <div className="bk-card-h"><b>Services</b><button className="bk-edit" onClick={() => goto(2)}>Edit</button></div>
        {groups.map((g) => { const th = themeOf(g.name); return (
          <div key={g.name}><div className="bk-sline"><img alt="" src={th.icon} style={{ background: th.bg }} /><span>{g.name}</span><span className="q">£{g.total.toFixed(2)}</span></div>
            {g.items.map((i) => <div key={i.id} className="bk-sline" style={{ paddingLeft: '3.2rem', fontSize: '.9rem', color: '#64748b' }}><span>{i.quantity}× {i.name}</span></div>)}</div>); })}
        {bag && <div className="bk-sline"><img alt="" src="/images/app_assets/price_wash.png" style={{ background: '#FDE68A' }} /><span>Collection bag</span><span className="q">On arrival</span></div>}
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Collection</b><button className="bk-edit" onClick={() => goto(3)}>Edit</button></div>
        <div className="bk-kv">{DAYS[t.cDate].label}, {t.cSlot}<br />{handoffLabel('collection', t.cHand)}
          <b>Delivery</b>{DAYS[t.dDate].label}, {t.dSlot}<br />{handoffLabel('delivery', t.dHand)}
          {t.repeat && <><b>Repeats</b>{REPEAT.find((r) => r[0] === t.repeat)?.[1]}</>}
          {t.note && <><b>Note for driver</b>“{t.note}”</>}</div>
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Address details</b><button className="bk-edit" onClick={() => goto(0)}>Edit</button></div>
        <div className="bk-kv">{address ? fmtAddr(address) : '—'}{address?.line2 && <div className="dc-mut" style={{ marginTop: '.2rem' }}>“{address.line2}”</div>}</div>
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Contact details</b><button className="bk-edit" onClick={() => goto(1)}>Edit</button></div>
        <div className="bk-kv">{contact.firstName} {contact.lastName?.[0] ? contact.lastName[0] + '.' : ''}, +44 {contact.phone.replace(/^0/, '')}<br /><span className="dc-mut">{contact.email}</span>{contact.customerType === 'company' && <><br />{contact.companyName}</>}</div>
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Payment</b><span className="bk-free" style={{ background: '#E0ECFF', color: '#1245B5' }}>Pay on delivery</span></div>
        <div className="bk-pay">
          {[['card_on_delivery', CreditCard, 'Card on delivery', 'Tap to pay on the driver’s card reader'], ['cash_on_delivery', Banknote, 'Cash on delivery', 'Pay the driver when your items are returned']].map(([v, I, l, s]) => (
            <button key={v} className={pay === v ? 'on' : ''} onClick={() => setPay(v)}><span className="ic"><I size={18} /></span><span style={{ flex: 1 }}>{l}<small>{s}</small></span><Radio on={pay === v} /></button>))}
        </div>
      </div>
      <p className="dc-mut" style={{ fontSize: '.8rem', margin: '1rem 0 0' }}>By confirming you agree to our terms. Cancel free of charge any time before the driver is on the way.</p>
      {err && <div className="bk-err"><AlertCircle size={18} />{err}</div>}
      <NextBar label={<><Check size={18} style={{ verticalAlign: -3, marginRight: 6 }} />CONFIRM ORDER</>} onClick={onConfirm} busy={busy} hint={priced ? `Estimated total ~£${money.total.toFixed(2)} · nothing charged now` : 'Priced on arrival · nothing charged now'} />
    </div>
  );
}
