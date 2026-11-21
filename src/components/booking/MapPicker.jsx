import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, LocateFixed, Search, Loader2 } from 'lucide-react';
import { postcodeInput, postcodeInputProps, lookupPostcode, isLondon } from '../../utils/postcode';
import { loadGoogleMaps, googleUsable, reverseAddress } from '../../utils/geo';

export { isLondon, lookupPostcode };

export const MIDLANDS = { lat: 52.9548, lon: -1.1581 };
export const LONDON = MIDLANDS; // Centered on Midlands hub, keeping alias for existing callers

/**
 * Live map picker. The pin stays in the centre; drag the map to move it.
 * When the map settles we look up the street address + postcode under the pin and report it via
 * onPlace({ lat, lon, postcode, region, admin_ward, admin_district, line1, formatted }).
 * Uses Google Maps when VITE_GOOGLE_MAPS_API_KEY is set, otherwise OpenStreetMap.
 */
export default function MapPicker({ center = MIDLANDS, zoom = 9, height = 360, onPlace, compact = false, interactive = true }) {
  const box = useRef(null), api = useRef(null), timer = useRef(null), ctrl = useRef(null), last = useRef(null);
  const [engine, setEngine] = useState(googleUsable() ? 'google' : 'osm');
  const [place, setPlace] = useState(null), [busy, setBusy] = useState(false), [q, setQ] = useState(''), [loc, setLoc] = useState(false);

  // debounce + cancel stale lookups (also keeps us polite to the free address service)
  const resolve = (lat, lon) => {
    if (!interactive) return;
    last.current = { lat, lon }; // remember where the pin is (survives switching map engine)
    clearTimeout(timer.current); ctrl.current?.abort(); setBusy(true);
    timer.current = setTimeout(async () => {
      const c = new AbortController(); ctrl.current = c;
      try { const p = await reverseAddress(lat, lon, { signal: c.signal }); if (!c.signal.aborted) { setPlace(p); onPlace?.(p); } }
      catch { if (!c.signal.aborted) { const p = { lat, lon, postcode: null }; setPlace(p); onPlace?.(p); } }
      finally { if (!c.signal.aborted) setBusy(false); }
    }, 600);
  };

  // Google rejected the key while loading → switch to OpenStreetMap
  useEffect(() => { const f = () => setEngine('osm'); window.addEventListener('dc-gmaps-failed', f); return () => window.removeEventListener('dc-gmaps-failed', f); }, []);

  useEffect(() => {
    if (!box.current) return undefined;
    let cancelled = false, cleanup = () => {};
    const start = last.current || center;
    box.current.innerHTML = '';

    if (engine === 'google') {
      loadGoogleMaps().then((g) => {
        if (cancelled || !box.current) return;
        const m = new g.Map(box.current, {
          center: { lat: start.lat, lng: start.lon },
          zoom,
          disableDefaultUI: true,
          zoomControl: interactive && !compact,
          gestureHandling: interactive ? 'greedy' : 'none',
          draggable: interactive,
          clickableIcons: false
        });
        if (interactive) {
          const l = m.addListener('dragend', () => { const c = m.getCenter(); resolve(c.lat(), c.lng()); });
          cleanup = () => g.event.removeListener(l);
        }
        api.current = { center: () => ({ lat: m.getCenter().lat(), lon: m.getCenter().lng() }), flyTo: (lat, lon, z = 17) => { m.panTo({ lat, lng: lon }); m.setZoom(z); } };
      }).catch(() => { if (!cancelled) setEngine('osm'); });
    } else {
      const m = L.map(box.current, {
        center: [start.lat, start.lon],
        zoom,
        zoomControl: interactive && !compact,
        attributionControl: false,
        dragging: interactive,
        tap: false,
        touchZoom: interactive,
        scrollWheelZoom: interactive,
        doubleClickZoom: interactive,
        boxZoom: interactive,
        keyboard: interactive
      });
      L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google Maps'
      }).addTo(m);

      if (interactive) {
        let isUserAction = false;
        m.on('dragstart', () => { isUserAction = true; });
        m.on('zoomstart', () => { isUserAction = true; });
        m.on('moveend', () => {
          if (isUserAction) {
            isUserAction = false;
            const c = m.getCenter();
            resolve(c.lat, c.lng);
          }
        });
      }
      api.current = { center: () => ({ lat: m.getCenter().lat, lon: m.getCenter().lng }), flyTo: (lat, lon, z = 17) => m.flyTo([lat, lon], z, { duration: 0.8 }) };
      setTimeout(() => { if (!cancelled) m.invalidateSize(); }, 60);
      cleanup = () => m.remove();
    }
    return () => { cancelled = true; api.current = null; cleanup(); clearTimeout(timer.current); ctrl.current?.abort(); };
  }, [engine, interactive]); // eslint-disable-line react-hooks/exhaustive-deps

  // Automatically pan map if center coordinates change from external update
  useEffect(() => {
    if (center?.lat && center?.lon && api.current) {
      const cur = api.current.center();
      const dist = Math.hypot((cur?.lat || 0) - center.lat, (cur?.lon || 0) - center.lon);
      if (dist > 0.0003) {
        api.current.flyTo(center.lat, center.lon, zoom);
      }
    }
  }, [center?.lat, center?.lon, zoom]);

  const flyTo = (lat, lon, z) => api.current?.flyTo(lat, lon, z);
  const search = async (e) => {
    e?.preventDefault(); const t = q.trim(); if (!t) return;
    setBusy(true);
    try {
      let d = await lookupPostcode(t);
      if (!d) { const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(t)}/autocomplete?limit=1`); const j = await r.json(); if (j.result?.[0]) d = await lookupPostcode(j.result[0]); }
      if (d) {
        flyTo(d.latitude, d.longitude, 17);
        resolve(d.latitude, d.longitude);
      } else setBusy(false);
    } catch { setBusy(false); }
  };
  const locate = () => {
    if (!navigator.geolocation) return;
    setLoc(true);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setLoc(false);
      flyTo(coords.latitude, coords.longitude, 18);
      resolve(coords.latitude, coords.longitude);
    }, () => setLoc(false), { enableHighAccuracy: true, timeout: 10000 });
  };

  const addr = place?.line1 || place?.formatted;
  return (
    <div className={`mp ${compact ? 'mp-compact' : ''} ${!interactive ? 'mp-locked' : ''}`} style={{ height }}>
      <div ref={box} className="mp-canvas" />
      <div className="mp-pin"><MapPin size={42} strokeWidth={2} fill="#EA4335" color="#B31412" /><i /></div>
      {interactive && !compact && <form className="mp-search" onSubmit={search}><Search size={17} /><input {...postcodeInputProps} value={q} onChange={(e) => setQ(postcodeInput(e))} placeholder="Search postcode, e.g. NG24 1AA, WS1 1AA, S70 1AA" /><button type="submit" className="mp-go">Go</button></form>}
      {interactive && !compact && <button type="button" className="mp-loc" onClick={locate} aria-label="Use my current location">{loc ? <Loader2 size={20} className="spin" /> : <LocateFixed size={20} />}</button>}
      {interactive && !compact && (
        <div className={`mp-chip ${place && !place.postcode ? 'bad' : ''} ${place?.postcode && !isLondon(place) ? 'out' : ''}`}>
          {busy ? <><Loader2 size={15} className="spin" /> Finding address…</>
            : place?.postcode ? <><b>{place.postcode}</b><span>{addr || [place.admin_ward, place.admin_district].filter(Boolean).join(', ')}{isLondon(place) ? '' : ' · outside our service area'}</span></>
            : <span>Drag the map to drop the pin on your building</span>}
        </div>
      )}
    </div>
  );
}
