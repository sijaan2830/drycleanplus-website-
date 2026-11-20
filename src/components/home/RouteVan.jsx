import React, { useEffect, useId, useRef, useState } from 'react';
import { CalendarCheck, Truck, ShoppingBag, Sparkles, CheckCircle2, Play } from 'lucide-react';
import '../../styles/routevan.css';

/* =====================================================================
   RouteVan — a top-down London street map with a DryClean Plus van that
   drives the real order journey on a loop:
   facility → your door (collect) → facility (clean) → your door (deliver)
   ===================================================================== */

// the two legs of the trip (map units, viewBox 600 × 430)
const LEG_A = 'M 90 336 V 199 Q 90 185 104 185 H 386 Q 400 185 400 171 V 74 Q 400 60 414 60 H 470'; // facility → door
const LEG_B = 'M 470 60 H 516 Q 530 60 530 74 V 291 Q 530 305 516 305 H 104 Q 90 305 90 319 V 336'; // door → facility

export const PHASES = [
  { k: 'book', d: 2600, step: 0, at: 'A0', icon: CalendarCheck, t: 'Collection booked', s: 'Today · 18:00–19:00' },
  { k: 'pickup', d: 4300, step: 1, leg: 'A', icon: Truck, t: 'Driver on the way', s: 'Follow them live on the map' },
  { k: 'collect', d: 1500, step: 1, at: 'A1', icon: ShoppingBag, t: 'Bag collected', s: 'Tagged and photographed' },
  { k: 'return', d: 4300, step: 2, leg: 'B', icon: Truck, t: 'Heading to our facility', s: 'Checked in on arrival' },
  { k: 'clean', d: 2200, step: 2, at: 'A0', icon: Sparkles, t: 'Cleaning & quality check', s: 'Every item inspected' },
  { k: 'deliver', d: 4300, step: 2, leg: 'A', icon: Truck, t: 'Out for delivery', s: 'Arriving in your time slot' },
  { k: 'done', d: 2600, step: 2, at: 'A1', icon: CheckCircle2, t: 'Delivered', s: 'Fresh, folded and on time' },
];
const TOTAL = PHASES.reduce((n, p) => n + p.d, 0);
export const STEP_START = [0, 1, 2].map((s) => PHASES.slice(0, PHASES.findIndex((p) => p.step === s)).reduce((n, p) => n + p.d, 0));
export const STEP_DUR = [0, 1, 2].map((s) => PHASES.filter((p) => p.step === s).reduce((n, p) => n + p.d, 0));

/* ---------- static map geometry ---------- */
const COLS = [-20, 90, 250, 400, 530, 620];
const ROWS = [-20, 60, 185, 305, 362];
const IN = 17; // half road + pavement
const SHADES = ['#E3EAE5', '#DBE4DE', '#E8EEEA'];
const LOTS = [];
for (let r = 0; r < 4; r++) {
  const cols = r === 3 ? [-20, 90, 250, 530, 620] : COLS;
  for (let c = 0; c < cols.length - 1; c++) {
    if ((r === 1 && c === 2) || (r === 3 && c === 0)) continue; // park, facility
    const x1 = cols[c] + IN, x2 = cols[c + 1] - IN, y1 = ROWS[r] + IN, y2 = ROWS[r + 1] - IN;
    const w = x2 - x1, h = y2 - y1, n = Math.max(1, Math.round(w / 44)), rowsN = h > 80 ? 2 : 1;
    for (let k = 0; k < n; k++) for (let j = 0; j < rowsN; j++) {
      LOTS.push({ x: x1 + (k * w) / n + (k ? 1.5 : 0), y: y1 + (j * h) / rowsN + (j ? 1.5 : 0), w: w / n - (k ? 1.5 : 0) - (k < n - 1 ? 1.5 : 0), h: h / rowsN - (j ? 1.5 : 0) - (j < rowsN - 1 ? 1.5 : 0), f: SHADES[(r * 2 + c + k + j) % 3] });
    }
  }
}
const ROADS = ['M -20 60 H 620', 'M -20 185 H 620', 'M -20 305 H 620', 'M 90 -20 V 338', 'M 250 -20 V 450', 'M 400 -20 V 305', 'M 530 -20 V 352'];
const TREES = [[283, 93, 9], [303, 112, 7], [324, 91, 8], [356, 98, 9], [373, 124, 7], [287, 150, 8], [312, 157, 6], [350, 153, 9], [372, 158, 6]];
const SPARKS = [[18, 312, 1], [70, 314, 0.8], [114, 328, 0.7]];
const STAR = 'M0 -7 Q 1 -1 7 0 Q 1 1 0 7 Q -1 1 -7 0 Q -1 -1 0 -7 Z';

