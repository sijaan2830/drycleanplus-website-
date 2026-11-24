import React from 'react';
import { ChevronRight, CalendarCheck, Truck, Sparkles, Ticket, Crown, Gift } from 'lucide-react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import OrderCard, { OrderCardSkeleton } from './OrderCard';
import ReferralCard from './ReferralCard';
import { isDone } from './orderStatus';
import DrycleanPlusLogo from '../DrycleanPlusLogo';
import { offerAmount, offerEnds, offerImage, offerColour } from './offerLook';

const packIcon = (n = '') => { n = n.toLowerCase(); return n.includes('shirt') ? '/icons/Laundry & Ironing.png' : n.includes('wash') || n.includes('iron') ? '/images/app_assets/price_wash.png' : n.includes('duvet') || n.includes('bed') ? '/icons/Duvets & Bedding.png' : '/icons/dry cleaning.png'; };
const saveUpTo = (p) => Math.max(0, ...(p.discounts || []).map((d) => parseInt(String(d.off || '').replace(/[^0-9]/g, ''), 10) || 0));

// our own always-on perks; offers made in the admin panel are added in front of these
const PERKS = [
  { cls: 'gold', code: null, title: '15% off every order', sub: 'DrycleanPlus+ members get free delivery and 15% off.', img: '/images/app_assets/price_dryclean.png', cta: 'Join now', icon: Crown, tag: 'Membership' },
  { cls: 'blue', code: 'REFER15', title: 'Give 15%, get £15', sub: 'Share your code. Your friend saves, you earn credit.', img: '/images/app_assets/price_household.png', cta: 'Invite friends', icon: Gift, tag: 'Refer a friend' },
];

export function StoreBadges({ dark = true }) {
  return (
    <div className="store-badges">
      <a 
        className="store-badge" 
        href="https://apps.apple.com/pk/app/drycleanplus/id6797293315" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Download on the App Store"
      >
        <FaApple size={24} />
        <span><small>Download on the</small><span>App Store</span></span>
      </a>
      <a 
        className="store-badge" 
        href="https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Get it on Google Play"
      >
        <FaGooglePlay size={20} />
        <span><small>GET IT ON</small><span>Google Play</span></span>
      </a>
    </div>
  );
}

