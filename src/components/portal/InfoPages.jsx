import React, { useState } from 'react';
import { Percent, Crown, Phone, Mail, Copy, Check, HelpCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { getPackGradient } from '../PrepaidPackCard';
import ReferralCard from './ReferralCard';

const Head = ({ t, s }) => <div style={{ marginBottom: '1.2rem' }}><h1 className="dc-h1">{t}</h1><p className="dc-mut">{s}</p></div>;

export function PromotionsPage() {
  const { showToast, openBookingWizard, isPlusMember } = useCart();
  const [c, setC] = useState('');
  const promos = [['DRYCLEAN10', '10% off Wash & Fold', 'Collection orders over £20'], [null, '15% off all dry cleaning & laundry', isPlusMember ? 'Active on your account' : 'Applied automatically for VIP Plus+ members']];
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Promotions & vouchers" s="Tap a voucher to copy the code." />
    <div className="dc-col">{promos.map(([code, t, d]) => (
      <div className="dc-ticket" key={t}><div><h3 style={{ font: '900 1.3rem Outfit', margin: 0 }}>{t}</h3><div style={{ fontSize: '.85rem', marginTop: '.3rem' }}>{d}</div></div>
        {code ? <div><span className="dc-code">{code}</span><button className="dc-btn" style={{ padding: '.4rem .8rem', fontSize: '.78rem' }} onClick={() => { navigator.clipboard?.writeText(code); setC(code); showToast(`${code} copied`); }}>{c === code ? <Check size={14} /> : <Copy size={14} />}Copy</button></div> : <div><Crown size={26} /><b style={{ fontSize: '.7rem' }}>AUTOMATIC</b></div>}</div>))}
      <ReferralCard />
      <button className="dc-btn" onClick={() => openBookingWizard()}>Use it on a new order</button></div></div>;
}

export function VipPage() {
  const { isPlusMember, navigateTo } = useCart();
  const perks = ['15% off all dry cleaning & laundry', 'Free delivery on every order'];
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="VIP Club" s="Everything you love about DrycleanPlus, for less." />
    <div className="dc-vip"><Crown size={30} color="#FDE047" /><h2 style={{ font: '900 1.6rem Outfit', margin: '.5rem 0' }}>{isPlusMember ? 'You are a VIP Plus+ member' : 'DrycleanPlus+'}</h2>
      {perks.map((p) => <div key={p} style={{ display: 'flex', gap: '.6rem', padding: '.45rem 0' }}><Check size={18} color="#FDE047" />{p}</div>)}
      {!isPlusMember && <button className="dc-btn" style={{ background: '#FDE047', color: '#0B1F5B', boxShadow: 'none', marginTop: '1rem' }} onClick={() => navigateTo('support')}>Ask about membership</button>}</div></div>;
}

const FAQ = [['How does collection work?', 'Pick a slot, our electric van collects from your door and returns your clean items on your chosen date.'], ['How do I track my order?', 'Open Track order and enter your order number (for example DC-12345).'], ['Can I change my slot?', 'Yes — call or message us before the driver is on the way.'], ['Is there a delivery fee?', 'Free over £30 and always free for VIP Plus+ members; otherwise £4.50.']];
export function HelpPage() {
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Help & FAQs" s="Quick answers to common questions." />
    <div className="dc-card">{FAQ.map(([q, a]) => <details key={q} className="dc-row" style={{ display: 'block' }}><summary style={{ fontWeight: 800, cursor: 'pointer' }}><HelpCircle size={15} style={{ verticalAlign: -2, marginRight: 6 }} />{q}</summary><p className="dc-mut" style={{ margin: '.5rem 0 0' }}>{a}</p></details>)}</div></div>;
}

export function SupportPage() {
  const rows = [[Phone, 'Call driver support', '+44 7424 866802', 'tel:+447424866802'], [Phone, 'Office line', '020 8064 2468', 'tel:02080642468']];
  return <div className="dc-wrap" style={{ maxWidth: 760 }}><Head t="Driver support & contact" s="We usually reply within minutes." />
    <div className="dc-col">{rows.map(([I, t, v, h]) => <a key={t} href={h} className="dc-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}><I size={24} color="#1C61E4" /><div><b>{t}</b><div className="dc-mut">{v}</div></div></a>)}</div></div>;
}

export function PrepaidPage() {
  const { prepaidPacks = [], addToCart, userPacks = [], isDataLoading } = useCart();
  return <div className="dc-page"><div className="dc-wrap"><Head t="Prepaid packs" s="Buy a bundle once, save on every item — pay ahead and keep more in your pocket." />
    {userPacks.length > 0 && <div className="dc-card" style={{ marginBottom: '1.2rem' }}><b>You own {userPacks.length} pack{userPacks.length > 1 ? 's' : ''}</b></div>}
    {prepaidPacks.map((p) => (
      <div key={p.id} style={{ marginBottom: '1.6rem' }}><h2 className="dc-h2">{p.name}</h2>{p.description && <p className="dc-mut" style={{ marginTop: '-.5rem' }}>{p.description}</p>}
        <div className="dc-scroll" style={{ flexWrap: 'wrap', overflow: 'visible' }}>{(p.discounts || []).map((d, i) => (
          <div className="dc-pack" key={i} style={{ background: getPackGradient(p.name), flex: '1 1 200px', maxWidth: 260 }}>
            {d.off && <span className="dc-save">SAVE {String(d.off).replace(/[^0-9%]/g, '')}</span>}<span>{d.count} {d.label}</span>
            <span className="p">£{parseFloat(d.new) || 0}</span>{d.old && <s>£{parseFloat(d.old)}</s>}
            <button onClick={() => addToCart({ id: `${p.id}-${d.count}`, name: `${p.name} (${d.count} ${d.label})`, price: parseFloat(d.new) || 0, category: 'Prepaid Pack' })}>Add to basket</button></div>))}</div></div>))}
    {!prepaidPacks.length && <p className="dc-mut">{isDataLoading ? 'Loading packs…' : 'No packs available right now.'}</p>}</div></div>;
}
