import React from 'react';
import { 
  Smartphone, 
  QrCode, 
  Star, 
  ArrowRight, 
  Check, 
  MapPin, 
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AppDownloadSection() {
  const { openBookingWizard } = useCart();

  const googlePlayUrl = "https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app";
  const appStoreUrl = "https://apps.apple.com/pk/app/drycleanplus/id6797293315";

  return (
    <section id="app-download" style={{
      background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 45%, #0A2C7A 100%)',
      color: '#ffffff',
      padding: '5rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Ambient Glow Orbs */}
      <div style={{
        position: 'absolute',
        top: '-120px',
        right: '-80px',
        width: '480px',
        height: '480px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(253, 224, 71, 0.15) 0%, rgba(28, 97, 228, 0) 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-120px',
        left: '-80px',
        width: '420px',
        height: '420px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(28, 97, 228, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 3.5rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: 'rgba(253, 224, 71, 0.16)',
            color: '#FDE047',
            border: '1px solid rgba(253, 224, 71, 0.4)',
            padding: '0.35rem 0.95rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            marginBottom: '1rem',
            letterSpacing: '0.04em'
          }}>
            <Smartphone size={14} />
            <span>OFFICIAL MOBILE APPS • UK & GLOBAL</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(28px, 3.6vw, 44px)',
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)'
          }}>
            DryClean Plus in Your Pocket.<br />
            <span style={{ color: '#FDE047' }}>Order in 2 Taps. Track in Real-Time.</span>
          </h2>

          <p style={{
            fontSize: '1.05rem',
            color: '#E0E7FF',
            lineHeight: 1.6,
            margin: '0 auto',
            maxWidth: '620px'
          }}>
            Scan the QR code with your phone camera or tap the store badges to download the official DryClean Plus app for iOS and Android. Enjoy instant door collections, live driver GPS, and digital wardrobe care.
          </p>

          {/* 4 Feature Pills */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.75rem',
            marginTop: '1.5rem'
          }}>
            {[
              { icon: MapPin, text: 'Live Driver GPS Tracking' },
              { icon: Zap, text: '1-Tap Repeat Collection' },
              { icon: ShieldCheck, text: 'Eco-Solvent Guarantee' },
              { icon: Clock, text: '24hr Doorstep Turnaround' }
            ].map((item, idx) => (
              <div key={idx} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '0.4rem 0.85rem',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: '#ffffff'
              }}>
                <item.icon size={13} color="#FDE047" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Two QR Code & Store Cards (Side-by-Side on Desktop, Stack on Mobile) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2rem',
          maxWidth: '860px',
          margin: '0 auto'
        }} className="app-qr-grid">

          {/* ─── 1. GOOGLE PLAY STORE CARD (ANDROID) ─────────────────────────── */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '24px',
            padding: '2rem 1.75rem',
            color: '#0f172a',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'transform 0.25s ease'
          }} className="qr-card">
            
            {/* Top Store Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#EFF6FF',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              border: '1px solid #BFDBFE',
              marginBottom: '1.25rem'
            }}>
              {/* Google Play Triangle SVG */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3.6 1.7L14.4 12.5L3.6 23.3C3.2 22.9 3 22.3 3 21.6V3.4C3 2.7 3.2 2.1 3.6 1.7Z" fill="#00C1A6"/>
                <path d="M18.2 8.7L14.4 12.5L3.6 1.7C4.1 1.2 4.9 1.1 5.6 1.5L18.2 8.7Z" fill="#FFD400"/>
                <path d="M18.2 16.3L5.6 23.5C4.9 23.9 4.1 23.8 3.6 23.3L14.4 12.5L18.2 16.3Z" fill="#FF3333"/>
                <path d="M22 12.5C22 13.1 21.6 13.7 21 14.1L18.2 15.7L14.4 11.9L18.2 8.1L21 9.7C21.6 10.1 22 10.7 22 11.3V12.5Z" fill="#00A0FF"/>
              </svg>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1E40AF' }}>
                Android Version
              </span>
            </div>

            <h3 style={{
              fontSize: '1.35rem',
              fontWeight: 900,
              color: '#0f172a',
              marginBottom: '0.35rem',
              fontFamily: 'var(--font-heading)'
            }}>
              Google Play Store
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Compatible with Samsung, Google Pixel, Xiaomi & all Android 8.0+
            </p>

            {/* Scannable High-Res QR Code Frame */}
            <div style={{
              backgroundColor: '#ffffff',
              padding: '12px',
              borderRadius: '18px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), inset 0 0 0 1px #e2e8f0',
              marginBottom: '1.25rem',
              display: 'inline-block'
            }}>
              <img 
                src="/images/qr_google_play.svg" 
                alt="Scan to download DryClean Plus on Google Play Store"
                style={{
                  width: '180px',
                  height: '180px',
                  display: 'block'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#059669',
              marginBottom: '1.25rem'
            }}>
              <QrCode size={14} />
              <span>Scan with your Android Camera</span>
            </div>

            {/* Official Google Play Badge Button (Clickable) */}
            <a
              href={googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '100%',
                backgroundColor: '#000000',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '0.75rem 1.25rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s ease'
              }}
              className="store-btn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3.6 1.7L14.4 12.5L3.6 23.3C3.2 22.9 3 22.3 3 21.6V3.4C3 2.7 3.2 2.1 3.6 1.7Z" fill="#00C1A6"/>
                <path d="M18.2 8.7L14.4 12.5L3.6 1.7C4.1 1.2 4.9 1.1 5.6 1.5L18.2 8.7Z" fill="#FFD400"/>
                <path d="M18.2 16.3L5.6 23.5C4.9 23.9 4.1 23.8 3.6 23.3L14.4 12.5L18.2 16.3Z" fill="#FF3333"/>
                <path d="M22 12.5C22 13.1 21.6 13.7 21 14.1L18.2 15.7L14.4 11.9L18.2 8.1L21 9.7C21.6 10.1 22 10.7 22 11.3V12.5Z" fill="#00A0FF"/>
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <div style={{ fontSize: '0.66rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#94a3b8' }}>GET IT ON</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>Google Play</div>
              </div>
            </a>
          </div>

          {/* ─── 2. APPLE APP STORE CARD (IOS) ───────────────────────────────── */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: '24px',
            padding: '2rem 1.75rem',
            color: '#0f172a',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)',
            border: '2px solid rgba(255, 255, 255, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'transform 0.25s ease'
          }} className="qr-card">
            
            {/* Top Store Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#F8FAFC',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              border: '1px solid #E2E8F0',
              marginBottom: '1.25rem'
            }}>
              {/* Apple SVG Logo */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#0f172a">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.73 1.4-.59.68-1.11 1.78-.97 2.84 1.04.08 2.1-.52 2.74-1.3z"/>
              </svg>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#334155' }}>
                iPhone & iPad (iOS)
              </span>
            </div>

            <h3 style={{
              fontSize: '1.35rem',
              fontWeight: 900,
              color: '#0f172a',
              marginBottom: '0.35rem',
              fontFamily: 'var(--font-heading)'
            }}>
              Apple App Store
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Compatible with iPhone 11, 12, 13, 14, 15, 16 & iOS 14.0+
            </p>

            {/* Scannable High-Res QR Code Frame */}
            <div style={{
              backgroundColor: '#ffffff',
              padding: '12px',
              borderRadius: '18px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), inset 0 0 0 1px #e2e8f0',
              marginBottom: '1.25rem',
              display: 'inline-block'
            }}>
              <img 
                src="/images/qr_app_store.svg" 
                alt="Scan to download DryClean Plus on Apple App Store"
                style={{
                  width: '180px',
                  height: '180px',
                  display: 'block'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#2563EB',
              marginBottom: '1.25rem'
            }}>
              <QrCode size={14} />
              <span>Scan with your iPhone Camera</span>
            </div>

            {/* Official Apple App Store Badge Button (Clickable) */}
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '100%',
                backgroundColor: '#000000',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '0.75rem 1.25rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s ease'
              }}
              className="store-btn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.73 1.4-.59.68-1.11 1.78-.97 2.84 1.04.08 2.1-.52 2.74-1.3z"/>
              </svg>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <div style={{ fontSize: '0.66rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#94a3b8' }}>Download on the</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>App Store</div>
              </div>
            </a>
          </div>

        </div>

        {/* Web Booking Fallback Option */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ fontSize: '0.92rem', color: '#CBD5E1', marginBottom: '0.75rem' }}>
            Prefer to order without downloading?
          </p>
          <button
            onClick={() => openBookingWizard()}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              color: '#ffffff',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              padding: '0.75rem 1.75rem',
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <span>Book Directly on Web Portal</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>

      <style>{`
        .qr-card:hover {
          transform: translateY(-4px);
        }
        .store-btn:hover {
          background-color: #1e293b !important;
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .app-qr-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .qr-card {
            padding: 1.6rem 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
}
