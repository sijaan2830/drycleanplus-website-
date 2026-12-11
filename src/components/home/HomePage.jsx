import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MapPin, ArrowRight, ChevronRight, ChevronLeft, ChevronDown, CalendarCheck, Truck, Sparkles, Bell, Clock, ShieldCheck, Leaf, Star, Check, Loader2, Navigation, Briefcase, Users, Home, ShoppingBag, Building2, X } from 'lucide-react';
import RouteVan, { STEP_DUR } from './RouteVan';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { themeOf } from '../booking/ServicesStep';
import { visibleReviews } from '../../data/reviews';
import { faqsData } from '../../data/servicesData';
import { postcodeInput, postcodeInputProps, lookupPostcode, isLondon, placeFromLookup, lookupPostcoderAddresses, formatPostcode, isFullPostcode, toTitleCase } from '../../utils/postcode';
import { ChristmasCardTrim, ChristmasHeroBackdrop, ChristmasSnowEffects, ChristmasSnowGround, ChristmasTitle } from './ChristmasHeroFx';
import '../../styles/christmas-hero.css';

const AREAS = [
  'Birmingham', 'Nottingham', 'Sheffield', 'Leeds', 'Wolverhampton', 'Newark-on-Trent',
  'Barnsley', 'Stockton-on-Tees', 'Middlesbrough', 'Darlington', 'Dudley', 'Walsall',
  'Wakefield', 'Lincoln', 'Rotherham', 'Doncaster', 'Hartlepool', 'Durham', 'Solihull', 'Coventry'
];
const num = (p) => parseFloat(String(p ?? '').replace(/[^0-9.]/g, '')) || 0;
const FALLBACK = [['Wash & Fold', 18.5], ['Laundry & Ironing', 3.5], ['Dry Cleaning', 9], ['Duvets & Bedding', 18]];

