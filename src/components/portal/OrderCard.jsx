import React from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import TrackStepper from './TrackStepper';
import { stepOf, labelOf } from './orderStatus';

export default function OrderCard({ ord, compact, reorder }) {
  const { openTracker, addToCart, openBookingWizard } = useCart();
  const bd = ord.bookingData || {};
  const num = ord.orderId || ord.id;
  const step = stepOf(ord.status);
  const total = Number(ord.transactionAmount || bd.totalPrice || 0);
  const again = (e) => {
    e.stopPropagation();
    Object.entries(bd.selectedItems || {}).forEach(([k, i]) => addToCart({ id: k, name: i.itemType || i.category || 'Item', price: Number(i.price) || 0 }));
    openBookingWizard();
  };
  return (
    <div className="dc-card dc-order" role="button" tabIndex={0} onClick={() => openTracker(num)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '.5rem' }}>
        <b style={{ fontFamily: 'Outfit', fontSize: '1.08rem' }}>Order #{num}</b>
        <span className="dc-pill">{labelOf(ord.status)}</span>
      </div>
      {!compact && <TrackStepper step={step} />}
      <div className="dc-meta">
        <div><small>Collection</small><b>{bd.collectionDate || 'Scheduled'}</b></div>
        <div><small>Delivery</small><b>{bd.deliveryDate || 'Scheduled'}</b></div>
        <div><small>Total</small><b style={{ color: '#1C61E4' }}>£{total.toFixed(2)}</b></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '.8rem' }}>
        <span className="dc-mut">{Object.keys(bd.selectedItems || {}).length || 1} item(s)</span>
        {reorder ? <button className="dc-btn" onClick={again}><RotateCcw size={15} />Reorder</button>
          : <span style={{ color: '#1C61E4', fontWeight: 800, display: 'flex', alignItems: 'center' }}>Track live <ChevronRight size={16} /></span>}
      </div>
    </div>
  );
}
