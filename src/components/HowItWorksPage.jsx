import React, { useState } from 'react';
import {
  ArrowRight, CalendarCheck, Truck, ScanLine, MessageSquareText, ClipboardCheck, PackageCheck, Check, ChevronDown,
  Clock, MapPin, Camera, Sparkles, Home, ShieldCheck, CreditCard, Shirt, Repeat, AlertTriangle, Smartphone,
  Building2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { money } from '../data/siteDefaults';
import RouteVan from './home/RouteVan';
import { RealPhone, CustomerTrack, DriverToday, IntakeInspect } from './how/RealPhones';
import '../styles/how.css';

/* the real order journey — the same statuses the customer, driver and intake apps share */
const JOURNEY = [
  { icon: CalendarCheck, who: 'You', tone: 'you', app: 'Website or customer app', t: 'Book in under a minute',
    d: 'Choose a collection window that suits you, add items or just send a bag. Nothing is charged until delivery.',
    bts: ['Collection slot reserved instantly', 'Confirmation by SMS and email', 'Reschedule any time before pickup'], status: 'Order confirmed' },
  { icon: Truck, who: 'Your driver', tone: 'driver', app: 'Driver app', t: 'We collect from your door',
    d: 'Your driver receives the job with the route and your notes. Follow them on the live map — no need to be home.',
    bts: ['Live GPS location on your tracking page', 'Bag tag scanned at your door', 'Photo proof of collection'], status: 'Driver on the way' },
  { icon: ScanLine, who: 'Facility team', tone: 'facility', app: 'Intake app', t: 'Checked in at our facility',
    d: 'Each bag is scanned in, every item is counted and photographed, and stains or damage are noted before anything is cleaned.',
    bts: ['Bag scanned on arrival', 'Items counted and photographed', 'Stains and fabric care noted'], status: 'At our facility' },
  { icon: MessageSquareText, who: 'You approve', tone: 'you', app: 'SMS or customer app', t: 'You approve, then we clean',
    d: 'If anything differs from your order or needs specialist care, we text you the price first. Nothing extra happens without your OK.',
    bts: ['Price confirmed before cleaning', 'Eco-friendly cleaning methods', 'Washed, pressed or folded to order'], status: 'Cleaning' },
  { icon: ClipboardCheck, who: 'Facility team', tone: 'facility', app: 'Quality check', t: 'Quality checked and packed',
    d: 'Every item is inspected against its intake photos, then pressed or folded and packed under your bag tag.',
    bts: ['Item-by-item inspection', 'Matched to your bag tag', 'On hangers or neatly folded'], status: 'Quality check' },
  { icon: PackageCheck, who: 'Your driver', tone: 'driver', app: 'Driver app', t: 'Delivered — then you pay',
    d: 'Track your driver again on the way back. We hand it over or leave it somewhere safe, with photo proof.',
    bts: ['Live tracking on the way back', 'Photo or signature proof', 'Pay by card or cash on delivery'], status: 'Delivered' },
];

const CLOCK = [
  [Truck, '18:30', 'Collected', 'Bag tagged at your door', 'Today'],
  [ScanLine, '20:00', 'Checked in', 'Counted and photographed', 'Today'],
  [Sparkles, '21:00', 'Cleaning', 'After your approval', 'Overnight'],
  [ClipboardCheck, '08:00', 'Quality check', 'Pressed, folded and packed', 'Tomorrow'],
  [Home, '18:30', 'Delivered', 'Inside your time slot', 'Tomorrow'],
];

const GOOD = [
  [Home, 'No need to be home', 'Leave your bag somewhere safe and add a note — your driver photographs it on collection and delivery.'],
  [Shirt, 'One bag per service', 'Keep dry cleaning separate from wash & fold. Not sure? Send one bag and we’ll sort it.'],
  [AlertTriangle, 'Point out stains', 'Empty pockets and tell us about any stains. We note them at intake before cleaning.'],
  [CreditCard, 'Pay on delivery', 'Nothing is charged when you book. Pay by card or cash once your clothes are back.'],
  [ShieldCheck, 'Every item insured', 'Each item is checked in, photographed and insured while it’s in our care.'],
  [Repeat, 'Reschedule any time', 'Change your collection or delivery slot in a tap — up until your driver sets off.'],
];

const FAQ = [
  ['Can I see where my driver is?', 'Yes. As soon as your driver sets off you can follow them live on the map on your order page — for both collection and delivery — with an arrival estimate.'],
  ['What happens if an item needs extra care?', 'Our facility team photographs and notes it when your bag is checked in. If it changes the price, we text you to approve before we clean anything.'],
  ['How do I know my bag is the right one?', 'Every bag gets a unique tag that’s scanned at your door, again at our facility, and once more on delivery. Your items are photographed and matched to that tag.'],
  ['When do I pay?', 'On delivery, by card or cash. Orders under £30 include a £4.50 collection and delivery fee; it’s free above £30 and always free for DrycleanPlus+ members.'],
];

const APPS = [
  { tone: 'customer', label: 'Customer app', Screen: CustomerTrack, icon: Smartphone, t: 'Customer app & website', d: 'Book, approve and track every order.', pts: ['Follow your driver live', 'Approve extras by SMS or in the app', 'Proof of collection and delivery'] },
  { tone: 'driver', label: 'Driver app', Screen: DriverToday, light: true, icon: Truck, t: 'Driver app', d: 'Everything a driver needs at every door.', pts: ['Jobs and routes for the day', 'Shares live GPS while driving', 'Bag-tag scan, photo and signature'] },
  { tone: 'intake', label: 'Intake app', Screen: IntakeInspect, icon: Building2, t: 'Facility intake app', d: 'Nothing is cleaned until it’s checked in.', pts: ['Scan every bag on arrival', 'Count and photograph each item', 'Flag stains and send approvals'] },
];

export default function HowItWorksPage() {
  const { openBookingWizard, navigateTo, site = {} } = useCart();
  const [faq, setFaq] = useState(0);
  const fee = money(site.deliveryFee ?? 4.5), free = money(site.freeDeliveryThreshold ?? 30);
  const faqs = FAQ.map(([q, a]) => [q, a.replaceAll('£4.50', fee).replaceAll('£30', free)]);
  const book = () => openBookingWizard();
  const prices = () => navigateTo('services-directory');

  return (
    <div className="hw">
      {/* ===== hero ===== */}
      <section className="hw-hero">
        <div className="hw-c hw-hero-g">
          <div className="hw-hero-tx">
            <span className="hw-kick"><Truck size={14} />How it works</span>
            <h1>From your door to ours, <span>and back in 24 hours.</span></h1>
            <p>Book a slot, leave your bag at the door and follow every step live. Here’s exactly what happens to your order — and who looks after it along the way.</p>
            <div className="hw-hero-btns">
              <button className="hw-gold" onClick={book}>Schedule pickup</button>
              <button className="hw-ghost" onClick={prices}>See prices <ArrowRight size={17} /></button>
            </div>
            <div className="hw-stats">
              {[[Clock, '24h', 'turnaround'], [MapPin, 'Live', 'driver tracking'], [Camera, 'Every item', 'photographed']].map(([I, b, s]) => (
                <div key={s}><i><I size={18} /></i><span><b>{b}</b><small>{s}</small></span></div>))}
            </div>
          </div>
          <div className="hw-hero-map"><RouteVan /></div>
        </div>
      </section>

      {/* ===== journey ===== */}
      <section className="hw-sec">
        <div className="hw-c">
          <div className="hw-head">
            <span className="hw-kick">Your order, step by step</span>
            <h2>Six stages. Every one tracked.</h2>
            <p>Your order is updated live at each stage — by you, your driver and our facility team — so you always know where it is.</p>
          </div>
          <ol className="hw-journey">
            {JOURNEY.map((j, i) => { const I = j.icon; return (
              <li key={j.t} className="hw-stage">
                <span className="hw-node">{i + 1}</span>
                <div className="hw-stage-card">
                  <div className="hw-stage-main">
                    <div className="hw-stage-top"><span className={`hw-ic ${j.tone}`}><I size={22} /></span><span className={`hw-who ${j.tone}`}>{j.who}</span></div>
                    <h3>{j.t}</h3>
                    <p>{j.d}</p>
                    <span className="hw-status"><i />You’ll see: <b>{j.status}</b></span>
                  </div>
                  <div className="hw-stage-side">
                    <small>Behind the scenes · {j.app}</small>
                    <ul>{j.bts.map((b) => <li key={b}><Check size={14} strokeWidth={3} />{b}</li>)}</ul>
                  </div>
                </div>
              </li>); })}
          </ol>
        </div>
      </section>

      {/* ===== three apps ===== */}
      <section className="hw-sec hw-dark">
        <div className="hw-c">
          <div className="hw-head light">
            <span className="hw-kick">Behind the scenes</span>
            <h2>Three apps. One live order.</h2>
            <p>You, your driver and our facility team all work from the same order record, so every update appears for everyone straight away.</p>
          </div>
          <div className="hw-apps">
            {APPS.map(({ tone, label, Screen, light, icon: I, t, d, pts }) => (
              <article key={tone} className="hw-app">
                <RealPhone label={label} light={light}><Screen /></RealPhone>
                <div className="hw-app-tx">
                  <b><i><I size={16} /></i>{t}</b>
                  <p>{d}</p>
                  <ul>{pts.map((p) => <li key={p}><Check size={14} strokeWidth={3} />{p}</li>)}</ul>
                </div>
              </article>))}
          </div>
          <div className="hw-sync" aria-label="Shared live order data">
            <span className="hw-sync-lbl"><i />Synced live</span>
            {['Order status', 'Driver location', 'Bag tag', 'Item photos', 'Approvals', 'Proof of delivery'].map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>
      </section>

      {/* ===== 24-hour timeline ===== */}
      <section className="hw-sec hw-soft">
        <div className="hw-c">
          <div className="hw-head">
            <span className="hw-kick">A typical order</span>
            <h2>Collected tonight. Back tomorrow.</h2>
            <p>Here’s how a standard 24-hour order fits around your day.</p>
          </div>
          <ol className="hw-clock">
            {CLOCK.map(([I, time, l, s, day], i) => (
              <li key={i}>
                <span className="hw-day">{day}</span>
                <span className="hw-dot"><I size={18} /></span>
                <b>{time}</b>
                <span className="hw-cl">{l}</span>
                <small>{s}</small>
              </li>))}
          </ol>
        </div>
      </section>

      {/* ===== good to know ===== */}
      <section className="hw-sec">
        <div className="hw-c">
          <div className="hw-head">
            <span className="hw-kick">Good to know</span>
            <h2>A few tips for a perfect clean</h2>
          </div>
          <div className="hw-good">
            {GOOD.map(([I, t, d]) => <div key={t} className="hw-tip"><i><I size={20} /></i><b>{t}</b><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      {/* ===== faq + cta ===== */}
      <section className="hw-sec hw-soft">
        <div className="hw-c hw-narrow">
          <div className="hw-head"><h2>Questions about the process</h2></div>
          <div className="hw-faq">
            {faqs.map(([q, a], i) => (
              <div key={q} className={`hw-q ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}><span>{q}</span><ChevronDown size={20} /></button>
                {faq === i && <p>{a}</p>}
              </div>))}
          </div>
        </div>
        <div className="hw-c">
          <div className="hw-cta">
            <div><h2>Ready when you are.</h2><p>Book a collection in under a minute. Free delivery over {free}, and you only pay once your clothes are back.</p></div>
            <div className="hw-cta-btns">
              <button className="hw-gold" onClick={book}>Schedule pickup</button>
              <button className="hw-ghost light" onClick={prices}>See prices <ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
