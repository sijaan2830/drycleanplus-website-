import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Navigation, MapPin, Home, Briefcase, Hotel, Plus, Check, LocateFixed, AlertCircle, Building2 } from 'lucide-react';
import { Sheet, Radio, NextBar } from './ui';
import MapPicker from './MapPicker';
import {
  postcodeInput,
  postcodeInputProps,
  lookupPostcode,
  isLondon,
  placeFromLookup,
  samePostcode,
  lookupPostcoderAddresses,
  isFullPostcode,
  formatPostcode,
  toTitleCase
} from '../../utils/postcode';
import { reverseAddress } from '../../utils/geo';

// map/location result → address form fields (street filled in, marked as auto so typing can override it)
const fromMap = (p) => ({
  postalCode: p.postcode,
  lat: p.lat,
  lon: p.lon,
  city: toTitleCase(p.admin_district || p.parish || p.city || ''),
  county: toTitleCase(p.admin_county || p.region || p.county || ''),
  area: [p.admin_ward, p.admin_district].filter(Boolean).join(', '),
  line1: p.line1 || '',
  autoLine1: p.line1 || ''
});

const fallbackCoords = (pc = '') => {
  const p = String(pc).toUpperCase().trim();
  if (p.startsWith('B') || p.startsWith('WS') || p.startsWith('WV') || p.startsWith('DY') || p.startsWith('CV') || p.startsWith('ST') || p.startsWith('TF')) {
    return { lat: 52.4862, lon: -1.8904 }; // Birmingham / West Midlands Hub
  }
  if (p.startsWith('NG') || p.startsWith('LN') || p.startsWith('DN')) {
    return { lat: 52.9548, lon: -1.1581 }; // Nottingham / Newark Hub
  }
  if (p.startsWith('S') || p.startsWith('WF') || p.startsWith('LS') || p.startsWith('HD') || p.startsWith('HX') || p.startsWith('BD')) {
    return { lat: 53.5526, lon: -1.4797 }; // Barnsley / Yorkshire Hub
  }
  if (p.startsWith('TS') || p.startsWith('DL') || p.startsWith('DH') || p.startsWith('SR')) {
    return { lat: 54.5694, lon: -1.3175 }; // Stockton / Teesside Hub
  }
  return { lat: 52.4862, lon: -1.8904 }; // Default to West Midlands operational hub
};

