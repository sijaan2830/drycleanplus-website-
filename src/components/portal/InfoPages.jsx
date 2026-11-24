import React, { useState } from 'react';
import { Percent, Crown, Phone, Mail, Copy, Check, CheckCircle, HelpCircle, Tag, Clock, Gift, Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { offerAmount, offerEnds } from './offerLook';
import { money, telHref } from '../../data/siteDefaults';
import PrepaidPackCard, { getPackGradient } from '../PrepaidPackCard';
import ReferralCard from './ReferralCard';
import DrycleanPlusLogo from '../DrycleanPlusLogo';

const Head = ({ t, s }) => <div style={{ marginBottom: '1.2rem' }}><h1 className="dc-h1">{t}</h1><p className="dc-mut">{s}</p></div>;

export function PromotionsPage() {
  const { showToast, openBookingWizard, isPlusMember, offers = [] } = useCart();
  const [c, setC] = useState('');
  // offers made in the admin panel (live), then the automatic member discount
  const promos = [
    ...offers.map((o) => [o.discountCode || '', o.title || offerAmount(o), [o.description, offerAmount(o), offerEnds(o)].filter(Boolean).join(' · ')]),
    [null, '15% off all dry cleaning & laundry', isPlusMember ? 'Active on your account' : 'Applied automatically for VIP Plus+ members'],
  ];
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Promotions & vouchers" s="Tap a voucher to copy the code." />
    <div className="dc-col">{promos.map(([code, t, d]) => (
      <div className="dc-ticket" key={t}><div><h3 style={{ font: '900 1.3rem Outfit', margin: 0 }}>{t}</h3><div style={{ fontSize: '.85rem', marginTop: '.3rem' }}>{d}</div></div>
        {code === '' ? <div><b style={{ fontSize: '.7rem' }}>NO CODE NEEDED</b></div> : code ? <div><span className="dc-code">{code}</span><button className="dc-btn" style={{ padding: '.4rem .8rem', fontSize: '.78rem' }} onClick={() => { navigator.clipboard?.writeText(code); setC(code); showToast(`${code} copied`); }}>{c === code ? <Check size={14} /> : <Copy size={14} />}Copy</button></div> : <div><Crown size={26} /><b style={{ fontSize: '.7rem' }}>AUTOMATIC</b></div>}</div>))}
      <ReferralCard />
      <button className="dc-btn gold" onClick={() => openBookingWizard()}>Use it on a new order</button></div></div>;
}

export function VipPage() {
  const { isPlusMember, setIsPlusMember, showToast, openBookingWizard, navigateTo } = useCart();
  const [plan, setPlan] = useState('a'); // 'a' = annual, 'm' = monthly
  const [orders, setOrders] = useState(3);

  const planCost = plan === 'a' ? 35.88 : 47.88;
  const feesSaved = orders * 12 * 2.99;
  const discountSaved = orders * 12 * 4.50; // average 15% discount savings per order (~£30 basket)
  const totalSaved = feesSaved + discountSaved;
  const netSavings = Math.max(0, totalSaved - planCost);

  return (
    <div className="dc-wrap" style={{ maxWidth: 780, paddingBottom: '5rem' }}>
      <Head t="VIP Club Membership" s="Everything you love about DrycleanPlus, for less." />

      {/* Hero Card matching Mobile App */}
      <div className="vip-hero-card">
        <div className="vip-hero-top">
          <DrycleanPlusLogo size="md" isDark={true} />
          <span className="vip-badge">
            <Crown size={13} color="#FFC73A" /> {isPlusMember ? 'ACTIVE MEMBER' : 'VIP CLUB'}
          </span>
        </div>

        <h2 className="vip-hero-title">Skip the service fee, every order.</h2>
        <p className="vip-hero-sub">Free doorstep collection & delivery on every order, 15% VIP discount, and priority electric van slots.</p>

        <div className="vip-gold-chip">
          <div className="coin">
            <Sparkles size={20} color="#0A2468" />
          </div>
          <div className="txt">
            Save <b>£2.99</b> on every order + <b>15% off</b> all services
          </div>
        </div>
      </div>

      {/* Plan Selector with Executive Compact Cards matching Mobile App */}
      <div className="vip-plans" style={{ alignItems: 'start', height: 'auto' }}>
        <button
          type="button"
          className={`vip-plan ${plan === 'm' ? 'on' : ''}`}
          onClick={() => setPlan('m')}
          aria-pressed={plan === 'm'}
          style={{ height: 'auto', maxHeight: '108px', alignSelf: 'start' }}
        >
          <div className="vip-plan-header">
            <span className="tit">Monthly Plan</span>
            <div className="vip-radio">
              {plan === 'm' ? (
                <CheckCircle size={17} color="#1350D1" fill="#EEF2FF" />
              ) : (
                <div className="vip-radio-dot" />
              )}
            </div>
          </div>
          <div className="pr">
            £3.99 <small>/ month</small>
          </div>
          <div className="sub">Billed monthly · Cancel anytime</div>
        </button>

        <button
          type="button"
          className={`vip-plan ${plan === 'a' ? 'on' : ''}`}
          onClick={() => setPlan('a')}
          aria-pressed={plan === 'a'}
          style={{ height: 'auto', maxHeight: '108px', alignSelf: 'start' }}
        >
          <span className="save-tag">SAVE £12/YR</span>
          <div className="vip-plan-header">
            <span className="tit">Annual Plan</span>
            <div className="vip-radio">
              {plan === 'a' ? (
                <CheckCircle size={17} color="#1350D1" fill="#EEF2FF" />
              ) : (
                <div className="vip-radio-dot" />
              )}
            </div>
          </div>
          <div className="pr">
            £2.99 <small>/ month</small>
          </div>
          <div className="sub">£35.88 billed annually</div>
        </button>
      </div>

      {/* "What you get" Benefits Card */}
      <div className="vip-card">
        <h3 className="vip-sec-title">What you get</h3>
        <div className="vip-benefits">
          <div className="vip-benefit">
            <div className="icon" style={{ background: 'linear-gradient(135deg, #0B6E64, #12A38A)' }}>
              <Tag size={20} color="#fff" />
            </div>
            <div>
              <b>No service fee</b>
              <p>Skip the £2.99 delivery & service fee on every order</p>
            </div>
          </div>

          <div className="vip-benefit">
            <div className="icon" style={{ background: 'linear-gradient(135deg, #E26A00, #FFB400)' }}>
              <Percent size={20} color="#fff" />
            </div>
            <div>
              <b>15% VIP discount</b>
              <p>Automatic 15% off across all dry cleaning, laundry & alterations</p>
            </div>
          </div>

          <div className="vip-benefit">
            <div className="icon" style={{ background: 'linear-gradient(135deg, #4338CA, #6D4AFF)' }}>
              <Clock size={20} color="#fff" />
            </div>
            <div>
              <b>Priority van slots</b>
              <p>Pick prime morning and evening collection slots first</p>
            </div>
          </div>

          <div className="vip-benefit">
            <div className="icon" style={{ background: 'linear-gradient(135deg, #E11D48, #F43F5E)' }}>
              <Gift size={20} color="#fff" />
            </div>
            <div>
              <b>Member offers & perks</b>
              <p>Exclusive seasonal bundles, prepaid pack deals & direct hotline</p>
            </div>
          </div>

          <div className="vip-benefit">
            <div className="icon" style={{ background: 'linear-gradient(135deg, #1553D6, #3B82F6)' }}>
              <Phone size={20} color="#fff" />
            </div>
            <div>
              <b>Dedicated VIP concierge</b>
              <p>Direct priority line to our dispatchers & 24h express turnaround</p>
            </div>
          </div>
        </div>
      </div>

      {/* "How much will you save?" Interactive Calculator Card */}
      <div className="vip-card">
        <h3 className="vip-sec-title">How much will you save?</h3>
        <p className="dc-mut" style={{ margin: '0 0 1.2rem', fontSize: '.88rem' }}>
          Drag the slider to see your estimated annual savings based on your monthly orders.
        </p>

        <div className="vip-calc">
          <div className="vip-calc-header">
            <span>Monthly dry cleaning & laundry orders:</span>
            <b>{orders} order{orders > 1 ? 's' : ''} / month</b>
          </div>

          <input
            type="range"
            min="1"
            max="8"
            value={orders}
            onChange={(e) => setOrders(Number(e.target.value))}
            className="vip-slider"
          />

          <div className="vip-slider-labels">
            <span>1 / mo</span>
            <span>3 / mo (Average)</span>
            <span>8 / mo</span>
          </div>

          <div className="vip-savings-box">
            <div className="row">
              <span>Service fees saved (12 mo):</span>
              <b>£{feesSaved.toFixed(2)}</b>
            </div>
            <div className="row">
              <span>15% VIP discount savings (est):</span>
              <b>£{discountSaved.toFixed(2)}</b>
            </div>
            <div className="row">
              <span>Plan cost ({plan === 'a' ? 'Annual £2.99/mo' : 'Monthly £3.99/mo'}):</span>
              <span style={{ color: '#64748b' }}>−£{planCost.toFixed(2)}</span>
            </div>
            <div className="total-savings">
              <div>
                <small>Estimated Net Annual Savings</small>
                <b>£{netSavings.toFixed(2)}</b>
              </div>
              <span className="save-badge">
                <Sparkles size={14} /> You save £{(netSavings / 12).toFixed(2)} / mo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action CTA Card */}
      <div className="vip-action-dock">
        {isPlusMember ? (
          <div className="vip-active-box">
            <div className="icon"><Check size={24} color="#059669" /></div>
            <div style={{ flex: 1 }}>
              <b>You are a DrycleanPlus+ VIP Member!</b>
              <p>Your 15% discount and free delivery are applied automatically at checkout.</p>
            </div>
            <button
              type="button"
              className="dc-btn gold"
              onClick={() => openBookingWizard()}
            >
              Book with VIP perks
            </button>
          </div>
        ) : (
          <div className="vip-join-box">
            <div style={{ flex: 1 }}>
              <b>Join DrycleanPlus+ VIP Club</b>
              <p>{plan === 'a' ? 'Annual Plan · £2.99/mo · £35.88 billed once a year' : 'Monthly Plan · £3.99/mo · cancel anytime'}</p>
            </div>
            <div className="vip-join-btns">
              <button
                type="button"
                className="dc-btn gold"
                onClick={() => {
                  setIsPlusMember?.(true);
                  showToast?.('Welcome to DrycleanPlus+ VIP Club! 15% discount active.', 'success');
                }}
              >
                <Crown size={16} /> Activate VIP Now
              </button>
              <a href="tel:+447424866802" className="dc-btn glass">
                <Phone size={15} /> Call to join
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const FAQ = [['How does collection work?', 'Pick a slot, our electric van collects from your door and returns your clean items on your chosen date.'], ['How do I track my order?', 'Open Track order and enter your order number (for example DC-12345).'], ['Can I change my slot?', 'Yes — call or message us before the driver is on the way.'], ['Is there a delivery fee?', 'Free over £30 and always free for VIP Plus+ members; otherwise £4.50.']];
export function HelpPage() {
  const { site = {} } = useCart();
  const faqs = FAQ.map(([q, a]) => [q, a.replaceAll('£4.50', money(site.deliveryFee ?? 4.5)).replaceAll('£30', money(site.freeDeliveryThreshold ?? 30))]);
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Help & FAQs" s="Quick answers to common questions." />
    <div className="dc-card">{faqs.map(([q, a]) => <details key={q} className="dc-row" style={{ display: 'block' }}><summary style={{ fontWeight: 800, cursor: 'pointer' }}><HelpCircle size={15} style={{ verticalAlign: -2, marginRight: 6 }} />{q}</summary><p className="dc-mut" style={{ margin: '.5rem 0 0' }}>{a}</p></details>)}</div></div>;
}

export function SupportPage() {
  const { site = {} } = useCart();
  const rows = [[Phone, 'Call us', site.phone || '+44 7424 866802', telHref(site.phone || '+44 7424 866802')], [Phone, 'Office line', '020 8064 2468', 'tel:02080642468'], ...(site.email ? [[Mail, 'Email', site.email, `mailto:${site.email}`]] : [])];
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Driver support & contact" s="We usually reply within minutes." />
    <div className="dc-col">{rows.map(([I, t, v, h]) => <a key={t} href={h} className="dc-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}><I size={24} color="#1C61E4" /><div><b>{t}</b><div className="dc-mut">{v}</div></div></a>)}</div></div>;
}

export function PrepaidPage() {
  const { prepaidPacks = [], openBookingWizard, userPacks = [], isDataLoading } = useCart();
  const [calcTier, setCalcTier] = useState(20);

  const tierSavings = {
    5: { off: '5%', mult: 0.95, desc: 'Starter Bundle', saveAmt: '£1.50 - £3.50', perItem: 'Save 5% per item' },
    10: { off: '10%', mult: 0.90, desc: 'Popular Bundle', saveAmt: '£4.50 - £9.00', perItem: 'Save 10% per item' },
    20: { off: '15%', mult: 0.85, desc: 'Best Value Bundle', saveAmt: '£12.00 - £24.00', perItem: 'Save 15% per item' },
  };

  const currentTier = tierSavings[calcTier];

  return (
    <div className="dc-wrap" style={{ maxWidth: 860, paddingBottom: '5rem' }}>
      <Head t="Prepaid Packs" s="Buy a bundle once, save on every item — pay ahead and keep more in your pocket." />

      {/* User packs indicator */}
      {userPacks.length > 0 && (
        <div className="vip-active-box" style={{ marginBottom: '1.4rem' }}>
          <div className="icon"><Check size={22} color="#059669" /></div>
          <div>
            <b>You own {userPacks.length} active prepaid pack{userPacks.length > 1 ? 's' : ''}!</b>
            <p>Credits are applied automatically when the driver collects matching garments.</p>
          </div>
        </div>
      )}

      {/* Hero Card matching Mobile App */}
      <div className="prepaid-hero-card">
        <h2 className="prepaid-hero-title">DryClean Plus Prepaid Packs</h2>
        <p className="prepaid-hero-sub">
          Lock in lower rates before price adjustments. Purchase frequent items in bundles of 5, 10, or 20 to save up to 15% on regular dry cleaning and laundry prices.
        </p>
        <div className="prepaid-hero-chips">
          <span className="prepaid-hero-chip"><Sparkles size={14} color="#FDE047" /> Save up to 15%</span>
          <span className="prepaid-hero-chip"><Clock size={14} color="#FDE047" /> Valid for 90 Days</span>
          <span className="prepaid-hero-chip"><ShieldCheck size={14} color="#FDE047" /> Use Instantly Anytime</span>
        </div>
      </div>

      {/* Interactive Discount Maker & Savings Calculator Section */}
      <div className="prepaid-discount-maker">
        <div className="prepaid-dm-head">
          <h3 className="prepaid-dm-title">How Much Can You Save?</h3>
          <span className="prepaid-dm-pill">
            <Sparkles size={13} /> Automatic Bundle Discount
          </span>
        </div>
        <p className="dc-mut" style={{ margin: '0 0 0.85rem', fontSize: '.84rem' }}>
          Select a bundle size to see how much you save compared to regular single-item retail pricing:
        </p>

        <div className="prepaid-tier-tabs">
          {[
            { count: 5, off: '5% OFF', best: false },
            { count: 10, off: '10% OFF', best: false },
            { count: 20, off: '15% OFF', best: true },
          ].map((t) => (
            <div
              key={t.count}
              className={`prepaid-tier-tab ${calcTier === t.count ? 'on' : ''}`}
              onClick={() => setCalcTier(t.count)}
            >
              {t.best && <span className="tier-best">BEST VALUE</span>}
              <div className="tier-count">{t.count} Items</div>
              <span className="tier-save">SAVE {t.off}</span>
            </div>
          ))}
        </div>

        <div className="prepaid-calc-box">
          <div className="prepaid-calc-row">
            <span>Selected bundle tier:</span>
            <b>{calcTier} Garments Pack ({currentTier.desc})</b>
          </div>
          <div className="prepaid-calc-row">
            <span>Average retail cost:</span>
            <span>£{(calcTier * 6.5).toFixed(2)}</span>
          </div>
          <div className="prepaid-calc-row">
            <span>Pack discounted cost:</span>
            <b style={{ color: '#0B1F5B' }}>£{(calcTier * 6.5 * currentTier.mult).toFixed(2)}</b>
          </div>
          <div className="prepaid-calc-total">
            <div className="prepaid-calc-saved">
              <small>Guaranteed Money Saved</small>
              <b>{currentTier.saveAmt}</b>
            </div>
            <span className="prepaid-save-pill">
              <Sparkles size={13} /> {currentTier.off} Discount Locked
            </span>
          </div>
        </div>

        {/* 4 Feature Points matching mobile app */}
        <div className="prepaid-points-grid">
          {[
            'Save up to 15% on regular prices',
            'Valid for 90 days from purchase',
            'Use instantly for any service of same type',
            'Lock in lower rates before price adjustments'
          ].map((pt, i) => (
            <div key={i} className="prepaid-point-item">
              <div className="prepaid-point-check">
                <Check size={11} color="#15803D" strokeWidth={3} />
              </div>
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Available Packs from Firestore */}
      <h2 className="dc-h2" style={{ marginBottom: '1.2rem' }}>Available Prepaid Bundles</h2>

      {isDataLoading && !prepaidPacks.length ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.2rem' }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="dc-skeleton-card" style={{ height: 200 }} />
          ))}
        </div>
      ) : (
        <>
          {prepaidPacks.map((p) => {
            const discounts = Array.isArray(p.discounts) ? p.discounts : [];
            return (
              <div key={p.id} style={{ marginBottom: '2.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.8rem' }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: getPackGradient(p.name),
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}>
                    <Tag size={18} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>{p.name}</h3>
                    {p.description && <p className="dc-mut" style={{ margin: 0, fontSize: '.84rem' }}>{p.description}</p>}
                  </div>
                </div>

                <div className="prepaid-pack-grid">
                  {discounts.map((d, i) => {
                    const isBest = (i === discounts.length - 1 && discounts.length > 1) || d.isBestValue === true;
                    return (
                      <PrepaidPackCard
                        key={i}
                        packName={p.name}
                        item={d}
                        isBestValue={isBest}
                        onBuy={() => {
                          const count = parseInt(String(d.count).replace(/[^0-9]/g, '')) || 5;
                          const price = parseFloat(d.new) || 0;
                          openBookingWizard(null, { pack: { name: p.name, count, label: d.label, price } });
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
          {!prepaidPacks.length && <p className="dc-mut">No packs available right now.</p>}
        </>
      )}
    </div>
  );
}
