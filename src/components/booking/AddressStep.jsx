import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Navigation, MapPin, Home, Briefcase, Hotel, Plus, Check, LocateFixed, AlertCircle } from 'lucide-react';
import { Sheet, Radio, NextBar } from './ui';
import MapPicker from './MapPicker';
import { postcodeInput, postcodeInputProps, lookupPostcode, isLondon, placeFromLookup, samePostcode } from '../../utils/postcode';
import { reverseAddress } from '../../utils/geo';

// map/location result → address form fields (street filled in, marked as auto so typing can override it)
const fromMap = (p) => ({ postalCode: p.postcode, lat: p.lat, lon: p.lon, area: [p.admin_ward, p.admin_district].filter(Boolean).join(', '), line1: p.line1 || '', autoLine1: p.line1 || '' });

const TYPES = [['home', 'Home', Home], ['office', 'Office', Briefcase], ['hotel', 'Hotel', Hotel]];
const typeLabel = (t) => TYPES.find((x) => x[0] === t)?.[1] || 'Home';
export const fmtAddr = (a) => [a.line1, a.line2, `${a.city || 'London'} ${a.postalCode || ''}`.trim()].filter(Boolean).join(', ');

/* Laundryheap-style: find address → confirm on map → add details → saved addresses */
export default function AddressStep({ addresses, setAddresses, selectedId, setSelectedId, onNext, toast, prefill }) {
  const [view, setView] = useState(addresses.length ? 'list' : 'search');
  const [q, setQ] = useState(''), [hits, setHits] = useState([]), [searching, setSearching] = useState(false);
  const [outside, setOutside] = useState(null); // postcode outside London
  const [draft, setDraft] = useState(null);     // address being added/edited
  const [mapOpen, setMapOpen] = useState(false);
  const [locBusy, setLocBusy] = useState(false);
  const [picked, setPicked] = useState(null); // live map selection
  const [entrance, setEntrance] = useState(false); // adjust building entrance on map
  const timer = useRef();
  const fromPrefill = useRef(false);
  const prefillDone = useRef(false);

  // postcode autocomplete (postcodes.io — free, no key)
  useEffect(() => {
    clearTimeout(timer.current);
    const term = q.trim();
    if (term.length < 2) { setHits([]); return undefined; }
    setSearching(true);
    timer.current = setTimeout(async () => {
      try {
        const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(term)}/autocomplete?limit=8`);
        const j = await r.json(); setHits(j.result || []);
      } catch { setHits([]); } finally { setSearching(false); }
    }, 280);
    return () => clearTimeout(timer.current);
  }, [q]);

  const openDraft = (base) => setDraft({ id: `a${Date.now()}`, type: 'home', line1: '', line2: '', city: 'London', isDefault: !addresses.length, ...base });

  // Postcode already checked on the home page → skip "Find your address".
  // Saved address at that postcode: use it and move on. Otherwise open the address form pre-filled.
  useEffect(() => {
    if (!prefill?.postalCode || prefillDone.current) return;
    prefillDone.current = true;
    const saved = addresses.find((a) => samePostcode(a.postalCode, prefill.postalCode));
    if (saved) { setSelectedId(saved.id); toast(`Using your saved address in ${saved.postalCode}`); onNext(); return; }
    fromPrefill.current = true;
    openDraft(prefill);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = async (pc) => {
    setSearching(true);
    try {
      const d = await lookupPostcode(pc);
      if (!isLondon(d)) { setOutside(pc); setHits([]); return; }
      setOutside(null);
      openDraft(placeFromLookup(d));
      setQ(''); setHits([]);
    } catch { toast('Could not look up that postcode. Please try again.', 'error'); } finally { setSearching(false); }
  };

  const useLocation = () => {
    if (!navigator.geolocation) return toast('Location is not available on this device.', 'error');
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const d = await reverseAddress(coords.latitude, coords.longitude);
        if (!d.postcode) throw new Error();
        setMapOpen(false);
        if (!isLondon(d)) { setOutside(d.postcode); return; }
        openDraft(fromMap(d));
      } catch { toast('We couldn’t find an address for your location.', 'error'); } finally { setLocBusy(false); }
    }, () => { setLocBusy(false); toast('Location permission was denied.', 'error'); }, { enableHighAccuracy: true, timeout: 10000 });
  };

  const saveFromMap = () => {
    if (!picked?.postcode) return;
    setMapOpen(false);
    if (!isLondon(picked)) { setOutside(picked.postcode); return; }
    setOutside(null);
    openDraft(fromMap(picked));
  };

  const saveDraft = () => {
    if (!draft.line1.trim()) return toast('Please add your street address.', 'error');
    const exists = addresses.some((a) => a.id === draft.id);
    const next = exists ? addresses.map((a) => (a.id === draft.id ? draft : a)) : [...addresses, draft];
    setAddresses(next); setSelectedId(draft.id); setDraft(null); setView('list');
    toast(exists ? 'Address updated' : 'Address has been added');
    // came from the home-page postcode check: this step is done, carry on to the next one
    if (fromPrefill.current) { fromPrefill.current = false; onNext(); }
  };

  const def = addresses.find((a) => a.isDefault) || addresses[0];
  const others = addresses.filter((a) => a !== def);
  const notify = () => { toast('Thank you! We will notify you when the region becomes available'); setOutside(null); setQ(''); };

  /* ---------- search view ---------- */
  if (view === 'search') return (
    <div className="bk-main">
      <span className="bk-kicker">Step 1 · Address</span>
      <h1>Find your address</h1>
      <p className="lead">Enter your London postcode and we’ll check we collect from your street.</p>
      <div className="bk-search">
        <input autoFocus {...postcodeInputProps} value={q} onChange={(e) => { setQ(postcodeInput(e)); setOutside(null); }} placeholder="Enter your postcode, e.g. E1 6AN" inputMode="text" autoComplete="postal-code" />
        {q ? <button className="clr" onClick={() => setQ('')} aria-label="Clear"><X size={20} /></button> : <Search size={20} />}
      </div>
      <button className="bk-link" onClick={() => setMapOpen(true)}><Navigation size={20} fill="currentColor" /> Map search</button>

      {hits.length > 0 && <div className="bk-results">
        {hits.map((h) => <button key={h} className="bk-result" onClick={() => pick(h)}><i><MapPin size={17} /></i><div>{h}<small>London, United Kingdom</small></div></button>)}
      </div>}
      {!hits.length && !outside && <div className="bk-hint">{searching ? <div className="bk-dots"><i /><i /><i /></div> : <div className="bk-dots" style={{ opacity: .5 }}><i /><i /><i /></div>}<span>{searching ? 'Searching…' : 'Start typing to see results'}</span></div>}
      {outside && <div className="bk-card" style={{ marginTop: '1rem', borderColor: '#FDE68A', background: '#FFFBEB' }}>
        <div style={{ display: 'flex', gap: '.8rem', alignItems: 'flex-start' }}><AlertCircle size={22} color="#D97706" style={{ flex: 'none' }} />
          <div><b style={{ font: '800 1.05rem Outfit' }}>We’re not in {outside} yet</b><p style={{ margin: '.3rem 0 .8rem', color: '#475569', fontSize: '.92rem' }}>DryClean Plus currently collects across Greater London. Leave your postcode and we’ll let you know the moment we launch there.</p>
            <button className="bk-edit solid" onClick={notify}>Notify me</button></div></div></div>}
      {addresses.length > 0 && <button className="bk-ghost" style={{ marginTop: '1.2rem' }} onClick={() => setView('list')}>Back to saved addresses</button>}

      {!q && !outside && <div className="bk-banner"><i><MapPin size={24} /></i><div><b>Can’t find your address?</b><span>Use the map instead</span></div><button className="bk-edit solid" style={{ marginLeft: 'auto' }} onClick={() => setMapOpen(true)}>Open map</button></div>}

      <Sheet open={mapOpen} title="Your location" onClose={() => setMapOpen(false)} wide
        footer={<button className="bk-cta" disabled={!picked?.postcode} onClick={saveFromMap}>{picked?.postcode ? `SAVE LOCATION · ${picked.postcode}` : 'SAVE LOCATION'}</button>}>
        <p className="dc-mut" style={{ margin: '0 0 .7rem', fontSize: '.9rem' }}><Navigation size={14} style={{ verticalAlign: -2 }} /> Drag the map until the pin sits on your building — we detect the postcode live.</p>
        {mapOpen && <MapPicker height={380} onPlace={setPicked} />}
        <p className="dc-mut" style={{ textAlign: 'center', marginTop: '.7rem', fontSize: '.8rem' }}>Tap the target icon to jump to your current location. We only use it to find your postcode.</p>
      </Sheet>
      {draft && <DraftSheet draft={draft} setDraft={setDraft} onClose={() => setDraft(null)} onSave={saveDraft} />}
    </div>
  );

  /* ---------- saved addresses ---------- */
  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 1 · Address</span>
      <h1>Saved addresses</h1>
      <p className="lead">We will use the selected address for collection and delivery.</p>
      <h2>Default address</h2>
      {def && <AddrCard a={def} on={selectedId === def.id} onPick={() => setSelectedId(def.id)} onEdit={() => setDraft({ ...def })} />}
      <div className="bk-sub"><h2>Other addresses</h2><button className="bk-link" style={{ padding: 0 }} onClick={() => setView('search')}><Plus size={20} strokeWidth={2.5} /> Add address</button></div>
      {others.map((a) => <AddrCard key={a.id} a={a} on={selectedId === a.id} onPick={() => setSelectedId(a.id)} onEdit={() => setDraft({ ...a })} />)}
      {!others.length && <p className="dc-mut" style={{ margin: '0 0 .5rem' }}>No other addresses yet.</p>}
      <NextBar onClick={onNext} disabled={!selectedId} />
      {draft && <DraftSheet draft={draft} setDraft={setDraft} onClose={() => setDraft(null)} onSave={saveDraft} />}
    </div>
  );
}

function AddrCard({ a, on, onPick, onEdit }) {
  return (
    <div className={`bk-addr ${on ? 'on' : ''}`} role="button" tabIndex={0} onClick={onPick} onKeyDown={(e) => e.key === 'Enter' && onPick()}>
      <Radio on={on} />
      <div className="tx"><b>Address ({typeLabel(a.type).toLowerCase()})</b><p>{a.line1}, {a.city || 'London'} {a.postalCode}</p>{a.line2 && <div className="det">{a.line2}</div>}</div>
      <button className="bk-edit" onClick={(e) => { e.stopPropagation(); onEdit(); }}>Edit</button>
    </div>
  );
}

/* "Add address" sheet: type, details, confirm building entrance on map */
function DraftSheet({ draft, setDraft, onClose, onSave }) {
  const set = (k, v) => setDraft({ ...draft, [k]: v });
  const detailPh = draft.type === 'hotel' ? 'Enter hotel room number' : draft.type === 'office' ? 'Company name, floor, reception' : 'Flat, floor, building name (optional)';
  return (
    <Sheet open title="Add address" onClose={onClose} wide
      footer={<button className="bk-cta" onClick={onSave}><Check size={18} style={{ verticalAlign: -3, marginRight: 6 }} />CONFIRM</button>}>
      <div className="bk-card" style={{ display: 'flex', alignItems: 'center', gap: '.8rem', padding: '.9rem 1rem', marginBottom: '1rem' }}>
        <div style={{ flex: 1, minWidth: 0 }}><small style={{ display: 'block', color: '#64748b', fontWeight: 700, fontSize: '.78rem' }}>Postcode</small><b style={{ font: '800 1.1rem Outfit' }}>{draft.postalCode}</b>{draft.area && <div className="dc-mut" style={{ fontSize: '.82rem' }}>{draft.area}, London</div>}</div>
        <MapPin size={22} color="#1C61E4" />
      </div>
      <p className="bk-sect">Street address</p>
      <label className={`bk-field ${draft.line1 ? 'has' : ''}`}><input value={draft.line1} onChange={(e) => set('line1', e.target.value)} placeholder=" " autoFocus autoComplete="street-address" /><span>House number and street</span></label>
      <p className="bk-sect">Choose address type</p>
      <div className="bk-tabs">{TYPES.map(([v, l, I]) => <button key={v} type="button" className={`bk-tab ${draft.type === v ? 'on' : ''}`} onClick={() => set('type', v)}><I size={18} />{l}</button>)}</div>
      <label className={`bk-field ${draft.line2 ? 'has' : ''}`}><input value={draft.line2 || ''} onChange={(e) => set('line2', e.target.value)} placeholder=" " /><span>{detailPh}</span></label>
      <p className="bk-sect">Confirm building entrance</p>
      {draft.lat ? <MapPicker compact height={240} center={{ lat: draft.lat, lon: draft.lon }} zoom={17} onPlace={(p) => setDraft((d) => ({
        ...d, lat: p.lat, lon: p.lon,
        ...(p.postcode && isLondon(p) ? { postalCode: p.postcode, area: [p.admin_ward, p.admin_district].filter(Boolean).join(', ') } : {}),
        // fill the street from the pin unless the customer has typed their own
        ...(p.line1 && (!d.line1 || d.line1 === d.autoLine1) ? { line1: p.line1, autoLine1: p.line1 } : {}),
      }))} />
        : <div className="bk-map" style={{ display: 'grid', placeItems: 'center', color: '#64748b' }}>Map unavailable</div>}
      <p className="dc-mut" style={{ fontSize: '.8rem', margin: '.5rem 0 0' }}>Drag the map to move the pin onto your entrance — the driver will be sent exactly there.</p>
      <label style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginTop: '1rem', fontWeight: 700, fontSize: '.95rem', cursor: 'pointer' }}>
        <input type="checkbox" checked={!!draft.isDefault} onChange={(e) => set('isDefault', e.target.checked)} style={{ width: 20, height: 20, accentColor: '#1C61E4' }} />Set as my default address</label>
    </Sheet>
  );
}
