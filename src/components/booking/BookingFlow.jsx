import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, Check, ShieldCheck, Leaf, Lock, Bell, Truck, Sparkles, MapPin, User, CalendarDays, ClipboardCheck, Copy, Home, Phone, CreditCard, Banknote, Package } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { createWebsiteOrder } from '../../services/firebase';
import { TopBar } from './ui';
import AddressStep, { fmtAddr } from './AddressStep';
import ContactStep from './ContactStep';
import ServicesStep from './ServicesStep';
import SlotsStep, { DAYS, SLOTS, handoffLabel } from './SlotsStep';
import ReviewStep from './ReviewStep';

const STEPS = [
  { id: 'address', label: 'Address', icon: MapPin },
  { id: 'contact', label: 'Contact', icon: User },
  { id: 'services', label: 'Services', icon: ShoppingBag },
  { id: 'slots', label: 'Time slots', icon: CalendarDays },
  { id: 'review', label: 'Review', icon: ClipboardCheck },
];
const storeKey = (uid) => `dc_addresses_${uid || 'guest'}`;
const loadAddresses = (user) => {
  try { const s = JSON.parse(localStorage.getItem(storeKey(user?.uid)) || '[]'); if (Array.isArray(s) && s.length) return s; } catch { /* ignore */ }
  if (user?.address && user?.postcode) return [{ id: 'profile', type: 'home', line1: user.address, line2: '', city: user.city || 'London', postalCode: user.postcode, isDefault: true }];
  return [];
};
const splitName = (n = '') => { const p = n.trim().split(/\s+/); return [p[0] || '', p.slice(1).join(' ')]; };