/* ---------------- hero postcode check ---------------- */
function PostcodeCheck({ cardRef, topTrim = null }) {
  const { openBookingWizard } = useCart();
  const [pc, setPc] = useState('');
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [searchError, setSearchError] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);
  const debounceTimer = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  const runAddressSearch = async (query) => {
    const clean = query.replace(/\s+/g, '').toUpperCase();
    if (clean.length < 1) {
      setAddresses([]);
      setSearching(false);
      setShowDropdown(false);
      return;
    }

    setSearching(true);
    setSearchError(null);

    try {
      // 1) If user entered a full postcode, fetch matching addresses from Postcoder
      if (isFullPostcode(clean)) {
        const list = await lookupPostcoderAddresses(query);
        if (list && list.length > 0) {
          setAddresses(list);
          setSearched(true);
          setShowDropdown(true);
          return;
        }
      }

      // 2) While typing partially, use free postcodes.io autocomplete (0 credits used)
      if (clean.length >= 2) {
        const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}/autocomplete?limit=6`);
        const j = await r.json();
        if (Array.isArray(j.result) && j.result.length > 0) {
          const suggestions = j.result.map((h) => ({
            id: `sug_${h}`,
            isSuggestion: true,
            postalCode: h,
            summary: `${h} · Tap to see addresses`,
            line1: h
          }));
          setAddresses(suggestions);
          setSearched(true);
          setShowDropdown(true);
          return;
        }
      }
        // Fallback check if full postcode
        if (isFullPostcode(clean)) {
          const d = await lookupPostcode(clean);
          if (d && isLondon(d)) {
            const city = toTitleCase(d.admin_district || d.parish || d.region || '');
            const county = toTitleCase(d.admin_county || d.region || '');
            const fallbackAddr = {
              id: `addr_${clean}`,
              summary: [d.admin_ward, city, d.postcode].filter(Boolean).join(', '),
              line1: d.admin_ward || city,
              line2: '',
              city,
              postalCode: d.postcode,
              county
            };
            setAddresses([fallbackAddr]);
            setSearched(true);
            setShowDropdown(true);
          } else if (d && !isLondon(d)) {
            setSearchError(`We’re not in ${d.postcode} yet. We currently cover West Midlands, Nottinghamshire, South Yorkshire, and Teesside.`);
            setAddresses([]);
            setSearched(true);
            setShowDropdown(true);
          } else {
            setSearchError('No addresses found. Check your postcode and try again.');
            setAddresses([]);
            setSearched(true);
            setShowDropdown(true);
          }
        } else {
          setAddresses([]);
          setSearched(true);
        }
    } catch (err) {
      console.warn('Address search failed:', err);
      setSearchError('Could not check postcode right now.');
      setSearched(true);
      setShowDropdown(true);
    } finally {
      setSearching(false);
    }
  };

  const handleInputChange = (e) => {
    const nextVal = postcodeInput(e);
    setPc(nextVal);
    setSearchError(null);

    clearTimeout(debounceTimer.current);
    const clean = nextVal.replace(/\s+/g, '');
    if (clean.length < 1) {
      setAddresses([]);
      setSearching(false);
      setSearched(false);
      setShowDropdown(false);
      return;
    }

    // Immediately open dropdown with loading state so user sees instant feedback on mobile & desktop
    setShowDropdown(true);
    setSearching(true);

    // Start fetching as soon as typing begins (from the very first character)
    debounceTimer.current = setTimeout(() => {
      runAddressSearch(nextVal);
    }, 250);
  };

  // Immediate 1-click select and proceed to booking (no check button needed!)
  const selectAndBook = (addr) => {
    setShowDropdown(false);

    if (addr.isSuggestion && addr.postalCode) {
      setPc(addr.postalCode);
      runAddressSearch(addr.postalCode);
      return;
    }

    const fullPlace = {
      postalCode: addr.postalCode || pc.toUpperCase().trim(),
      line1: addr.line1 || addr.summary || '',
      line2: addr.line2 || '',
      line3: addr.line3 || '',
      premise: addr.premise || '',
      number: addr.number || '',
      street: addr.street || '',
      buildingName: addr.buildingName || '',
      organisation: addr.organisation || '',
      city: addr.city || '',
      county: addr.county || '',
      summary: addr.summary || [addr.line1, addr.line2, [addr.city, addr.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', '),
      lat: addr.lat || addr.latitude || null,
      lon: addr.lon || addr.longitude || null,
      confirmed: true
    };

    openBookingWizard(null, { place: fullPlace });
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (addresses.length > 0) {
      selectAndBook(addresses[0]);
    } else if (pc.trim()) {
      openBookingWizard(null, { place: { postalCode: pc.toUpperCase().trim() } });
    } else {
      openBookingWizard();
    }
  };

  return (
    <div className="hm-pc-container" ref={containerRef}>
      <form className="hm-pc" ref={cardRef} onSubmit={handleSubmit}>
        {topTrim}
        <div className="hm-pc-row">
          <label className="hm-pc-in">
            <MapPin size={19} style={{ color: '#1C61E4', flexShrink: 0 }} />
            <input
              {...postcodeInputProps}
              value={pc}
              onChange={handleInputChange}
              onFocus={() => {
                if (addresses.length > 0 || searchError) {
                  setShowDropdown(true);
                }
              }}
              placeholder="Enter your postcode, e.g. B18 6NF"
              autoComplete="postal-code"
              aria-label="Postcode"
            />
            {searching ? (
              <Loader2 size={18} className="spin" style={{ color: '#059669', flexShrink: 0 }} />
            ) : pc ? (
              <button
                type="button"
                aria-label="Clear postcode"
                onClick={() => {
                  setPc('');
                  setAddresses([]);
                  setSearched(false);
                  setShowDropdown(false);
                  setSearchError(null);
                }}
                className="hm-pc-clear-btn"
              >
                <X size={17} />
              </button>
            ) : null}
          </label>

          <button type="submit" className="hm-gold hm-pc-btn" disabled={searching}>
            {searching ? <Loader2 size={18} className="spin" /> : 'Book now'}
          </button>
        </div>
      </form>

      {/* Floating overlay dropdown (fixed size, never expands hero section) */}
      {showDropdown && (
        <div className="hm-pc-dropdown">
          {searching ? (
            <div className="hm-pc-empty" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '1.2rem 1rem' }}>
              <Loader2 size={17} className="spin" style={{ color: '#059669' }} />
              <span>Finding addresses in {pc || 'area'}...</span>
            </div>
          ) : addresses.length > 0 ? (
            <>
              <div className="hm-pc-dropdown-head">
                <span>
                  <Building2 size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: '#1C61E4' }} />
                  <b>{addresses.length}</b> addresses found
                </span>
                <span className="hm-pc-dropdown-hint">Tap to select & book</span>
              </div>
              <div className="hm-pc-dropdown-list">
                {addresses.map((addr) => {
                  const sub = [addr.line2, addr.city, addr.postalCode].filter(Boolean).join(', ');
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      className="hm-pc-dropdown-item"
                      onClick={() => selectAndBook(addr)}
                    >
                      <i><MapPin size={16} /></i>
                      <div className="tx">
                        <span className="title">{addr.line1 || addr.summary}</span>
                        {sub && <span className="sub">{sub}</span>}
                      </div>
                      <ChevronRight size={16} className="arr" />
                    </button>
                  );
                })}
              </div>
            </>
          ) : searched && !searching ? (
            <div className="hm-pc-empty">
              {searchError || 'No addresses found for this postcode. Please check and try again.'}
            </div>
          ) : null}
        </div>
      )}
    </div>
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
        <div><h3>What customers say</h3><p>Real feedback from people across our service areas.</p></div>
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
  [Sparkles, 'Done', 'Cleaned at our eco facility and delivered back to your door within 24 hours.'],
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
  const snowZoneRef = useRef(null);
  const pileCanvasRef = useRef(null);
  const bookingCardRef = useRef(null);
  const t = TABS.find((x) => x.id === tab);
  const services = (servicesList.length ? servicesList.map((s) => { const v = (s.items || []).map((i) => num(i.price)).filter(Boolean); return [s.name || s.title, v.length ? Math.min(...v) : 0, s.imageUrl]; }) : FALLBACK).slice(0, 4);
  const faqs = faqsData.flatMap((c) => c.items).slice(0, 6);

  return (
    <div className="hm">
      {/* ===== HERO (Christmas Edition) ===== */}
      <section className="hm-hero christmas-hero">
        <ChristmasHeroBackdrop />
        <ChristmasSnowEffects snowZoneRef={snowZoneRef} pileCanvasRef={pileCanvasRef} cardRef={bookingCardRef} />

        <div className="christmas-hero-container">
          <div className="christmas-hero-grid">
            <div className="christmas-hero-copy">
              <span className="hm-live christmas-pill">
                <i />
                {site.heroBadge || 'Collections available today across West Midlands, Nottinghamshire, Yorkshire & Teesside'}
              </span>
              <ChristmasTitle title={site.heroTitle} highlight={site.heroHighlight} />
              <p className="hm-sub christmas-lead">
                {site.heroSubtitle || 'You get on with your day — we collect, clean and return your clothes in 24 hours, right to your door.'}
              </p>
              <div className="hm-ticks christmas-ticks">
                <span><Check size={15} strokeWidth={3} />Free delivery over £{site.freeDeliveryThreshold ?? 30}</span>
                <span><Check size={15} strokeWidth={3} />24h turnaround</span>
                <span><Check size={15} strokeWidth={3} />Pay on delivery</span>
              </div>
              <img
                src="/images/christmas/santa-claus.webp"
                alt="Cheerful Santa Claus holding a Merry Christmas sign"
                className="christmas-santa-mobile christmas-santa-figure"
                fetchpriority="high"
              />
            </div>

            <div className="christmas-hero-santa-col" aria-hidden="true">
              <div className="christmas-santa-desktop-wrap">
                <img
                  src="/images/christmas/santa-claus.webp"
                  alt=""
                  className="christmas-santa-figure"
                  fetchpriority="high"
                />
              </div>
            </div>
          </div>
        </div>

        <ChristmasSnowGround snowZoneRef={snowZoneRef} pileCanvasRef={pileCanvasRef}>
          <PostcodeCheck cardRef={bookingCardRef} topTrim={<ChristmasCardTrim />} />
        </ChristmasSnowGround>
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
            <h2>Premium care.<br />Fair, transparent prices.</h2>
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
            {[[Clock, 'gold', '24-hour turnaround', 'Collected today, back tomorrow — with evening and weekend slots.'], [Leaf, 'green', 'Kinder to the planet', 'Eco solvents, low-temperature washes and electric vans.'], [ShieldCheck, 'blue', 'Cared for like our own', 'Every garment is checked, insured and quality-inspected before it’s returned.']].map(([I, c, h, d]) => (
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
