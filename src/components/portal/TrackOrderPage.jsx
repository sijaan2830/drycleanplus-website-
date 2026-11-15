import React, { useEffect, useState, useCallback } from 'react';
import { Search, Loader2, MapPin, CalendarClock, Phone } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { getOrderById } from '../../services/firebase';
import TrackStepper from './TrackStepper';
import { stepOf, labelOf } from './orderStatus';

// Works for guests (main website) and logged-in customers: type an order number, see live progress.
export default function TrackOrderPage() {
  const { activeTrackingOrderId, setActiveTrackingOrderId, openBookingWizard } = useCart();
  const [id, setId] = useState(activeTrackingOrderId || '');
  const [order, setOrder] = useState(null);
  const [state, setState] = useState('idle'); // idle | loading | missing

  const load = useCallback(async (v, quiet) => {
    const clean = (v || '').trim().toUpperCase();
    if (!clean) return;
    if (!quiet) setState('loading');
    const doc = await getOrderById(clean);
    if (doc) { setOrder(doc); setState('idle'); setActiveTrackingOrderId(clean); } else if (!quiet) { setOrder(null); setState('missing'); }
  }, [setActiveTrackingOrderId]);

  useEffect(() => { if (activeTrackingOrderId) load(activeTrackingOrderId); }, []); // eslint-disable-line
  useEffect(() => { if (!order) return; const t = setInterval(() => load(order.orderId, true), 30000); return () => clearInterval(t); }, [order, load]);

  const bd = order?.bookingData || {}, addr = bd.selectedAddress || {};
  const items = Object.values(bd.selectedItems || {});
  const step = order ? stepOf(order.status) : 0;
  const total = order ? Number(order.transactionAmount || bd.totalPrice || 0) : 0;

  return (
    <div className="dc-page"><div className="dc-wrap" style={{ maxWidth: 860 }}>
      <div className="dc-hero">
        <h1 className="dc-h1">Track your order</h1>
        <p style={{ opacity: .85, margin: '0 0 1rem' }}>Enter the order number from your confirmation to see live progress.</p>
        <form onSubmit={(e) => { e.preventDefault(); load(id); }} style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}>
          <input className="dc-in" style={{ flex: 1, minWidth: 200, margin: 0, textTransform: 'uppercase' }} placeholder="e.g. DC-10482" value={id} onChange={(e) => setId(e.target.value)} />
          <button className="dc-btn" style={{ background: '#FDE047', color: '#0B1F5B', boxShadow: 'none' }} disabled={state === 'loading'}>
            {state === 'loading' ? <Loader2 size={16} className="spin" /> : <Search size={16} />} Track
          </button>
        </form>
      </div>

      {state === 'missing' && <div className="dc-card" style={{ marginTop: '1.2rem', textAlign: 'center' }}><h3 className="dc-h2">No order found</h3><p className="dc-mut">Check the number and try again. It looks like DC-12345.</p></div>}

      {order && (
        <div className="dc-card" style={{ marginTop: '1.2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.5rem' }}>
            <div><div className="dc-mut">Order</div><h2 className="dc-h2" style={{ margin: 0 }}>#{order.orderId}</h2></div>
            <span className="dc-pill">{labelOf(order.status)}</span>
          </div>
          <TrackStepper step={step} />
          <div className="dc-meta">
            <div><small>Collection</small><b>{bd.collectionDate || 'Scheduled'}</b><div className="dc-mut">{bd.collectionTime}</div></div>
            <div><small>Delivery</small><b>{bd.deliveryDate || 'Scheduled'}</b><div className="dc-mut">{bd.deliveryTime}</div></div>
            <div><small>Total</small><b style={{ color: '#1C61E4' }}>£{total.toFixed(2)}</b></div>
          </div>
          {(addr.line1 || addr.postalCode) && <p className="dc-mut" style={{ display: 'flex', gap: '.4rem', marginTop: '.9rem' }}><MapPin size={16} />{[addr.line1, addr.city, addr.postalCode].filter(Boolean).join(', ')}</p>}
          {items.length > 0 && <div style={{ marginTop: '.6rem' }}>{items.map((it, i) => <div className="dc-row" key={i}><span>{it.itemType || it.category} × {it.quantity || 1}</span><b>£{Number(it.price || 0).toFixed(2)}</b></div>)}</div>}
          <p className="dc-mut" style={{ marginTop: '.8rem', display: 'flex', gap: '.4rem', alignItems: 'center' }}><CalendarClock size={15} /> Updates automatically every 30 seconds.</p>
        </div>
      )}
      {!order && state === 'idle' && <p className="dc-mut" style={{ textAlign: 'center', marginTop: '1.2rem' }}>No order yet? <a href="#" onClick={(e) => { e.preventDefault(); openBookingWizard(); }} style={{ color: '#1C61E4', fontWeight: 800 }}>Book a collection</a></p>}
    </div></div>
  );
}
