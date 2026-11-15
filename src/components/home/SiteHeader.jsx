import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, ShoppingBag, ChevronRight, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import DrycleanPlusLogo from '../DrycleanPlusLogo';

/* Public site header: logo · main links · Log in · Schedule pickup. Mobile gets a slide-down menu. */
export default function SiteHeader() {
  const { navigateTo, openBookingWizard, openTracker, startLoginTransition, isLoggedIn, setIsB2BModalOpen, totalItemCount, setIsCartOpen, currentPage } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  useEffect(() => { const f = () => window.innerWidth > 1120 && setOpen(false); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);

  const go = (fn) => () => { setOpen(false); fn(); };
  const LINKS = [
    ['how-it-works', 'How it works', () => navigateTo('how-it-works')],
    ['services-directory', 'Prices & Services', () => navigateTo('services-directory')],
    ['about', 'About us', () => navigateTo('about')],
    ['business', 'For business', () => setIsB2BModalOpen(true)],
  ];
  const account = isLoggedIn ? () => navigateTo('dashboard') : () => startLoginTransition('login');

  return (
    <header className={`sh ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="sh-in">
        <a href="/" className="sh-logo" onClick={(e) => { e.preventDefault(); setOpen(false); navigateTo('home'); }} aria-label="DryClean Plus home"><DrycleanPlusLogo size="md" /></a>
        <nav className="sh-nav" aria-label="Main">
          {LINKS.map(([id, l, fn]) => <button key={id} className={currentPage === id || (id === 'services-directory' && currentPage === 'pricing') ? 'on' : ''} onClick={fn}>{l}</button>)}
        </nav>
        <div className="sh-r">
          <button className="sh-link sh-track" onClick={() => openTracker()}><MapPin size={17} />Track order</button>
          <button className="sh-link sh-login" onClick={account}>{isLoggedIn ? 'My account' : 'Log in'}</button>
          {totalItemCount > 0 && <button className="sh-bag" onClick={() => setIsCartOpen(true)} aria-label={`Basket, ${totalItemCount} items`}><ShoppingBag size={19} /><em>{totalItemCount}</em></button>}
          <button className="sh-cta" onClick={() => openBookingWizard()}>Schedule pickup</button>
          <button className="sh-burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>

      {open && <div className="sh-menu">
        {LINKS.map(([id, l, fn]) => <button key={id} onClick={go(fn)}>{l}<ChevronRight size={18} /></button>)}
        <button onClick={go(() => openTracker())}><span><MapPin size={18} />Track order</span><ChevronRight size={18} /></button>
        <button onClick={go(account)}><span><User size={18} />{isLoggedIn ? 'My account' : 'Log in'}</span><ChevronRight size={18} /></button>
        <button className="sh-menu-cta" onClick={go(() => openBookingWizard())}>Schedule pickup</button>
      </div>}
    </header>
  );
}