/* Laundryheap-style full-screen booking: Address → Contact → Services → Time slots → Review */
export default function BookingFlow() {
  const { user, isLoggedIn, cartItems, addToCart, removeFromCart, clearCart, subtotal, discount, deliveryFee, servicesList = [], navigateTo, openTracker, showToast, isPlusMember, bookingPrefill, setBookingPrefill } = useCart();
  const [prefill] = useState(() => bookingPrefill || null); // postcode checked on the home page
  useEffect(() => { if (bookingPrefill) setBookingPrefill?.(null); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [step, setStep] = useState(0);
  const [addresses, setAddressesRaw] = useState(() => loadAddresses(user));
  const [selectedId, setSelectedId] = useState(() => (loadAddresses(user).find((a) => a.isDefault) || loadAddresses(user)[0])?.id || '');
  const [first, last] = splitName(user?.displayName || user?.name || '');
  const [contact, setContact] = useState({ customerType: 'individual', firstName: first, lastName: last, companyName: '', taxNumber: '', phone: (user?.phone || '').replace(/^\+44\s?/, ''), email: user?.email || '' });
  const [bag, setBag] = useState(false);
  const [t, setT] = useState({ cDate: 1, cSlot: SLOTS[4], cHand: 'person', dDate: 3, dSlot: SLOTS[4], dHand: 'person', note: '', repeat: '' });
  const [promo, setPromo] = useState({ code: '', pct: 0 });
  const [tip, setTip] = useState(0);
  const [vipAsk, setVipAsk] = useState(false);
  const [pay, setPay] = useState('card_on_delivery');
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [done, setDone] = useState('');
  const [receipt, setReceipt] = useState(null); // snapshot shown on the success page (basket is cleared on confirm)

  const setAddresses = (list) => { setAddressesRaw(list); try { localStorage.setItem(storeKey(user?.uid), JSON.stringify(list)); } catch { /* ignore */ } };
  const address = addresses.find((a) => a.id === selectedId);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setErr(''); }, [step]);
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
      document.body.style.overflowY = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.overflowY = '';
    };
  }, []);

  const money = useMemo(() => {
    const p = promo.pct ? +(subtotal * promo.pct / 100).toFixed(2) : 0;
    return { subtotal, vip: discount, promo: p, delivery: deliveryFee, tip, total: Math.max(0, subtotal - discount - p + deliveryFee + tip) };
  }, [subtotal, discount, deliveryFee, promo, tip]);

  const close = () => {
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = '';
    navigateTo(isLoggedIn ? 'dashboard' : 'home');
  };
  const back = () => (step > 0 ? setStep(step - 1) : close());
  const next = () => setStep(step + 1);
  const goto = (i) => setStep(i);

  const confirm = async () => {
    if (busy) return; setBusy(true); setErr('');
    const phone = `+44 ${contact.phone.trim().replace(/^0/, '')}`;
    const notes = [t.note, bag && cartItems.length ? 'Customer is also sending an unpriced bag' : '', vipAsk ? 'Customer wants to join VIP Plus+' : ''].filter(Boolean).join(' | ');
    try {
      // Dev-only design preview (?preview) never writes to Firestore
      const isPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).has('preview');
      const r = isPreview ? { orderId: 'DC26000050' } : await createWebsiteOrder({
        formData: { fullName: `${contact.firstName} ${contact.lastName}`.trim(), email: contact.email, phone, address: address?.line1 || '', postcode: (address?.postalCode || '').toUpperCase(), city: address?.city || 'London', paymentMethod: pay },
        items: cartItems, quickBagMode: bag && !cartItems.length,
        pickupDate: DAYS[t.cDate].full, pickupSlot: t.cSlot, deliveryDate: DAYS[t.dDate].full, deliverySlot: t.dSlot,
        preferences: { hypoallergenic: true, woodenHangers: true, gentleSteam: true, contactless: t.cHand === 'door' || t.dHand === 'door', buttonCheck: true },
        specialNotes: notes, totalPrice: money.total, userId: user?.uid || 'website_guest',
        extra: {
          address: address ? { line1: address.line1, line2: address.line2 || '', city: address.city || 'London', postalCode: address.postalCode, isDefault: true, buildingName: address.type } : null,
          customerType: contact.customerType, companyName: contact.companyName, taxNumber: contact.taxNumber,
          collectionHandoff: handoffLabel('collection', t.cHand), deliveryHandoff: handoffLabel('delivery', t.dHand),
          repeatOrder: t.repeat || '', tipAmount: tip, promoCode: promo.code, discountAmount: +(money.vip + money.promo).toFixed(2), vipInterest: vipAsk,
        },
      });
      setReceipt({
        items: cartItems.map((i) => ({ id: i.id, name: i.name, q: i.quantity, total: i.quantity * Number(i.price) })),
        bag, priced: !(bag && !cartItems.length), total: money.total, delivery: money.delivery,
        discount: +(money.vip + money.promo).toFixed(2), tip, pay, address: address ? fmtAddr(address) : '',
      });
      setDone(r.orderId); clearCart?.(); window.scrollTo({ top: 0 });
    } catch (e) { setErr(e.message || 'Could not place the order. Please try again.'); } finally { setBusy(false); }
  };

  const progress = done ? 100 : ((step + 1) / STEPS.length) * 100;
  const count = cartItems.reduce((n, i) => n + i.quantity, 0);

  return (
    <div className="bk">
      <TopBar progress={progress} steps={done ? [] : STEPS} step={step} onStep={goto} onClose={close} onBack={!done && step > 0 ? back : null} backLabel={step > 0 ? (STEPS[step - 1]?.label || 'Back') : 'Back'} />
      <div className={`bk-wrap ${!done && step >= 2 ? 'has-sum' : ''}`}>
        {done ? <Success id={done} contact={contact} t={t} receipt={receipt} toast={showToast} onTrack={() => openTracker(done)} onHome={close} />
          : step === 0 ? <AddressStep addresses={addresses} setAddresses={setAddresses} selectedId={selectedId} setSelectedId={setSelectedId} onNext={next} toast={showToast} prefill={prefill} />
          : step === 1 ? <ContactStep c={contact} setC={setContact} onNext={next} />
          : step === 2 ? <ServicesStep services={servicesList} cartItems={cartItems} addToCart={addToCart} removeFromCart={removeFromCart} bag={bag} setBag={setBag} onNext={next} onPrices={() => navigateTo('pricing')} />
          : step === 3 ? <SlotsStep t={t} setT={setT} onNext={next} />
          : <ReviewStep cartItems={cartItems} bag={bag} address={address} contact={contact} t={t} money={money} promo={promo} setPromo={setPromo} tip={tip} setTip={setTip} vipAsk={vipAsk} setVipAsk={setVipAsk} isPlusMember={isPlusMember} pay={pay} setPay={setPay} goto={goto} onConfirm={confirm} busy={busy} err={err} />}

        {/* desktop summary rail */}
        {!done && step >= 2 && (
          <aside className="bk-sum">
            <div className="bk-card">
              <h3><ShoppingBag size={18} color="#1C61E4" /> Your order</h3>
              {cartItems.map((i) => <div className="bk-line" key={i.id}><span>{i.quantity}× {i.name}</span><b>£{(i.quantity * Number(i.price)).toFixed(2)}</b></div>)}
              {bag && <div className="bk-line"><span>Collection bag</span><b>On arrival</b></div>}
              {!count && !bag && <p className="dc-mut" style={{ margin: '.2rem 0 .6rem', fontSize: '.86rem' }}>Nothing selected yet.</p>}
              {money.vip > 0 && <div className="bk-line"><span>VIP Plus+ 15%</span><b style={{ color: '#059669' }}>−£{money.vip.toFixed(2)}</b></div>}
              {money.promo > 0 && <div className="bk-line"><span>Promo {promo.code}</span><b style={{ color: '#059669' }}>−£{money.promo.toFixed(2)}</b></div>}
              <div className="bk-line"><span>Collection & delivery</span>{money.delivery ? <b>£{money.delivery.toFixed(2)}</b> : <span className="bk-free">FREE</span>}</div>
              {tip > 0 && <div className="bk-line"><span>Driver tip</span><b>£{tip.toFixed(2)}</b></div>}
              <div className="tot"><span>Estimated total</span><b>{bag && !count ? 'On arrival' : `£${money.total.toFixed(2)}`}</b></div>
              {address && <div className="bk-line" style={{ marginTop: '.6rem', fontSize: '.82rem', alignItems: 'flex-start' }}><MapPin size={15} color="#1C61E4" style={{ flex: 'none', marginTop: 2 }} /><span style={{ flex: 1 }}>{fmtAddr(address)}</span></div>}
              {step >= 4 && <div className="bk-line" style={{ fontSize: '.82rem', alignItems: 'flex-start' }}><Truck size={15} color="#1C61E4" style={{ flex: 'none', marginTop: 2 }} /><span style={{ flex: 1 }}>{DAYS[t.cDate].label}, {t.cSlot} → {DAYS[t.dDate].label}, {t.dSlot}</span></div>}
              <div className="steps">{STEPS.map((s, i) => { const SIcon = s.icon; return (<div key={s.id || s.label} className={i < step ? 'done' : i === step ? 'now' : ''}><i>{i < step ? <Check size={11} strokeWidth={3} /> : <SIcon size={12} strokeWidth={2.4} />}</i>{s.label}</div>); })}</div>
              <ul><li><ShieldCheck size={15} /> Every garment insured & checked</li><li><Leaf size={15} /> Eco solvents, electric vans</li><li><Lock size={15} /> Pay on delivery · cancel free before pickup</li></ul>
            </div>
          </aside>)}
      </div>
    </div>
  );
}

