import React, { useState } from 'react';
import { Copy, Crown, ArrowRight, Check, Plus, MapPin, Tag, RotateCcw, Package, Truck, Gift, Sparkles, Leaf, Clock, ShieldCheck, Phone, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { getPackGradient } from '../PrepaidPackCard';
import OrderCard from './OrderCard';
import ReferralCard from './ReferralCard';
import { stepOf } from './orderStatus';

const SERVICES = [
  ['Dry cleaning', 'From £9', '/images/app_assets/price_dryclean.png', 'linear-gradient(135deg,#FFE4E6,#FECDD3)'],
  ['Laundry & ironing', 'From £3.50', '/images/app_assets/price_laundry.png', 'linear-gradient(135deg,#DBEAFE,#BFDBFE)'],
  ['Wash & fold', 'From £18.50', '/images/app_assets/price_wash.png', 'linear-gradient(135deg,#EDE9FE,#DDD6FE)'],
  ['Duvets & bedding', 'From £24', '/images/app_assets/price_duvet.png', 'linear-gradient(135deg,#FEF3C7,#FDE68A)'],
  ['Household items', 'From £12', '/images/app_assets/price_household.png', 'linear-gradient(135deg,#DCFCE7,#BBF7D0)'],
];

const Section = ({ title, sub, link, onLink }) => (
  <div className="dh-sec"><div><h2>{title}</h2>{sub && <small>{sub}</small>}</div>
    {link && <a href="#" onClick={(e) => { e.preventDefault(); onLink(); }}>{link} <ChevronRight size={15} /></a>}</div>
);

export default function DashboardHome() {
  const { user, userOrders = [], prepaidPacks = [], userPacks = [], navigateTo, openBookingWizard, addToCart, showToast, isPlusMember } = useCart();
  const [copied, setCopied] = useState('');
  const copy = (c) => { navigator.clipboard?.writeText(c); setCopied(c); showToast(`${c} copied`); setTimeout(() => setCopied(''), 2000); };

  const activeList = userOrders.filter((o) => stepOf(o.status) < 4);
  const active = activeList[0];
  const recent = userOrders.filter((o) => o !== active).slice(0, 2);
  const tiles = prepaidPacks.flatMap((p) => (p.discounts || []).map((d) => ({ p, d }))).slice(0, 8);
  const first = (user?.displayName || user?.name || '').split(' ')[0];
  const delivered = userOrders.filter((o) => stepOf(o.status) === 4).length;
  const spent = userOrders.reduce((s, o) => s + Number(o.transactionAmount || o.bookingData?.totalPrice || 0), 0);

  return (
    <div className="dc-wrap"><div className="dh-grid">
      {/* ===================== LEFT: what matters now ===================== */}
      <div className="dh-col">
        <section className="dh-hero">
          <div className="dh-hero-txt">
            <span className="dc-pill"><Leaf size={13} /> Eco-friendly · 24h doorstep service</span>
            <h1>{first ? `Hi ${first}, ` : ''}fresh clothes,<br /><span>zero effort.</span></h1>
            <p>We collect from your door, clean with care and deliver back in 24 hours. Book a slot in under a minute.</p>
            <div className="dh-hero-cta">
              <button className="dc-btn gold" onClick={() => openBookingWizard()}>Place order <ArrowRight size={16} /></button>
              <button className="dc-btn glass" onClick={() => navigateTo('track-order')}><MapPin size={16} />Track an order</button>
            </div>
          </div>
          <img className="dh-hero-art" loading="eager" alt="" src="/images/app_assets/price_laundry.png" />
          <div className="dh-hero-chips" aria-label="Key service highlights">
            <div className="dh-chip">
              <i className="ic-gold"><Clock size={19} strokeWidth={2.4} /></i>
              <div className="dh-chip-txt">
                <b>24h</b>
                <span>Turnaround</span>
              </div>
            </div>
            <div className="dh-chip">
              <i className="ic-sky"><Truck size={19} strokeWidth={2.4} /></i>
              <div className="dh-chip-txt">
                <b>Free</b>
                <span>Over £30</span>
              </div>
            </div>
            <div className="dh-chip">
              <i className="ic-green"><ShieldCheck size={19} strokeWidth={2.4} /></i>
              <div className="dh-chip-txt">
                <b>100%</b>
                <span>Guaranteed</span>
              </div>
            </div>
          </div>
        </section>

        <div className="dh-kpis">
          {[
            [Package, '#E0ECFF', '#1C61E4', userOrders.length, 'Total orders', () => navigateTo('my-orders')],
            [Sparkles, '#FEF3C7', '#D97706', activeList.length, 'In progress', () => navigateTo('track-order'), activeList.length ? 'Live' : null],
            [Gift, '#F3E8FF', '#7C3AED', userPacks.length, 'Prepaid packs', () => navigateTo('prepaid-packs')],
            [Crown, isPlusMember ? '#FDE68A' : '#DCFCE7', isPlusMember ? '#B45309' : '#059669', isPlusMember ? 'VIP+' : `£${spent.toFixed(0)}`, isPlusMember ? 'Member status' : 'Spent with us', () => navigateTo('vip')],
          ].map(([I, bg, c, v, l, fn, tag]) => (
            <button key={l} className="dh-kpi" onClick={fn}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><i style={{ background: bg, color: c }}><I size={20} /></i>{tag && <em>{tag}</em>}</div>
              <div><b>{v}</b><br /><span>{l}</span></div>
            </button>))}
        </div>

        <Section title="Quick actions" sub="Everything you do most, one tap away." />
        <div className="dh-quick">
          {[[Plus, 'Place order', '#E0ECFF', '#1C61E4', () => openBookingWizard()], [MapPin, 'Track order', '#DCFCE7', '#059669', () => navigateTo('track-order')], [Tag, 'Price list', '#FEF3C7', '#D97706', () => navigateTo('pricing')], [RotateCcw, 'Reorder', '#FFE4E6', '#E11D48', () => navigateTo('repeat-orders')]].map(([I, l, bg, c, fn]) => (
            <button key={l} className="dh-q" style={{ background: bg, color: c }} onClick={fn}><i><I size={22} color={c} /></i>{l}</button>))}
        </div>

        <Section title={active ? 'Your active order' : 'Recent orders'} sub={active ? 'Live progress, updated as your driver moves.' : 'Tap any order to see details.'} link={userOrders.length ? 'View all' : null} onLink={() => navigateTo('my-orders')} />
        <div className="dh-orders">
          {active && <OrderCard ord={active} />}
          {recent.map((o, i) => <OrderCard key={o.id || i} ord={o} compact />)}
          {!userOrders.length && (
            <div className="dh-empty"><i><Package size={28} /></i>
              <h3>No orders yet</h3><p>Your first collection is one tap away — we’ll take it from there.</p>
              <button className="dc-btn" onClick={() => openBookingWizard()}><Plus size={16} />Book your first collection</button>
            </div>)}
        </div>

        <Section title="Our services" sub="Clear, upfront pricing on everything." link="Full price list" onLink={() => navigateTo('pricing')} />
        <div className="dh-svcs">
          {SERVICES.map(([n, from, img, g]) => (
            <button key={n} className="dh-svc" onClick={() => navigateTo('pricing')}>
              <span className="art" style={{ background: g }}><img alt="" loading="lazy" src={img} /></span>
              <span><b>{n}</b><small>{from}</small></span>
            </button>))}
        </div>
      </div>

      {/* ===================== RIGHT: offers & rewards ===================== */}
      <div className="dh-col">
        <div className="dh-ticket">
          <div><span className="dc-pill" style={{ background: '#fff' }}>LIMITED OFFER</span>
            <h3>10% off Mixed Wash & Fold</h3>
            <div style={{ fontSize: '.82rem', fontWeight: 600 }}>On collection orders over £20</div></div>
          <div><span style={{ fontSize: '.66rem', fontWeight: 800, letterSpacing: '.08em' }}>CODE</span><span className="dc-code">DRYCLEAN10</span>
            <button className="dc-btn" style={{ padding: '.4rem .8rem', fontSize: '.76rem' }} onClick={() => copy('DRYCLEAN10')}>{copied === 'DRYCLEAN10' ? <Check size={14} /> : <Copy size={14} />}Copy</button></div>
        </div>

        <ReferralCard />

        <div className="dc-card">
          <Section title="Prepaid packs" sub="Pay ahead, save on every item." link="See all" onLink={() => navigateTo('prepaid-packs')} />
          <div className="dc-scroll" style={{ marginTop: '1rem' }}>
            {tiles.map(({ p, d }, i) => (
              <div className="dc-pack" key={i} style={{ background: getPackGradient(p.name) }}>
                {d.off && <span className="dc-save">SAVE {String(d.off).replace(/[^0-9%]/g, '')}</span>}
                <b>{p.name}</b><span style={{ fontSize: '.8rem', opacity: .85 }}>{d.count} {d.label}</span>
                <span className="p">£{parseFloat(d.new) || 0}</span>{d.old && <s>£{parseFloat(d.old)}</s>}
                <button onClick={() => addToCart({ id: `${p.id}-${d.count}`, name: `${p.name} (${d.count} ${d.label})`, price: parseFloat(d.new) || 0, category: 'Prepaid Pack' })}>Add to basket</button>
              </div>))}
            {!tiles.length && [0, 1, 2].map((i) => <div key={i} className="dc-skel" style={{ flex: '0 0 200px', height: 190 }} />)}
          </div>
        </div>

        <div className="dh-vip">
          <div className="dh-vip-head"><i><Crown size={22} color="#FDE047" /></i>
            <div><h3 style={{ color: '#ffffff', fontWeight: 900, margin: 0 }}>{isPlusMember ? 'VIP Plus+ is active' : 'Join the VIP Club'}</h3><small style={{ color: 'rgba(255,255,255,0.85)' }}>{isPlusMember ? 'Thanks for being a member' : 'For people who never want to think about laundry'}</small></div></div>
          <ul>
            {['15% off every service', 'Free delivery on every order', 'Priority collection slots'].map((p) => <li key={p}><i><Check size={13} /></i>{p}</li>)}
          </ul>
          <button className="dc-btn" onClick={() => navigateTo('vip')}>{isPlusMember ? 'See my benefits' : 'See benefits'} <ArrowRight size={16} /></button>
        </div>

        <a className="dh-help" href="tel:+447424866802" onClick={(e) => { if (window.innerWidth >= 1024) { e.preventDefault(); navigateTo('support'); } }}>
          <i><Phone size={21} /></i>
          <div><b>Need a hand?</b><small>Driver support · +44 7424 866802</small></div>
          <ChevronRight size={18} color="#94a3b8" style={{ marginLeft: 'auto' }} />
        </a>
      </div>
    </div></div>
  );
}
