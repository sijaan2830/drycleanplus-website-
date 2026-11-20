import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Phone, MessageSquare, LocateFixed, Home, Package } from 'lucide-react';

/* Live driver tracking for the website Track page (same idea as Laundryheap's "Track Driver").
 * Data comes from `live_tracking/{orderId}`, written by the driver app while the driver is on
 * the way. The van glides between GPS points and a blue road route (OSRM) leads to the door. */

// same top-down van as the home page animation (nose pointing east)
const VAN_SVG = `<svg width="58" height="36" viewBox="-29 -18 58 36" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.15)">
<rect x="-21.5" y="-9.5" width="46" height="23" rx="6" fill="#0f2a1a" opacity=".2"/>
<g fill="#1f2937"><rect x="-16" y="-12.6" width="8.5" height="3.6" rx="1.6"/><rect x="11.5" y="-12.6" width="8.5" height="3.6" rx="1.6"/><rect x="-16" y="9" width="8.5" height="3.6" rx="1.6"/><rect x="11.5" y="9" width="8.5" height="3.6" rx="1.6"/></g>
<g fill="#073B1B"><rect x="8.2" y="-15" width="3" height="4.4" rx="1.3"/><rect x="8.2" y="10.6" width="3" height="4.4" rx="1.3"/></g>
<rect x="-23" y="-11" width="46" height="22" rx="5" fill="#fff" stroke="#C9D6CE" stroke-width=".8"/>
<rect x="-21" y="-9" width="31" height="18" rx="3" fill="#073B1B"/><rect x="-21" y="-9" width="3.2" height="18" rx="1.2" fill="#FDE047"/>
<circle cx="-2" cy="0" r="5.4" fill="#FDE047"/><text x="-2" y="2.1" text-anchor="middle" font-size="5.6" font-weight="900" fill="#073B1B" font-family="Plus Jakarta Sans,sans-serif">DC</text>
<path d="M11.6 -9 Q 15.6 -9.6 17.6 -8 V 8 Q 15.6 9.6 11.6 9 Z" fill="#1E293B"/>
<rect x="21.3" y="-9" width="1.7" height="3.2" rx=".8" fill="#FDE68A"/><rect x="21.3" y="5.8" width="1.7" height="3.2" rx=".8" fill="#FDE68A"/>
<rect x="-23" y="-9.2" width="1.3" height="3.6" rx=".6" fill="#EF4444"/><rect x="-23" y="5.6" width="1.3" height="3.6" rx=".6" fill="#EF4444"/></g></svg>`;

// blue drop pin on the customer's door, like Laundryheap's
const pinHtml = (tag) => `<div class="ldm-pin">${tag ? `<b class="ldm-tag">${tag}</b>` : ''}<svg width="30" height="40" viewBox="0 0 30 40"><path d="M15 39C15 39 28 24 28 14A13 13 0 0 0 2 14C2 24 15 39 15 39Z" fill="#1D7BF2" stroke="#fff" stroke-width="2.4"/><circle cx="15" cy="14" r="5" fill="#fff"/></svg><i></i></div>`;
const pinIcon = (tag) => L.divIcon({ html: pinHtml(tag), className: 'ldm-ic', iconSize: [30, 40], iconAnchor: [15, 39] });

