import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, Check, Clock, Truck, Tag, Gift, MapPin, Sparkles,
  ArrowRight, X, Plus, Home, Smartphone, Download, Phone
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';
import PrepaidPackCard from './PrepaidPackCard';
import { themeOf, nameOf } from './booking/ServicesStep';
import { money, telHref } from '../data/siteDefaults';
import '../styles/qr-app.css';

const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const fromPrice = (s) => {
  const vals = (s?.items || []).map((x) => num(x.price)).filter(Boolean);
  return vals.length ? Math.min(...vals) : 0;
};
const turnaround = (s) => {
  const k = themeOf(nameOf(s), s).k;
  return k === 'special' ? 'Specialist' : k === 'duvet' || k === 'household' ? '48h care' : '24h express';
};

function detectMobileOS() {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}

export default function QrAppExperience() {
  const {
    site = {},
    servicesList = [],
    prepaidPacks = [],
    offers = [],
    isLoggedIn,
    navigateTo,
    openBookingWizard,
    openTracker,
  } = useCart();

  const platform = useMemo(() => detectMobileOS(), []);
  const appStoreUrl = 'https://apps.apple.com/app/id6797293315';
  const playStoreUrl = site.playStoreUrl || 'https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app';

  // Optional instant store redirect when ?store=1 or ?direct=1 is scanned
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('store') === '1' || params.get('direct') === '1') {
      if (platform === 'ios') window.location.replace(appStoreUrl);
      else if (platform === 'android') window.location.replace(playStoreUrl);
    }
  }, [platform, appStoreUrl, playStoreUrl]);

  const [picked, setPicked] = useState([]);
  const [priceTab, setPriceTab] = useState(0);
  const [query, setQuery] = useState('');
  const [trackId, setTrackId] = useState('');
  const [activeDock, setActiveDock] = useState('explore');

  const pricesRef = useRef(null);
  const packsRef = useRef(null);
  const trackRef = useRef(null);

  const freeTxt = money(site.freeDeliveryThreshold ?? 30);

  const toggleService = (svcName) => {
    setPicked((prev) => (prev.includes(svcName) ? prev.filter((x) => x !== svcName) : [...prev, svcName]));
  };

  const startBooking = (customServices = null) => {
    const chosen = customServices || (picked.length ? picked : []);
    openBookingWizard(null, chosen.length ? { services: chosen } : {});
  };

  const scrollToRef = (ref, dockKey) => {
    setActiveDock(dockKey);
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSvc = servicesList[Math.min(priceTab, Math.max(0, servicesList.length - 1))];
  const term = query.trim().toLowerCase();

  // Group items by item.category matching CartContext & PricesPage exact price structure
  const groupedPrices = useMemo(() => {
    const itemsSource = term
      ? servicesList.flatMap((s) =>
          (s.items || [])
            .filter((i) => i.name?.toLowerCase().includes(term) || nameOf(s).toLowerCase().includes(term))
            .map((i) => ({ ...i, _svc: nameOf(s) }))
        )
      : (activeSvc?.items || []).map((i) => ({ ...i, _svc: nameOf(activeSvc) }));

    const map = new Map();
    for (const item of itemsSource) {
      const groupName = term ? `${item._svc}${item.category ? ` · ${item.category}` : ''}` : (item.category || nameOf(activeSvc));
      if (!map.has(groupName)) map.set(groupName, []);
      map.get(groupName).push(item);
    }
    return Array.from(map.entries());
  }, [servicesList, activeSvc, term]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const cleaned = trackId.trim().toUpperCase();
    openTracker(cleaned || null);
  };

  return (
    <div className="qr-exp-root">
      {/* Smart OS App Store / Google Play Banner */}
      <div className="qr-smart-bar">
        <img src="/images/app_assets/app_icon.webp" alt="DrycleanPlus+" className="qr-smart-icon" />
        <div className="qr-smart-copy">
          <strong>
            {platform === 'ios'
              ? 'DrycleanPlus+ for iPhone'
              : platform === 'android'
              ? 'DrycleanPlus+ for Android'
              : 'DrycleanPlus+ Official App & Instant Booking'}
          </strong>
          <span>Order right below in 60s or get our mobile app</span>
        </div>
        <div className="qr-smart-btns">
          {platform === 'ios' ? (
            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-store-pill">
              <Download size={13} strokeWidth={2.8} /> App Store
            </a>
          ) : platform === 'android' ? (
            <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-store-pill">
              <Download size={13} strokeWidth={2.8} /> Google Play
            </a>
          ) : (
            <>
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-store-pill">iOS App</a>
              <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-store-pill">Android</a>
            </>
          )}
        </div>
      </div>

      <div className="qr-exp-shell">
        {/* Top Website Brand Bar */}
        <header className="qr-top-nav">
          <div className="qr-logo-pill" onClick={() => navigateTo('home')} title="Go to full website">
            <DrycleanPlusLogo size="sm" />
          </div>
          <div className="qr-top-links">
            <button type="button" className="qr-ghost-btn" onClick={() => navigateTo('home')}>
              <Home size={14} /> Main Site
            </button>
            <button type="button" className="qr-ghost-btn" onClick={() => navigateTo(isLoggedIn ? 'dashboard' : 'login')}>
              {isLoggedIn ? 'Portal' : 'Sign in'}
            </button>
          </div>
        </header>

        {/* Custom QR Mobile Hero */}
        <section className="qr-hero">
          <div className="qr-hero-grid">
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="qr-hero-kicker">
                <Sparkles size={12} /> 24h Doorstep Service
              </span>
              <h1>
                Fresh Clothes,
                <span>Delivered to Your Door.</span>
              </h1>
              <p>
                Pick your services below &amp; pack one bag — we collect, count at our facility, and you pay on delivery.
              </p>
            </div>
            <img src="/hero.webp" alt="DryClean Plus" className="qr-hero-art" />
          </div>

          <div className="qr-hero-cta-row">
            <button type="button" className="qr-btn-gold" onClick={() => startBooking()}>
              Schedule Pickup Now <ArrowRight size={17} strokeWidth={2.8} />
            </button>
          </div>

          <div className="qr-trust-strip">
            <span><Check size={14} strokeWidth={3} color="#4ADE80" /> Free delivery over {freeTxt}</span>
            <span><Clock size={14} color="#FDE047" /> 24h turnaround</span>
            <span><Truck size={14} color="#93C5FD" /> Pay on delivery</span>
          </div>
        </section>

        {/* Live Admin Promo Banner if available */}
        {offers.length > 0 && offers[0]?.discountCode && (
          <div className="qr-sec" style={{ background: 'linear-gradient(135deg,#FFFBEB,#FEF3C7)', borderColor: '#FCD34D', padding: '12px 15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#B45309', textTransform: 'uppercase' }}>Special Offer</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#0B1F5B' }}>{offers[0].title || 'Save on your pickup'} · Code: {offers[0].discountCode}</div>
              </div>
              <button type="button" className="qr-btn-blue" style={{ height: 36, padding: '0 13px', fontSize: 12 }} onClick={() => startBooking()}>
                Book Now
              </button>
            </div>
          </div>
        )}

        {/* Section 1: Pick Services to Book Instantly (Exact Website Services) */}
        <section className="qr-sec">
          <div className="qr-sec-head">
            <h2>1. Choose Your Services</h2>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#1553D6' }}>No counting needed</span>
          </div>
          <p className="qr-sec-sub">
            Tap one or more services to add to your pickup bag, then schedule your doorstep collection.
          </p>

          <div className="qr-svc-grid">
            {servicesList.map((s, idx) => {
              const nm = nameOf(s);
              const th = themeOf(nm, s);
              const isPicked = picked.includes(nm);
              const fp = fromPrice(s);
              return (
                <button
                  key={s.id || nm}
                  type="button"
                  className={`qr-svc-card ${isPicked ? 'is-picked' : ''}`}
                  onClick={() => toggleService(nm)}
                >
                  <div className="qr-svc-art" style={{ background: th.bg }}>
                    <img src={s.imageUrl || th.icon} alt="" loading="lazy" />
                    <span className="qr-svc-check">
                      {isPicked && <Check size={13} strokeWidth={3} />}
                    </span>
                  </div>
                  <div className="qr-svc-title">{nm}</div>
                  <div className="qr-svc-meta">
                    <span>{fp > 0 ? `from £${fp.toFixed(2)}` : turnaround(s)}</span>
                    <span
                      style={{ color: '#1553D6', textDecoration: 'underline' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPriceTab(idx);
                        setQuery('');
                        scrollToRef(pricesRef, 'prices');
                      }}
                    >
                      See prices
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Full Website Price Structure & Search */}
        <section className="qr-sec" ref={pricesRef}>
          <div className="qr-sec-head">
            <h2>2. Full Price List</h2>
            {activeSvc && !term && (
              <button
                type="button"
                className="qr-btn-blue"
                style={{ height: 34, padding: '0 12px', fontSize: 12 }}
                onClick={() => startBooking([nameOf(activeSvc)])}
              >
                Book {nameOf(activeSvc)} →
              </button>
            )}
          </div>
          <p className="qr-sec-sub">
            Exact itemised facility prices. Our team counts your bag using this transparent price list.
          </p>

          <label className="qr-search">
            <Search size={17} color="#64748B" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shirt, 2 piece suit, duvet, rug…"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} style={{ border: 0, background: 'none', cursor: 'pointer', padding: 0 }}>
                <X size={16} color="#64748B" />
              </button>
            )}
          </label>

          {!term && (
            <div className="qr-cat-pills">
              {servicesList.map((s, idx) => (
                <button
                  key={s.id || idx}
                  type="button"
                  className={`qr-cat-pill ${idx === priceTab ? 'on' : ''}`}
                  onClick={() => setPriceTab(idx)}
                >
                  {nameOf(s)}
                </button>
              ))}
            </div>
          )}

          <div>
            {groupedPrices.map(([catLabel, items]) => (
              <div key={catLabel}>
                <div className="qr-subcat-title">{catLabel}</div>
                {items.map((item) => {
                  const meta = [item.unit && `per ${item.unit}`, item.turnaround, item.description].filter(Boolean).join(' · ');
                  return (
                    <div className="qr-price-row" key={`${catLabel}_${item.name}`}>
                      <div className="qr-price-nm">
                        <b>{item.name}</b>
                        {meta && <small>{meta}</small>}
                      </div>
                      <span className="qr-price-val">£{num(item.price).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            ))}
            {groupedPrices.length === 0 && (
              <div style={{ padding: '16px 4px', fontSize: 13, color: '#64748B', textAlign: 'center' }}>
                No matching items — pack it anyway and our facility will price it for your approval!
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Prepaid Credit Packs (Exact Website PrepaidPackCard) */}
        {prepaidPacks.length > 0 && (
          <section className="qr-sec" ref={packsRef}>
            <div className="qr-sec-head">
              <h2>Save up to 15% · Prepaid Packs</h2>
              <Gift size={18} color="#1553D6" />
            </div>
            <p className="qr-sec-sub">Lock in discounted bundle rates valid for 90 days.</p>
            <div style={{ display: 'grid', gap: 12 }}>
              {prepaidPacks.slice(0, 3).map((p) => {
                const d = (p.discounts || [])[0];
                if (!d) return null;
                return (
                  <PrepaidPackCard
                    key={p.id || p.name}
                    packName={p.name}
                    item={d}
                    isBestValue={Boolean(d.isBestValue)}
                    onBuy={() => {
                      const count = parseInt(String(d.count).replace(/[^0-9]/g, ''), 10) || 5;
                      const price = parseFloat(d.new) || 0;
                      openBookingWizard(null, { pack: { name: p.name, count, label: d.label, price } });
                    }}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* Section 4: Live Order Tracking */}
        <section className="qr-sec" ref={trackRef}>
          <div className="qr-sec-head">
            <h2>Track &amp; Manage Existing Order</h2>
            <MapPin size={18} color="#1553D6" />
          </div>
          <p className="qr-sec-sub">View live driver map, order progress &amp; approve itemised facility bills.</p>
          <form className="qr-track-row" onSubmit={handleTrackSubmit}>
            <input
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
              placeholder="Enter Order ID (e.g. DC26...)"
            />
            <button type="submit" className="qr-btn-blue">Track →</button>
          </form>
        </section>

        {/* Section 5: Native Mobile App + Loyalty Pass CTA */}
        <section className="qr-app-promo">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Smartphone size={18} color="#FFD25E" />
            <span style={{ fontSize: 11, fontWeight: 800, color: '#FFD25E', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              VIP Digital Loyalty Card in App
            </span>
          </div>
          <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
            5 Paid Orders = Average Order FREE
          </h3>
          <p style={{ margin: 0, fontSize: 12.5, color: '#DBEAFE', lineHeight: 1.45 }}>
            Install the official DrycleanPlus+ app on iPhone or Android for instant push notifications, live van tracking &amp; automatic Loyalty Card rewards.
          </p>
          <div className="qr-store-badges">
            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-badge-link">
               App Store
            </a>
            <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="qr-badge-link">
              ▶ Google Play
            </a>
          </div>
          {site.phone && (
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <a href={telHref(site.phone)} style={{ color: '#BAE6FD', fontSize: 12, fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Phone size={13} /> Support: {site.phone}
              </a>
            </div>
          )}
        </section>
      </div>

      {/* Floating Selected Services Bar */}
      {picked.length > 0 && (
        <div className="qr-floating-bag">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800 }}>
              {picked.length} service{picked.length > 1 ? 's' : ''} added to bag
            </div>
            <div style={{ fontSize: 11, color: '#BAE6FD', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {picked.join(' · ')}
            </div>
          </div>
          <button
            type="button"
            className="qr-store-pill"
            style={{ border: 0, cursor: 'pointer', padding: '9px 15px', fontSize: 12.5 }}
            onClick={() => startBooking(picked)}
          >
            Continue <ArrowRight size={14} strokeWidth={2.8} />
          </button>
        </div>
      )}

      {/* Persistent 5-Tab App-Style Bottom Dock */}
      <nav className="qr-bottom-dock" aria-label="Quick navigation">
        <button
          type="button"
          className={`qr-dock-btn ${activeDock === 'explore' ? 'active' : ''}`}
          onClick={() => { setActiveDock('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <Home size={19} />
          Explore
        </button>
        <button
          type="button"
          className={`qr-dock-btn ${activeDock === 'prices' ? 'active' : ''}`}
          onClick={() => scrollToRef(pricesRef, 'prices')}
        >
          <Tag size={19} />
          Prices
        </button>
        <div className="qr-dock-center" onClick={() => startBooking()}>
          <button type="button" className="qr-dock-fab" aria-label="Book now">
            <Plus size={25} strokeWidth={2.8} />
          </button>
          <span>Book now</span>
        </div>
        <button
          type="button"
          className={`qr-dock-btn ${activeDock === 'packs' ? 'active' : ''}`}
          onClick={() => (prepaidPacks.length ? scrollToRef(packsRef, 'packs') : navigateTo('prepaid-packs'))}
        >
          <Gift size={19} />
          Prepaid
        </button>
        <button
          type="button"
          className={`qr-dock-btn ${activeDock === 'track' ? 'active' : ''}`}
          onClick={() => scrollToRef(trackRef, 'track')}
        >
          <MapPin size={19} />
          Track
        </button>
      </nav>
    </div>
  );
}
