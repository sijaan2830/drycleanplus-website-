import React, { useState, useMemo, useEffect } from 'react';
import { Check, Loader2, ShoppingBag, CalendarDays, MapPin, ClipboardCheck, Plus, Minus, Package, Shirt, Truck, Clock, User, Mail, Phone, Home, Hash, CreditCard, Banknote, Leaf, ShieldCheck, ChevronLeft, ChevronRight, AlertCircle, Sparkles, Bell, Lock } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { createWebsiteOrder } from '../../services/firebase';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const FREE_AT = 30;
const SLOTS = ['09:00 AM - 10:00 AM', '11:00 AM - 12:00 PM', '01:00 PM - 02:00 PM', '04:00 PM - 05:00 PM', '06:00 PM - 07:00 PM'];
const shortSlot = (s) => s.replace(/:00 /g, '').replace(' - ', ' – ');
const STEPS = [[ShoppingBag, 'Items', 'What to clean'], [CalendarDays, 'Schedule', 'Pick up & return'], [MapPin, 'Details', 'Address & contact'], [ClipboardCheck, 'Review', 'Confirm order']];

const THEME = {
  dryclean: ['linear-gradient(135deg,#FFA3A8,#FF7B86)', '#FFF1F2', '/icons/dry cleaning.png', 'price_dryclean'],
  duvet: ['linear-gradient(135deg,#FFE58C,#FFCB4F)', '#FEF9C3', '/icons/Duvets & Bedding.png', 'price_duvet'],
  household: ['linear-gradient(135deg,#C9F78E,#A6EB60)', '#ECFDF5', '/icons/Household Items.png', 'price_household'],
  laundry: ['linear-gradient(135deg,#A9E3FF,#7BCBFB)', '#EFF6FF', '/icons/Laundry & Ironing.png', 'price_laundry'],
  wash: ['linear-gradient(135deg,#DCD0FF,#B9A8FF)', '#F3E8FF', '/images/app_assets/price_wash.png', 'price_wash'],
};
const theme = (n = '') => {
  n = (n || '').toLowerCase();
  const k = n.includes('duvet') ? 'duvet' : n.includes('household') ? 'household' : n.includes('laundry') || n.includes('iron') ? 'laundry' : n.includes('wash') ? 'wash' : 'dryclean';
  const t = THEME[k] || THEME.dryclean;
  return { g: t[0], soft: t[1], icon: t[2], art: `/images/app_assets/${t[3]}.png` };
};

// Next 8 days as structured date cards. `label` is what gets saved on the order.
const buildDays = () => Array.from({ length: 8 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i);
  const dow = d.toLocaleDateString('en-GB', { weekday: 'short' }), mon = d.toLocaleDateString('en-GB', { month: 'short' });
  return { i, dow, day: d.getDate(), mon, tag: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : '', label: `${i === 0 ? 'Today, ' : i === 1 ? 'Tomorrow, ' : dow + ', '}${d.getDate()} ${mon}` };
});

