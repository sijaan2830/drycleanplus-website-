import React from 'react';
import { Check, Package, CalendarCheck, Home, MapPin, RotateCcw, ChevronRight, ArrowRight, ClipboardList, PackageCheck, Sparkles, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { stepOf, labelOf, STEPS } from './orderStatus';

const ICONS = [ClipboardList, PackageCheck, Sparkles, Truck, Home];
const slot = (s = '') => s.replace(/\s*-\s*/, '–');

/* Slim order card: header (number · items · total · status), slim 5-step row,
   one-line collection → delivery, address + action. `compact` hides the steps. */
export default function OrderCard({ ord, compact, reorder }) {
  const { openTracker, openBookingWizard } = useCart();
  const bd = ord.bookingData || {};
  const num = ord.orderId || ord.id;
  const step = stepOf(ord.status);
  const done = step === 4;
  const total = Number(ord.transactionAmount || bd.totalPrice || 0);
  const items = Object.entries(bd.selectedItems || {}).filter(([k]) => k !== 'quick_bag').map(([, v]) => v);
  const services = Array.isArray(bd.selectedServices) ? bd.selectedServices : [];
  const count = items.reduce((n, i) => n + (Number(i.quantity) || 1), 0);
  // bag orders (app + website): the services picked; item orders: what was counted
  const what = items.length === 1 ? `${Number(items[0].quantity) || 1}× ${items[0].itemType || items[0].category || 'Item'}`
    : items.length ? `${count} items` : services.length ? services.join(' + ') : 'Bag order';
  const counted = !!(ord.pricing && ord.pricing.final != null);
  const amount = ord.type === 'quick_bag' && !counted ? 'Priced at facility' : `£${Number(counted ? ord.pricing.final : total).toFixed(2)}`;
  const addr = bd.selectedAddress || bd.deliveryAddress;
  const st = done ? 'done' : step >= 2 ? 'live' : '';
  const track = (e) => { e?.stopPropagation(); openTracker(num); };
  const again = (e) => {
    e.stopPropagation();
    // pre-pick the same services in the booking flow
    const prev = services.length ? services : [...new Set(items.map((i) => i.category).filter(Boolean))];
    openBookingWizard(null, { services: prev });
  };

  return (
    <article className={`os ${compact ? 'compact' : ''} ${done ? 'is-done' : ''}`} role="button" tabIndex={0} onClick={track} onKeyDown={(e) => e.key === 'Enter' && track(e)}>
      <div className="os-head">
        <span className="os-ic">{done ? <Check size={18} strokeWidth={3} /> : <Package size={18} />}</span>
        <div className="os-t"><b>Order #{num}</b><small>{what} · <em>{amount}</em></small></div>
        <span className={`os-st ${st}`}><i />{labelOf(ord.status)}</span>
      </div>

      {!compact && (
        <ol className="os-steps" aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
          {STEPS.map((s, i) => { const I = ICONS[i]; const cls = i < step || done ? 'done' : i === step ? 'now' : ''; return (
            <li key={s} className={cls}><i>{cls === 'done' ? <Check size={11} strokeWidth={3.5} /> : <I size={11} strokeWidth={2.4} />}</i><span>{s}</span></li>); })}
        </ol>
      )}

      <div className="os-when">
        <span><CalendarCheck size={14} /><b>{bd.collectionDate || 'Scheduled'}</b>{bd.collectionTime && <em>{slot(bd.collectionTime)}</em>}</span>
        <ArrowRight size={14} className="arr" />
        <span><Home size={14} /><b>{bd.deliveryDate || 'Scheduled'}</b>{bd.deliveryTime && <em>{slot(bd.deliveryTime)}</em>}</span>
      </div>

      <div className="os-foot">
        {addr?.line1 ? <span className="os-addr"><MapPin size={13} />{addr.line1}{addr.postalCode ? `, ${addr.postalCode}` : ''}</span> : <span />}
        <div className="os-acts">
          {(reorder || done) && <button className="os-btn sec" onClick={again}><RotateCcw size={13} />Reorder</button>}
          <button className="os-btn pri" onClick={track}>{done ? 'Details' : 'Track'}<ChevronRight size={14} /></button>
        </div>
      </div>
    </article>
  );
}
