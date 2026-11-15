import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Package, MapPin, Tag, RotateCcw, Crown, Gift, Percent, HelpCircle, Phone, LogOut, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import DrycleanPlusLogo from '../DrycleanPlusLogo';

const NAV = [
  ['dashboard', 'My orders', Home], ['my-orders', 'Order history', Package], ['track-order', 'Track order', MapPin],
  ['pricing', 'Prices & services', Tag], ['repeat-orders', 'Repeat orders', RotateCcw], ['prepaid-packs', 'Prepaid packs', Gift],
  ['promotions', 'Promotions & vouchers', Percent], ['vip', 'DrycleanPlus+', Crown], ['help', 'Help & FAQs', HelpCircle], ['support', 'Driver support', Phone],
];

export const initialsOf = (n = '') => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'DC';
export function Avatar({ user, size = 42 }) {
  const name = user?.displayName || user?.name || '';
  return <span className="dc-ava" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : initialsOf(name)}</span>;
}

// Laundryheap-style shell: simple header (logo · Place order · Prices & Services · Menu) + slide-out menu.
// Mobile keeps a bottom tab bar with a centre "+" for ordering.
export default function PortalShell({ children }) {
  const { currentPage, navigateTo, logoutUser, openBookingWizard, user, totalItemCount, setIsCartOpen } = useCart();
  const [open, setOpen] = useState(false);
  const go = (p) => { setOpen(false); navigateTo(p); };
  const isOn = (p) => currentPage === p || (p === 'dashboard' && !NAV.some((n) => n[0] === currentPage));
  const name = user?.displayName || user?.name || 'Welcome';

  // Prevent double scrollbars: lock main website scroll when slide bar is open
  useEffect(() => {
    if (open) {
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      const onKeyDown = (e) => {
        if (e.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }
  }, [open]);

  return (
    <div className="dc-page">
      <header className="dc-hdr">
        <div className="dc-hdr-in">
          <a href="#" className="dc-hdr-logo" onClick={(e) => { e.preventDefault(); go('dashboard'); }}><DrycleanPlusLogo size="md" /></a>
          <div className="dc-hdr-r">
            <button className="dc-hbtn gold" onClick={() => openBookingWizard()}>Place order</button>
            <button className="dc-hbtn line dc-hide-sm" onClick={() => go('pricing')}><Tag size={20} />Prices & Services</button>
            {totalItemCount > 0 && <button className="dc-hbtn line dc-bagbtn" onClick={() => setIsCartOpen(true)} aria-label={`Basket, ${totalItemCount} items`}><ShoppingBag size={20} /><em>{totalItemCount}</em></button>}
            <button className="dc-hbtn line" onClick={() => setOpen(true)} aria-label="Menu"><Menu size={22} /><span className="dc-hide-sm">Menu</span></button>
          </div>
        </div>
      </header>

      {open && (
        <>
          <div className="dc-scrim" onClick={() => setOpen(false)} />
          <aside className="dc-drawer" aria-label="Navigation menu">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '.2rem .2rem 1rem' }}>
              <div style={{ display: 'flex', gap: '.7rem', alignItems: 'center', minWidth: 0 }}>
                <Avatar user={user} size={44} />
                <div style={{ minWidth: 0 }}><b style={{ fontFamily: 'Outfit', fontSize: '1.05rem', display: 'block' }}>{name}</b><div className="dc-mut" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div></div>
              </div>
              <button className="dc-icon-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
            </div>
            {NAV.map(([p, label, I]) => {
              if (p === 'vip') {
                return (
                  <button
                    key={p}
                    className={`dc-nav dc-nav-vip ${isOn(p) ? 'on' : ''}`}
                    onClick={() => go(p)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.6rem',
                      background: isOn(p) ? '#ECFDF5' : 'linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 100%)',
                      border: '1.5px solid #BBF7D0',
                      borderRadius: '16px',
                      padding: '0.6rem 0.85rem',
                      margin: '0.25rem 0',
                      width: '100%',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 2px 6px rgba(16, 185, 129, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
                      <DrycleanPlusLogo size="sm" />
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
                        border: '1px solid #FCD34D',
                        color: '#92400E',
                        padding: '3px 8px',
                        borderRadius: '999px',
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        letterSpacing: '0.04em',
                        boxShadow: '0 1px 2px rgba(217, 119, 6, 0.15)',
                        flexShrink: 0
                      }}
                    >
                      <Crown size={12} color="#D97706" /> VIP
                    </span>
                  </button>
                );
              }
              return (
                <button key={p} className={`dc-nav ${isOn(p) ? 'on' : ''}`} onClick={() => go(p)}>
                  <I size={19} />{label}
                </button>
              );
            })}
            <button className="dc-nav" style={{ marginTop: 'auto', color: '#e5262d' }} onClick={logoutUser}><LogOut size={19} />Log out</button>
          </aside>
        </>
      )}

      <div className="dc-enter" key={currentPage}>{children}</div>

    </div>
  );
}
