import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import OrderCard from './OrderCard';
import { stepOf, isDone } from './orderStatus';

// mode="repeat" shows past orders with a one-tap Reorder button
export default function MyOrdersPage({ mode }) {
  const { userOrders = [], isOrdersLoading, openBookingWizard, navigateTo } = useCart();
  const [tab, setTab] = useState('all');
  const repeat = mode === 'repeat';
  const list = userOrders.filter((o) => repeat ? stepOf(o.status) === 4 : tab === 'all' ? true : tab === 'active' ? !isDone(o.status) : isDone(o.status));
  return (
    <div className="dc-wrap" style={{ maxWidth: 820 }}>
      <h1 className="dc-h1">{repeat ? 'Repeat orders' : 'My orders'}</h1>
      <p className="dc-mut" style={{ marginBottom: '1rem' }}>{repeat ? 'Rebook a past order in one tap.' : 'Tap any order to see live progress.'}</p>
      {!repeat && <div className="dc-tabs">{['all', 'active', 'completed'].map((t) => <button key={t} className={`dc-tab ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}</button>)}</div>}
      <div className="dc-col">
        {isOrdersLoading ? (
          <>
            {[1, 2, 3].map((n) => (
              <div key={n} className="dc-skeleton-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="dc-skeleton" style={{ width: '130px', height: '22px' }} />
                  <div className="dc-skeleton" style={{ width: '80px', height: '24px', borderRadius: '999px' }} />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div className="dc-skeleton" style={{ width: '180px', height: '14px' }} />
                  <div className="dc-skeleton" style={{ width: '90px', height: '14px' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                  <div className="dc-skeleton" style={{ width: '70px', height: '24px' }} />
                  <div className="dc-skeleton" style={{ width: '100px', height: '36px', borderRadius: '12px' }} />
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            {list.map((o, i) => <OrderCard key={o.id || i} ord={o} reorder={repeat} />)}
            {!list.length && (
              <div className="dc-card" style={{ textAlign: 'center', padding: '2.8rem 1.2rem', borderRadius: '24px' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'var(--tint, #EEF4FF)', margin: '0 auto 1rem', display: 'grid', placeItems: 'center', color: '#1C61E4' }}>
                  <Package size={32} />
                </div>
                <h3 className="dc-h2" style={{ margin: '0 0 .4rem 0', fontSize: '1.25rem' }}>No active orders yet</h3>
                <p className="dc-mut" style={{ margin: '0 auto 1.4rem', maxWidth: 440, fontSize: '.9rem', lineHeight: 1.55 }}>
                  Schedule your next eco-friendly collection in seconds. Our 100% electric van will collect from your doorstep and return your freshly cleaned garments within 24 hours.
                </p>
                <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="dc-btn" onClick={() => navigateTo('pricing')}>Browse Price List</button>
                  <button className="dc-btn gold" onClick={() => openBookingWizard()}>Need a collection?</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
