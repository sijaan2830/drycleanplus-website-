import React, { useState } from 'react';
import { CreditCard, Banknote, Crown, Check, AlertCircle, ShieldCheck, UserCheck, Lock } from 'lucide-react';
import { Radio, NextBar } from './ui';
import { themeOf } from './ServicesStep';
import { DAYS, handoffLabel, REPEAT } from './SlotsStep';
import { fmtAddr } from './AddressStep';
import { useCart } from '../../context/CartContext';
import { findOffer, offerAmount } from '../portal/offerLook';

export const TIPS = [0, 2, 3, 5];
// promo codes come from the admin panel's offers (same as the app)

export default function ReviewStep({ services = [], picked, requests, pack, address, contact, t, promo, setPromo, tip, setTip, vipAsk, setVipAsk, isPlusMember, pay, setPay, goto, onConfirm, busy, err }) {
  const { offers = [], isLoggedIn, user, signInWithGoogle, signInWithEmail, showToast } = useCart();
  const [promoOpen, setPromoOpen] = useState(!!promo.code), [code, setCode] = useState(promo.code || ''), [promoErr, setPromoErr] = useState('');

  // Inline auth state
  const [showAuthBox, setShowAuthBox] = useState(false);
  const [authEmail, setAuthEmail] = useState(contact?.email || '');
  const [authPassword, setAuthPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authErr, setAuthErr] = useState('');

  const handleEmailLogin = async () => {
    if (!authEmail.trim() || !authPassword) {
      setAuthErr('Please enter both email and password.');
      return;
    }
    setAuthBusy(true);
    setAuthErr('');
    try {
      await signInWithEmail(authEmail.trim(), authPassword);
      setShowAuthBox(false);
      showToast?.('Signed in! Your order is linked to your account.', 'success');
    } catch (e) {
      setAuthErr(e.message?.replace('Firebase: ', '') || 'Incorrect email or password.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthBusy(true);
    setAuthErr('');
    try {
      await signInWithGoogle();
      setShowAuthBox(false);
      showToast?.('Signed in with Google! Order linked to account.', 'success');
    } catch (e) {
      setAuthErr(e.message?.replace('Firebase: ', '') || 'Google sign in failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const apply = () => {
    const o = findOffer(offers, code);
    if (!o) return setPromoErr('That code isn’t valid or has ended.');
    const v = Number(o.discountValue) || 0;
    setPromo({ code: o.discountCode.toUpperCase(), pct: o.discountType === 'fixed' ? 0 : v, amount: o.discountType === 'fixed' ? v : 0, label: offerAmount(o) }); setPromoErr('');
  };

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 5 · Review</span>
      <h1>Review and confirm</h1>
      <p className="lead">{picked.length ? 'We count and price your bag at our facility. ' : ''}You pay when your clean items are back with you.</p>

      <div className="bk-total"><b>Price estimate</b><span>{picked.length ? 'Priced after counting' : `£${((pack?.price || 0) + tip).toFixed(2)}`}</span></div>
      {pack && <div className="bk-line"><span>{pack.name} · {pack.count} {pack.label}</span><b>£{pack.price.toFixed(2)}</b></div>}
      {picked.map((n) => <div className="bk-line" key={n}><span>{n}</span><span className="bk-tag">Counted at facility</span></div>)}
      {isPlusMember && <div className="bk-line"><span>VIP Plus+ 15% off</span><b style={{ color: '#059669' }}>Applied</b></div>}
      {promo.code && <div className="bk-line"><span>Promo {promo.code}{promo.label ? ` · ${promo.label}` : ''}</span><b style={{ color: '#059669' }}>Applied</b></div>}
      {tip > 0 && <div className="bk-line"><span>Driver tip</span><b>£{tip.toFixed(2)}</b></div>}
      <div className="bk-line bk-now"><span>To pay now</span><b>£0.00</b></div>

      <div className="bk-card" style={{ marginTop: '1.2rem' }}>
        <div className="bk-promo"><span>Promo code</span>{promo.code ? <span className="bk-free" style={{ fontSize: '.84rem' }}>{promo.code} applied</span> : <button className="bk-edit" onClick={() => setPromoOpen(!promoOpen)}>Enter</button>}</div>
        {promoOpen && !promo.code && <><div className="bk-promo-in"><input value={code} onChange={(e) => { setCode(e.target.value); setPromoErr(''); }} placeholder="DRYCLEAN10" onKeyDown={(e) => e.key === 'Enter' && apply()} /><button className="bk-edit solid" onClick={apply}>Apply</button></div>{promoErr && <small style={{ color: '#DC2626', fontWeight: 700, display: 'block', marginTop: '.4rem' }}>{promoErr}</small>}</>}
        {promo.code && <button className="bk-link" style={{ fontSize: '.86rem', padding: '.4rem 0 0' }} onClick={() => { setPromo({ code: '', pct: 0 }); setCode(''); }}>Remove code</button>}
      </div>

      <h2>Tip your driver</h2>
      <div className="bk-card">
        <div className="bk-tips">{TIPS.map((v) => <button key={v} className={`bk-tip ${tip === v ? 'on' : ''}`} onClick={() => setTip(v)}>{v ? `£${v.toFixed(2)}` : 'No'}</button>)}</div>
        <div className="bk-tip-hint" style={{ '--x': tip === 3 ? '62.5%' : tip === 2 ? '37.5%' : tip === 5 ? '87.5%' : '12.5%' }}>{tip ? '100% of your tip goes to the driver.' : 'Most customers in your area tip £3.00.'}</div>
      </div>

      {!isPlusMember && <>
        <h2>Subscribe & save</h2>
        <div className={`bk-vip ${vipAsk ? 'on' : ''}`}>
          <button className="bk-vip-h" onClick={() => setVipAsk(!vipAsk)}><Radio on={vipAsk} /><b><Crown size={16} color="#D97706" style={{ verticalAlign: -2, marginRight: 4 }} />DrycleanPlus+</b><span>15% off / order</span></button>
          <div className="bk-vip-b"><span><b>Save 15%</b> and get free delivery on every order.</span><span className="bk-i" title="Our team will call to set this up">i</span></div>
        </div>
        {vipAsk && <p className="dc-mut" style={{ fontSize: '.84rem' }}>Great — we’ll add VIP Plus+ to this order and our team will confirm your membership by phone.</p>}
      </>}

      <h2>Order details</h2>
      <div className="bk-card">
        <div className="bk-card-h"><b>Services</b><button className="bk-edit" onClick={() => goto(2)}>Edit</button></div>
        {pack && <div className="bk-sline"><img alt="" src="/images/app_assets/price_wash.png" style={{ background: '#FDE68A' }} /><span>{pack.name} · {pack.count} {pack.label}</span><span className="q">£{pack.price.toFixed(2)}</span></div>}
        {picked.map((n) => { const th = themeOf(n, services); return (
          <div key={n}><div className="bk-sline"><img alt="" src={th.icon} style={{ background: th.bg }} /><span>{n}</span></div>
            {requests[n] && <div className="bk-sline" style={{ paddingLeft: '3.2rem', fontSize: '.88rem', color: '#64748b' }}><span>“{requests[n]}”</span></div>}</div>); })}
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Collection</b><button className="bk-edit" onClick={() => goto(3)}>Edit</button></div>
        <div className="bk-kv">{DAYS[t.cDate].label}, {t.cSlot}<br />{handoffLabel('collection', t.cHand)}
          <b>Delivery</b>{DAYS[t.dDate].label}, {t.dSlot}<br />{handoffLabel('delivery', t.dHand)}
          {t.repeat && <><b>Repeats</b>{REPEAT.find((r) => r[0] === t.repeat)?.[1]}</>}
          {t.note && <><b>Note for driver</b>“{t.note}”</>}</div>
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Address details</b><button className="bk-edit" onClick={() => goto(0)}>Edit</button></div>
        <div className="bk-kv">{address ? fmtAddr(address) : '—'}{address?.line2 && <div className="dc-mut" style={{ marginTop: '.2rem' }}>“{address.line2}”</div>}</div>
      </div>
      <div className="bk-card">
        <div className="bk-card-h"><b>Contact details</b><button className="bk-edit" onClick={() => goto(1)}>Edit</button></div>
        <div className="bk-kv">{contact.firstName} {contact.lastName?.[0] ? contact.lastName[0] + '.' : ''}, +44 {contact.phone.replace(/^0/, '')}<br /><span className="dc-mut">{contact.email}</span>{contact.customerType === 'company' && <><br />{contact.companyName}</>}</div>
      </div>

      {/* Account & Live Tracking Auth Box */}
      {isLoggedIn && user ? (
        <div className="bk-card bk-account-card">
          <div className="bk-card-h">
            <b>Customer Account</b>
            <span className="bk-tag verified"><Check size={13} strokeWidth={3} /> Signed In</span>
          </div>
          <div className="bk-account-info">
            <span className="bk-account-email">{user.email || user.displayName || contact.email}</span>
            <span className="bk-account-sub">This order will automatically link to your live tracking dashboard and notifications.</span>
          </div>
        </div>
      ) : (
        <div className="bk-card bk-account-card guest">
          <div className="bk-card-h">
            <b>Account &amp; Live Tracking</b>
            <span className="bk-tag guest-tag">Guest Checkout</span>
          </div>
          <div className="bk-account-desc">
            We'll send your live order tracking link to <b>{contact.email || 'your email'}</b> and SMS to <b>{contact.phone || 'your phone'}</b>.
          </div>

          {!showAuthBox ? (
            <div className="bk-auth-prompt-row">
              <span className="bk-auth-prompt-text">Have an account or want to link this order?</span>
              <button
                type="button"
                className="bk-edit solid"
                onClick={() => setShowAuthBox(true)}
              >
                Sign In / Link Account
              </button>
            </div>
          ) : (
            <div className="bk-auth-inline-form">
              <div className="bk-auth-inline-tabs">
                <b>Sign in to link order</b>
                <button type="button" className="bk-auth-close-btn" onClick={() => setShowAuthBox(false)}>Cancel</button>
              </div>

              <div className="bk-auth-inputs">
                <input
                  type="email"
                  className="dc-in"
                  style={{ margin: '0 0 .5rem' }}
                  value={authEmail}
                  onChange={(e) => { setAuthEmail(e.target.value); setAuthErr(''); }}
                  placeholder="Account email"
                />
                <input
                  type="password"
                  className="dc-in"
                  style={{ margin: '0 0 .5rem' }}
                  value={authPassword}
                  onChange={(e) => { setAuthPassword(e.target.value); setAuthErr(''); }}
                  placeholder="Password"
                  onKeyDown={(e) => e.key === 'Enter' && handleEmailLogin()}
                />
              </div>

              {authErr && <p className="trk-err" style={{ margin: '0 0 .5rem', fontSize: '.84rem' }}>{authErr}</p>}

              <div className="bk-auth-btns-row">
                <button
                  type="button"
                  className="bk-btn-submit"
                  disabled={authBusy}
                  onClick={handleEmailLogin}
                >
                  {authBusy ? 'Signing in...' : 'Sign in & link'}
                </button>
                <button
                  type="button"
                  className="bk-btn-google"
                  disabled={authBusy}
                  onClick={handleGoogleLogin}
                >
                  Google Sign-In
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bk-card">
        <div className="bk-card-h"><b>Payment</b><span className="bk-free" style={{ background: '#E0ECFF', color: '#1245B5' }}>Pay on delivery</span></div>
        <div className="bk-pay">
          {[['card_on_delivery', CreditCard, 'Card on delivery', 'Tap to pay on the driver’s card reader'], ['cash_on_delivery', Banknote, 'Cash on delivery', 'Pay the driver when your items are returned']].map(([v, I, l, s]) => (
            <button key={v} className={pay === v ? 'on' : ''} onClick={() => setPay(v)}><span className="ic"><I size={18} /></span><span style={{ flex: 1 }}>{l}<small>{s}</small></span><Radio on={pay === v} /></button>))}
        </div>
      </div>
      <p className="dc-mut" style={{ fontSize: '.8rem', margin: '1rem 0 0' }}>By confirming you agree to our terms. Cancel free of charge any time before the driver is on the way.</p>
      {err && <div className="bk-err"><AlertCircle size={18} />{err}</div>}
      <NextBar label={<><Check size={18} style={{ verticalAlign: -3, marginRight: 6 }} />CONFIRM ORDER</>} onClick={onConfirm} busy={busy} hint={`${picked.length ? 'Priced after counting' : `£${((pack?.price || 0) + tip).toFixed(2)} on delivery`}${picked.length && tip ? ` · £${tip.toFixed(2)} tip` : ''} · nothing charged now`} />
    </div>
  );
}
