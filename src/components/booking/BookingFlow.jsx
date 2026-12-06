import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, Check, ShieldCheck, Leaf, Lock, Bell, Truck, Sparkles, MapPin, User, CalendarDays, ClipboardCheck, Copy, Home, Phone, CreditCard, Banknote } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { telHref } from '../../data/siteDefaults';
import { createWebsiteOrder } from '../../services/firebase';
import { TopBar } from './ui';
import AddressStep, { fmtAddr } from './AddressStep';
import ContactStep from './ContactStep';
import ServicesStep, { themeOf } from './ServicesStep';
import SlotsStep, { DAYS, SLOTS, handoffLabel } from './SlotsStep';
import ReviewStep from './ReviewStep';
import { samePostcode } from '../../utils/postcode';

const STEPS = [
  { id: 'address', label: 'Address', icon: MapPin },
  { id: 'contact', label: 'Contact', icon: User },
  { id: 'services', label: 'Services', icon: ShoppingBag },
  { id: 'slots', label: 'Time slots', icon: CalendarDays },
  { id: 'review', label: 'Review', icon: ClipboardCheck },
];
const storeKey = (uid) => `dc_addresses_${uid || 'guest'}`;
const isLondonPc = (pc = '') => /^(SW|W|EC|WC|E|N|NW|SE|TW|UB|HA|EN|IG|RM|DA|BR|CR|SM|KT)\d/i.test(String(pc).trim().toUpperCase());

const cleanLegacyAddress = (a) => {
  if (!a) return a;
  const pc = (a.postalCode || '').trim().toUpperCase();
  if (a.city && a.city.toLowerCase() === 'london' && !isLondonPc(pc) && pc) {
    return {
      ...a,
      city: '',
      county: a.county && a.county.toLowerCase().includes('london') ? '' : a.county,
      summary: (a.summary || '').replace(/,\s*London\b/gi, '').replace(/,\s*Greater London\b/gi, '')
    };
  }
  return a;
};

const loadAddresses = (user) => {
  try {
    const raw = localStorage.getItem(storeKey(user?.uid));
    const s = JSON.parse(raw || '[]');
    if (Array.isArray(s) && s.length) {
      const sanitized = s.map(cleanLegacyAddress);
      try { localStorage.setItem(storeKey(user?.uid), JSON.stringify(sanitized)); } catch {}
      return sanitized;
    }
  } catch { /* ignore */ }
  if (user?.address && user?.postcode) return [{ id: 'profile', type: 'home', line1: user.address, line2: '', city: user.city || '', postalCode: user.postcode, isDefault: true }];
  return [];
};
const splitName = (n = '') => { const p = n.trim().split(/\s+/); return [p[0] || '', p.slice(1).join(' ')]; };