// Home: "My orders" on the left, offers rail on the right — DryClean Plus brand (forest · blue · mint · gold).
export default function DashboardHome() {
  const { userOrders = [], isOrdersLoading, prepaidPacks = [], offers = [], navigateTo, openBookingWizard, showToast, isPlusMember } = useCart();
  // live offers from the admin panel first, then our perks
  const promos = [
    ...offers.map((o, i) => ({ cls: offerColour(i), code: o.discountCode || '', title: o.title || offerAmount(o), sub: [o.description, offerEnds(o)].filter(Boolean).join(' · '), img: offerImage(o, i), cta: o.discountCode ? 'Claim now' : 'Book now', icon: Ticket, tag: o.tag || offerAmount(o) || 'Promotion', id: o.id })),
    ...PERKS.filter((p) => !(isPlusMember && p.code === null)),
  ];
  const active = userOrders.filter((o) => !isDone(o.status));
  const past = userOrders.filter((o) => isDone(o.status));
  const claim = (p) => {
    if (p.code === null) return navigateTo('vip');
    if (p.code === 'REFER15') return navigateTo('promotions');
    if (!p.code) return openBookingWizard();
    navigator.clipboard?.writeText(p.code); showToast(`${p.code} copied — apply it at checkout`); openBookingWizard();
  };

  return (
    <div className="dc-wrap"><div className="dh">
      {/* ================= LEFT: orders ================= */}
      <div className="dh-left">
        <h1>My orders</h1>
        {isOrdersLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <OrderCardSkeleton />
            <OrderCardSkeleton compact />
          </div>
        ) : (
          <>
            {active.length ? active.map((o, i) => <OrderCard key={o.id || i} ord={o} />)
              : <p className="dh-none">You don’t have any active orders. <button onClick={() => openBookingWizard()}>Book now</button></p>}

            {past.length > 0 && <>
              <div className="dh-sub"><h3>Past orders</h3><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('my-orders'); }}>See all</a></div>
              {past.slice(0, 2).map((o, i) => <OrderCard key={o.id || i} ord={o} compact reorder />)}
            </>}

            {!userOrders.length && <div className="dh-steps">
              {[[CalendarCheck, 'Book a slot', 'Pick a collection and delivery time that suits you — 7 days a week.'], [Truck, 'We collect', 'Your driver picks up from your door and texts you on the way.'], [Sparkles, 'Clean & return', 'Eco-cleaned, pressed and delivered back in 24 hours.']].map(([I, t, d]) => (
                <div className="dh-step" key={t}><i><I size={22} /></i><b>{t}</b><p>{d}</p></div>))}
            </div>}
          </>
        )}
      </div>

      {/* ================= RIGHT: offers rail ================= */}
      <aside className="dh-right">
        <ReferralCard />

        <section>
          <div className="dh-sec"><h2>Promotions</h2><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('promotions'); }}>See all</a></div>
          <div className="dh-promos">
            {promos.map((p) => { const I = p.icon; return (
              <div className={`vc ${p.cls}`} key={p.id || p.title}>
                <span className="vc-blob" /><img className="vc-img" alt="" src={p.img} loading="lazy" />
                <span className="vc-tag"><I size={14} />{p.tag}</span>
                <h3>{p.title}</h3><p>{p.sub}</p>
                <div className="vc-foot"><button className="vc-btn" onClick={() => claim(p)}>{p.cta}</button>{p.code && p.code !== 'REFER15' && <span className="vc-code">{p.code}</span>}</div>
              </div>); })}
          </div>
        </section>

        <section>
          <div className="dh-sec"><h2>Buy prepaid packs</h2><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('prepaid-packs'); }}>See all</a></div>
          <div className="dh-packs">
            {prepaidPacks.slice(0, 4).map((p) => { const s = saveUpTo(p); return (
              <button className="dh-pack" key={p.id} onClick={() => navigateTo('prepaid-packs')}>
                <span className="ic"><img alt="" src={packIcon(p.name)} /></span>
                <span className="tx"><b>{p.name}</b>{s > 0 ? <span>Save up to {s}%</span> : <span style={{ color: '#64748b' }}>{p.description || 'Pay ahead, save on every item'}</span>}</span>
                <ChevronRight size={24} className="ch" />
              </button>); })}
            {!prepaidPacks.length && [0, 1, 2].map((i) => <div key={i} className="dc-skel" style={{ height: 98 }} />)}
          </div>
        </section>

        <div className="dh-plus">
          <div style={{ marginBottom: '.4rem' }}>
            <DrycleanPlusLogo size="lg" />
          </div>
          <p>{isPlusMember ? 'Your membership is active — 15% off and free delivery on every order.' : 'Skip the delivery fee and save 15% on every single order.'}</p>
          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('vip'); }}>{isPlusMember ? 'See my benefits' : 'Join now'}</a>
          <div className="art"><i>%</i><i>%</i><i>%</i></div>
        </div>

        <div className="dh-app">
          <div className="tx"><b><i>DC</i>DryClean Plus is easier in the app.</b><p>Quick ordering. Live driver updates.</p><StoreBadges /></div>
          <a 
            href="https://apps.apple.com/pk/app/drycleanplus/id6797293315" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="qr" 
            title="Download the DryClean Plus app"
            style={{ display: 'block', textDecoration: 'none' }}
          >
            <img alt="Scan to download the DryClean Plus app" src="/images/qr_app_store.svg" />
          </a>
        </div>
      </aside>
    </div></div>
  );
}