const ROUTE = '#1D7BF2';
const toRad = Math.PI / 180;
const meters = (a, b) => { const dLat = (b[0] - a[0]) * toRad, dLng = (b[1] - a[1]) * toRad, x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * toRad) * Math.cos(b[0] * toRad) * Math.sin(dLng / 2) ** 2; return 12742000 * Math.asin(Math.sqrt(x)); };
const bearing = (a, b) => {
  const y = Math.sin((b[1] - a[1]) * toRad) * Math.cos(b[0] * toRad);
  const x = Math.cos(a[0] * toRad) * Math.sin(b[0] * toRad) - Math.sin(a[0] * toRad) * Math.cos(b[0] * toRad) * Math.cos((b[1] - a[1]) * toRad);
  return (Math.atan2(y, x) / toRad + 360) % 360;
};
const turnGap = (a, b) => Math.abs(((((b - a) % 360) + 540) % 360) - 180);
// how far a point is from the route (nearest vertex — the route has a point every few metres)
const offRoute = (pts, q) => { let bd = Infinity; for (const r of pts || []) { const d = meters(r, q); if (d < bd) bd = d; } return bd; };
// road route van → door from the free OSRM server: { pts: [[lat,lng]…], mins }
const roadRoute = async (a, b) => {
  try {
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`);
    const j = await r.json(), route = j.routes?.[0];
    return route ? { pts: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]), mins: Math.max(1, Math.round(route.duration / 60)), meters: route.distance } : null;
  } catch { return null; }
};
// the part of the route still ahead of the van
const ahead = (pts, here) => {
  if (!pts?.length) return [];
  let best = 0, bestD = Infinity;
  for (let i = 0; i < pts.length; i++) { const d = meters(pts[i], here); if (d < bestD) { bestD = d; best = i; } }
  return [here, ...pts.slice(best + 1)];
};

export default function LiveDriverMap({ data, order, phone = '+44 7424 866802', big = false }) {
  const box = useRef(null), map = useRef(null), van = useRef(null), home = useRef(null), casing = useRef(null), line = useRef(null);
  const shown = useRef(null), raf = useRef(0), follow = useRef(true), routeFrom = useRef(null), routePts = useRef(null);
  const angle = useRef(null), fitted = useRef(false), lastAt = useRef(0);
  const [free, setFree] = useState(false);
  const [route, setRoute] = useState(null); // { pts, mins }

  const pos = data && data.lat != null ? [data.lat, data.lng] : null;
  const dest = data?.destination ? [data.destination.lat, data.destination.lng] : null;

  const drawLine = (here) => {
    const pts = routePts.current ? ahead(routePts.current, here) : dest ? [here, dest] : [];
    casing.current?.setLatLngs(pts); line.current?.setLatLngs(pts);
  };
  // turn the van the short way round (350° → 10° is a 20° turn, not a full spin)
  const turnTo = (deg) => {
    const el = van.current?.getElement()?.querySelector('.ldm-van');
    if (!el || deg == null || Number.isNaN(deg)) return;
    const cur = angle.current ?? deg;
    if (angle.current != null && turnGap(cur, deg) < 5) return; // ignore GPS jitter
    const next = cur + ((((deg - cur) % 360) + 540) % 360) - 180;
    angle.current = next;
    el.style.transform = `rotate(${next - 90}deg)`;
  };
  // the stretch of road between two GPS points, so the van follows the street instead of cutting corners
  const roadBetween = (a, b) => {
    const r = routePts.current;
    if (!r || r.length < 2) return [a, b];
    const near = (q, from) => { let bi = from, bd = Infinity; for (let i = from; i < r.length; i++) { const d = meters(r[i], q); if (d < bd) { bd = d; bi = i; } } return [bi, bd]; };
    const [ia, da] = near(a, 0), [ib, db] = near(b, ia);
    if (da > 60 || db > 60 || ib <= ia) return [a, b];
    const path = [a, ...r.slice(ia + 1, ib + 1), b];
    let len = 0;
    for (let i = 1; i < path.length; i++) len += meters(path[i - 1], path[i]);
    return len > meters(a, b) * 2.5 + 40 ? [a, b] : path; // a weird detour → just go straight
  };
  // keep the van in view without changing the zoom (no jumping)
  const follow1 = () => { const m = map.current, p = shown.current; if (m && p && follow.current) m.panInside(p, { padding: [70, 70], animate: true }); };
  const fit = () => {
    const m = map.current, p = shown.current;
    if (!m || !p) return;
    if (dest) m.fitBounds(L.latLngBounds([p, dest, ...(routePts.current || [])]), { paddingTopLeft: [40, 78], paddingBottomRight: [40, 40], maxZoom: 16.5, animate: true });
    else m.setView(p, 16, { animate: true });
  };

  // create the map once — light grey streets with names, so the blue route stands out
  useEffect(() => {
    const m = L.map(box.current, { zoomControl: false, attributionControl: true, zoomSnap: 0.25 }).setView(pos || [51.5074, -0.1278], 14);
    const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
    L.tileLayer(`${esri}World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, { maxNativeZoom: 16, maxZoom: 19, attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap' }).addTo(m);
    L.tileLayer(`${esri}World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}`, { maxNativeZoom: 16, maxZoom: 19, pane: 'shadowPane', opacity: 0.9 }).addTo(m);
    m.on('dragstart', () => { follow.current = false; setFree(true); });
    casing.current = L.polyline([], { color: '#fff', weight: 10, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(m);
    line.current = L.polyline([], { color: ROUTE, weight: 5.5, opacity: 1, lineCap: 'round', lineJoin: 'round' }).addTo(m);
    map.current = m;
    return () => { cancelAnimationFrame(raf.current); m.remove(); map.current = null; van.current = null; home.current = null; line.current = null; casing.current = null; shown.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // door pin
  useEffect(() => {
    const m = map.current;
    if (!m || !dest) return;
    if (!home.current) home.current = L.marker(dest, { icon: pinIcon(''), keyboard: false, zIndexOffset: 500 }).addTo(m);
    else home.current.setLatLng(dest);
  }, [dest?.[0], dest?.[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  // road route: on the first point, then whenever the van has moved 150 m
  useEffect(() => {
    if (!pos || !dest || data?.state === 'arrived') return;
    if (routePts.current && offRoute(routePts.current, pos) < 60) return; // still on the planned road
    if (routeFrom.current && meters(routeFrom.current, pos) < 40) return; // just asked
    routeFrom.current = pos;
    let gone = false;
    roadRoute(pos, dest).then((r) => {
      if (gone || !r) return;
      routePts.current = r.pts; setRoute(r);
      if (shown.current) drawLine(shown.current);
      if (!fitted.current && follow.current && shown.current) { fitted.current = true; fit(); }
    });
    return () => { gone = true; };
  }, [pos?.[0], pos?.[1], dest?.[0], dest?.[1], data?.state]); // eslint-disable-line react-hooks/exhaustive-deps

  // van: drive along the road from where it is to the new GPS point at a steady speed,
  // finishing about when the next point is due — so it keeps moving instead of stop-start
  useEffect(() => {
    const m = map.current;
    if (!m || !pos) return;
    const now0 = performance.now();
    const gap = lastAt.current ? now0 - lastAt.current : 2000;
    lastAt.current = now0;
    if (!van.current) {
      shown.current = pos;
      van.current = L.marker(pos, { icon: L.divIcon({ html: `<div class="ldm-van">${VAN_SVG}</div>`, className: 'ldm-ic', iconSize: [58, 36], iconAnchor: [29, 18] }), keyboard: false, zIndexOffset: 1000 }).addTo(m);
      const gps = typeof data.heading === 'number' && data.heading > 0 ? data.heading : null;
      turnTo(gps ?? (dest ? bearing(pos, dest) : 0));
      drawLine(pos);
      fit();
      if (routePts.current) fitted.current = true;
      return undefined;
    }
    const path = roadBetween(shown.current, pos);
    const lens = path.slice(1).map((q, i) => meters(path[i], q));
    const total = lens.reduce((x, y) => x + y, 0);
    cancelAnimationFrame(raf.current);
    if (total < 3) { shown.current = pos; van.current.setLatLng(pos); drawLine(pos); return undefined; } // standing still: don't twitch
    const dur = Math.min(Math.max(gap * 0.95, 900), 4500);
    const overall = bearing(path[0], path[path.length - 1]);
    const start = performance.now();
    let seg = -1;
    const step = (t0) => {
      let d = Math.min(1, (t0 - start) / dur) * total, i = 0;
      while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i += 1; }
      const a0 = path[i], b0 = path[i + 1], f = lens[i] ? Math.min(1, d / lens[i]) : 1;
      shown.current = [a0[0] + (b0[0] - a0[0]) * f, a0[1] + (b0[1] - a0[1]) * f];
      van.current?.setLatLng(shown.current);
      if (i !== seg && lens[i] > 8) {
        seg = i;
        const along = bearing(a0, b0);
        if (turnGap(along, overall) < 110) turnTo(along); // face the street it is on, never backwards
      }
      if (t0 - start < dur) raf.current = requestAnimationFrame(step);
      else { drawLine(pos); follow1(); }
    };
    raf.current = requestAnimationFrame(step);
    // if the tab is in the background rAF pauses — make sure we still end on the real point
    const done = setTimeout(() => { shown.current = pos; van.current?.setLatLng(pos); drawLine(pos); }, dur + 80);
    return () => clearTimeout(done);
  }, [pos?.[0], pos?.[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  // the driver app sends a point whenever the van moves (and once a minute while standing);
  // if nothing arrives for a while (app closed, no signal) say so instead of faking "Live"
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const seenAt = data?.updatedAt?.toMillis ? data.updatedAt.toMillis() : null;
  const quietMin = seenAt ? Math.floor((now - seenAt) / 60000) : 0;
  const stale = !!pos && quietMin >= 5;

  const arrived = data?.state === 'arrived';
  const pickup = (data?.phase || (order?.status?.startsWith('pickup') ? 'pickup' : 'delivery')) !== 'delivery';
  const name = data?.driverFirstName || 'Your driver';
  // minutes left = the route's time × the share of the road still ahead of the van
  const leftM = route && pos ? ahead(route.pts, pos).reduce((m, q, k, a) => (k ? m + meters(a[k - 1], q) : 0), 0) : null;
  const mins = route && leftM != null && route.meters > 0 ? Math.max(1, Math.round((route.mins * leftM) / route.meters)) : data?.etaMinutes;
  const vehicle = [data?.vehicle, data?.regEnding ? `…${data.regEnding}` : ''].filter(Boolean).join(' · ');
  const tel = String(phone).replace(/[^+\d]/g, '');
  const bd = order?.bookingData || {}, addr = (pickup ? bd.selectedAddress : bd.deliveryAddress || bd.selectedAddress) || {};
  const method = pickup ? (bd.collectionHandoff || bd.collectionMethod) : (bd.deliveryHandoff || bd.deliveryMethod);
  const word = pickup ? 'Collection' : 'Delivery';
  const tag = arrived ? 'Here' : stale || mins == null || !pos ? '' : mins <= 1 ? 'Now' : `${mins} min`;
  useEffect(() => { home.current?.setIcon(pinIcon(tag)); }, [tag, dest?.[0], dest?.[1]]); // eslint-disable-line react-hooks/exhaustive-deps
  const headline = arrived ? `${name} is outside` : stale || mins == null ? `${word} on the way` : mins <= 1 ? `${word} arriving now` : `${word} in ${mins} min${mins === 1 ? '' : 's'}`;

  return (
    <div className={`ldm ${big ? 'big' : ''}`}>
      <div className="ldm-head">
        <small>{arrived ? (pickup ? 'Please hand over your bags at the door' : 'Your clean clothes are at your door') : !pos ? 'Your driver is setting off' : stale ? `Last update ${quietMin} min ago` : 'Driver arriving soon'}</small>
        <b>{headline}</b>
      </div>
      <div className="ldm-map">
        <div ref={box} className="ldm-canvas" role="img" aria-label={`Live map showing ${name}'s van on the way to you`} />
        {pos && <span className={`ldm-live ${stale ? 'stale' : ''}`}><i />{stale ? 'Signal lost' : 'Live'}</span>}
        {pos && <button type="button" className={`ldm-re ${free ? 'on' : ''}`} onClick={() => { follow.current = true; setFree(false); fit(); }} aria-label="Re-centre map" title="Re-centre"><LocateFixed size={19} /></button>}
        {!pos && <div className="ldm-wait">Waiting for the driver’s GPS…</div>}
      </div>
      <div className="ldm-driver">
        <span className="av">{name[0]}</span>
        <span className="tx"><b>{name}</b><small>{arrived ? 'is outside now' : 'will arrive soon'}{vehicle ? ` · ${vehicle}` : ''}</small></span>
        <a href={`tel:${tel}`} className="ic" aria-label="Call"><Phone size={18} /></a>
        <a href={`sms:${tel}`} className="ic" aria-label="Send a text"><MessageSquare size={18} /></a>
      </div>
      {order && <div className="ldm-od">
        <div className="r"><span>Order details</span><span>#{order.orderId}</span></div>
        {(addr.line1 || addr.postalCode) && <p><Home size={15} />{[addr.line1, addr.line2, addr.city, addr.postalCode].filter(Boolean).join(', ')}</p>}
        {method && <><div className="r" style={{ marginTop: '.7rem' }}><span>{word} method</span></div><div className="ldm-method"><Package size={16} />{method}</div></>}
      </div>}
    </div>
  );
}
