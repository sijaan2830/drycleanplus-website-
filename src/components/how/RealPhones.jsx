import React from 'react';
import {
  ChevronLeft, CircleHelp, Phone, MessageCircle, ShoppingBag, ChevronRight, Star, Home, Receipt, Tag, User,
  Route, ArrowUpRight, ArrowDownLeft, MapPin, Clock, Car, StickyNote, Navigation, ScanLine, CalendarDays, Map as MapIcon,
  MoreHorizontal, Truck, Plus, Minus, Camera, Send, Shirt, AlertTriangle, Package,
} from 'lucide-react';
import { VanShape } from '../home/RouteVan';
import '../../styles/phones.css';

/* =====================================================================
   Realistic phones for the How it works page.
   Each screen is laid out at real iPhone size (390 × 844 pt) and scaled
   into the frame — like an iframe — so it reads as a real app page.
   Screens mirror the real apps: customer tracking, driver "Today", intake inspection.
   ===================================================================== */

function StatusBar({ light }) {
  return (
    <div className={`rp-sb ${light ? 'light' : ''}`}>
      <span className="rp-time">9:41</span>
      <span className="rp-ic">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="7.5" width="3" height="4.5" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 11.6 5.7 9.1a3.3 3.3 0 0 1 4.6 0Z" /><path d="M3 6.3a7.1 7.1 0 0 1 10 0l-1.5 1.5a5 5 0 0 0-7 0Z" /><path d="M.3 3.6a10.9 10.9 0 0 1 15.4 0l-1.5 1.5a8.8 8.8 0 0 0-12.4 0Z" /></svg>
        <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="17" height="9" rx="2.4" fill="currentColor" /><path d="M25 4.4v4.2c.8-.3 1.4-1.1 1.4-2.1S25.8 4.7 25 4.4Z" fill="currentColor" opacity=".5" /></svg>
      </span>
    </div>
  );
}

