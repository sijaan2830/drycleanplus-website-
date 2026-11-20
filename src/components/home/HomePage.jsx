import React, { useState, useRef, useCallback } from 'react';
import { MapPin, ArrowRight, ChevronRight, ChevronLeft, ChevronDown, CalendarCheck, Truck, Sparkles, Bell, Clock, ShieldCheck, Leaf, Star, Check, Loader2, Navigation, Briefcase, Users, Home, ShoppingBag } from 'lucide-react';
import RouteVan, { STEP_DUR } from './RouteVan';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { themeOf } from '../booking/ServicesStep';
import { visibleReviews } from '../../data/reviews';
import { faqsData } from '../../data/servicesData';
import { postcodeInput, postcodeInputProps, lookupPostcode, isLondon, placeFromLookup } from '../../utils/postcode';

const AREAS = ['Canary Wharf', 'Shoreditch', 'Kensington', 'Chelsea', 'Islington', 'Camden', 'Clapham', 'Battersea', 'Mayfair', 'Greenwich', 'Hackney', 'Notting Hill', 'Fulham', 'Wimbledon', 'Marylebone', 'Brixton'];
const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const FALLBACK = [['Wash & Fold', 18.5], ['Laundry & Ironing', 3.5], ['Dry Cleaning', 9], ['Duvets & Bedding', 18]];

/* ---------------- hero postcode check ---------------- */
function PostcodeCheck() {
  const { openBookingWizard } = useCart();
  const [pc, setPc] = useState(''), [busy, setBusy] = useState(false), [res, setRes] = useState(null);
  const check = async (e) => {
    e.preventDefault();
    const t = pc.trim();
    if (!t) return setRes({ kind: 'bad', msg: 'Enter your postcode, e.g. E1 6AN.' });
    setBusy(true);
    try {
      const d = await lookupPostcode(t);
      if (!d) setRes({ kind: 'bad', msg: 'We couldn’t find that postcode. Please check and try again.' });
      else if (isLondon(d)) { setPc(d.postcode); setRes({ kind: 'ok', place: placeFromLookup(d), msg: `Great news — we collect in ${d.admin_district || d.postcode}.` }); }
      else setRes({ kind: 'out', msg: `We’re not in ${d.postcode} yet. We currently collect across London.` });
    } catch { setRes({ kind: 'bad', msg: 'Couldn’t check right now. You can still book and we’ll confirm.' }); }
    finally { setBusy(false); }
  };
  return (
    <form className="hm-pc" onSubmit={check}>
      <div className="hm-pc-row">
        <label className="hm-pc-in"><MapPin size={19} /><input {...postcodeInputProps} value={pc} onChange={(e) => { setPc(postcodeInput(e)); setRes(null); }} placeholder="Enter your postcode" autoComplete="postal-code" aria-label="Postcode" /></label>
        {res?.kind === 'ok'
          ? <button type="button" className="hm-gold" onClick={() => openBookingWizard(null, { place: res.place })}>Schedule pickup</button>
          : <button type="submit" className="hm-gold" disabled={busy}>{busy ? <Loader2 size={18} className="spin" /> : 'Check & book'}</button>}
      </div>
      {res && <p className={`hm-pc-msg ${res.kind}`}>{res.kind === 'ok' ? <Check size={15} strokeWidth={3} /> : <Navigation size={14} />}{res.msg}</p>}
    </form>
  );
}

/* ---------------- reviews carousel ---------------- */
function Reviews() {
  const list = visibleReviews();
  const track = useRef(null);
  const scroll = (d) => track.current?.scrollBy({ left: d * (track.current.clientWidth * 0.8), behavior: 'smooth' });
  if (!list.length) return null;
  return (
    <div className="hm-revs">
      <div className="hm-revs-head">
        <div><h3>What customers say</h3><p>Real feedback from people across London.</p></div>
        <div className="hm-arrows"><button onClick={() => scroll(-1)} aria-label="Previous reviews"><ChevronLeft size={20} /></button><button onClick={() => scroll(1)} aria-label="Next reviews"><ChevronRight size={20} /></button></div>
      </div>
      <div className="hm-revs-track" ref={track}>
        {list.map((r) => (
          <article className="hm-rev" key={r.id}>
            <div className="stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <i key={i}><Star size={13} fill="currentColor" /></i>)}{r.sample && <span className="hm-sample">Sample · dev only</span>}</div>
            <b>{r.title}</b>
            <p>{r.text}</p>
            <small>{r.name} · {r.area}{r.when ? ` · ${r.when}` : ''}</small>
          </article>))}
      </div>
    </div>
  );
}

