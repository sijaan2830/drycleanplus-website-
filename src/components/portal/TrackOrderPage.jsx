import React, { useEffect, useState, useCallback } from 'react';
import { Search, Loader2, MapPin, Phone, MessageSquare, AlertTriangle, ArrowLeft, Link2, Check, CalendarClock, Truck, Package, Pencil, ChevronRight, Receipt, Radio, Clock, AlertCircle } from 'lucide-react';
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

/* Facility counted items or found damage → customer reviews and approves the new bill */
function ApprovalCard({ order, intake, phone, onApproved }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const a = order.approval || {};

  // Extract counted items from order.items, intake, or approval extras
  const rawList = (Array.isArray(order.items) && order.items.length) ? order.items :
                 (Array.isArray(intake?.lines) && intake.lines.length) ? intake.lines :
                 (Array.isArray(a.extras) && a.extras.length) ? a.extras : [];

  const items = rawList.map(itm => ({
    name: itm.name || itm.itemType || itm.category || 'Item',
    qty: Number(itm.qty || itm.quantity || itm.actual || 1),
    price: Number(itm.unitPrice || itm.price || 0),
  })).filter(it => it.qty > 0);

  const subtotal = items.reduce((sum, it) => sum + (it.price * it.qty), 0);
  const serviceFeeEnabled = order.serviceFeeEnabled !== false;
  const serviceFee = serviceFeeEnabled ? Number(order.serviceFee ?? a.serviceFee ?? order.pricing?.serviceFee ?? 2.99) : 0;
  const deliveryFeeEnabled = order.deliveryFeeEnabled === true;
  const deliveryFee = deliveryFeeEnabled ? Number(order.deliveryFee ?? a.deliveryFee ?? order.pricing?.deliveryFee ?? 0) : 0;

  const computedTotal = subtotal + serviceFee + deliveryFee;
  const newTotal = Number(a.amount ?? order.transactionAmount ?? order.totalAmount ?? (computedTotal > 0 ? computedTotal : subtotal));
  const prevTotal = Number(a.previousAmount ?? order.pricing?.estimated ?? order.bookingData?.totalPrice ?? 0);
  const delta = newTotal - prevTotal;

  const approve = async () => {
    setBusy(true);
    setErr('');
    try {
      await approveOrderChanges(order.id);
      if (onApproved) onApproved();
    } catch {
      setErr('Couldn’t send your approval — please call us.');
    } finally {
      setBusy(false);
    }
  };

  const note = a.notes || a.note;

  return (
    <div className="trk-appr-pro">
      {/* Top Banner */}
      <div className="trk-appr-top">
        <div className="trk-appr-icon">
          <Clock size={18} />
        </div>
        <div className="trk-appr-titles">
          <span className="trk-appr-kicker">ACTION REQUIRED</span>
          <span className="trk-appr-main">Review &amp; Approve Counted Items</span>
        </div>
        {delta !== 0 && (
          <span className={`trk-delta-badge ${delta > 0 ? 'plus' : 'minus'}`}>
            {delta > 0 ? '+' : ''}{money(delta)}
          </span>
        )}
      </div>

      <div className="trk-appr-body">
        <p className="trk-appr-desc">
          Our facility team has counted and inspected your clothes. Please check the itemized breakdown below:
        </p>

        {note && (
          <div className="trk-appr-note">
            <b>Inspector note:</b> {note}
          </div>
        )}

        {items.length > 0 && (
          <div className="trk-items-box">
            <span className="trk-items-hdr">COUNTED GARMENTS ({items.length})</span>
            {items.map((it, i) => (
              <div className="trk-item-row" key={i}>
                <span className="trk-item-name">{it.name}</span>
                <span className="trk-item-qty">x{it.qty}</span>
                <span className="trk-item-price">{money(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Pricing breakdown */}
        <div className="trk-summary-box">
          {items.length > 0 && (
            <div className="trk-sum-row">
              <span>Garments Subtotal</span>
              <b>{money(subtotal)}</b>
            </div>
          )}
          {serviceFeeEnabled && serviceFee > 0 && (
            <div className="trk-sum-row">
              <span>Service Fee</span>
              <b>{money(serviceFee)}</b>
            </div>
          )}
          {deliveryFeeEnabled && deliveryFee > 0 && (
            <div className="trk-sum-row">
              <span>Delivery Fee</span>
              <b>{money(deliveryFee)}</b>
            </div>
          )}
          {prevTotal > 0 && prevTotal !== newTotal && (
            <div className="trk-sum-row">
              <span>Original estimate</span>
              <s>{money(prevTotal)}</s>
            </div>
          )}
          {delta !== 0 && (
            <div className="trk-sum-row">
              <span>Adjustment</span>
              <span className={delta > 0 ? 'text-warn' : 'text-ok'}>
                {delta > 0 ? '+' : ''}{money(delta)}
              </span>
            </div>
          )}
          <div className="trk-sum-row total">
            <span>New Total</span>
            <b>{money(newTotal)}</b>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="trk-appr-actions">
          <button className="trk-btn-approve" disabled={busy} onClick={approve}>
            {busy ? <Loader2 size={16} className="spin" /> : <Check size={16} strokeWidth={2.5} />}
            Approve &amp; Clean
          </button>
          <a className="trk-btn-call" href={telHref(phone)}>
            <Phone size={15} />
            Call us
          </a>
        </div>
        {err && <p className="trk-err">{err}</p>}
      </div>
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

  // Instant synchronous cache retrieval for zero-flash render
  const [order, setOrder] = useState(() => {
    try {
      if (activeTrackingOrderId) {
        const cached = sessionStorage.getItem(`dc_track_${String(activeTrackingOrderId).replace(/[\s-]+/g, '').toUpperCase()}`);
        if (cached) return JSON.parse(cached);
      }
    } catch {}
    return null;
  });

  const [live, setLive] = useState(null);
  const [history, setHistory] = useState([]);
  const [intake, setIntake] = useState(null);
  const [state, setState] = useState(() => order ? 'idle' : activeTrackingOrderId ? 'loading' : 'idle'); // idle | loading | missing

  const load = useCallback(async (v) => {
    const clean = (v || '').trim().toUpperCase();
    if (!clean) return;

    // 1. Instant cache hit
    try {
      const cached = sessionStorage.getItem(`dc_track_${clean.replace(/[\s-]+/g, '')}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        setOrder(parsed);
        setId(parsed.orderId || clean);
        setState('idle');
      } else if (!order) {
        setState('loading');
      }
    } catch {
      if (!order) setState('loading');
    }

    // 2. Real-time fetch & sync
    const mine = userOrders.find((o) => String(o.orderId || '').toUpperCase().replace(/[\s-]+/g, '') === clean.replace(/[\s-]+/g, ''));
    const doc = mine || await getOrderById(clean);
    if (doc) {
      setOrder(doc);
      setId(doc.orderId || clean);
      setState('idle');
      setActiveTrackingOrderId(doc.orderId || clean);
      try {
        sessionStorage.setItem(`dc_track_${clean.replace(/[\s-]+/g, '')}`, JSON.stringify(doc));
      } catch {}
      window.scrollTo({ top: 0 });
    } else {
      if (!order) {
        setOrder(null);
        setState('missing');
      }
    }
  }, [setActiveTrackingOrderId, userOrders, order]);

  const back = () => { setOrder(null); setActiveTrackingOrderId(null); setId(''); setState('idle'); };

  useEffect(() => { if (activeTrackingOrderId) load(activeTrackingOrderId); }, []); // eslint-disable-line

  // Cache updates whenever order changes
  useEffect(() => {
    if (order?.orderId) {
      try {
        sessionStorage.setItem(`dc_track_${String(order.orderId).replace(/[\s-]+/g, '').toUpperCase()}`, JSON.stringify(order));
      } catch {}
    }
  }, [order]);

  // real time: the order, its history, what the facility counted, and the driver while on the way
  useEffect(() => {
    if (!order?.id) return undefined;
    return subscribeToOrderDoc(order.id, (d) => {
      if (d) {
        setOrder(d);
        try {
          sessionStorage.setItem(`dc_track_${String(d.orderId || '').replace(/[\s-]+/g, '').toUpperCase()}`, JSON.stringify(d));
        } catch {}
      }
    });
  }, [order?.id]);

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
      {state === 'loading' && (
        <div style={{ marginTop: '1.2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="dc-skeleton-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="dc-skeleton" style={{ width: '130px', height: '22px' }} />
              <div className="dc-skeleton" style={{ width: '80px', height: '22px', borderRadius: '999px' }} />
            </div>
            <div className="dc-skeleton" style={{ width: '65%', height: '14px' }} />
            <div className="dc-skeleton" style={{ width: '100%', height: '54px', borderRadius: '14px' }} />
          </div>
          <div className="dc-skeleton-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="dc-skeleton" style={{ width: '110px', height: '22px' }} />
              <div className="dc-skeleton" style={{ width: '70px', height: '22px', borderRadius: '999px' }} />
            </div>
            <div className="dc-skeleton" style={{ width: '50%', height: '14px' }} />
          </div>
        </div>
      )}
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
  const st = norm(order.status), step = stepOf(st);
  const onWay = isLive(st) && !['awaiting_approval', 'cleaning', 'at_facility', 'inspecting', 'cancelled'].includes(st);
  const delivery = step >= 3 || st.includes('deliver');
  const addr = (delivery ? bd.deliveryAddress : bd.selectedAddress) || bd.selectedAddress || {};
  const owner = !!user?.uid && user.uid === order.userId;
  const items = Object.entries(bd.selectedItems || {}).filter(([k]) => k !== 'quick_bag').map(([, v]) => v);
  const services = Array.isArray(bd.selectedServices) ? bd.selectedServices : [];
  const counted = (Array.isArray(order.items) && order.items.length ? order.items :
                   Array.isArray(intake?.lines) && intake.lines.length ? intake.lines : []).map((l) => ({
    name: l.name || l.itemType || l.category || 'Item',
    actual: Number(l.actual || l.qty || l.quantity || 1),
    price: Number(l.unitPrice || l.price || 0),
  })).filter((l) => l.actual > 0);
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
        {onWay && st !== 'cancelled' && <span className="tk-badge"><i />Live</span>}
        <TrackStepper step={step} />
      </section>

      {st === 'awaiting_approval' && (
        <ApprovalCard
          order={order}
          intake={intake}
          phone={phone}
          onApproved={() => setOrder((prev) => prev ? ({ ...prev, status: 'cleaning', approval: { ...prev.approval, status: 'approved' } }) : null)}
        />
      )}

      {onWay && !isProblem(st) && <LiveDriverMap big data={live} order={order} phone={phone} />}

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