export function RealPhone({ label, light, children }) {
  return (
    <div className="rp" aria-hidden="true">
      <span className="rp-lbl">{label}</span>
      <i className="rp-btn act" /><i className="rp-btn vu" /><i className="rp-btn vd" /><i className="rp-btn pw" />
      <div className="rp-screen">
        <div className="rp-native">
          {children}
          <StatusBar light={light} />
          <span className="rp-island" />
          <span className="rp-home" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- customer app · live tracking ---------------- */
const C_ROUTE = 'M 18 330 H 150 Q 170 330 170 310 V 222 Q 170 202 190 202 H 280 Q 300 202 300 182 V 152';
export function CustomerTrack() {
  return (
    <div className="rp-app c">
      <div className="c-map">
        <svg viewBox="0 0 390 430" width="390" height="430">
          <rect width="390" height="430" fill="#EEF3EF" />
          <g fill="none">
            {['M -10 80 H 400', 'M -10 202 H 400', 'M -10 330 H 400', 'M 60 -10 V 440', 'M 170 -10 V 440', 'M 300 -10 V 440'].map((d) => <path key={`e${d}`} d={d} stroke="#D8E2DB" strokeWidth="26" />)}
            {['M -10 80 H 400', 'M -10 202 H 400', 'M -10 330 H 400', 'M 60 -10 V 440', 'M 170 -10 V 440', 'M 300 -10 V 440'].map((d) => <path key={d} d={d} stroke="#fff" strokeWidth="22" />)}
          </g>
          <g fill="#E1E9E3">
            <rect x="-4" y="95" width="49" height="92" rx="7" /><rect x="75" y="95" width="80" height="42" rx="7" fill="#DBE4DE" /><rect x="75" y="145" width="80" height="42" rx="7" />
            <rect x="315" y="95" width="80" height="92" rx="7" fill="#DBE4DE" /><rect x="-4" y="217" width="49" height="98" rx="7" fill="#DBE4DE" />
            <rect x="75" y="217" width="80" height="98" rx="7" /><rect x="185" y="217" width="100" height="46" rx="7" fill="#DBE4DE" /><rect x="185" y="269" width="100" height="46" rx="7" />
            <rect x="315" y="217" width="80" height="98" rx="7" /><rect x="-4" y="-4" width="49" height="69" rx="7" /><rect x="75" y="-4" width="80" height="69" rx="7" fill="#DBE4DE" />
            <rect x="185" y="-4" width="100" height="69" rx="7" /><rect x="315" y="-4" width="80" height="69" rx="7" fill="#DBE4DE" />
            <rect x="-4" y="345" width="49" height="90" rx="7" /><rect x="75" y="345" width="80" height="90" rx="7" fill="#DBE4DE" /><rect x="185" y="345" width="100" height="90" rx="7" /><rect x="315" y="345" width="80" height="90" rx="7" fill="#DBE4DE" />
          </g>
          <rect x="185" y="95" width="100" height="92" rx="10" fill="#CDEBD6" />
          {[[202, 114, 9], [226, 140, 7], [256, 112, 8], [270, 162, 8], [204, 168, 6], [240, 170, 7]].map(([x, y, r]) => <g key={`${x}`}><circle cx={x} cy={y} r={r} fill="#A3D9B3" /><circle cx={x - 2} cy={y - 2} r={r * 0.55} fill="#BDE7CB" /></g>)}
          <path d={C_ROUTE} fill="none" stroke="#059669" strokeOpacity=".3" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 11" />
          <path className="c-trail" d={C_ROUTE} pathLength="100" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
          <circle className="c-ring" cx="300" cy="152" r="13" fill="none" stroke="#059669" strokeWidth="3" />
          <g transform="translate(300 140)">
            <path d="M0 0 C -5 -8 -17 -14 -17 -28 A 17 17 0 1 1 17 -28 C 17 -14 5 -8 0 0 Z" fill="#073B1B" stroke="#fff" strokeWidth="3" />
            <circle cy="-28" r="11" fill="#FDE047" /><path d="M -6.5 -27 L 0 -33.5 L 6.5 -27 V -21.5 H -6.5 Z" fill="#073B1B" />
          </g>
        </svg>
        <div className="c-van" style={{ offsetPath: `path('${C_ROUTE}')` }}>
          <svg width="56" height="34" viewBox="-28 -17 56 34"><g transform="scale(1.12)"><VanShape /></g></svg>
        </div>
        <div className="c-top">
          <span className="c-circle"><ChevronLeft size={22} /></span>
          <span className="c-live"><i />Live tracking</span>
          <span className="c-circle"><CircleHelp size={20} /></span>
        </div>
      </div>

      <div className="c-sheet">
        <span className="c-grab" />
        <div className="c-eta">
          <div><small>Arriving in</small><b>6 min</b></div>
          <span className="c-pill">Out for delivery</span>
        </div>
        <p className="c-sub">Delivery window 18:00–19:00 · 14 Wharf Road</p>
        <div className="c-prog">
          {['Collected', 'Cleaned', 'On the way', 'Delivered'].map((l, i) => <span key={l} className={i < 2 ? 'done' : i === 2 ? 'on' : ''}><i />{l}</span>)}
        </div>
        <div className="c-driver">
          <span className="c-av">S</span>
          <span className="c-dtx"><b>Sam</b><small><Star size={12} fill="#F59E0B" color="#F59E0B" /> 4.9 · Electric van · LD24 DCP</small></span>
          <span className="c-btn soft"><MessageCircle size={19} /></span>
          <span className="c-btn"><Phone size={18} /></span>
        </div>
        <div className="c-order">
          <span className="c-oi"><ShoppingBag size={19} /></span>
          <span className="c-otx"><b>Order #DC-4821</b><small>5 items · £34.20 · Pay on delivery</small></span>
          <ChevronRight size={20} color="#94a3b8" />
        </div>
      </div>

      <nav className="rp-tabs">
        {[[Home, 'Home'], [Receipt, 'Orders', 1], [Tag, 'Prices'], [User, 'Account']].map(([I, l, on]) => <span key={l} className={on ? 'on' : ''}><I size={23} strokeWidth={on ? 2.4 : 2} />{l}</span>)}
      </nav>
    </div>
  );
}

/* ---------------- driver app · today ---------------- */
export function DriverToday() {
  return (
    <div className="rp-app d">
      <header className="d-hd">
        <div className="d-hrow">
          <div><small>Good evening,</small><b>Sam</b></div>
          <span className="d-online"><i />Online</span>
          <span className="d-av">S</span>
        </div>
      </header>
      <div className="d-stats">
        {[[Route, '4', 'Stops left', 'f'], [ArrowUpRight, '3/5', 'Pickups', 'a'], [ArrowDownLeft, '2/4', 'Deliveries', 'e']].map(([I, v, l, c]) => (
          <div key={l}><span className={`d-si ${c}`}><I size={17} strokeWidth={2.5} /></span><b>{v}</b><small>{l}</small></div>))}
      </div>
      <div className="d-body">
        <div className="d-sec"><b>Next stop</b><small>1.2 km away</small></div>
        <div className="d-card">
          <div className="d-row"><span className="d-type">Pickup</span><span className="d-status">On the way</span><small>#DC-4821</small></div>
          <b className="d-name">Amelia Hart</b>
          <p className="d-addr"><MapPin size={16} />14 Wharf Road, London E14 9SH</p>
          <div className="d-chips"><span><Clock size={15} />18:00–19:00</span><span><Car size={15} />1.2 km · 6 min</span></div>
          <p className="d-note"><StickyNote size={16} />Bag is by the front door</p>
          <div className="d-btns">
            <span className="d-b1"><Navigation size={17} />Open trip</span>
            <span className="d-b2"><ScanLine size={17} />Scan bag</span>
          </div>
        </div>
        <div className="d-sec"><b>Later today</b><small>3 stops</small></div>
        {[[2, 'Delivery', '19:00–20:00', 'Oliver Khan', '22 Cable Street, E1'], [3, 'Pickup', '19:30–20:30', 'Priya Shah', '7 Mill Lane, E14']].map(([n, t, s, nm, a]) => (
          <div key={n} className="d-later">
            <span className={`d-seq ${t === 'Pickup' ? 'a' : 'e'}`}>{n}</span>
            <span className="d-ltx"><span className="d-lrow"><em className={t === 'Pickup' ? 'a' : 'e'}>{t}</em><small>{s}</small></span><b>{nm}</b><small>{a}</small></span>
            <ChevronRight size={20} color="#94a3b8" />
          </div>))}
      </div>
      <nav className="rp-tabs">
        {[[CalendarDays, 'Today', 1], [MapIcon, 'Route'], [ScanLine, 'Scan'], [User, 'Profile']].map(([I, l, on]) => <span key={l} className={on ? 'on' : ''}><I size={23} strokeWidth={on ? 2.4 : 2} />{l}</span>)}
      </nav>
    </div>
  );
}

/* ---------------- intake app · inspect bag ---------------- */
export function IntakeInspect() {
  return (
    <div className="rp-app i">
      <header className="i-bar">
        <span className="i-ib"><ChevronLeft size={24} /></span>
        <span className="i-title"><b>#DC-4821</b><small>Amelia Hart</small></span>
        <span className="i-ib"><MoreHorizontal size={22} /></span>
      </header>
      <div className="i-body">
        <div className="i-chips"><span><Package size={15} />1 bag · DC-4821</span><span><Truck size={15} />Back Tue 18:00</span></div>
        <p className="i-note">“Please put the shirts on hangers”</p>
        <div className="i-sec"><b>Items</b><span><Plus size={16} />Add item</span></div>
        <div className="i-items">
          {[['Shirt', 'Dry Clean · £3.40 · booked 3', 3], ['Trousers', 'Dry Clean · £4.90 · booked 1', 1], ['Silk blouse', 'Dry Clean · £9.95', 1, true]].map(([n, s, q, extra]) => (
            <div key={n}>
              <span className="i-it"><Shirt size={19} /></span>
              <span className="i-itx"><b>{n}{extra && <em>Extra</em>}</b><small>{s}</small></span>
              <span className="i-q"><i><Minus size={15} strokeWidth={2.6} /></i><b>{q}</b><i className="p"><Plus size={15} strokeWidth={2.6} /></i></span>
            </div>))}
        </div>
        <div className="i-sec"><b>Damage &amp; stains</b><span><Camera size={16} />Log damage</span></div>
        <div className="i-dmg">
          <span className="i-photo"><Shirt size={34} strokeWidth={1.6} /><i /></span>
          <span className="i-dtx"><b>Stain · Medium</b><small>Shirt 2 — collar. Photographed before cleaning.</small></span>
        </div>
      </div>
      <div className="i-foot">
        <div className="i-total"><b>Order total</b><b>£24.15</b></div>
        <div className="i-mini"><span><Shirt size={14} />5 items</span><span><AlertTriangle size={14} />1 damage</span></div>
        <p className="i-appr"><AlertTriangle size={16} />Extra item found — customer approves by SMS first.</p>
        <span className="i-send"><Send size={18} />Send for approval</span>
      </div>
    </div>
  );
}