/* ---------------- Book it. Bag it. Done. (steps in sync with the live van map) ---------------- */
const BBD = [
  [CalendarCheck, 'Book it', 'Choose a collection window in under a minute — today, tonight or tomorrow.'],
  [ShoppingBag, 'Bag it', 'Leave your bag at the door. Your driver collects it — you can watch them arrive live.'],
  [Sparkles, 'Done', 'Cleaned at our London facility and delivered back to your door within 24 hours.'],
];
function BookBagDone({ onBook, onMore }) {
  const [step, setStep] = useState(0), [run, setRun] = useState(0);
  const ctl = useRef(null);
  const onStep = useCallback((s) => { setStep(s); setRun((n) => n + 1); }, []);
  return (
    <section className="hm-sec hm-soft hm-how">
      <div className="hm-c hm-how-g">
        <div className="hm-how-head">
          <span className="hm-kick"><Truck size={14} />How it works</span>
          <h2 className="hm-xl">Book it. Bag it.<br /><span>Done.</span></h2>
          <p className="hm-how-sub">Three simple steps — and a live map so you always know where your laundry is.</p>
        </div>
        <div className="hm-how-map"><RouteVan onStep={onStep} control={ctl} /></div>
        <div className="hm-how-list">
          <ol className="hm-how-steps">
            {BBD.map(([I, t, d], i) => (
              <li key={t}>
                <button type="button" className={step === i ? 'on' : ''} aria-current={step === i ? 'step' : undefined} onClick={() => ctl.current?.seek(i)}>
                  <span className="ic"><I size={22} strokeWidth={2.2} /></span>
                  <span className="tx"><b><small>0{i + 1}</small>{t}</b><p>{d}</p></span>
                  <span className="bar" aria-hidden="true">{step === i && <i key={run} style={{ animationDuration: `${STEP_DUR[i]}ms` }} />}</span>
                </button>
              </li>))}
          </ol>
          <div className="hm-how-cta">
            <button className="hm-gold" onClick={onBook}>Schedule pickup</button>
            <button className="hm-textlink" onClick={onMore}>See how it works <ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- “lighten the load” tabs ---------------- */
const TABS = [
  { id: 'families', label: 'Families', icon: Home, title: 'Spend time with loved ones, not laundry', img: '/images/login-customer-relaxed.webp', points: ['Bedding, towels and school uniforms in one bag', 'Weekly repeat collections you can pause anytime', 'Gentle, hypoallergenic detergents'] },
  { id: 'pros', label: 'Professionals', icon: Users, title: 'Look sharp without the errands', img: '/images/about-eco-van.webp', points: ['Shirts pressed and on hangers by morning', 'Evening and weekend slots to fit your diary', 'Suits and delicates handled by specialists'] },
  { id: 'business', label: 'Businesses', icon: Briefcase, title: 'Laundry handled for your team and guests', img: '/images/hero_rome.webp', points: ['Hotels, salons, gyms, Airbnb hosts and offices', 'Scheduled collections and consolidated invoicing', 'Dedicated account support'] },
];

export default function HomePage() {
  const { navigateTo, openBookingWizard, servicesList = [], setIsB2BModalOpen, site = {} } = useCart();
  const areas = site.areas?.length ? site.areas : AREAS;
  const [tab, setTab] = useState('families');
  const [faq, setFaq] = useState(0);
  const t = TABS.find((x) => x.id === tab);
  const services = (servicesList.length ? servicesList.map((s) => { const v = (s.items || []).map((i) => num(i.price)).filter(Boolean); return [s.name || s.title, v.length ? Math.min(...v) : 0, s.imageUrl]; }) : FALLBACK).slice(0, 4);
  const faqs = faqsData.flatMap((c) => c.items).slice(0, 6);

  return (
    <div className="hm">
      {/* ===== HERO ===== */}
      <section className="hm-hero">
        <div className="hm-c hm-hero-g">
          <div className="hm-hero-txt">
            <span className="hm-live"><i />{site.heroBadge || 'Collections available today across London'}</span>
            <h1>{site.heroTitle || 'Clean clothes,'}<br /><span>{site.heroHighlight || 'without the chores.'}</span></h1>
            <p className="hm-sub">{site.heroSubtitle || 'You get on with your day — we collect, clean and return your clothes in 24 hours, right to your door.'}</p>
            <div className="hm-ticks"><span><Check size={15} strokeWidth={3} />Free delivery over £{site.freeDeliveryThreshold ?? 30}</span><span><Check size={15} strokeWidth={3} />24h turnaround</span><span><Check size={15} strokeWidth={3} />Pay on delivery</span></div>
            <PostcodeCheck />
          </div>
          <div className="hm-hero-art hm-img" aria-hidden="true"><span className="blob" /><img src="/hero.webp" alt="" fetchpriority="high" /></div>
        </div>
      </section>

      {/* ===== AREAS MARQUEE ===== */}
      <section className="hm-areas" aria-label="Areas we cover">
        <div className="hm-areas-lbl"><MapPin size={15} />Collecting daily in</div>
        <div className="hm-marquee"><div>{[...areas, ...areas].map((a, i) => <span key={i}>{a}</span>)}</div></div>
      </section>

      {/* ===== HOW IT WORKS: Book it. Bag it. Done. ===== */}
      <BookBagDone onBook={() => openBookingWizard()} onMore={() => navigateTo('how-it-works')} />

      {/* ===== SERVICES PANEL ===== */}
      <section className="hm-sec">
        <div className="hm-c"><div className="hm-panel">
          <div className="hm-panel-txt">
            <h2>Premium care.<br />Fair London prices.</h2>
            <p>We collect, clean and deliver your laundry for less than you’d spend at the local dry cleaner — and you never leave home.</p>
          </div>
          <div className="hm-svcs">
            {services.map(([name, from, img], i) => { const th = themeOf(name, servicesList); return (
              <button key={name} className="hm-svc" onClick={() => navigateTo('services-directory')}>
                <span className="ic" style={{ background: th.bg }}><img src={img || th.icon} alt="" loading="lazy" /></span>
                <span className="tx"><b>{name}{i === 0 && <em>Popular</em>}</b><small>{from ? `from £${from.toFixed(2)}` : 'See prices'}</small></span>
                <ChevronRight size={20} />
              </button>); })}
            <button className="hm-explore" onClick={() => navigateTo('services-directory')}>Explore all services <ArrowRight size={17} /></button>
          </div>
        </div></div>
      </section>

      {/* ===== PROMISES + REVIEWS ===== */}
      <section className="hm-sec hm-soft">
        <div className="hm-c">
          <div className="hm-promises">
            {[[Truck, `Free collection & delivery over £${site.freeDeliveryThreshold ?? 30}`], [ShieldCheck, 'Every item insured & checked'], [Leaf, 'Eco-friendly cleaning']].map(([I, l]) => <div key={l}><i><I size={22} /></i><span>{l}</span></div>)}
          </div>
          <Reviews />
          <div className="hm-cta-c">
            <button className="hm-gold lg" onClick={() => openBookingWizard()}>Schedule pickup</button>
            <p>or <button className="hm-under" onClick={() => navigateTo('services-directory')}>see our prices</button></p>
          </div>
        </div>
      </section>

      {/* ===== STAY IN CONTROL ===== */}
      <section className="hm-sec">
        <div className="hm-c hm-two center">
          <div>
            <h2 className="hm-lg">Stay in control of every order</h2>
            <ul className="hm-feat">
              {[[Bell, 'Instant SMS and email updates'], [Truck, 'Know when your driver is on the way'], [Clock, 'Reschedule collection or delivery in a tap']].map(([I, l]) => <li key={l}><i><I size={21} /></i>{l}</li>)}
            </ul>
          </div>
          <div className="hm-photo hm-img">
            <img src="/images/login-customer-relaxed.webp" alt="" loading="lazy" />
            <div className="hm-float"><i><Truck size={18} /></i><div><b>Driver on the way</b><small>Arriving 18:00–19:00</small></div><span><Check size={14} strokeWidth={3} /></span></div>
          </div>
        </div>
      </section>

      {/* ===== COUNT ON ===== */}
      <section className="hm-sec hm-soft">
        <div className="hm-c">
          <h2 className="hm-lg hm-center">A laundry service you can count on</h2>
          <div className="hm-count">
            {[[Clock, 'gold', '24-hour turnaround', 'Collected today, back tomorrow — with evening and weekend slots.'], [Leaf, 'green', 'Kinder to the planet', 'Eco solvents, low-temperature washes and electric vans across London.'], [ShieldCheck, 'blue', 'Cared for like our own', 'Every garment is checked, insured and quality-inspected before it’s returned.']].map(([I, c, h, d]) => (
              <div key={h} className={`hm-cc ${c}`}><i><I size={28} /></i><b>{h}</b><p>{d}</p></div>))}
          </div>
        </div>
      </section>

      {/* ===== LIGHTEN THE LOAD ===== */}
      <section className="hm-sec">
        <div className="hm-c">
          <h2 className="hm-lg hm-center">Let us lighten the load</h2>
          <div className="hm-tabs" role="tablist">{TABS.map((x) => <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'on' : ''} onClick={() => setTab(x.id)}>{x.label}</button>)}</div>
          <div className="hm-tabcard" key={t.id}>
            <div className="hm-tabimg hm-img"><img src={t.img} alt="" loading="lazy" /></div>
            <div className="hm-tabtxt">
              <h3>{t.title}</h3>
              <ul>{t.points.map((p) => <li key={p}><Check size={16} strokeWidth={3} />{p}</li>)}</ul>
              {t.id === 'business'
                ? <button className="hm-dark" onClick={() => setIsB2BModalOpen(true)}>Get a business quote <ArrowRight size={17} /></button>
                : <button className="hm-dark" onClick={() => openBookingWizard()}>Schedule pickup <ArrowRight size={17} /></button>}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="hm-sec hm-soft">
        <div className="hm-c hm-narrow">
          <h2 className="hm-lg hm-center">Have any questions?<br />We’re here to help.</h2>
          <div className="hm-faq">
            {faqs.map((f, i) => (
              <div key={f.q} className={`hm-q ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}><span>{f.q}</span><ChevronDown size={20} /></button>
                {faq === i && <p>{f.a}</p>}
              </div>))}
          </div>
        </div>
      </section>

      {/* ===== APP ===== */}
      <section className="hm-sec">
        <div className="hm-c hm-app">
          <div><h2 className="hm-lg">Get laundry done on the go</h2><p className="hm-muted">Book, track and reorder from the DryClean Plus app on iOS and Android.</p></div>
          <div className="hm-app-r">
            <a 
              href={site.appStoreUrl || "https://apps.apple.com/pk/app/drycleanplus/id6797293315"} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Download the DryClean Plus app on the App Store"
              style={{ display: 'inline-block', lineHeight: 0 }}
            >
              <img className="hm-qr" src="/images/qr_app_store.svg" alt="QR code to download the DryClean Plus app" loading="lazy" />
            </a>
            <div className="hm-stores">
              <a 
                href={site.appStoreUrl || "https://apps.apple.com/pk/app/drycleanplus/id6797293315"} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Download on the App Store"
              >
                <FaApple size={24} />
                <span><small>Download on the</small>App Store</span>
              </a>
              <a 
                href={site.playStoreUrl || "https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app"} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Get it on Google Play"
              >
                <FaGooglePlay size={20} />
                <span><small>GET IT ON</small>Google Play</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