/* Top-down van, facing +x, centred on (0,0). Reused by the phone mock-ups. */
export function VanShape({ shadow }) {
  return (
    <>
      {shadow && <rect x="-21" y="-10" width="46" height="23" rx="6" fill="#0f2a1a" opacity=".22" filter={`url(#${shadow})`} transform="translate(1.5 2.5)" />}
      <g fill="#1f2937"><rect x="-16" y="-12.6" width="9" height="3.6" rx="1.6" /><rect x="11.5" y="-12.6" width="8.5" height="3.6" rx="1.6" /><rect x="-16" y="9" width="9" height="3.6" rx="1.6" /><rect x="11.5" y="9" width="8.5" height="3.6" rx="1.6" /></g>
      <g fill="#073B1B"><rect x="8.2" y="-15" width="3" height="4.4" rx="1.3" /><rect x="8.2" y="10.6" width="3" height="4.4" rx="1.3" /></g>
      <rect x="-23" y="-11" width="46" height="22" rx="5" fill="#fff" stroke="#C9D6CE" strokeWidth=".8" />
      <rect x="-21" y="-9" width="31" height="18" rx="3" fill="#073B1B" />
      <path d="M-14 -7.5 V7.5 M-8 -7.5 V7.5 M4 -7.5 V7.5" stroke="#0B5A2B" strokeWidth="1.1" />
      <rect x="-21" y="-9" width="3.2" height="18" rx="1.2" fill="#FDE047" />
      <circle cx="-2" cy="0" r="5.4" fill="#FDE047" />
      <text x="-2" y="2.1" textAnchor="middle" fontSize="5.6" fontWeight="900" fill="#073B1B" fontFamily="Plus Jakarta Sans, sans-serif">DC</text>
      <path d="M11.6 -9 Q 15.6 -9.6 17.6 -8 V 8 Q 15.6 9.6 11.6 9 Z" fill="#1E293B" />
      <path d="M13.4 -6.2 L16 -3.4" stroke="#94A3B8" strokeWidth="1" fill="none" strokeLinecap="round" />
      <rect x="21.3" y="-9" width="1.7" height="3.2" rx=".8" fill="#FDE68A" /><rect x="21.3" y="5.8" width="1.7" height="3.2" rx=".8" fill="#FDE68A" />
      <rect x="-23" y="-9.2" width="1.3" height="3.6" rx=".6" fill="#EF4444" /><rect x="-23" y="5.6" width="1.3" height="3.6" rx=".6" fill="#EF4444" />
    </>
  );
}

const easeSine = (x) => 0.5 - Math.cos(Math.PI * x) / 2;
const dirAt = (p, len, s) => { const a = p.getPointAtLength(Math.max(0, s - 1.5)), b = p.getPointAtLength(Math.min(len, s + 1.5)); return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI; };

/**
 * @param onStep   called with 0 | 1 | 2 (Book · Bag · Done) whenever the active step changes
 * @param control  optional ref; receives { seek(step) } so the parent can jump to a step
 */
