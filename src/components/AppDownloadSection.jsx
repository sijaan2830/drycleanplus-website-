import React from 'react';
import { Smartphone, QrCode, Star, ArrowRight, Check, MapPin, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AppDownloadSection() {
  const { openBookingWizard, showToast } = useCart();

  return (
    <section id="app-download" style={{
      backgroundColor: '#1245B5',
      background: 'linear-gradient(145deg, #1C61E4 0%, #1245B5 60%, #0A2C7A 100%)',
      color: '#ffffff',
      padding: '5rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Radial Glow */}
      <div style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(253, 224, 71, 0.12) 0%, rgba(7, 59, 27, 0) 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '3.5rem',
          alignItems: 'center'
        }} className="app-download-grid">
          
          {/* Left Content */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(253, 224, 71, 0.15)',
              color: '#FDE047',
              border: '1px solid rgba(253, 224, 71, 0.35)',
              padding: '0.35rem 0.95rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 800,
              marginBottom: '1rem',
              letterSpacing: '0.03em'
            }}>
              <Smartphone size={14} />
              <span>iOS & Android Apps</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(28px, 3.4vw, 42px)',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.15,
              marginBottom: '1rem',
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading)'
            }}>
              Laundry on Autopilot.<br />Order in 2 Taps.
            </h2>

            <p style={{
              fontSize: '1.02rem',
              color: '#D1FAE5',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '520px'
            }}>
              Download the DryClean Plus app for real-time driver GPS tracking, automated weekly repeats, and instant updates when your clothes are clean.
            </p>

            {/* Checklist */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              marginBottom: '2.5rem'
            }} className="app-bullets-grid">
              {[
                "Live driver tracking on map",
                "1-tap repeat weekly pickup",
                "Digital itemized receipt",
                "Apple Pay & Google Pay"
              ].map((feat, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.92rem', fontWeight: 600, color: '#ffffff' }}>
                  <div style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Check size={13} color="#ffffff" strokeWidth={3} />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => showToast("📱 Mobile App link sent to your device!")}
                style={{
                  backgroundColor: '#FDE047',
                  color: '#073B1B',
                  border: 'none',
                  padding: '0.85rem 1.85rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#fef08a';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#FDE047';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <span>Download App</span>
              </button>

              <button
                onClick={() => openBookingWizard()}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  padding: '0.85rem 1.65rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <span>Book on Web</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Phone Mockup Card */}
          <div style={{
            display: 'flex',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '100%',
              maxWidth: '340px',
              backgroundColor: '#ffffff',
              borderRadius: '32px',
              padding: '1.4rem',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4), 0 0 0 8px rgba(255, 255, 255, 0.08)',
              border: '4px solid #1e293b',
              color: '#0f172a'
            }}>
              {/* Notch */}
              <div style={{
                width: '110px',
                height: '18px',
                backgroundColor: '#0f172a',
                borderRadius: '0 0 12px 12px',
                margin: '-1.4rem auto 1.25rem auto'
              }} />

              {/* Mockup Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 900, fontSize: '0.95rem', color: '#073B1B' }}>DryClean Plus App</span>
                <span style={{ backgroundColor: '#ecfdf5', color: '#059669', fontSize: '0.72rem', fontWeight: 800, padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                  Live GPS
                </span>
              </div>

              {/* Mockup Active Order Card */}
              <div style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#073B1B', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800 }}>
                    SB
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#0f172a' }}>Sam Barkley</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Electric Van Driver • 4.9 ★</div>
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '10px',
                  padding: '0.65rem',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#059669', fontWeight: 700 }}>
                    <MapPin size={14} />
                    <span>Arriving in 8 mins</span>
                  </div>
                  <span style={{ color: '#64748b', fontSize: '0.74rem' }}>Live on Map</span>
                </div>
              </div>

              {/* Repeat Pickup Button */}
              <button
                onClick={() => showToast("⚡ Quick repeat order placed!")}
                style={{
                  width: '100%',
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <span>1-Tap Repeat Order</span>
                <Sparkles size={14} color="#FDE047" />
              </button>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .app-download-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .app-bullets-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