export default function NewOrderPage() {
  const { user, cartItems, addToCart, removeFromCart, clearCart, subtotal, discount, deliveryFee, grandTotal, totalItemCount, navigateTo, openTracker, showToast, isPlusMember, servicesList = [] } = useCart();
  const DAYS = useMemo(buildDays, []);
  const [step, setStep] = useState(1), [bag, setBag] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState(''), [done, setDone] = useState('');
  const [pIdx, setPIdx] = useState(0), [dIdx, setDIdx] = useState(2), [pickupSlot, setPS] = useState(SLOTS[1]), [deliverySlot, setDS] = useState(SLOTS[4]);
  const [cat, setCat] = useState(0);
  const [notes, setNotes] = useState('');
  const [f, setF] = useState({ fullName: user?.displayName || user?.name || '', email: user?.email || '', phone: user?.phone || '', address: user?.address || '', postcode: user?.postcode || '', city: user?.city || 'London', paymentMethod: 'card_on_delivery' });
  const [bad, setBad] = useState({});
  const on = (e) => { setF({ ...f, [e.target.name]: e.target.value }); if (bad[e.target.name]) setBad({ ...bad, [e.target.name]: false }); };
  const preferences = { hypoallergenic: true, woodenHangers: true, gentleSteam: true, contactless: true, buttonCheck: true };
  const pickupDate = DAYS[pIdx].label, deliveryDate = DAYS[dIdx].label;
  const priced = !(bag && !cartItems.length);
  const svc = servicesList[Math.min(cat, Math.max(0, servicesList.length - 1))];
  const th = theme(svc?.name || svc?.title);
  const qtyOf = (id) => cartItems.find((i) => i.id === id)?.quantity || 0;

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [step]);
  const choosePickup = (i) => { setPIdx(i); if (dIdx <= i) setDIdx(Math.min(i + 1, DAYS.length - 1)); };

  const next = () => {
    setErr('');
    if (step === 1 && !cartItems.length && !bag) return setErr('Add at least one item, or choose “Send a bag” and we’ll price it on arrival.');
    if (step === 3) {
      const b = { fullName: !f.fullName.trim(), email: !/\S+@\S+\.\S+/.test(f.email), phone: f.phone.trim().length < 9, address: !f.address.trim(), postcode: !/^(E|EC|N|NW|SE|SW|W|WC|BR|CR|DA|EN|HA|IG|KT|RM|SM|TW|UB)[0-9]/i.test(f.postcode.trim()) };
      setBad(b);
      if (b.fullName || b.address) return setErr('Please add your name and collection address.');
      if (b.email) return setErr('Please enter a valid email for your order confirmation.');
      if (b.phone) return setErr('Enter a mobile number so the driver can send SMS updates.');
      if (b.postcode) return setErr('Please enter a valid London postcode, e.g. E1 6AN.');
    }
    setStep(step + 1);
  };
  const submit = async () => {
    if (busy) return; setBusy(true); setErr('');
    try {
      const r = await createWebsiteOrder({ formData: { ...f, postcode: f.postcode.trim().toUpperCase() }, items: cartItems, quickBagMode: bag, pickupDate, pickupSlot, deliveryDate, deliverySlot, preferences, specialNotes: notes, totalPrice: grandTotal, userId: user?.uid || 'website_guest' });
      setDone(r.orderId); clearCart?.(); showToast(`Order #${r.orderId} placed!`, 'success'); window.scrollTo({ top: 0 });
    } catch (e) { setErr(e.message || 'Could not place the order. Please try again.'); } finally { setBusy(false); }
  };

  /* ---------------- success ---------------- */
  if (done) return (
    <div className="dc-page"><div className="dc-wrap nw-wrap"><div className="nw-done"><div className="nw-card">
      <div className="badge"><Check size={42} strokeWidth={3} /></div>
      <h1>Order placed!</h1>
      <p className="dc-mut" style={{ margin: 0 }}>Thanks{f.fullName ? `, ${f.fullName.split(' ')[0]}` : ''}. We’ve emailed your confirmation to <b>{f.email}</b>.</p>
      <div className="num">{done}</div>
      <div className="next">
        <div><i><Bell size={16} /></i>SMS when the driver is on the way</div>
        <div><i><Truck size={16} /></i>Collecting {pickupDate} · {shortSlot(pickupSlot)}</div>
        <div><i><Sparkles size={16} /></i>Back by {deliveryDate}</div>
      </div>
      <div className="btns">
        <button className="dc-btn" onClick={() => openTracker(done)}><MapPin size={16} />Track this order</button>
        <button className="dc-btn dc-ghost" onClick={() => navigateTo('dashboard')}>Back to dashboard</button>
      </div>
    </div></div></div></div>);

  /* ---------------- helpers (plain functions so inputs keep focus) ---------------- */
  const Field = (n, l, Icon, p = {}) => (
    <label key={n} className={`nw-field ${p.full ? 'full' : ''} ${bad[n] ? 'bad' : ''}`}><span>{l}</span>
      <div><Icon size={17} /><input name={n} value={f[n]} onChange={on} type={p.type || 'text'} placeholder={p.ph} autoComplete={p.ac} inputMode={p.mode} /></div></label>
  );
  const Dates = (sel, set, minIdx = 0) => (
    <div className="nw-dates">{DAYS.map((d) => (
      <button type="button" key={d.i} className={`nw-date ${sel === d.i ? 'on' : ''}`} disabled={d.i < minIdx} onClick={() => set(d.i)}>
        {d.tag && <em>{d.tag}</em>}<small>{d.dow}</small><b>{d.day}</b><span>{d.mon}</span></button>))}</div>
  );
  const Slots = (sel, set) => (
    <div className="nw-slots">{SLOTS.map((s) => <button type="button" key={s} className={`nw-slot ${sel === s ? 'on' : ''}`} onClick={() => set(s)}><Clock size={14} />{shortSlot(s)}</button>)}</div>
  );
  const Summary = ({ compact }) => (
    <div className={`nw-card nw-sum ${compact ? '' : ''}`}>
      <h2><ShoppingBag size={18} color="#1C61E4" /> Order summary</h2>
      {cartItems.length > 0 && <div className="nw-sum-items">{cartItems.map((i) => <div key={i.id}><span><em>{i.quantity}×</em> {i.name}</span><b>£{(Number(i.price) * i.quantity).toFixed(2)}</b></div>)}</div>}
      {bag && <div className="nw-sum-items"><div><span><em>1×</em> Collection bag</span><b>Priced on arrival</b></div></div>}
      {!cartItems.length && !bag && <p className="dc-mut" style={{ margin: '.5rem 0 .8rem' }}>Nothing added yet.</p>}
      <div className="row"><span>Subtotal</span><b>£{subtotal.toFixed(2)}</b></div>
      {discount > 0 && <div className="row"><span>VIP Plus+ 15% off</span><b style={{ color: '#059669' }}>−£{discount.toFixed(2)}</b></div>}
      <div className="row"><span>Collection & delivery</span><b style={{ color: deliveryFee ? '#0f172a' : '#059669' }}>{deliveryFee ? `£${deliveryFee.toFixed(2)}` : 'Free'}</b></div>
      <div className="row total"><span>Total</span><b>{priced ? `£${grandTotal.toFixed(2)}` : 'On arrival'}</b></div>
      {!isPlusMember && priced && <div className="nw-free">
        {subtotal >= FREE_AT ? <><Truck size={13} style={{ verticalAlign: -2 }} /> You’ve unlocked free delivery</> : <><Truck size={13} style={{ verticalAlign: -2 }} /> Add £{(FREE_AT - subtotal).toFixed(2)} more for free delivery</>}
        <div className="dc-prog"><i style={{ width: `${Math.min(100, (subtotal / FREE_AT) * 100)}%` }} /></div></div>}
      <div className="nw-sum-trust">
        <div><ShieldCheck size={15} /> Every garment insured & checked</div>
        <div><Leaf size={15} /> Eco solvents, electric vans</div>
        <div><Lock size={15} /> Pay on delivery, cancel free before pickup</div>
      </div>
    </div>
  );
  const back = () => (step > 1 ? setStep(step - 1) : navigateTo('dashboard'));
  const primary = step < 4
    ? <button className="dc-btn" onClick={next}>Continue <ChevronRight size={17} /></button>
    : <button className="dc-btn" disabled={busy} onClick={submit}>{busy ? <Loader2 size={17} className="spin" /> : <Check size={17} />}{busy ? 'Placing…' : 'Confirm order'}</button>;

  return (
    <div className="dc-page"><div className="dc-wrap nw-wrap">
      <div className="nw-head">
        <div>
          <button className="nw-back" onClick={back}><ChevronLeft size={16} />{step > 1 ? STEPS[step - 2][1] : 'Dashboard'}</button>
          <h1>Place your order</h1>
          <p>Step {step} of 4 · {STEPS[step - 1][2]}</p>
        </div>
        <span className="nw-secure"><ShieldCheck size={14} /> Pay on delivery · No card needed now</span>
      </div>

      <div className="nw-steps">{STEPS.map(([I, t, s], i) => { const n = i + 1, st = n < step ? 'done' : n === step ? 'now' : ''; return (
        <div key={t} className={`nw-step ${st}`}>{st === 'done' ? <button onClick={() => setStep(n)} aria-label={`Back to ${t}`}><i><Check size={18} /></i></button> : <i><I size={17} /></i>}{t}<small>{s}</small></div>); })}</div>

      <div className="nw-grid">
        <div className="nw-card">
          {/* ---------- STEP 1 ---------- */}
          {step === 1 && <>
            <h2>What would you like cleaned?</h2><p className="lead">Pick items for an exact price, or just send a bag and we’ll count and price it for you.</p>
            <div className="nw-modes">
              <button className={`nw-mode ${!bag ? 'on' : ''}`} onClick={() => setBag(false)}><i style={{ background: '#E0ECFF', color: '#1C61E4' }}><Shirt size={22} /></i><div><b>Choose my items</b><small>See the exact price before you book.</small></div><span className="tick"><Check size={13} /></span></button>
              <button className={`nw-mode ${bag ? 'on' : ''}`} onClick={() => setBag(true)}><i style={{ background: '#FEF3C7', color: '#D97706' }}><Package size={22} /></i><div><b>Send a bag</b><small>Fill a bag, we price it on arrival.</small></div><span className="tick"><Check size={13} /></span></button>
            </div>

            {bag ? <div className="nw-bag"><img alt="" src="/images/app_assets/price_wash.png" />
              <div><b style={{ font: '800 1rem Outfit' }}>Easiest option — no counting needed</b>
                <ul><li><Check size={14} />Our driver collects your bag at your chosen slot</li><li><Check size={14} />Items are counted, photographed and priced at the facility</li><li><Check size={14} />You approve the price by SMS before we clean</li></ul></div></div>
            : <>
              {cartItems.length > 0 && <div className="nw-basket">{cartItems.map((i) => <span key={i.id}>{i.quantity}× {i.name}</span>)}</div>}
              {servicesList.length > 0 ? <>
                <div className="nw-cats">{servicesList.map((s, i) => {
                  const t = theme(s.name || s.title);
                  return (
                    <button key={s.id || i} type="button" className={`nw-cat-pill ${i === cat ? 'on' : ''}`} onClick={() => setCat(i)}>
                      <span className="dot" style={{ background: t.g }}><img alt="" src={t.icon} /></span>
                      <b>{s.name || s.title}</b>
                    </button>
                  );
                })}</div>
                <div className="nw-list">{(svc?.items || []).map((it) => {
                  const svcId = svc?.id || svc?.name || 'svc';
                  const id = `${svcId}-${it.name}`;
                  const n = qtyOf(id);
                  const item = { id, name: it.name, price: num(it.price), category: svc?.name || svc?.title };
                  return (
                    <div
                      className={`nw-item ${n > 0 ? 'in' : ''}`}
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
                      <span className="ic" style={{ background: th.soft, flexShrink: 0 }}>
                        <img alt="" loading="lazy" src={th.icon} />
                      </span>
                      <div className="nm" style={{ flex: '1 1 auto', minWidth: 0, overflow: 'hidden' }}>
                        <b style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{it.name}</b>
                        <span className="pr" style={{ display: 'block' }}>£{num(it.price).toFixed(2)}</span>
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
                            <Minus size={14} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                          </button>
                          <b style={{ minWidth: '18px', textAlign: 'center', fontWeight: 900, fontSize: '0.88rem', color: '#0B1F5B', display: 'inline-block' }}>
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
                            <Plus size={14} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="dc-add"
                          aria-label={`Add ${it.name}`}
                          onClick={() => addToCart(item)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '38px',
                            height: '38px',
                            minWidth: '38px',
                            minHeight: '38px',
                            borderRadius: '12px',
                            backgroundColor: '#1C61E4',
                            color: '#ffffff',
                            border: 'none',
                            cursor: 'pointer',
                            flexShrink: 0,
                            padding: 0,
                            boxShadow: '0 4px 10px -2px rgba(28,97,228,.5)'
                          }}
                        >
                          <Plus size={18} strokeWidth={2.6} color="#ffffff" style={{ stroke: '#ffffff', display: 'block' }} />
                        </button>
                      )}
                    </div>
                  );
                })}
                  {!(svc?.items || []).length && <p className="dc-mut">No items in this category yet.</p>}
                </div>
                <button className="dc-btn dc-ghost" style={{ marginTop: '.9rem' }} onClick={() => navigateTo('pricing')}>Open full price list <ChevronRight size={15} /></button>
              </> : <>
                <div className="nw-list">{cartItems.map((i) => {
                  const itemTh = theme(i.category || i.name);
                  return (
                    <div
                      className="nw-item in"
                      key={i.id}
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
                      <span className="ic" style={{ background: itemTh.soft, flexShrink: 0 }}>
                        <img alt="" loading="lazy" src={itemTh.icon} />
                      </span>
                      <div className="nm" style={{ flex: '1 1 auto', minWidth: 0, overflow: 'hidden' }}>
                        <b style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{i.name}</b>
                        <span className="pr" style={{ display: 'block' }}>£{Number(i.price).toFixed(2)}</span>
                      </div>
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
                          onClick={() => removeFromCart(i.id)}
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
                          <Minus size={14} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                        </button>
                        <b style={{ minWidth: '18px', textAlign: 'center', fontWeight: 900, fontSize: '0.88rem', color: '#0B1F5B', display: 'inline-block' }}>
                          {i.quantity}
                        </b>
                        <button
                          type="button"
                          aria-label="Add one"
                          onClick={() => addToCart(i)}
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
                          <Plus size={14} strokeWidth={2.6} color="#1C61E4" style={{ stroke: '#1C61E4', display: 'block' }} />
                        </button>
                      </span>
                    </div>
                  );
                })}</div>
                {!cartItems.length && <p className="dc-mut">Your basket is empty.</p>}
                <button className="dc-btn dc-ghost" style={{ marginTop: '.9rem' }} onClick={() => navigateTo('pricing')}>Browse the price list <ChevronRight size={15} /></button>
              </>}
            </>}
          </>}

          {/* ---------- STEP 2 ---------- */}
          {step === 2 && <>
            <h2>When suits you?</h2><p className="lead">Choose a collection slot and when you’d like everything back. Standard turnaround is 24 hours.</p>
            <div className="nw-h3"><i><Truck size={15} /></i>Collection</div>
            {Dates(pIdx, choosePickup)}
            {Slots(pickupSlot, setPS)}
            <div className="nw-h3"><i><Home size={15} /></i>Delivery back to you</div>
            {Dates(dIdx, setDIdx, pIdx + 1)}
            {Slots(deliverySlot, setDS)}
            <div className="nw-eta"><i><Sparkles size={17} /></i><div><b>Collect {pickupDate} · {shortSlot(pickupSlot)}</b>Back on {deliveryDate} between {shortSlot(deliverySlot)}</div></div>
          </>}

          {/* ---------- STEP 3 ---------- */}
          {step === 3 && <>
            <h2>Where should we collect?</h2><p className="lead">Your driver gets these details on the day. We’ll text you when they’re on the way.</p>
            <div className="nw-form">
              {Field('fullName', 'Full name', User, { ph: 'Alex Morgan', ac: 'name' })}
              {Field('phone', 'Mobile number', Phone, { type: 'tel', ph: '07400 000000', ac: 'tel', mode: 'tel' })}
              {Field('email', 'Email', Mail, { type: 'email', ph: 'you@example.com', ac: 'email', full: true })}
              {Field('address', 'Street address', Home, { ph: 'Flat 2, 14 Brick Lane', ac: 'street-address', full: true })}
              {Field('postcode', 'London postcode', Hash, { ph: 'E1 6AN', ac: 'postal-code' })}
              {Field('city', 'City', MapPin, { ac: 'address-level2' })}
              <label className="nw-field full"><span>Notes for the driver (optional)</span><div><textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Gate code, leave with concierge, stain on the blue shirt…" /></div></label>
            </div>
            <div className="nw-h3"><i><CreditCard size={15} /></i>Payment</div>
            <div className="nw-pay">
              {[['card_on_delivery', CreditCard, 'Card on delivery', 'Tap to pay on the driver’s reader'], ['cash_on_delivery', Banknote, 'Cash on delivery', 'Pay the driver when we return your items']].map(([v, I, t, s]) => (
                <button key={v} className={f.paymentMethod === v ? 'on' : ''} onClick={() => setF({ ...f, paymentMethod: v })}><i><I size={19} /></i><div><b>{t}</b><small>{s}</small></div></button>))}
            </div>
          </>}

          {/* ---------- STEP 4 ---------- */}
          {step === 4 && <>
            <h2>Check everything looks right</h2><p className="lead">Tap edit to change anything. Nothing is charged until your items are back with you.</p>
            <div className="nw-rev">
              <div className="nw-rev-card"><i><ShoppingBag size={18} /></i><div><small>Items</small>
                {bag && !cartItems.length ? <b>Collection bag · priced on arrival</b> : <b>{cartItems.map((i) => `${i.quantity}× ${i.name}`).join(', ')}{bag ? ' + a bag to price' : ''}</b>}</div><button className="ed" onClick={() => setStep(1)}>Edit</button></div>
              <div className="nw-rev-card"><i><Truck size={18} /></i><div><small>Collection</small><b>{pickupDate} · {shortSlot(pickupSlot)}</b></div><button className="ed" onClick={() => setStep(2)}>Edit</button></div>
              <div className="nw-rev-card"><i><Home size={18} /></i><div><small>Delivery</small><b>{deliveryDate} · {shortSlot(deliverySlot)}</b></div><button className="ed" onClick={() => setStep(2)}>Edit</button></div>
              <div className="nw-rev-card"><i><MapPin size={18} /></i><div><small>Address</small><b>{f.address}, {f.city} {f.postcode.toUpperCase()}</b>{notes && <div className="dc-mut" style={{ marginTop: '.2rem' }}>“{notes}”</div>}</div><button className="ed" onClick={() => setStep(3)}>Edit</button></div>
              <div className="nw-rev-card"><i><User size={18} /></i><div><small>Contact</small><b>{f.fullName} · {f.phone}</b><div className="dc-mut">{f.email}</div></div><button className="ed" onClick={() => setStep(3)}>Edit</button></div>
              <div className="nw-rev-card"><i><CreditCard size={18} /></i><div><small>Payment</small><b>{f.paymentMethod === 'cash_on_delivery' ? 'Cash on delivery' : 'Card on delivery'}</b></div><button className="ed" onClick={() => setStep(3)}>Edit</button></div>
            </div>
            <div className="nw-trust"><div><ShieldCheck size={18} />Insured & quality checked</div><div><Leaf size={18} />Eco-friendly cleaning</div><div><Clock size={18} />Free cancellation before pickup</div></div>
          </>}

          {err && <div className="nw-err"><AlertCircle size={18} />{err}</div>}
          <div className="nw-actions">
            <button className="dc-btn dc-ghost" onClick={back}><ChevronLeft size={17} />{step > 1 ? 'Back' : 'Cancel'}</button>
            {primary}
          </div>
        </div>

        <Summary />
      </div>

      {/* mobile sticky action bar */}
      <div className="nw-bar"><div>
        <button className="dc-icon-btn" onClick={back} aria-label="Back"><ChevronLeft size={19} /></button>
        <div className="tot"><small>{totalItemCount ? `${totalItemCount} item${totalItemCount > 1 ? 's' : ''}` : bag ? 'Collection bag' : 'Nothing added'}{deliveryFee === 0 && priced && subtotal > 0 ? ' · free delivery' : ''}</small><b>{priced ? `£${grandTotal.toFixed(2)}` : 'Priced on arrival'}</b></div>
        {primary}
      </div></div>
    </div></div>
  );
}
