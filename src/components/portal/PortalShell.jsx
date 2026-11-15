import React, { useState } from 'react';
import { Menu, X, Home, Package, MapPin, Tag, RotateCcw, Crown, Gift, Percent, HelpCircle, Phone, LogOut, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import DrycleanPlusLogo from '../DrycleanPlusLogo';

const NAV = [
  ['dashboard', 'Home', Home], ['my-orders', 'My orders', Package], ['track-order', 'Track order', MapPin],
  ['pricing', 'Prices & services', Tag], ['repeat-orders', 'Repeat orders', RotateCcw], ['prepaid-packs', 'Prepaid packs', Gift],
  ['promotions', 'Promotions & vouchers', Percent], ['vip', 'VIP club', Crown], ['help', 'Help & FAQs', HelpCircle], ['support', 'Driver support', Phone],
];
const GROUPS = [['Overview', 0, 3], ['Shop', 3, 6], ['Rewards', 6, 8], ['Support', 8, 10]];
const TITLES = {
  dashboard: 'Dashboard', 'my-orders': 'My orders', 'repeat-orders': 'Repeat orders', 'track-order': 'Track order', 'new-order': 'New order',
  pricing: 'Prices & services', 'services-directory': 'Prices & services', 'prepaid-packs': 'Prepaid packs', 'how-it-works': 'How it works',
  promotions: 'Promotions & vouchers', vip: 'VIP club', help: 'Help & FAQs', support: 'Driver support',
};

export const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
export const initialsOf = (n = '') => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'DC';

export function Avatar({ user, size = 42 }) {
  const name = user?.displayName || user?.name || '';
  return (
    <span className="dc-ava" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
      {user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : initialsOf(name)}
    </span>
  );
}

// Desktop: sidebar + top bar. Mobile: compact header + bottom tab bar with a centre "+" button.
export default function PortalShell({ children }) {
  const { currentPage, navigateTo, logoutUser, openBookingWizard, user, totalItemCount, setIsCartOpen } = useCart();
  const [open, setOpen] = useState(false);
  const go = (p) => { setOpen(false); navigateTo(p); };
  const isOn = (p) => currentPage === p || (p === 'dashboard' && !NAV.some((n) => n[0] === currentPage));
  const name = user?.displayName || user?.name || 'Welcome';
  const first = name.split(' ')[0];
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const Bag = ({ className = 'dc-icon-btn' }) => (
    <button className={className} onClick={() => setIsCartOpen(true)} aria-label={`Basket, ${totalItemCount} items`}>
      <ShoppingBag size={19} />{totalItemCount > 0 && <em>{totalItemCount}</em>}
    </button>
  );

  return (
    <div className="dc-page dc-has-nav dc-shell">
      {/* ===== Desktop sidebar ===== */}
      <aside className="dc-side" aria-label="Portal navigation">
        <a href="#" className="dc-side-logo" onClick={(e) => { e.preventDefault(); go('dashboard'); }}><DrycleanPlusLogo size="md" /></a>
        {GROUPS.map(([label, a, b]) => (
          <React.Fragment key={label}>
            <div className="dc-side-lbl">{label}</div>
            {NAV.slice(a, b).map(([p, l, I]) => <button key={p} className={`dc-nav ${isOn(p) ? 'on' : ''}`} onClick={() => go(p)}><I size={19} />{l}</button>)}
          </React.Fragment>
        ))}
        <div className="dc-side-cta">
          <b>Need a collection?</b>
          <p>Book in 60 seconds. Eco-clean, back in 24h.</p>
          <button className="dc-btn" onClick={() => openBookingWizard()}><Plus size={16} />Place order</button>
        </div>
        <div className="dc-user">
          <Avatar user={user} size={40} />
          <div><b>{name}</b><small>{user?.email}</small></div>
          <button onClick={logoutUser} aria-label="Log out" title="Log out"><LogOut size={18} /></button>
        </div>
      </aside>

      <div className="dc-main">
        {/* ===== Desktop top bar ===== */}
        <div className="dc-bar">
          <div>
            <h1>{isOn('dashboard') ? `${greeting()}, ${first} 👋` : TITLES[currentPage] || 'Dashboard'}</h1>
            <p>{isOn('dashboard') ? today : 'DryClean Plus customer portal'}</p>
          </div>
          <div className="dc-bar-r">
            <Bag />
            <button className="dc-btn" onClick={() => openBookingWizard()}><Plus size={16} />Place order</button>
            <Avatar user={user} />
          </div>
        </div>

        {/* ===== Mobile header ===== */}
        <header className="dc-top"><div>
          <div className="dc-top-who" onClick={() => go('dashboard')} role="button" tabIndex={0}>
            <Avatar user={user} size={40} />
            <div><small>{greeting()}</small><b>{isOn('dashboard') ? first : TITLES[currentPage] || first}</b></div>
          </div>
          <div style={{ display: 'flex', gap: '.5rem' }}>
            <Bag />
            <button className="dc-icon-btn" onClick={() => setOpen(true)} aria-label="Menu"><Menu size={19} /></button>
          </div>
        </div></header>

        {/* ===== Slide-out menu (mobile / tablet) ===== */}
        {open && <><div className="dc-scrim" onClick={() => setOpen(false)} />
          <aside className="dc-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.2rem .2rem 1rem' }}>
              <div style={{ display: 'flex', gap: '.7rem', alignItems: 'center', minWidth: 0 }}>
                <Avatar user={user} size={44} />
                <div style={{ minWidth: 0 }}><b style={{ fontFamily: 'Outfit', fontSize: '1.05rem', display: 'block' }}>{name}</b><div className="dc-mut" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div></div>
              </div>
              <button className="dc-icon-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
            </div>
            {NAV.map(([p, label, I]) => <button key={p} className={`dc-nav ${isOn(p) ? 'on' : ''}`} onClick={() => go(p)}><I size={19} />{label}</button>)}
            <div className="dc-side-cta" style={{ margin: '1rem 0 .6rem 0' }}>
              <b>Need a collection?</b>
              <p>Book in 60 seconds. Eco-clean, back in 24h.</p>
              <button className="dc-btn" onClick={() => { setOpen(false); openBookingWizard(); }}><Plus size={16} />Place order</button>
            </div>
            <button className="dc-nav" style={{ marginTop: 'auto', color: '#e5262d' }} onClick={logoutUser}><LogOut size={19} />Log out</button>
          </aside></>}

        <div className="dc-enter" key={currentPage}>{children}</div>
      </div>

      {/* ===== Mobile bottom tab bar ===== */}
      <nav className="dc-bottom" aria-label="Main">
        {[['dashboard', 'Home', Home], ['my-orders', 'Orders', Package]].map(([p, l, I]) => (
          <button key={p} className={isOn(p) ? 'on' : ''} onClick={() => go(p)}><I size={21} />{l}</button>))}
        <button className="dc-fab" onClick={() => openBookingWizard()} aria-label="Place order"><i><Plus size={26} /></i><span>Order</span></button>
        {[['track-order', 'Track', MapPin], ['pricing', 'Prices', Tag]].map(([p, l, I]) => (
          <button key={p} className={isOn(p) ? 'on' : ''} onClick={() => go(p)}><I size={21} />{l}</button>))}
      </nav>
    </div>
  );
}