export default function RouteVan({ onStep, control, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const root = useRef(null), legA = useRef(null), legB = useRef(null), progA = useRef(null), progB = useRef(null), van = useRef(null), eta = useRef(null), etaTx = useRef(null);
  const stepCb = useRef(onStep);
  stepCb.current = onStep;
  const [ph, setPh] = useState(0);
  const [idle, setIdle] = useState(false);
  const api = useRef({});

  useEffect(() => {
    const a = legA.current, b = legB.current;
    const lenA = a.getTotalLength(), lenB = b.getTotalLength();
    const angA0 = dirAt(a, lenA, 0), angA1 = dirAt(a, lenA, lenA);
    const startA = a.getPointAtLength(0), endA = a.getPointAtLength(lenA);
    progA.current.style.strokeDasharray = `${lenA} ${lenA}`;
    progB.current.style.strokeDasharray = `${lenB} ${lenB}`;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let t = reduce ? TOTAL - 1 : 0, last = performance.now(), raf = 0, visible = true;
    let ang = angA0, phase = -1, step = -1, etaMin = '';

    const render = (dt) => {
      let i = 0, acc = 0;
      while (i < PHASES.length - 1 && t >= acc + PHASES[i].d) { acc += PHASES[i].d; i++; }
      const P = PHASES[i], local = Math.min(1, (t - acc) / P.d);
      let x, y, target, dA = lenA, dB = lenB;

      if (P.leg) {
        const path = P.leg === 'A' ? a : b, len = P.leg === 'A' ? lenA : lenB, s = easeSine(local) * len;
        const pt = path.getPointAtLength(s);
        x = pt.x; y = pt.y; target = dirAt(path, len, s);
        if (P.leg === 'A') dA = len - s; else dB = len - s;
      } else {
        const at = P.at === 'A0' ? startA : endA;
        x = at.x; y = at.y; target = P.at === 'A0' ? angA0 : angA1;
        if (P.k === 'collect' || P.k === 'done') dA = 0;
        if (P.k === 'clean') dB = 0;
      }

      // steer smoothly (also turns the van round in the yard while it is being cleaned)
      if (i !== phase && i === 0) ang = target;
      const diff = ((target - ang + 540) % 360) - 180;
      ang += diff * Math.min(1, dt / (P.k === 'clean' ? 260 : 90));
      van.current.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(2)})`);
      const fade = P.k === 'book' ? Math.min(1, (t - acc) / 350) : P.k === 'done' ? Math.min(1, (acc + P.d - t) / 450) : 1;
      van.current.style.opacity = dt >= 1e4 ? 1 : fade;

      progA.current.style.strokeDashoffset = dA;
      progB.current.style.strokeDashoffset = dB;
      progA.current.style.opacity = P.leg === 'B' || P.k === 'clean' || P.k === 'book' ? 0 : 1;
      progB.current.style.opacity = P.k === 'return' || P.k === 'clean' ? 1 : 0;

      // ETA bubble above the van while it heads to your door
      const showEta = P.k === 'pickup' || P.k === 'deliver';
      eta.current.style.opacity = showEta ? Math.min(1, local * 8, (1 - local) * 10) : 0;
      if (showEta) {
        eta.current.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - 27).toFixed(1)})`);
        const m = `${Math.max(1, Math.ceil((1 - local) * 9))} min`;
        if (m !== etaMin) { etaMin = m; etaTx.current.textContent = m; }
      }

      if (i !== phase) { phase = i; setPh(i); }
      if (P.step !== step) { step = P.step; stepCb.current?.(step); }
    };

    const frame = (now) => {
      const dt = Math.min(64, now - last); last = now;
      if (visible) { t = (t + dt) % TOTAL; render(dt); }
      raf = requestAnimationFrame(frame);
    };

    // Reduced-motion visitors see the finished journey and start the drive themselves.
    let running = false;
    const start = () => { if (running) return; running = true; setIdle(false); last = performance.now(); raf = requestAnimationFrame(frame); };
    const seek = (s) => { t = STEP_START[s]; step = -1; render(1e4); start(); };
    api.current = { play: () => seek(0) };
    if (control) control.current = { seek };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(root.current);
    render(1e4);
    if (reduce) setIdle(true); else start();
    return () => { cancelAnimationFrame(raf); io.disconnect(); api.current = {}; if (control) control.current = null; };
  }, [control]);

  const P = PHASES[ph], Icon = P.icon, blur = `rvb${uid}`;
  return (
    <div className={`rv ${className}`} data-ph={P.k} ref={root}>
      <div className="rv-map">
        <svg viewBox="0 0 600 430" role="img" aria-label="Animated map: a DryClean Plus van collects a laundry bag from a customer's door, takes it to our facility to be cleaned, and delivers it back.">
          <defs><filter id={blur} x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
          <rect width="600" height="430" fill="#EEF3EF" />

          {/* river + bridge */}
          <path d="M -20 392 C 110 374 210 408 320 392 S 520 374 620 398" fill="none" stroke="#E0EEF4" strokeWidth="50" />
          <path d="M -20 392 C 110 374 210 408 320 392 S 520 374 620 398" fill="none" stroke="#CDE5F2" strokeWidth="38" />
          <text x="430" y="396" fontSize="11" fontStyle="italic" fontWeight="600" fill="#86AFC6" fontFamily="Plus Jakarta Sans, sans-serif">River Thames</text>

          {/* roads */}
          <g fill="none">
            {ROADS.map((d) => <path key={`e${d}`} d={d} stroke="#D8E2DB" strokeWidth="30" />)}
            {ROADS.map((d) => <path key={d} d={d} stroke="#fff" strokeWidth="26" />)}
            {ROADS.map((d) => <path key={`l${d}`} d={d} stroke="#E9EFEB" strokeWidth="1.2" strokeDasharray="6 9" />)}
          </g>
          <path d="M 236 366 V 422 M 264 366 V 422" stroke="#A3B4AB" strokeWidth="2.2" strokeLinecap="round" />

          {/* blocks + park */}
          {LOTS.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.w} height={l.h} rx="5" fill={l.f} />)}
          <rect x="267" y="77" width="116" height="91" rx="10" fill="#CDEBD6" />
          <path d="M 267 146 C 298 122 336 142 383 98" fill="none" stroke="#E6F5EB" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="333" cy="126" rx="15" ry="8" fill="#BFE0EF" />
          {TREES.map(([x, y, r]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={r} fill="#A3D9B3" /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.55} fill="#BDE7CB" /></g>)}
          <g fontSize="8" fontWeight="700" letterSpacing="1.6" fill="#A7B5AE" fontFamily="Plus Jakarta Sans, sans-serif">
            <text transform="translate(93 168) rotate(-90)">WHARF ROAD</text>
            <text transform="translate(253 160) rotate(-90)">BRIDGE ST</text>
          </g>

          {/* our facility */}
          <rect x="74" y="318" width="32" height="40" rx="6" fill="#E2E8E4" />
          <rect x="4" y="316" width="68" height="40" rx="8" fill="#073B1B" />
          <rect x="10" y="322" width="56" height="28" rx="5" fill="#0B5A2B" />
          <text x="38" y="341" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FDE047" fontFamily="Plus Jakarta Sans, sans-serif">DC+</text>
          <g className="rv-tag"><rect x="6" y="362" width="64" height="17" rx="8.5" fill="#fff" stroke="#BBF7D0" /><text x="38" y="374" textAnchor="middle" fontSize="9" fontWeight="800" fill="#073B1B" fontFamily="Plus Jakarta Sans, sans-serif">Our facility</text></g>
          {SPARKS.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path className="rv-spark" d={STAR} fill="#FDE047" stroke="#CA8A04" strokeWidth=".8" /></g>)}

          {/* route: faint preview + live progress */}
          <path ref={legA} d={LEG_A} fill="none" stroke="#059669" strokeOpacity=".35" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 9" />
          <path ref={legB} d={LEG_B} fill="none" stroke="#059669" strokeOpacity=".22" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 9" />
          <path ref={progB} className="rv-prog" d={LEG_B} fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
          <path ref={progA} className="rv-prog" d={LEG_A} fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" />

          {/* your door: pulse, pin and the bag on the doorstep */}
          <circle className="rv-pulse" cx="470" cy="60" r="11" fill="none" stroke="#059669" strokeWidth="2.5" />
          <ellipse cx="470" cy="47" rx="6" ry="2.4" fill="#073B1B" opacity=".22" />
          <g transform="translate(470 46)"><g className="rv-pin">
            <path d="M0 0 C -4 -7 -14 -12 -14 -23 A 14 14 0 1 1 14 -23 C 14 -12 4 -7 0 0 Z" fill="#073B1B" stroke="#fff" strokeWidth="2.5" />
            <circle cy="-23" r="9" fill="#FDE047" />
            <path d="M -5.2 -22 L 0 -27.4 L 5.2 -22 V -17.6 H -5.2 Z" fill="#073B1B" />
          </g></g>
          <g transform="translate(500 31)"><g className="rv-bag">
            <path d="M -3.6 0 V -2.4 A 3.6 3.6 0 0 1 3.6 -2.4 V 0" fill="none" stroke="#073B1B" strokeWidth="1.8" />
            <rect x="-7.5" y="0" width="15" height="13" rx="3" fill="#059669" stroke="#fff" strokeWidth="1.5" />
            <rect x="1" y="3" width="4" height="5" rx="1" fill="#FDE047" />
            <g className="rv-bag-ok"><circle cx="7" cy="0" r="5" fill="#073B1B" stroke="#fff" strokeWidth="1.4" /><path d="M 4.8 0 L 6.5 1.7 L 9.4 -1.6" fill="none" stroke="#FDE047" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></g>
          </g></g>

          <g ref={van} className="rv-van"><VanShape shadow={blur} /></g>
          <g ref={eta} className="rv-eta" style={{ opacity: 0 }}>
            <rect x="-24" y="-10" width="48" height="19" rx="9.5" fill="#073B1B" />
            <path d="M -4 8.6 L 0 13 L 4 8.6 Z" fill="#073B1B" />
            <text ref={etaTx} y="3.6" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif">9 min</text>
          </g>
        </svg>
        <span className="rv-live" aria-hidden="true"><i />Live map</span>
        {idle && <button type="button" className="rv-play" onClick={() => api.current.play?.()}><Play size={14} fill="currentColor" />Play the journey</button>}
      </div>

      <div className="rv-card" aria-hidden="true">
        <span className={`rv-card-ic k-${P.k}`} key={P.k}><Icon size={19} strokeWidth={2.3} /></span>
        <span className="rv-card-tx" key={`t${P.k}`}><b>{P.t}</b><small>{P.s}</small></span>
        <span className="rv-card-steps">{[0, 1, 2].map((i) => <i key={i} className={i < P.step ? 'done' : i === P.step ? 'on' : ''} />)}</span>
      </div>
    </div>
  );
}