/* Laundryheap-style full-screen booking: Address → Contact → Services → Time slots → Review */
export default function BookingFlow() {
  const { user, isLoggedIn, servicesList = [], navigateTo, openTracker, showToast, isPlusMember, bookingPrefill, setBookingPrefill, bookingServices, setBookingServices, bookingPack, setBookingPack } = useCart();
  const [prefill] = useState(() => bookingPrefill || null); // postcode checked on the home page

  const initData = useMemo(() => {
    let list = loadAddresses(user);
    let selId = (list.find((a) => a.isDefault) || list[0])?.id || '';
    let startStep = 0;

    if (bookingPrefill?.line1) {
      const match = list.find((a) => a.line1 === bookingPrefill.line1 && samePostcode(a.postalCode, bookingPrefill.postalCode));
      if (match) {
        selId = match.id;
      } else {
        const item = {
          id: `addr_${Date.now()}`,
          type: 'home',
          summary: bookingPrefill.summary || [bookingPrefill.line1, bookingPrefill.line2, [bookingPrefill.city, bookingPrefill.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', '),
          line1: bookingPrefill.line1,
          line2: bookingPrefill.line2 || '',
          city: bookingPrefill.city || '',
          postalCode: bookingPrefill.postalCode,
          lat: bookingPrefill.lat,
          lon: bookingPrefill.lon,
          area: bookingPrefill.area,
          isDefault: true
        };
        list = [item, ...list];
        selId = item.id;
        try { localStorage.setItem(storeKey(user?.uid), JSON.stringify(list)); } catch {}
      }
      startStep = 0; // Show address review step so user can review and click Next
    }
    return { list, selId, startStep };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (bookingPrefill) setBookingPrefill?.(null);
    if (bookingServices) setBookingServices?.(null);
    if (bookingPack) setBookingPack?.(null);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [step, setStep] = useState(initData.startStep);
  const [addresses, setAddressesRaw] = useState(initData.list);
  const [selectedId, setSelectedId] = useState(initData.selId);
  const [first, last] = splitName(user?.displayName || user?.name || '');
  const [contact, setContact] = useState({ customerType: 'individual', firstName: first, lastName: last, companyName: '', taxNumber: '', phone: (user?.phone || '').replace(/^\+44\s?/, ''), email: user?.email || '' });
  // services picked (same as the app); "Book" on the prices page or Reorder pre-picks them
  const [picked, setPicked] = useState(() => [...new Set(bookingServices || [])]);
  const [pack, setPack] = useState(() => bookingPack || null); // prepaid pack bought with this order
  const [requests, setRequests] = useState({}); // special cleaning request per service
  const [t, setT] = useState({ cDate: 1, cSlot: SLOTS[0] || '12:00 - 17:00', cHand: 'person', dDate: 3, dSlot: SLOTS[0] || '12:00 - 17:00', dHand: 'person', note: '', repeat: '' });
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


  const close = () => {
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = '';
    let ret = null;
    try { ret = sessionStorage.getItem('dryclean_booking_return'); } catch {}
    if (ret === 'qr-app') {
      navigateTo('qr-app');
    } else {
      navigateTo(isLoggedIn ? 'dashboard' : 'home');
    }
  };
  const back = () => (step > 0 ? setStep(step - 1) : close());
  const next = () => setStep(step + 1);
  const goto = (i) => setStep(i);

  const confirm = async () => {
    if (busy) return; setBusy(true); setErr('');
    const phone = `+44 ${contact.phone.trim().replace(/^0/, '')}`;
    const notes = [t.note, vipAsk ? 'Customer wants to join VIP Plus+' : '', isPlusMember ? 'VIP Plus+ member — take 15% off the counted price' : '', promo.code ? `Promo ${promo.code} — ${promo.label || (promo.amount ? `£${promo.amount} off` : `${promo.pct}% off`)} the counted price` : ''].filter(Boolean).join(' | ');
    try {
      // Dev-only design preview (?preview) never writes to Firestore
      const isPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).has('preview');
      const r = isPreview ? { orderId: 'DC26000050' } : await createWebsiteOrder({
        formData: {
          fullName: `${contact.firstName} ${contact.lastName}`.trim(),
          email: contact.email,
          phone,
          address: address?.summary || address?.line1 || '',
          postcode: (address?.postalCode || '').toUpperCase(),
          city: address?.city || '',
          paymentMethod: pay,
          latitude: address?.lat ?? address?.latitude ?? null,
          longitude: address?.lon ?? address?.longitude ?? null,
        },
        services: picked, serviceRequests: requests, pack,
        pickupDate: DAYS[t.cDate].full, pickupSlot: t.cSlot, deliveryDate: DAYS[t.dDate].full, deliverySlot: t.dSlot,
        preferences: { hypoallergenic: true, woodenHangers: true, gentleSteam: true, contactless: t.cHand === 'door' || t.dHand === 'door', buttonCheck: true },
        specialNotes: notes, totalPrice: (pack?.price || 0) + tip,
        userId: user?.uid || 'website_guest',
        extra: {
          address: address ? {
            summary: address.summary || '',
            line1: address.line1,
            line2: address.line2 || '',
            line3: address.line3 || '',
            premise: address.premise || '',
            street: address.street || '',
            organisation: address.organisation || '',
            city: address.city || '',
            postalCode: address.postalCode,
            latitude: address.lat ?? address.latitude ?? null,
            longitude: address.lon ?? address.longitude ?? null,
            isDefault: true,
            buildingName: address.type
          } : null,
          customerType: contact.customerType, companyName: contact.companyName, taxNumber: contact.taxNumber,
          collectionHandoff: handoffLabel('collection', t.cHand), deliveryHandoff: handoffLabel('delivery', t.dHand),
          repeatOrder: t.repeat || '', tipAmount: tip, promoCode: promo.code, discountAmount: 0, vipInterest: vipAsk,
        },
      });
      setReceipt({
        services: picked, requests, pack, tip, pay, address: address ? (address.summary || fmtAddr(address)) : '',
      });
      setDone(r.orderId); window.scrollTo({ top: 0 });
    } catch (e) { setErr(e.message || 'Could not place the order. Please try again.'); } finally { setBusy(false); }
  };

  const progress = done ? 100 : ((step + 1) / STEPS.length) * 100;

  return (
    <div className="bk">
      <TopBar progress={progress} steps={done ? [] : STEPS} step={step} onStep={goto} onClose={close} onBack={!done && step > 0 ? back : null} backLabel={step > 0 ? (STEPS[step - 1]?.label || 'Back') : 'Back'} />
      <div className={`bk-wrap ${!done && step >= 2 ? 'has-sum' : ''}`}>
        {done ? <Success id={done} contact={contact} t={t} receipt={receipt} toast={showToast} onTrack={() => openTracker(done)} onHome={close} />
          : step === 0 ? <AddressStep addresses={addresses} setAddresses={setAddresses} selectedId={selectedId} setSelectedId={setSelectedId} onNext={next} toast={showToast} prefill={prefill} />
          : step === 1 ? <ContactStep c={contact} setC={setContact} onNext={next} />
          : step === 2 ? <ServicesStep services={servicesList} picked={picked} setPicked={setPicked} requests={requests} setRequests={setRequests} pack={pack} onRemovePack={() => setPack(null)} onNext={next} />
          : step === 3 ? <SlotsStep t={t} setT={setT} onNext={next} />
          : <ReviewStep services={servicesList} picked={picked} requests={requests} pack={pack} address={address} contact={contact} t={t} promo={promo} setPromo={setPromo} tip={tip} setTip={setTip} vipAsk={vipAsk} setVipAsk={setVipAsk} isPlusMember={isPlusMember} pay={pay} setPay={setPay} goto={goto} onConfirm={confirm} busy={busy} err={err} />}

        {/* desktop summary rail */}
        {!done && step >= 2 && (
          <aside className="bk-sum">
            <div className="bk-card">
              <h3><ShoppingBag size={18} color="#1C61E4" /> Your order</h3>
              {pack && <div className="bk-line"><span>{pack.name} · {pack.count} {pack.label}</span><b>£{pack.price.toFixed(2)}</b></div>}
              {picked.map((n) => <div className="bk-line" key={n}><span>{n}</span><span className="bk-tag">Counted at facility</span></div>)}
              {!picked.length && !pack && <p className="dc-mut" style={{ margin: '.2rem 0 .6rem', fontSize: '.86rem' }}>Nothing selected yet.</p>}
              {isPlusMember && <div className="bk-line"><span>VIP Plus+ 15% off</span><b style={{ color: '#059669' }}>Applied</b></div>}
              {promo.code && <div className="bk-line"><span>Promo {promo.code}</span><b style={{ color: '#059669' }}>Applied</b></div>}
              {tip > 0 && <div className="bk-line"><span>Driver tip</span><b>£{tip.toFixed(2)}</b></div>}
              <div className="tot"><span>To pay now</span><b>£0.00</b></div>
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
  const { site, servicesList = [] } = useCart();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard?.writeText(id); } catch { /* clipboard blocked */ }
    setCopied(true); toast?.(`Order number ${id} copied`); setTimeout(() => setCopied(false), 2000);
  };
  const r = receipt || { services: [], requests: {}, pack: null, tip: 0, pay: 'card_on_delivery', address: '' };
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
        {r.pack && <div className="ok-row"><span>{r.pack.name} · {r.pack.count} {r.pack.label}</span><b>£{r.pack.price.toFixed(2)}</b></div>}
        {r.services.map((n) => { const th = themeOf(n, servicesList); return <div className="ok-row" key={n}><span><img alt="" src={th.icon} className="ok-svc" style={{ background: th.bg }} />{n}{r.requests[n] && <small className="ok-req">“{r.requests[n]}”</small>}</span><b className="bk-tag">Counted at facility</b></div>; })}
        {r.tip > 0 && <div className="ok-row"><span>Driver tip</span><b>£{r.tip.toFixed(2)}</b></div>}
        <div className="ok-tot"><span>Total</span><b>{r.services.length ? 'Priced after counting' : `£${((r.pack?.price || 0) + r.tip).toFixed(2)}`}</b></div>
        <div className="ok-meta">
          {r.address && <div><i><MapPin size={16} /></i><span><small>Address</small>{r.address}</span></div>}
          <div><i><PayIcon size={16} /></i><span><small>Payment</small>{r.pay === 'cash_on_delivery' ? 'Cash on delivery' : 'Card on delivery'} · nothing charged yet</span></div>
        </div>
      </section>

      <div className="ok-btns">
        <button className="bk-cta" onClick={onTrack}><MapPin size={18} />TRACK THIS ORDER</button>
        <button className="bk-ghost" onClick={onHome}>Back to dashboard</button>
      </div>
      <p className="ok-help"><Phone size={14} /> Need to change something? Call <a href={telHref(site?.phone)}>{site?.phone}</a></p>
    </div>
  );
}
