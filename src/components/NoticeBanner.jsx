import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  Calendar, 
  Info, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  MapPin, 
  Clock, 
  BellRing,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Truck
} from 'lucide-react';
import { subscribeToActiveNotices } from '../services/firebase';
import { DrycleanPlusLogo } from './DrycleanPlusLogo';
import { useCart } from '../context/CartContext';

export default function NoticeBanner() {
  const { openTracker } = useCart();
  const [notices, setNotices] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Banner dismiss state (session based)
  const [dismissedBannerIds, setDismissedBannerIds] = useState(() => {
    try {
      const stored = sessionStorage.getItem('dcp_dismissed_banners');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Welcome Pop-up State
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  // Subscribe to live Firestore notices
  useEffect(() => {
    const unsubscribe = subscribeToActiveNotices((liveNotices) => {
      setNotices(liveNotices || []);
      setCurrentIndex(0);
    });

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // Filter active notices
  const activeNotices = notices.filter(n => n.showOnWebsite !== false && n.isActive !== false);
  const currentNotice = activeNotices[currentIndex] || activeNotices[0];

  // Auto trigger Welcome Pop-up when user visits website
  useEffect(() => {
    if (currentNotice?.id) {
      const isPopupDisabled = currentNotice.showAsPopup === false || currentNotice.displayMode === 'banner_only';
      if (isPopupDisabled) return;

      const hasSeenPopup = sessionStorage.getItem(`dcp_popup_seen_${currentNotice.id}`) ||
                           localStorage.getItem(`dcp_popup_dismissed_perm_${currentNotice.id}`);

      if (!hasSeenPopup) {
        // Smooth 550ms delay so visitor sees the brand hero before the alert modal gently fades in
        const timer = setTimeout(() => {
          setIsPopupOpen(true);
        }, 550);
        return () => clearTimeout(timer);
      }
    }
  }, [currentNotice?.id, currentNotice?.showAsPopup, currentNotice?.displayMode]);

  if (activeNotices.length === 0) {
    return null; // Zero footprint when no active notice in database
  }

  const notice = currentNotice;

  const handleDismissBanner = () => {
    if (!notice?.id) return;
    const updated = [...dismissedBannerIds, notice.id];
    setDismissedBannerIds(updated);
    try {
      sessionStorage.setItem('dcp_dismissed_banners', JSON.stringify(updated));
    } catch (e) {
      console.warn("Could not save banner dismissal", e);
    }
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    if (notice?.id) {
      try {
        sessionStorage.setItem(`dcp_popup_seen_${notice.id}`, 'true');
        if (dontShowAgain) {
          localStorage.setItem(`dcp_popup_dismissed_perm_${notice.id}`, 'true');
        }
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % activeNotices.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + activeNotices.length) % activeNotices.length);
  };

  // Determine styles by notice type
  const type = (notice.type || 'delay').toLowerCase();

  let theme = {
    bg: '#FFFBEB',
    border: '#FDE68A',
    text: '#92400E',
    badgeBg: '#FEF3C7',
    badgeText: '#B45309',
    badgeBorder: '#FCD34D',
    accent: '#D97706',
    modalBorder: '#F59E0B',
    icon: AlertTriangle,
    label: 'SERVICE DELAY ALERT'
  };

  if (type === 'important') {
    theme = {
      bg: '#FEF2F2',
      border: '#FECACA',
      text: '#991B1B',
      badgeBg: '#FEE2E2',
      badgeText: '#B91C1C',
      badgeBorder: '#FCA5A5',
      accent: '#DC2626',
      modalBorder: '#EF4444',
      icon: AlertCircle,
      label: 'URGENT SERVICE NOTICE'
    };
  } else if (type === 'holiday') {
    theme = {
      bg: '#F5F3FF',
      border: '#DDD6FE',
      text: '#5B21B6',
      badgeBg: '#EDE9FE',
      badgeText: '#6D28D9',
      badgeBorder: '#C4B5FD',
      accent: '#7C3AED',
      modalBorder: '#8B5CF6',
      icon: Calendar,
      label: 'HOLIDAY SCHEDULE'
    };
  } else if (type === 'info') {
    theme = {
      bg: '#EFF6FF',
      border: '#BFDBFE',
      text: '#1E40AF',
      badgeBg: '#DBEAFE',
      badgeText: '#1D4ED8',
      badgeBorder: '#93C5FD',
      accent: '#1C61E4',
      modalBorder: '#2563EB',
      icon: Info,
      label: 'SERVICE ADVISORY'
    };
  }

  const IconComponent = theme.icon;
  const isBannerDismissed = dismissedBannerIds.includes(notice.id);
  const showBanner = !isBannerDismissed && notice.displayMode !== 'popup_only';

  return (
    <>
      {/* ─── 1. TOP NOTICE BANNER (PERSISTENT / DISMISSIBLE) ──────────────── */}
      {showBanner && (
        <div 
          className="notice-board-banner"
          style={{
            backgroundColor: theme.bg,
            borderBottom: `1px solid ${theme.border}`,
            position: 'relative',
            zIndex: 90,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
            transition: 'all 0.3s ease'
          }}
        >
          <div 
            className="container"
            style={{
              padding: '0.65rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            {/* Left: Indicator & Content */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
              
              {/* Glowing Pulse Dot + Badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  display: 'inline-block',
                  boxShadow: `0 0 0 3px ${theme.border}`,
                  animation: 'pulse 2s infinite'
                }}></span>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeText,
                  border: `1px solid ${theme.badgeBorder}`,
                  borderRadius: '9999px',
                  padding: '0.15rem 0.6rem',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.03em'
                }}>
                  <IconComponent size={12} strokeWidth={2.5} />
                  <span>{theme.label}</span>
                </div>
              </div>

              {/* Delay Badge if specified */}
              {notice.estimatedDelay && (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: '#ffffff',
                  color: theme.text,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '9999px',
                  padding: '0.15rem 0.55rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  flexShrink: 0
                }}>
                  <Clock size={11} />
                  <span>{notice.estimatedDelay}</span>
                </div>
              )}

              {/* Affected Area Badge if specified */}
              {notice.affectedArea && (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  backgroundColor: '#ffffff',
                  color: '#475569',
                  border: '1px solid #e2e8f0',
                  borderRadius: '9999px',
                  padding: '0.15rem 0.55rem',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  flexShrink: 0
                }}>
                  <MapPin size={11} color="#64748b" />
                  <span>{notice.affectedArea}</span>
                </div>
              )}

              {/* Message Headline & Pop-up Opener */}
              <div className="notice-banner-text-box" style={{ fontSize: '0.84rem', color: theme.text, lineHeight: 1.4, flex: 1, minWidth: '180px' }}>
                <strong className="notice-banner-title" style={{ fontWeight: 800, marginRight: '6px' }}>{notice.title}:</strong>
                <span>
                  {notice.message && notice.message.length > 90 
                    ? `${notice.message.slice(0, 90)}...` 
                    : notice.message}
                </span>
                <button
                  onClick={() => setIsPopupOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.accent,
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    marginLeft: '8px',
                    textDecoration: 'underline',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '2px',
                    padding: '2px 0'
                  }}
                >
                  <span>View Details</span>
                  <ExternalLink size={11} />
                </button>
              </div>
            </div>

            {/* Right: Controls & Dismiss */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
              {activeNotices.length > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: theme.text, fontWeight: 700 }}>
                  <button 
                    onClick={handlePrev}
                    style={{ background: 'none', border: 'none', color: theme.text, cursor: 'pointer', padding: '2px' }}
                    aria-label="Previous notice"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <span>{currentIndex + 1}/{activeNotices.length}</span>
                  <button 
                    onClick={handleNext}
                    style={{ background: 'none', border: 'none', color: theme.text, cursor: 'pointer', padding: '2px' }}
                    aria-label="Next notice"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}

              <button
                onClick={handleDismissBanner}
                style={{
                  background: 'none',
                  border: 'none',
                  color: theme.text,
                  opacity: 0.7,
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'opacity 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.7'}
                aria-label="Dismiss banner"
                title="Dismiss banner"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── 2. WELCOME NOTICE POP-UP MODAL (HIGH VISIBILITY) ─────────────── */}
      {isPopupOpen && (
        <div 
          className="notice-popup-overlay" 
          onClick={handleClosePopup}
        >
          <div 
            className="notice-popup-card"
            onClick={e => e.stopPropagation()}
            style={{
              borderTop: `6px solid ${theme.accent}`
            }}
          >
            {/* Mobile Bottom-sheet Pull Indicator */}
            <div className="notice-mobile-drag-handle" style={{
              display: 'none',
              width: '42px',
              height: '5px',
              backgroundColor: '#cbd5e1',
              borderRadius: '9999px',
              margin: '0 auto 12px auto'
            }} />

            {/* Top Close Button */}
            <button
              onClick={handleClosePopup}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: '#f1f5f9',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease',
                zIndex: 10
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#e2e8f0';
                e.currentTarget.style.color = '#0f172a';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#f1f5f9';
                e.currentTarget.style.color = '#64748b';
              }}
              aria-label="Close notice modal"
            >
              <X size={18} />
            </button>

            {/* Header: DrycleanPlus Logo with Plus Icon */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingRight: '2.5rem' }}>
              <div style={{ transformOrigin: 'left center' }}>
                <DrycleanPlusLogo size="sm" />
              </div>
            </div>

            {/* Status Type Badge with Glowing Pulse */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '0.75rem' }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: theme.accent,
                display: 'inline-block',
                boxShadow: `0 0 0 3px ${theme.border}`,
                animation: 'pulse 1.8s infinite'
              }}></span>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                backgroundColor: theme.badgeBg,
                color: theme.badgeText,
                border: `1px solid ${theme.badgeBorder}`,
                borderRadius: '9999px',
                padding: '0.2rem 0.75rem',
                fontSize: '0.74rem',
                fontWeight: 800,
                letterSpacing: '0.04em'
              }}>
                <IconComponent size={13} strokeWidth={2.5} />
                <span>{theme.label}</span>
              </div>
            </div>

            {/* Big Notice Title */}
            <h3 style={{
              fontSize: 'clamp(1.15rem, 4.5vw, 1.4rem)',
              fontWeight: 900,
              color: '#0f172a',
              margin: '0 0 0.75rem 0',
              lineHeight: 1.3,
              fontFamily: "'Outfit', sans-serif"
            }}>
              {notice.title}
            </h3>

            {/* Two Pills: Delay & Affected Area */}
            {(notice.estimatedDelay || notice.affectedArea) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
                {notice.estimatedDelay && (
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    backgroundColor: theme.bg,
                    color: theme.text,
                    border: `1px solid ${theme.border}`,
                    borderRadius: '8px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.78rem',
                    fontWeight: 800
                  }}>
                    <Clock size={13} />
                    <span>Estimated Delay: {notice.estimatedDelay}</span>
                  </div>
                )}
                {notice.affectedArea && (
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    backgroundColor: '#f8fafc',
                    color: '#334155',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.78rem',
                    fontWeight: 700
                  }}>
                    <MapPin size={13} color="#64748b" />
                    <span>Affected: {notice.affectedArea}</span>
                  </div>
                )}
              </div>
            )}

            {/* Main Message Box */}
            <div style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '0.95rem 1.15rem',
              marginBottom: '1rem'
            }}>
              <p style={{
                fontSize: '0.88rem',
                color: '#334155',
                lineHeight: 1.6,
                margin: 0,
                whiteSpace: 'pre-line',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                {notice.message || 'Please be advised that van collections may experience brief delays. Our dispatchers are monitoring electric fleet progress.'}
              </p>
            </div>

            {/* Electric Van Driver Reassurance Callout */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
              backgroundColor: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '12px',
              padding: '0.75rem 0.9rem',
              marginBottom: '1.25rem'
            }}>
              <Truck size={17} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '0.78rem', color: '#065f46', lineHeight: 1.45, margin: 0, fontWeight: 600 }}>
                <strong>Zero Worry:</strong> All scheduled items remain in guaranteed master care. Your driver will SMS / call you prior to arrival at your doorstep.
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <button
                onClick={handleClosePopup}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  minHeight: '48px',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '14px',
                  fontWeight: 800,
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(28, 97, 228, 0.3)',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>Understood, Continue to Website</span>
                <CheckCircle2 size={18} />
              </button>

              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                gap: '0.65rem',
                marginTop: '0.35rem' 
              }}>
                <label style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontSize: '0.78rem', 
                  color: '#64748b', 
                  cursor: 'pointer',
                  userSelect: 'none'
                }}>
                  <input 
                    type="checkbox" 
                    checked={dontShowAgain} 
                    onChange={e => setDontShowAgain(e.target.checked)}
                    style={{ width: '15px', height: '15px', accentColor: '#1C61E4', cursor: 'pointer' }}
                  />
                  <span>Don't show this alert again today</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    handleClosePopup();
                    if (typeof openTracker === 'function') openTracker();
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#1C61E4',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    padding: '4px 0'
                  }}
                >
                  Track Existing Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