function Success({ id, contact, t, receipt, toast, onTrack, onHome }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard?.writeText(id); } catch { /* clipboard blocked */ }
    setCopied(true); toast?.(`Order number ${id} copied`); setTimeout(() => setCopied(false), 2000);
  };
  const r = receipt || { items: [], priced: true, total: 0, delivery: 0, discount: 0, tip: 0, pay: 'card_on_delivery', address: '' };
  const phone = `+44 ${contact.phone.replace(/^0/, '')}`;
  const PayIcon = r.pay === 'cash_on_delivery' ? Banknote : CreditCard;

  return (
    <div className="bk-main ok">
      {/* hero */}
      <section className="ok-hero">
        <div className="ok-confetti" aria-hidden="true">{Array.from({ length: 16 }).map((_, i) => <i key={i} style={{ '--i': i }} />)}</div>
        <div className="ok-badge"><span /><Check size={42} strokeWidth={3.2} /></div>
        <h1>Order placed!</h1>
        <p>Thanks{contact.firstName ? `, ${contact.firstName}` : ''}. We’ve sent the confirmation to <b>{contact.email}</b>.</p>
        <button type="button" className="ok-num" onClick={copy} title="Copy order number">
          <span><small>ORDER NUMBER</small><b>{id}</b></span>
          <i>{copied ? <Check size={16} strokeWidth={3} /> : <Copy size={16} />}</i>
        </button>
      </section>

      {/* what happens next */}
      <section className="ok-card">
        <h2>What happens next</h2>
        <ol className="ok-tl">
          <li className="done"><i><Check size={17} strokeWidth={3} /></i><div><b>Order confirmed</b><small>Just now · your driver is booked</small></div></li>
          <li className="now"><i><Truck size={17} /></i><div><b>Collection · {DAYS[t.cDate].label}</b><small>{t.cSlot} · {handoffLabel('collection', t.cHand)}</small></div></li>
          <li><i><Bell size={17} /></i><div><b>Driver on the way</b><small>We’ll text {phone} when they set off</small></div></li>
          <li><i><Sparkles size={17} /></i><div><b>Cleaned with care</b><small>Eco-cleaned, pressed and quality checked</small></div></li>
          <li><i><Home size={17} /></i><div><b>Delivery · {DAYS[t.dDate].label}</b><small>{t.dSlot} · {handoffLabel('delivery', t.dHand)}</small></div></li>
        </ol>
      </section>

      {/* receipt */}
      <section className="ok-card">
        <h2>Order summary</h2>
        {r.items.map((i) => <div className="ok-row" key={i.id}><span><em>{i.q}×</em> {i.name}</span><b>£{i.total.toFixed(2)}</b></div>)}
        {r.bag && <div className="ok-row"><span><Package size={15} style={{ verticalAlign: -3, marginRight: 4 }} />Collection bag</span><b>On arrival</b></div>}
        {r.discount > 0 && <div className="ok-row"><span>Discounts</span><b className="g">−£{r.discount.toFixed(2)}</b></div>}
        <div className="ok-row"><span>Collection & delivery</span>{r.delivery ? <b>£{r.delivery.toFixed(2)}</b> : <span className="bk-free">FREE</span>}</div>
        {r.tip > 0 && <div className="ok-row"><span>Driver tip</span><b>£{r.tip.toFixed(2)}</b></div>}
        <div className="ok-tot"><span>{r.priced ? 'Estimated total' : 'Total'}</span><b>{r.priced ? `£${r.total.toFixed(2)}` : 'Priced on arrival'}</b></div>
        <div className="ok-meta">
          {r.address && <div><i><MapPin size={16} /></i><span><small>Address</small>{r.address}</span></div>}
          <div><i><PayIcon size={16} /></i><span><small>Payment</small>{r.pay === 'cash_on_delivery' ? 'Cash on delivery' : 'Card on delivery'} · nothing charged yet</span></div>
        </div>
      </section>

      <div className="ok-btns">
        <button className="bk-cta" onClick={onTrack}><MapPin size={18} />TRACK THIS ORDER</button>
        <button className="bk-ghost" onClick={onHome}>Back to dashboard</button>
      </div>
      <p className="ok-help"><Phone size={14} /> Need to change something? Call <a href="tel:+447424866802">+44 7424 866802</a></p>
    </div>
  );
}
