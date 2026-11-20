import React, { useState } from 'react';
import { Percent, Crown, Phone, Mail, Copy, Check, HelpCircle, Tag, Clock, Gift, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { offerAmount, offerEnds } from './offerLook';
import { money, telHref } from '../../data/siteDefaults';
import { getPackGradient } from '../PrepaidPackCard';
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
      <button className="dc-btn" onClick={() => openBookingWizard()}>Use it on a new order</button></div></div>;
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
    <div className="dc-wrap" style={{ maxWidth: 760, paddingBottom: '5rem' }}>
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

      {/* Plan Selector */}
      <div className="vip-plans">
        <button
          type="button"
          className={`vip-plan ${plan === 'm' ? 'on' : ''}`}
          onClick={() => setPlan('m')}
        >
          <div className="tit">Monthly</div>
          <div className="pr">£3.99 <small>/ month</small></div>
          <div className="sub">Billed monthly · cancel anytime</div>
        </button>

        <button
          type="button"
          className={`vip-plan ${plan === 'a' ? 'on' : ''}`}
          onClick={() => setPlan('a')}
        >
          <span className="save-tag">SAVE £12</span>
          <div className="tit">Annual</div>
          <div className="pr">£2.99 <small>/ month</small></div>
          <div className="sub">£35.88 billed once a year</div>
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
            <div>
              <b>You are a DrycleanPlus+ VIP Member!</b>
              <p>Your 15% discount and free delivery are applied automatically at checkout.</p>
            </div>
            <button
              type="button"
              className="dc-btn"
              style={{ background: '#1C61E4', color: '#fff', marginLeft: 'auto' }}
              onClick={() => openBookingWizard()}
            >
              Book with VIP perks
            </button>
          </div>
        ) : (
          <div className="vip-join-box">
            <div>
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
  return <div className="dc-page"><div className="dc-wrap"><Head t="Prepaid packs" s="Buy a bundle once, save on every item — pay ahead and keep more in your pocket." />
    {userPacks.length > 0 && <div className="dc-card" style={{ marginBottom: '1.2rem' }}><b>You own {userPacks.length} pack{userPacks.length > 1 ? 's' : ''}</b></div>}
    {prepaidPacks.map((p) => (
      <div key={p.id} style={{ marginBottom: '1.6rem' }}><h2 className="dc-h2">{p.name}</h2>{p.description && <p className="dc-mut" style={{ marginTop: '-.5rem' }}>{p.description}</p>}
        <div className="dc-scroll" style={{ flexWrap: 'wrap', overflow: 'visible' }}>{(p.discounts || []).map((d, i) => (
          <div className="dc-pack" key={i} style={{ background: getPackGradient(p.name), flex: '1 1 200px', maxWidth: 260 }}>
            {d.off && <span className="dc-save">SAVE {String(d.off).replace(/[^0-9%]/g, '')}</span>}<span>{d.count} {d.label}</span>
            <span className="p">£{parseFloat(d.new) || 0}</span>{d.old && <s>£{parseFloat(d.old)}</s>}
            <button onClick={() => openBookingWizard(null, { pack: { name: p.name, count: d.count, label: d.label, price: parseFloat(d.new) || 0 } })}>Book with this pack</button></div>))}</div></div>))}
    {!prepaidPacks.length && <p className="dc-mut">{isDataLoading ? 'Loading packs…' : 'No packs available right now.'}</p>}</div></div>;
}
