import React, { useEffect, useState, useCallback } from 'react';
import { Search, Loader2, MapPin, Phone, MessageSquare, AlertTriangle, ArrowLeft, Link2, Check, CalendarClock, Truck, Package, Pencil, ChevronRight, Receipt, Radio } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { getOrderById, subscribeToOrderDoc, subscribeToLiveTracking, subscribeToOrderHistory, subscribeToIntake, approveOrderChanges, updateHandoff } from '../../services/firebase';
import TrackStepper from './TrackStepper';
import LiveDriverMap from './LiveDriverMap';
import { telHref } from '../../data/siteDefaults';
import { HANDOFF } from '../booking/SlotsStep';
import { stepOf, labelOf, descOf, isLive, isDone, isProblem, norm } from './orderStatus';

const money = (v) => `£${Number(v || 0).toFixed(2)}`;
const when = (ts) => {
  const d = ts?.toDate ? ts.toDate() : ts ? new Date(ts) : null;
  if (!d || isNaN(d)) return '';
  return `${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
};
const WHO = { driver: 'Driver', intake: 'Facility', dispatch: 'Our team', admin: 'Our team', customer: 'You', system: '' };

/* Facility found extra items / damage → customer approves the new total. */
function ApprovalCard({ order, canApprove, phone }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const a = order.approval || {};
  const extras = Array.isArray(a.extras) ? a.extras : [];
  const approve = async () => { setBusy(true); setErr(''); try { await approveOrderChanges(order.id); } catch { setErr('Couldn’t send your approval — please call us.'); } finally { setBusy(false); } };
  const why = [extras.length && `We found ${extras.length} extra item${extras.length === 1 ? '' : 's'} in your bag`, a.damageCount && `${a.damageCount} item${a.damageCount === 1 ? '' : 's'} with stains or damage were photographed`].filter(Boolean).join(', and ');
  return (
    <div className="trk-appr">
      <div className="trk-appr-h"><span><AlertTriangle size={20} /></span><b>Please approve before we clean</b></div>
      <p>{why || 'Our team found something that changes your order'}.</p>
      {extras.map((e, i) => <div className="dc-row" key={i}><span>{e.qty || 1} × {e.name}</span><b>{money(e.price)}</b></div>)}
      {a.amount != null && <div className="trk-appr-total"><span>New total</span>{a.previousAmount != null && a.previousAmount !== a.amount && <s>{money(a.previousAmount)}</s>}<b>{money(a.amount)}</b></div>}
      <div className="trk-appr-btns">
        <a className="trk-ghost" href={telHref(phone)}><Phone size={16} />Call us</a>
        {canApprove && <button className="trk-ok" disabled={busy} onClick={approve}>{busy ? <Loader2 size={16} className="spin" /> : null}Approve &amp; clean</button>}
      </div>
      {!canApprove && <p className="dc-mut" style={{ marginTop: '.6rem' }}>Sign in with the account that placed this order to approve online, or call us.</p>}
      {err && <p className="trk-err">{err}</p>}
    </div>
  );
}

/* How the bags are handed over — the customer can change it until the driver is done. */
function HandoffRow({ order, kind, canEdit }) {
  const bd = order.bookingData || {};
  const current = kind === 'delivery' ? (bd.deliveryHandoff || bd.deliveryMethod) : (bd.collectionHandoff || bd.collectionMethod);
  const [open, setOpen] = useState(false), [pick, setPick] = useState(current || ''), [note, setNote] = useState(order.customerNote || ''), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const options = HANDOFF[kind].map(([, l]) => l);
  if (current && !options.includes(current)) options.unshift(current);
  const save = async () => {
    setBusy(true); setErr('');
    try { await updateHandoff(order, kind, pick, note.trim()); setOpen(false); } catch { setErr('Couldn’t save — please call us.'); } finally { setBusy(false); }
  };
  return (
    <div className="tk-hand">
      <div className="tk-hand-row">
        <span className="ic">{kind === 'delivery' ? <Truck size={17} /> : <Package size={17} />}</span>
        <span className="tx"><small>{kind === 'delivery' ? 'Delivery method' : 'Collection method'}</small><b>{current || 'Not set'}</b></span>
        {canEdit && <button type="button" className="tk-edit" onClick={() => setOpen(!open)} aria-label="Change"><Pencil size={15} /></button>}
      </div>
      {open && <div className="tk-hand-pick">
        {options.map((o) => <button type="button" key={o} className={pick === o ? 'on' : ''} onClick={() => setPick(o)}><i />{o}</button>)}
        <input className="dc-in" value={note} maxLength={140} onChange={(e) => setNote(e.target.value)} placeholder="Note for the driver (optional) — e.g. blue door, ring twice" />
        <div className="tk-hand-btns"><button type="button" className="trk-ghost" onClick={() => setOpen(false)}>Cancel</button><button type="button" className="trk-ok" disabled={busy || !pick} onClick={save}>{busy && <Loader2 size={16} className="spin" />}Save</button></div>
        {err && <p className="trk-err">{err}</p>}
      </div>}
    </div>
  );
}

/* Track page — the order number in the address (/track/DC26000050) opens it directly,
   signed-in customers pick from their active orders, guests type the number. */
export default function TrackOrderPage() {
  const { activeTrackingOrderId, setActiveTrackingOrderId, openBookingWizard, user, site, userOrders = [], showToast } = useCart();
  const [id, setId] = useState(activeTrackingOrderId || '');
  const [order, setOrder] = useState(null);
  const [live, setLive] = useState(null);
  const [history, setHistory] = useState([]);
  const [intake, setIntake] = useState(null);
  const [state, setState] = useState(activeTrackingOrderId ? 'loading' : 'idle'); // idle | loading | missing

  const load = useCallback(async (v) => {
    const clean = (v || '').trim().toUpperCase();
    if (!clean) return;
    setState('loading');
    // a signed-in customer's own orders are already loaded — no need to look them up
    const mine = userOrders.find((o) => String(o.orderId || '').toUpperCase().replace(/[\s-]+/g, '') === clean.replace(/[\s-]+/g, ''));
    const doc = mine || await getOrderById(clean);
    if (doc) { setOrder(doc); setId(doc.orderId); setState('idle'); setActiveTrackingOrderId(doc.orderId); window.scrollTo({ top: 0 }); }
    else { setOrder(null); setState('missing'); }
  }, [setActiveTrackingOrderId, userOrders]);
  const back = () => { setOrder(null); setActiveTrackingOrderId(null); setId(''); setState('idle'); };

  useEffect(() => { if (activeTrackingOrderId) load(activeTrackingOrderId); }, []); // eslint-disable-line
  // real time: the order, its history, what the facility counted, and the driver while on the way
  useEffect(() => { if (!order?.id) return undefined; return subscribeToOrderDoc(order.id, (d) => d && setOrder(d)); }, [order?.id]);
  useEffect(() => { setHistory([]); if (!order?.id) return undefined; return subscribeToOrderHistory(order.id, setHistory); }, [order?.id]);
  useEffect(() => { setIntake(null); if (!order?.id) return undefined; return subscribeToIntake(order.id, setIntake); }, [order?.id]);
  useEffect(() => { setLive(null); if (!order?.orderId) return undefined; return subscribeToLiveTracking(order.orderId, setLive); }, [order?.orderId]);

  const phone = site?.phone || '+44 7424 866802', tel = String(phone).replace(/[^+\d]/g, '');
  const active = userOrders.filter((o) => !isDone(o.status));

  /* ------------------------------------------------------------- no order open */
  if (!order) return (
    <div className="dc-page"><div className="dc-wrap tk" style={{ maxWidth: 860 }}>
      <div className="dc-hero">
        <h1 className="dc-h1">Track your order</h1>
        <p style={{ opacity: .85, margin: '0 0 1rem' }}>Enter the order number from your confirmation to see live progress.</p>
        <form onSubmit={(e) => { e.preventDefault(); load(id); }} style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
          <input className="dc-in" style={{ flex: 1, minWidth: 200, margin: 0, textTransform: 'uppercase' }} placeholder="e.g. DC26000050" value={id} onChange={(e) => setId(e.target.value)} aria-label="Order number" />
          <button className="dc-btn" style={{ background: '#FDE047', color: '#0B1F5B', boxShadow: 'none' }} disabled={state === 'loading'}>
            {state === 'loading' ? <Loader2 size={16} className="spin" /> : <Search size={16} />} Track
          </button>
        </form>
      </div>
      {state === 'loading' && !id && <div className="dc-card" style={{ marginTop: '1.2rem', textAlign: 'center' }}><Loader2 className="spin" /></div>}
      {state === 'missing' && <div className="dc-card" style={{ marginTop: '1.2rem', textAlign: 'center' }}><h3 className="dc-h2">No order found</h3><p className="dc-mut">Check the number and try again. It looks like DC26000050.</p></div>}
      {active.length > 0 && <>
        <h2 className="tk-h">Your active orders</h2>
        <div className="tk-picks">{active.map((o) => (
          <button type="button" key={o.id} className="tk-pick" onClick={() => load(o.orderId || o.id)}>
            <span className={`dot ${isLive(o.status) ? 'live' : ''}`} />
            <span className="tx"><b>#{o.orderId || o.id}</b><small>{labelOf(o.status)}{o.bookingData?.deliveryDate ? ` · back ${o.bookingData.deliveryDate}` : ''}</small></span>
            {isLive(o.status) && <em>Live</em>}<ChevronRight size={18} />
          </button>))}</div>
      </>}
      {state !== 'loading' && !active.length && <p className="dc-mut" style={{ textAlign: 'center', marginTop: '1.4rem' }}>No order yet? <a href="#" onClick={(e) => { e.preventDefault(); openBookingWizard(); }} style={{ color: '#1C61E4', fontWeight: 800 }}>Book a collection</a></p>}
    </div></div>
  );

  /* ------------------------------------------------------------- one order */
  const bd = order.bookingData || {};
  const st = norm(order.status), step = stepOf(st), onWay = !!live || isLive(st);
  const delivery = step >= 3 || st.includes('deliver');
  const addr = (delivery ? bd.deliveryAddress : bd.selectedAddress) || bd.selectedAddress || {};
  const owner = !!user?.uid && user.uid === order.userId;
  const items = Object.entries(bd.selectedItems || {}).filter(([k]) => k !== 'quick_bag').map(([, v]) => v);
  const services = Array.isArray(bd.selectedServices) ? bd.selectedServices : [];
  const counted = (intake?.lines || []).filter((l) => Number(l.actual) > 0);
  const priced = order.pricing?.final != null;
  const total = priced ? order.pricing.final : Number(order.transactionAmount || bd.totalPrice || 0);
  const bagPending = order.type === 'quick_bag' && !priced;
  const tip = Number(bd.tipAmount || order.tipAmount || 0);
  const paid = String(order.paymentStatus || bd.paymentStatus || '').startsWith('paid');
  const payWord = String(order.paymentMethod || bd.paymentMethod || '').includes('cash') ? 'Cash' : 'Card';
  const share = async () => {
    const url = `${window.location.origin}/track/${order.orderId}`;
    try { await navigator.clipboard?.writeText(url); showToast?.('Tracking link copied'); } catch { showToast?.(url); }
  };
  // history from the apps; if none is readable yet, show at least where it is now
  const steps = history.length ? history : [{ id: 'now', status: st, at: order.updatedAt || order.createdAt }];

  return (
    <div className="dc-page"><div className="dc-wrap tk" style={{ maxWidth: 900 }}>
      <div className="tk-top">
        <button type="button" className="tk-back" onClick={back}><ArrowLeft size={17} />Track another order</button>
        <button type="button" className="tk-share" onClick={share}><Link2 size={16} />Copy link</button>
      </div>

      {/* status hero */}
      <section className={`tk-hero ${isProblem(st) ? 'bad' : isDone(st) ? 'done' : onWay ? 'live' : ''}`}>
        <div className="tk-hero-t">
          <small>Order #{order.orderId}</small>
          <h1>{labelOf(st)}</h1>
          <p>{descOf(st)}</p>
        </div>
        {onWay && <span className="tk-badge"><i />Live</span>}
        <TrackStepper step={step} />
      </section>

      {onWay && <LiveDriverMap big data={live} order={order} phone={phone} />}
      {st === 'awaiting_approval' && <ApprovalCard order={order} phone={phone} canApprove={owner} />}

      <div className="tk-grid">
        {/* timeline */}
        <section className="dc-card tk-card">
          <h2><CalendarClock size={18} />Order history</h2>
          <ol className="tk-tl">
            {[...steps].reverse().map((h, i) => (
              <li key={h.id || i} className={i === 0 ? 'now' : ''}>
                <i>{i === 0 ? <Radio size={12} /> : <Check size={12} strokeWidth={3} />}</i>
                <div><b>{labelOf(h.status)}</b>{h.note && <p>{h.note}</p>}<small>{[when(h.at), WHO[h.byRole] ?? ''].filter(Boolean).join(' · ')}</small></div>
              </li>))}
          </ol>
          <p className="tk-livehint"><Radio size={14} />Updates the moment your order moves.</p>
        </section>

        <div className="tk-col">
          {/* when + where */}
          <section className="dc-card tk-card">
            <h2><Truck size={18} />Collection &amp; delivery</h2>
            <div className="tk-slots">
              <div><small>Collection</small><b>{bd.collectionDate || 'Scheduled'}</b><span>{bd.collectionTime}</span></div>
              <div><small>Delivery</small><b>{bd.deliveryDate || 'Scheduled'}</b><span>{bd.deliveryTime}</span></div>
            </div>
            {(addr.line1 || addr.postalCode) && <p className="tk-addr"><MapPin size={16} />{[addr.line1, addr.line2, addr.city, addr.postalCode].filter(Boolean).join(', ')}</p>}
            {step < 1 && <HandoffRow order={order} kind="collection" canEdit={owner} />}
            {step < 4 && <HandoffRow order={order} kind="delivery" canEdit={owner} />}
          </section>

          {/* bill */}
          <section className="dc-card tk-card">
            <h2><Receipt size={18} />{counted.length ? 'Your bill' : 'Your order'}</h2>
            {counted.length > 0
              ? counted.map((l, i) => <div className="tk-line" key={i}><span>{l.actual} × {l.name}</span><b>{money(l.actual * Number(l.price || 0))}</b></div>)
              : <>
                {services.map((n) => <div className="tk-line" key={n}><span>{n}{bd.serviceRequests?.[n] ? <small> · “{bd.serviceRequests[n]}”</small> : null}</span>{bagPending && <em>Counted at facility</em>}</div>)}
                {items.map((it, i) => <div className="tk-line" key={i}><span>{it.quantity || 1} × {it.itemType || it.category}</span><b>{money((it.quantity || 1) * Number(it.price || 0))}</b></div>)}
              </>}
            {tip > 0 && <div className="tk-line"><span>Driver tip</span><b>{money(tip)}</b></div>}
            <div className="tk-total"><span>{priced ? 'Total' : bagPending ? 'Total' : 'Estimated total'}</span><b>{bagPending ? 'After counting' : money(total)}</b></div>
            <p className="tk-pay">{paid ? <><Check size={14} strokeWidth={3} />Paid</> : `${payWord} on delivery · nothing charged yet`}</p>
          </section>

          {/* help */}
          <section className="dc-card tk-card tk-help">
            <div><b>Need help with this order?</b><small>Our team answers in minutes.</small></div>
            <a href={`tel:${tel}`} aria-label="Call us"><Phone size={18} /></a>
            <a href={`sms:${tel}?body=${encodeURIComponent(`Order ${order.orderId}: `)}`} aria-label="Text us"><MessageSquare size={18} /></a>
          </section>
        </div>
      </div>
    </div></div>
  );
}
