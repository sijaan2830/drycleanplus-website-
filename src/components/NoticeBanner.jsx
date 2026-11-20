import React, { useState, useEffect } from 'react';
import { AlertTriangle, AlertCircle, Calendar, Info, X, ChevronRight, ChevronLeft, MapPin, Clock, Truck, CheckCircle2 } from 'lucide-react';
import { subscribeToActiveNotices } from '../services/firebase';
import { useCart } from '../context/CartContext';

// Notice types set from the admin panel (Firestore `notices` collection)
const TYPES = {
  delay: { cls: '', icon: AlertTriangle, label: 'Service delay' },
  important: { cls: 'nb--important', icon: AlertCircle, label: 'Important notice' },
  holiday: { cls: 'nb--holiday', icon: Calendar, label: 'Holiday schedule' },
  info: { cls: 'nb--info', icon: Info, label: 'Service update' },
};

/* Live notice board: slim dismissible bar under the header + a details popup
   (auto-opens once per session unless the notice is banner-only). */
export default function NoticeBanner() {
  const { openTracker } = useCart();
  const [notices, setNotices] = useState([]);
  const [idx, setIdx] = useState(0);
  const [dismissed, setDismissed] = useState(() => { try { return JSON.parse(sessionStorage.getItem('dcp_dismissed_banners') || '[]'); } catch { return []; } });
  const [popup, setPopup] = useState(false);
  const [dontShow, setDontShow] = useState(false);

  useEffect(() => {
    const unsub = subscribeToActiveNotices((live) => { setNotices(live || []); setIdx(0); });
    return () => { if (typeof unsub === 'function') unsub(); };
  }, []);

  // re-check the admin's start/end schedule every minute
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(t); }, []);
  const ms = (t) => (t?.toMillis ? t.toMillis() : t?.seconds ? t.seconds * 1000 : null);
  const active = notices
    .filter((n) => n.showOnWebsite !== false && n.isActive !== false)
    .filter((n) => { const s = ms(n.startsAt), e = ms(n.endsAt); return (!s || s <= now) && (!e || e > now); })
    .sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0)); // "Pin to top" first, then newest
  const notice = active[idx] || active[0];

  useEffect(() => {
    if (!notice?.id) return undefined;
    if (notice.showAsPopup === false || notice.displayMode === 'banner_only') return undefined;
    const seen = sessionStorage.getItem(`dcp_popup_seen_${notice.id}`) || localStorage.getItem(`dcp_popup_dismissed_perm_${notice.id}`);
    if (seen) return undefined;
    const t = setTimeout(() => setPopup(true), 700);
    return () => clearTimeout(t);
  }, [notice?.id, notice?.showAsPopup, notice?.displayMode]);

  useEffect(() => {
    if (!popup) return undefined;
    const esc = (e) => e.key === 'Escape' && closePopup();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  if (!notice) return null;

  const type = TYPES[(notice.type || 'delay').toLowerCase()] || TYPES.delay;
  const Icon = type.icon;
  const showBar = !dismissed.includes(notice.id) && notice.displayMode !== 'popup_only';

  const dismiss = () => {
    const next = [...dismissed, notice.id]; setDismissed(next);
    try { sessionStorage.setItem('dcp_dismissed_banners', JSON.stringify(next)); } catch { /* ignore */ }
  };
  function closePopup() {
    setPopup(false);
    try {
      sessionStorage.setItem(`dcp_popup_seen_${notice.id}`, 'true');
      if (dontShow) localStorage.setItem(`dcp_popup_dismissed_perm_${notice.id}`, 'true');
    } catch { /* ignore */ }
  }
  const step = (d) => setIdx((i) => (i + d + active.length) % active.length);

  return (
    <>
      {showBar && (
        <div className={`nb ${type.cls}`} role="status">
          <div className="nb-in">
            <span className="nb-ic"><Icon size={16} strokeWidth={2.4} /></span>
            <div className="nb-txt">
              <b>{notice.title}</b>
              {notice.estimatedDelay && <em className="nb-chip"><Clock size={12} />{notice.estimatedDelay}</em>}
              {notice.affectedArea && <em className="nb-chip"><MapPin size={12} />{notice.affectedArea}</em>}
              {notice.message && <span>{notice.message}</span>}
            </div>
            <button className="nb-more" onClick={() => setPopup(true)}>Details</button>
            {active.length > 1 && <div className="nb-pager"><button onClick={() => step(-1)} aria-label="Previous notice"><ChevronLeft size={15} /></button>{idx + 1}/{active.length}<button onClick={() => step(1)} aria-label="Next notice"><ChevronRight size={15} /></button></div>}
            <button className="nb-x" onClick={dismiss} aria-label="Dismiss notice"><X size={16} /></button>
          </div>
        </div>
      )}

      {popup && (
        <div className="nbp" onClick={closePopup}>
          <div className={`nbp-card ${type.cls}`} role="dialog" aria-modal="true" aria-labelledby="nbp-title" onClick={(e) => e.stopPropagation()}>
            <button className="nbp-x" onClick={closePopup} aria-label="Close"><X size={18} /></button>
            <div className="nbp-head">
              <span className="nbp-ic"><Icon size={22} strokeWidth={2.3} /></span>
              <div><div className="nbp-label">{type.label}</div><h3 id="nbp-title">{notice.title}</h3></div>
            </div>
            {(notice.estimatedDelay || notice.affectedArea) && (
              <div className="nbp-chips">
                {notice.estimatedDelay && <span><Clock size={14} />Expected delay: {notice.estimatedDelay}</span>}
                {notice.affectedArea && <span><MapPin size={14} />Area: {notice.affectedArea}</span>}
              </div>)}
            {notice.message && <p className="nbp-msg">{notice.message}</p>}
            <div className="nbp-note"><Truck size={17} /><span>Your items stay safe with us. Your driver will text you before arriving.</span></div>
            <button className="nbp-ok" onClick={closePopup}><CheckCircle2 size={18} />Got it</button>
            <div className="nbp-foot">
              <label><input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} />Don’t show this again</label>
              <button onClick={() => { closePopup(); openTracker?.(); }}>Track an order</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