const TYPES = [['home', 'Home', Home], ['office', 'Office', Briefcase], ['hotel', 'Hotel', Hotel]];
const typeLabel = (t) => TYPES.find((x) => x[0] === t)?.[1] || 'Home';
export const fmtAddr = (a) => [a.line1, a.line2, [a.city, a.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');

/* Laundryheap-style: find address → confirm on map → add details → saved addresses */
export default function AddressStep({ addresses, setAddresses, selectedId, setSelectedId, onNext, toast, prefill }) {
  const [view, setView] = useState(addresses.length ? 'list' : 'search');
  const [q, setQ] = useState('');
  const [hits, setHits] = useState([]);
  const [searching, setSearching] = useState(false);
  const [loadingAddrs, setLoadingAddrs] = useState(false);
  const [addrList, setAddrList] = useState([]);
  const [addrPostcode, setAddrPostcode] = useState('');
  const [addrPlace, setAddrPlace] = useState(null);
  const [outside, setOutside] = useState(null); // postcode outside London
  const [draft, setDraft] = useState(null);     // address being added/edited
  const [mapOpen, setMapOpen] = useState(false);
  const [locBusy, setLocBusy] = useState(false);
  const [picked, setPicked] = useState(null);   // live map selection
  const timer = useRef();
  const fromPrefill = useRef(false);
  const prefillDone = useRef(false);

  // Live address & postcode autocomplete suggestions
  useEffect(() => {
    clearTimeout(timer.current);
    const term = q.trim();
    if (term.length < 2) {
      setHits([]);
      return undefined;
    }
    setSearching(true);
    timer.current = setTimeout(async () => {
      try {
        // Only call Postcoder if user has typed a COMPLETE full postcode (saves credits)
        if (isFullPostcode(term)) {
          const postcoderResults = await lookupPostcoderAddresses(term);
          if (postcoderResults && postcoderResults.length > 0) {
            setAddrList(postcoderResults);
            setAddrPostcode(formatPostcode(term));
            setHits([]);
            return;
          }
        }

        // For partial typing, use free postcodes.io autocomplete (0 credits used)
        const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(term)}/autocomplete?limit=8`);
        const j = await r.json();
        setHits(j.result || []);
      } catch {
        setHits([]);
      } finally {
        setSearching(false);
      }
    }, 250);
    return () => clearTimeout(timer.current);
  }, [q]);

  const openDraft = (base) => {
    const pc = (base?.postalCode || addrPostcode || '').trim().toUpperCase();
    const isLondon = /^(SW|W|EC|WC|E|N|NW|SE|TW|UB|HA|EN|IG|RM|DA|BR|CR|SM|KT)\d/i.test(pc);
    let city = base?.city || '';
    let county = base?.county || '';
    if (city.toLowerCase() === 'london' && !isLondon && pc) {
      city = '';
      county = '';
    }
    setDraft({
      id: `a${Date.now()}`,
      type: 'home',
      line1: '',
      line2: '',
      isDefault: !addresses.length,
      ...base,
      city: city || base?.city || '',
      county: county || base?.county || '',
      postalCode: pc
    });
  };

  // Fetch full addresses for a postcode via secure Postcoder proxy
  const pick = async (pc) => {
    if (!pc) return;
    const cleanPc = formatPostcode(pc);
    setSearching(true);
    setLoadingAddrs(true);
    setOutside(null);
    try {
      // 1) Fetch matching addresses directly from Postcoder proxy
      const addrs = await lookupPostcoderAddresses(pc);
      if (addrs && addrs.length > 0) {
        setAddrList(addrs);
        setAddrPostcode(cleanPc || pc);
        const first = addrs[0];
        setAddrPlace({
          postalCode: first.postalCode || cleanPc || pc,
          city: first.city || '',
          county: first.county || '',
          lat: first.lat || first.latitude,
          lon: first.lon || first.longitude,
          area: [first.dependentLocality, first.city].filter(Boolean).join(', ')
        });
        setHits([]);
        setQ('');
        return;
      }

      // 2) If no addresses from Postcoder, check if valid London postcode
      const d = await lookupPostcode(pc);
      if (d) {
        if (!isLondon(d)) {
          setOutside(cleanPc || pc);
          setHits([]);
          setAddrList([]);
          return;
        }
        const place = placeFromLookup(d);
        setAddrPlace(place);
        setAddrPostcode(cleanPc || pc);
        openDraft(place);
        setAddrList([]);
        setHits([]);
        setQ('');
      } else {
        openDraft({ postalCode: cleanPc || pc, city: '' });
        setAddrList([]);
        setHits([]);
      }
    } catch (err) {
      console.warn('Address lookup failed:', err);
      toast('Could not look up that address right now.', 'error');
    } finally {
      setSearching(false);
      setLoadingAddrs(false);
    }
  };

  // Postcode already checked on the home page → skip "Find your address"
  // Saved address at that postcode: use it and move on. Otherwise fetch addresses prefilled.
  useEffect(() => {
    if (!prefill?.postalCode || prefillDone.current) return;
    prefillDone.current = true;

    // If an address was already selected and confirmed on the home page:
    if (prefill.line1) {
      const match = addresses.find((a) => a.line1 === prefill.line1 && samePostcode(a.postalCode, prefill.postalCode));
      if (match) {
        setSelectedId(match.id);
      } else {
        const item = {
          id: `addr_${Date.now()}`,
          type: 'home',
          summary: prefill.summary || [prefill.line1, prefill.line2, [prefill.city, prefill.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', '),
          line1: prefill.line1,
          line2: prefill.line2 || '',
          city: prefill.city || '',
          county: prefill.county || '',
          postalCode: prefill.postalCode,
          lat: prefill.lat,
          lon: prefill.lon,
          area: prefill.area,
          isDefault: true
        };
        setAddresses([item, ...addresses]);
        setSelectedId(item.id);
      }
      setView('list'); // Show address review screen so user can review and confirm
      return;
    }

    const saved = addresses.find((a) => samePostcode(a.postalCode, prefill.postalCode));
    if (saved) {
      setSelectedId(saved.id);
      toast(`Using your saved address in ${saved.postalCode}`);
      setView('list'); // Stay on address review
      return;
    }
    fromPrefill.current = true;
    pick(prefill.postalCode);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Select address immediately, save to state & localStorage, and show confirmed view with map!
  const selectAddress = (addr) => {
    const cleanPostcode = addr.postalCode || addrPostcode || '';
    const summary = addr.summary || [addr.line1, addr.line2, addr.city, cleanPostcode].filter(Boolean).join(', ');
    const item = {
      id: addr.id || `addr_${Date.now()}`,
      type: 'home',
      summary,
      line1: addr.line1 || summary,
      line2: addr.line2 || '',
      line3: addr.line3 || '',
      premise: addr.premise || addr.number || '',
      number: addr.number || '',
      street: addr.street || '',
      organisation: addr.organisation || '',
      city: addr.city || addrPlace?.city || '',
      county: addr.county || addrPlace?.county || '',
      postalCode: cleanPostcode,
      lat: addr.lat ?? (addr.latitude ? parseFloat(addr.latitude) : (addrPlace?.lat ?? null)),
      lon: addr.lon ?? (addr.longitude ? parseFloat(addr.longitude) : (addrPlace?.lon ?? null)),
      isDefault: true
    };

    const filtered = addresses.filter((a) => a.id !== item.id && a.summary !== item.summary);
    const nextList = [item, ...filtered];
    setAddresses(nextList);
    setSelectedId(item.id);
    setAddrList([]);
    setHits([]);
    setQ('');
    setView('list');
    toast('Address selected & saved!');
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
      } catch {
        toast('We couldn’t find an address for your location.', 'error');
      } finally {
        setLocBusy(false);
      }
    }, () => {
      setLocBusy(false);
      toast('Location permission was denied.', 'error');
    }, { enableHighAccuracy: true, timeout: 10000 });
  };

  const saveFromMap = () => {
    if (!picked?.postcode) return;
    setMapOpen(false);
    if (!isLondon(picked)) { setOutside(picked.postcode); return; }
    setOutside(null);
    openDraft(fromMap(picked));
  };

  const saveDraft = () => {
    if (!draft.line1?.trim()) return toast('Please add your street address.', 'error');
    const summary = draft.summary || [draft.line1, draft.line2, draft.city, draft.postalCode].filter(Boolean).join(', ');
    const draftWithSummary = { ...draft, summary };
    const exists = addresses.some((a) => a.id === draft.id);
    const next = exists ? addresses.map((a) => (a.id === draft.id ? draftWithSummary : a)) : [draftWithSummary, ...addresses];
    setAddresses(next);
    setSelectedId(draft.id);
    setDraft(null);
    setView('list');
    toast(exists ? 'Address updated' : 'Address has been added');
    // came from the home-page postcode check: stay on review list
    if (fromPrefill.current) { fromPrefill.current = false; }
  };

  // Ensure selectedId is synced to an active address in the list
  useEffect(() => {
    if (!selectedId && addresses.length > 0) {
      const defAddr = addresses.find((a) => a.isDefault) || addresses[0];
      if (defAddr?.id) {
        setSelectedId(defAddr.id);
      }
    }
  }, [selectedId, addresses, setSelectedId]);

  const def = addresses.find((a) => a.id === selectedId) || addresses[0];
  const others = addresses.filter((a) => a !== def);
  const notify = () => { toast('Thank you! We will notify you when the region becomes available'); setOutside(null); setQ(''); };

  // Ensure selected address has coordinates so exact map can render
  useEffect(() => {
    if (def && (!def.lat || !def.lon) && def.postalCode) {
      lookupPostcode(def.postalCode).then((d) => {
        if (d?.latitude && d?.longitude) {
          const updated = addresses.map((a) =>
            a.id === def.id ? { ...a, lat: d.latitude, lon: d.longitude } : a
          );
          setAddresses(updated);
        }
      });
    }
  }, [selectedId, def?.id, def?.postalCode]);

  // Proactively repair any saved addresses that had empty city or stale legacy London
  useEffect(() => {
    if (!addresses.length) return;
    addresses.forEach((a) => {
      const pc = (a.postalCode || '').trim().toUpperCase();
      const isLondon = /^(SW|W|EC|WC|E|N|NW|SE|TW|UB|HA|EN|IG|RM|DA|BR|CR|SM|KT)\d/i.test(pc);
      const isBadLondon = a.city && a.city.toLowerCase() === 'london' && !isLondon;
      if (!a.city || isBadLondon) {
        lookupPostcode(pc).then((d) => {
          if (d) {
            const realCity = toTitleCase(d.admin_district || d.parish || d.region || '');
            const realCounty = toTitleCase(d.admin_county || d.region || '');
            setAddresses((prev) => prev.map((x) => x.id === a.id ? {
              ...x,
              city: realCity,
              county: realCounty,
              summary: (x.summary || '').replace(/,\s*London\b/gi, realCity ? `, ${realCity}` : '')
            } : x));
          }
        });
      }
    });
  }, [addresses.length]);

  /* ---------- search view ---------- */
  if (view === 'search') return (
    <div className="bk-main">
      <span className="bk-kicker">Step 1 · Address</span>
      <h1>Find your address</h1>
      <p className="lead">Enter your UK postcode and we’ll find all addresses matching your building.</p>

      {/* Postcode & Address Search Input */}
      <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) pick(q); }} className="bk-search">
        <input
          autoFocus
          {...postcodeInputProps}
          maxLength={40}
          value={q}
          onChange={(e) => {
            const nextVal = postcodeInput(e);
            setQ(nextVal);
            setOutside(null);
          }}
          placeholder="Enter your postcode, e.g. WS1 1AA, NG1 1AA, S1 1AA"
          inputMode="text"
          autoComplete="postal-code"
        />
        {q ? (
          <button type="button" className="clr" onClick={() => { setQ(''); setHits([]); setAddrList([]); }} aria-label="Clear">
            <X size={20} />
          </button>
        ) : (
          <Search size={20} />
        )}
      </form>

      {/* Quick Lookup Button if Full Postcode is Typed */}
      {isFullPostcode(q) && !addrList.length && (
        <button
          type="button"
          className="bk-cta"
          style={{ marginTop: '0.65rem', padding: '0.75rem 1rem', fontSize: '0.95rem' }}
          disabled={searching || loadingAddrs}
          onClick={() => pick(q)}
        >
          {loadingAddrs ? 'Finding Addresses…' : `Find Addresses in ${formatPostcode(q)}`}
        </button>
      )}

      <button className="bk-link" onClick={() => setMapOpen(true)}>
        <Navigation size={20} fill="currentColor" /> Map search
      </button>

      {/* Postcode Suggestions Autocomplete */}
      {hits.length > 0 && !addrList.length && (
        <div className="bk-results">
          {hits.map((h) => (
            <button key={h} className="bk-result" onClick={() => pick(h)}>
              <i><MapPin size={17} /></i>
              <div>
                <b>{h}</b>
                <small>United Kingdom · Tap to view addresses</small>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Postcoder Address Picker Results */}
      {addrList.length > 0 && (
        <div style={{ marginTop: '0.8rem' }}>
          <div className="bk-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1rem', marginBottom: '0.8rem', background: '#F8FAFC', borderRadius: '14px', border: '1.5px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <MapPin size={20} color="#1C61E4" />
              <div>
                <small style={{ display: 'block', color: '#64748B', fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase' }}>Postcode</small>
                <b style={{ font: '800 1.05rem Outfit', color: '#0F172A' }}>{addrPostcode}</b>
                {addrPlace?.area && <span style={{ fontSize: '0.8rem', color: '#64748B', marginLeft: '0.4rem' }}>({addrPlace.area})</span>}
              </div>
            </div>
            <button
              className="bk-edit"
              onClick={() => { setAddrList([]); setAddrPostcode(''); setQ(addrPostcode); }}
              style={{ fontSize: '0.82rem', padding: '0.35rem 0.75rem' }}
            >
              Change
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0.6rem 0 0.5rem' }}>
            <b style={{ fontSize: '0.95rem', color: '#1E293B' }}>Select your address ({addrList.length} found)</b>
            <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Tap to select</span>
          </div>

          {/* Quick Dropdown Selector */}
          <div style={{ marginBottom: '0.65rem' }}>
            <select
              style={{
                width: '100%',
                padding: '0.75rem 0.9rem',
                borderRadius: '12px',
                border: '1.5px solid #CBD5E1',
                font: '600 0.92rem "Plus Jakarta Sans", sans-serif',
                background: '#fff',
                color: '#0F172A',
                cursor: 'pointer'
              }}
              onChange={(e) => {
                const found = addrList.find((a) => a.id === e.target.value || a.summary === e.target.value);
                if (found) selectAddress(found);
              }}
            >
              <option value="">-- Choose from dropdown ({addrList.length} addresses) --</option>
              {addrList.map((addr) => (
                <option key={addr.id} value={addr.id}>
                  {addr.summary}
                </option>
              ))}
            </select>
          </div>

          <div className="bk-results" style={{ maxHeight: '350px', overflowY: 'auto' }}>
            {addrList.map((addr, idx) => (
              <button
                key={idx}
                className="bk-result"
                onClick={() => selectAddress(addr)}
              >
                <i><Building2 size={17} /></i>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {addr.summary}
                  </div>
                  <small>{[addr.city, addr.postalCode || addrPostcode].filter(Boolean).join(' ')}</small>
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: '0.9rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              className="bk-ghost"
              style={{ flex: 1, padding: '0.65rem 0.8rem', fontSize: '0.88rem' }}
              onClick={() => {
                openDraft({
                  ...addrPlace,
                  postalCode: addrPostcode
                });
              }}
            >
              Can’t find your address? Enter manually
            </button>
          </div>
        </div>
      )}

      {!hits.length && !addrList.length && !outside && (
        <div className="bk-hint">
          {searching || loadingAddrs ? (
            <div className="bk-dots"><i /><i /><i /></div>
          ) : (
            <div className="bk-dots" style={{ opacity: .5 }}><i /><i /><i /></div>
          )}
          <span>{searching || loadingAddrs ? 'Looking up addresses…' : 'Start typing to see matching postcodes and addresses'}</span>
        </div>
      )}

      {outside && (
        <div className="bk-card" style={{ marginTop: '1rem', borderColor: '#FDE68A', background: '#FFFBEB' }}>
          <div style={{ display: 'flex', gap: '.8rem', alignItems: 'flex-start' }}>
            <AlertCircle size={22} color="#D97706" style={{ flex: 'none' }} />
            <div>
              <b style={{ font: '800 1.05rem Outfit' }}>We’re not in {outside} yet</b>
              <p style={{ margin: '.3rem 0 .8rem', color: '#475569', fontSize: '.92rem' }}>
                DryClean Plus currently collects across West Midlands, Nottinghamshire, South Yorkshire, and Teesside. Leave your postcode and we’ll let you know the moment we launch there.
              </p>
              <button className="bk-edit solid" onClick={notify}>Notify me</button>
            </div>
          </div>
        </div>
      )}

      {addresses.length > 0 && (
        <button className="bk-ghost" style={{ marginTop: '1.2rem' }} onClick={() => setView('list')}>
          Back to saved addresses
        </button>
      )}

      {!q && !addrList.length && !outside && (
        <div className="bk-banner">
          <i><MapPin size={24} /></i>
          <div>
            <b>Can’t find your address?</b>
            <span>Use the map instead</span>
          </div>
          <button className="bk-edit solid" style={{ marginLeft: 'auto' }} onClick={() => setMapOpen(true)}>Open map</button>
        </div>
      )}

      <Sheet open={mapOpen} title="Your location" onClose={() => setMapOpen(false)} wide
        footer={<button className="bk-cta" disabled={!picked?.postcode} onClick={saveFromMap}>{picked?.postcode ? `SAVE LOCATION · ${picked.postcode}` : 'SAVE LOCATION'}</button>}>
        <p className="dc-mut" style={{ margin: '0 0 .7rem', fontSize: '.9rem' }}>
          <Navigation size={14} style={{ verticalAlign: -2 }} /> Drag the map until the pin sits on your building — we detect the postcode live.
        </p>
        {mapOpen && <MapPicker height={380} onPlace={setPicked} />}
        <p className="dc-mut" style={{ textAlign: 'center', marginTop: '.7rem', fontSize: '.8rem' }}>
          Tap the target icon to jump to your current location. We only use it to find your postcode.
        </p>
      </Sheet>

      {draft && <DraftSheet draft={draft} setDraft={setDraft} onClose={() => setDraft(null)} onSave={saveDraft} addressOptions={addrList} />}
    </div>
  );

  /* ---------- saved addresses ---------- */
  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 1 · Address</span>
      <h1>Confirm your address</h1>
      <p className="lead">Please review your collection and delivery address before proceeding to contact details.</p>
      <h2>Selected address</h2>
      {def && (
        <>
          <AddrCard a={def} on={selectedId === def.id} onPick={() => setSelectedId(def.id)} onEdit={() => setDraft({ ...def })} />

          {/* Exact Map View for Selected Address */}
          <div className="bk-map-card" style={{ marginTop: '0.9rem', marginBottom: '1.25rem', borderRadius: '18px', overflow: 'hidden', border: '1.5px solid #E2E8F0', background: '#fff', boxShadow: '0 10px 25px -10px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.88rem', color: '#0F172A' }}>
                <MapPin size={18} color="#1C61E4" />
                <span>Exact address location on map</span>
              </div>
              <button
                type="button"
                className="bk-link"
                style={{ fontSize: '0.82rem', padding: '0.2rem 0.5rem', fontWeight: 700 }}
                onClick={() => setDraft({ ...def })}
              >
                Adjust entrance
              </button>
            </div>

            <div style={{ position: 'relative', height: '240px', width: '100%', background: '#F1F5F9' }}>
              <MapPicker
                compact
                height={240}
                zoom={17}
                center={{
                  lat: def.lat || (def.latitude ? parseFloat(def.latitude) : fallbackCoords(def.postalCode).lat),
                  lon: def.lon || (def.longitude ? parseFloat(def.longitude) : fallbackCoords(def.postalCode).lon)
                }}
                onPlace={(p) => {
                  if (p?.lat && p?.lon) {
                    const dLat = Math.abs((def.lat || 0) - p.lat);
                    const dLon = Math.abs((def.lon || 0) - p.lon);
                    if (dLat < 0.00008 && dLon < 0.00008) return;

                    const updated = addresses.map((addr) => {
                      if (addr.id !== def.id) return addr;
                      const nextPc = p.postcode ? formatPostcode(p.postcode) : addr.postalCode;
                      const nextCity = p.admin_district ? toTitleCase(p.admin_district) : addr.city;
                      const nextCounty = p.admin_county ? toTitleCase(p.admin_county) : addr.county;
                      const nextLine1 = p.line1 && (!addr.line1 || addr.autoLine1 === addr.line1) ? p.line1 : addr.line1;
                      const nextSummary = [nextLine1, addr.line2, [nextCity, nextPc].filter(Boolean).join(' ')].filter(Boolean).join(', ');
                      return {
                        ...addr,
                        lat: p.lat,
                        lon: p.lon,
                        latitude: p.lat,
                        longitude: p.lon,
                        postalCode: nextPc,
                        city: nextCity,
                        county: nextCounty,
                        summary: nextSummary
                      };
                    });
                    setAddresses(updated);
                  }
                }}
              />
            </div>

            <div style={{ padding: '0.65rem 1rem', background: '#F0FDF4', borderTop: '1px solid #DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: '#065F46' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                <Check size={15} strokeWidth={3} />
                <span>Exact building pin set for driver navigation</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#059669', fontWeight: 600 }}>
                {def.postalCode}
              </span>
            </div>
          </div>
        </>
      )}
      <div className="bk-sub">
        <h2>Other addresses</h2>
        <button className="bk-link" style={{ padding: 0 }} onClick={() => setView('search')}>
          <Plus size={20} strokeWidth={2.5} /> Add address
        </button>
      </div>
      {others.map((a) => <AddrCard key={a.id} a={a} on={selectedId === a.id} onPick={() => setSelectedId(a.id)} onEdit={() => setDraft({ ...a })} />)}
      {!others.length && <p className="dc-mut" style={{ margin: '0 0 .5rem' }}>No other addresses yet.</p>}
      <NextBar onClick={onNext} disabled={!selectedId} />
      {draft && <DraftSheet draft={draft} setDraft={setDraft} onClose={() => setDraft(null)} onSave={saveDraft} addressOptions={addrList} />}
    </div>
  );
}

function AddrCard({ a, on, onPick, onEdit }) {
  return (
    <div className={`bk-addr ${on ? 'on' : ''}`} role="button" tabIndex={0} onClick={onPick} onKeyDown={(e) => e.key === 'Enter' && onPick()}>
      <Radio on={on} />
      <div className="tx">
        <b>Address ({typeLabel(a.type).toLowerCase()})</b>
        <p style={{ fontWeight: 700, color: '#0F172A', marginTop: '.25rem' }}>{a.summary || [a.line1, a.line2, [a.city, a.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ')}</p>
        {a.line2 && !a.summary && <div className="det">{a.line2}</div>}
      </div>
      <button className="bk-edit" onClick={(e) => { e.stopPropagation(); onEdit(); }}>Edit</button>
    </div>
  );
}

/* "Add address" sheet: type, details, confirm building entrance on map */
function DraftSheet({ draft, setDraft, onClose, onSave, addressOptions = [] }) {
  const set = (k, v) => setDraft({ ...draft, [k]: v });
  const detailPh = draft.type === 'hotel' ? 'Enter hotel room number' : draft.type === 'office' ? 'Company name, floor, reception' : 'Flat, floor, building name (optional)';

  useEffect(() => {
    if (!draft?.postalCode) return;
    const pc = draft.postalCode.trim().toUpperCase();
    const isLondon = /^(SW|W|EC|WC|E|N|NW|SE|TW|UB|HA|EN|IG|RM|DA|BR|CR|SM|KT)\d/i.test(pc);
    const isLegacyBadLondon = draft.city && draft.city.toLowerCase() === 'london' && !isLondon;

    if (!draft.city || isLegacyBadLondon || !draft.lat || !draft.lon) {
      lookupPostcode(pc).then((d) => {
        if (d) {
          const realCity = toTitleCase(d.admin_district || d.parish || d.region || '');
          const realCounty = toTitleCase(d.admin_county || d.region || '');
          setDraft((prev) => {
            if (!prev) return prev;
            if (prev.city && prev.city.toLowerCase() !== 'london' && prev.lat && prev.lon) return prev;
            const needCity = !prev.city || (prev.city.toLowerCase() === 'london' && !isLondon);
            const city = needCity ? realCity : prev.city;
            const county = needCity ? realCounty : prev.county;
            const summary = (prev.summary || '').replace(/,\s*London\b/gi, city ? `, ${city}` : '');
            return {
              ...prev,
              lat: prev.lat || d.latitude,
              lon: prev.lon || d.longitude,
              city,
              county,
              summary: summary || [prev.line1, prev.line2, [city, pc].filter(Boolean).join(' ')].filter(Boolean).join(', ')
            };
          });
        }
      });
    }
  }, [draft?.postalCode]);

  return (
    <Sheet open title="Add address" onClose={onClose} wide
      footer={<button className="bk-cta" onClick={onSave}><Check size={18} style={{ verticalAlign: -3, marginRight: 6 }} />CONFIRM</button>}>
      <div className="bk-card" style={{ display: 'flex', alignItems: 'center', gap: '.8rem', padding: '.9rem 1rem', marginBottom: '1rem' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <small style={{ display: 'block', color: '#64748b', fontWeight: 700, fontSize: '.78rem' }}>Postcode</small>
          <b style={{ font: '800 1.1rem Outfit' }}>{draft.postalCode}</b>
          {draft.area && <div className="dc-mut" style={{ fontSize: '.82rem' }}>{draft.area}{draft.city ? `, ${draft.city}` : ''}</div>}
        </div>
        <MapPin size={22} color="#1C61E4" />
      </div>

      {/* Dropdown to switch or pick from addresses found for this postcode */}
      {addressOptions && addressOptions.length > 0 && (
        <div style={{ marginBottom: '1.1rem' }}>
          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#475569', marginBottom: '0.4rem' }}>
            Choose address / flat ({addressOptions.length} available)
          </label>
          <select
            style={{
              width: '100%',
              padding: '0.75rem 0.9rem',
              borderRadius: '12px',
              border: '1.5px solid #CBD5E1',
              font: '600 0.92rem "Plus Jakarta Sans", sans-serif',
              background: '#fff',
              color: '#0F172A',
              cursor: 'pointer'
            }}
            value={draft.selectedAddressId || ''}
            onChange={(e) => {
              const selected = addressOptions.find((a) => a.id === e.target.value || a.summary === e.target.value);
              if (selected) {
                setDraft((d) => ({
                  ...d,
                  selectedAddressId: selected.id,
                  summary: selected.summary,
                  line1: selected.line1 || selected.summary,
                  line2: selected.line2 || '',
                  line3: selected.line3 || '',
                  premise: selected.premise || '',
                  street: selected.street || '',
                  organisation: selected.organisation || '',
                  city: selected.city || d.city || '',
                  county: selected.county || d.county || '',
                  postalCode: selected.postalCode || d.postalCode
                }));
              }
            }}
          >
            <option value="">-- Select from postcode addresses --</option>
            {addressOptions.map((a, idx) => (
              <option key={a.id || idx} value={a.id || a.summary}>
                {a.summary}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Selected Address Overview */}
      {draft.summary && (
        <div style={{
          backgroundColor: '#F8FAFC',
          border: '1px solid #E2E8F0',
          borderRadius: '10px',
          padding: '0.65rem 0.85rem',
          marginBottom: '1rem',
          fontSize: '0.84rem'
        }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>
            Full Verified Address:
          </span>
          <b style={{ color: '#0F172A', fontSize: '0.92rem', lineHeight: 1.4 }}>{draft.summary}</b>
        </div>
      )}

      <p className="bk-sect">Address Line 1</p>
      <label className={`bk-field ${draft.line1 ? 'has' : ''}`}>
        <input
          value={draft.line1}
          onChange={(e) => set('line1', e.target.value)}
          placeholder=" "
          autoFocus={!addressOptions.length}
          autoComplete="address-line1"
        />
        <span>House / Flat number, building or premise</span>
      </label>

      <p className="bk-sect">Address Line 2 (Optional)</p>
      <label className={`bk-field ${draft.line2 ? 'has' : ''}`}>
        <input value={draft.line2 || ''} onChange={(e) => set('line2', e.target.value)} placeholder=" " autoComplete="address-line2" />
        <span>Street name, suite or secondary details</span>
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '0.8rem', marginTop: '0.7rem' }}>
        <div>
          <p className="bk-sect" style={{ margin: '0 0 0.35rem' }}>Town / City</p>
          <label className={`bk-field ${draft.city ? 'has' : ''}`}>
            <input value={draft.city || ''} onChange={(e) => set('city', e.target.value)} placeholder=" " autoComplete="address-level2" />
            <span>Town or City</span>
          </label>
        </div>
        <div>
          <p className="bk-sect" style={{ margin: '0 0 0.35rem' }}>Postcode</p>
          <label className={`bk-field ${draft.postalCode ? 'has' : ''}`}>
            <input
              value={draft.postalCode || ''}
              onChange={(e) => {
                const pc = postcodeInput(e);
                set('postalCode', pc);
                if (isFullPostcode(pc)) {
                  lookupPostcode(pc).then((d) => {
                    if (d) {
                      const realCity = toTitleCase(d.admin_district || d.parish || d.region || '');
                      const realCounty = toTitleCase(d.admin_county || d.region || '');
                      setDraft((prev) => ({
                        ...prev,
                        postalCode: pc,
                        city: realCity || prev.city,
                        county: realCounty || prev.county,
                        lat: d.latitude || prev.lat,
                        lon: d.longitude || prev.lon,
                        summary: [prev.line1, prev.line2, [realCity, pc].filter(Boolean).join(' ')].filter(Boolean).join(', ')
                      }));
                    }
                  });
                }
              }}
              placeholder=" "
              autoComplete="postal-code"
            />
            <span>Postcode</span>
          </label>
        </div>
      </div>

      <p className="bk-sect" style={{ marginTop: '1.2rem' }}>Choose address type</p>
      <div className="bk-tabs">
        {TYPES.map(([v, l, I]) => (
          <button key={v} type="button" className={`bk-tab ${draft.type === v ? 'on' : ''}`} onClick={() => set('type', v)}>
            <I size={18} />{l}
          </button>
        ))}
      </div>

      <p className="bk-sect">Confirm building entrance</p>
      {draft.lat ? (
        <MapPicker
          compact
          height={240}
          center={{ lat: draft.lat, lon: draft.lon }}
          zoom={17}
          onPlace={(p) => setDraft((d) => {
            if (!p?.lat || !p?.lon) return d;
            const dLat = Math.abs((d.lat || 0) - p.lat);
            const dLon = Math.abs((d.lon || 0) - p.lon);
            if (dLat < 0.00008 && dLon < 0.00008) return d;

            const nextPc = p.postcode ? formatPostcode(p.postcode) : d.postalCode;
            const nextCity = p.admin_district ? toTitleCase(p.admin_district) : (d.city || '');
            const nextCounty = p.admin_county ? toTitleCase(p.admin_county) : (d.county || '');
            const nextLine1 = p.line1 && (!d.line1 || d.line1 === d.autoLine1) ? p.line1 : d.line1;
            const nextSummary = [nextLine1, d.line2, [nextCity, nextPc].filter(Boolean).join(' ')].filter(Boolean).join(', ');
            return {
              ...d,
              lat: p.lat,
              lon: p.lon,
              latitude: p.lat,
              longitude: p.lon,
              postalCode: nextPc,
              city: nextCity,
              county: nextCounty,
              area: [p.admin_ward, nextCity].filter(Boolean).join(', '),
              summary: nextSummary
            };
          })}
        />
      ) : (
        <div className="bk-map" style={{ display: 'grid', placeItems: 'center', color: '#64748b' }}>Map unavailable</div>
      )}

      <p className="dc-mut" style={{ fontSize: '.8rem', margin: '.5rem 0 0' }}>
        Drag the map to move the pin onto your entrance — the driver will be sent exactly there.
      </p>

      <label style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginTop: '1rem', fontWeight: 700, fontSize: '.95rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={!!draft.isDefault}
          onChange={(e) => set('isDefault', e.target.checked)}
          style={{ width: 20, height: 20, accentColor: '#1C61E4' }}
        />
        Set as my default address
      </label>
    </Sheet>
  );
}
