import React, { useState } from 'react';
import { 
  MapPin, 
  Check, 
  Truck, 
  Leaf
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function HeroSection() {
  const { openBookingWizard, showToast } = useCart();
  const [postcode, setPostcode] = useState('');
  const [coverageResult, setCoverageResult] = useState(null);

  const handleCheckPostcode = (e) => {
    e.preventDefault();
    if (!postcode.trim()) {
      showToast("Please enter your postcode (e.g. EC1, SW1, M1)", "info");
      return;
    }

    setCoverageResult({
      available: true,
      message: `24h Express Collection is available in ${postcode.toUpperCase()}!`,
      turnaround: "Next Pickup Window: Today within 2 hours"
    });
  };

  return (
    <section style={{
      position: 'relative',
      backgroundColor: '#ffffff',
      paddingTop: '2.5rem',
      paddingBottom: '3.5rem',
      overflow: 'hidden'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.02fr 0.98fr',
          gap: '2.5rem',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Left Column: Headline, Copy, 3 Checkmarks, Search Input */}
          <div style={{ paddingRight: '0.5rem' }}>
            
            {/* Pill Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#ecfdf5',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid #bbf7d0',
              marginBottom: '1.25rem'
            }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#065f46' }}>
                #1 Rated On-Demand Laundry Service
              </span>
            </div>

            {/* Main Headline */}
            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: 800,
              lineHeight: 1.12,
              color: '#0f172a',
              marginBottom: '1.25rem',
              letterSpacing: '-0.035em'
            }} className="hero-title">
              Effortless Laundry &<br />
              Dry Cleaning, <span style={{ color: '#1C61E4' }}>Delivered</span><br />
              <span style={{ color: '#1C61E4' }}>in 24 Hours.</span>
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: '1.02rem',
              color: '#475569',
              lineHeight: 1.6,
              marginBottom: '1.75rem',
              maxWidth: '520px'
            }}>
              We collect from your doorstep, clean with 100% perc-free organic solvents, steam press, and deliver back in 1-hour custom time slots.
            </p>

            {/* 3 Green Checkmarks Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
              marginBottom: '2rem'
            }}>
              {[
                "Free Pickup & Delivery",
                "100% Perc-Free",
                "24/7 Customer Support"
              ].map((text, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#1C61E4',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#1e293b' }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Postcode Search Input Form */}
            <form onSubmit={handleCheckPostcode} style={{ maxWidth: '480px', marginBottom: '0.5rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                padding: '0.35rem 0.35rem 0.35rem 0.85rem',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.04)',
                gap: '0.5rem'
              }}>
                <MapPin size={18} color="#94a3b8" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="Enter your postcode (e.g. NG1, NG7, SW1)..."
                  style={{
                    border: 'none',
                    outline: 'none',
                    width: '100%',
                    fontSize: '0.9rem',
                    color: '#0f172a',
                    backgroundColor: 'transparent'
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                    color: '#ffffff',
                    padding: '0.65rem 1.35rem',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    whiteSpace: 'nowrap',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Check Slot
                </button>
              </div>
            </form>

            {/* Coverage Feedback */}
            {coverageResult && (
              <div style={{
                marginTop: '0.75rem',
                padding: '0.75rem 1rem',
                backgroundColor: '#ecfdf5',
                border: '1px solid #a7f3d0',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                maxWidth: '480px',
                animation: 'fadeIn 0.2s ease'
              }}>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#065f46' }}>{coverageResult.message}</div>
                  <div style={{ fontSize: '0.75rem', color: '#047857' }}>{coverageResult.turnaround}</div>
                </div>
                <button
                  onClick={() => openBookingWizard(null, { place: { postalCode: postcode.trim().toUpperCase() } })}
                  className="btn btn-primary btn-sm"
                  style={{ backgroundColor: '#1C61E4', fontWeight: 700 }}
                >
                  Book Slot
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Hero Visual with Full Proportions on Desktop & Mobile */}
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            minHeight: '540px'
          }} className="hero-right-col">
            
            {/* Soft Organic Curved Mint Backdrop */}
            <div style={{
              position: 'absolute',
              width: '460px',
              height: '460px',
              borderRadius: '46% 54% 60% 40% / 42% 45% 55% 58%',
              backgroundColor: '#ccebe0',
              top: '46%',
              left: '48%',
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
              opacity: 0.95
            }} className="hero-backdrop-shape"></div>

            {/* Botanical Leaf Shadow Accent on the right */}
            <div style={{
              position: 'absolute',
              right: '-10px',
              top: '22%',
              width: '130px',
              height: '190px',
              background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.2) 0%, rgba(255, 255, 255, 0) 70%)',
              zIndex: 1,
              pointerEvents: 'none'
            }}></div>

            {/* Specialist Image Container (Full Height & Left Alignment) */}
            <div style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              maxWidth: '480px',
              height: '530px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              transform: 'translateX(-26px)'
            }} className="hero-visual-wrapper">
              <img
                src="/hero.webp"
                alt="Dryclean Plus laundry specialist with folded clothes"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                  display: 'block',
                  filter: 'drop-shadow(0 12px 24px rgba(7, 59, 27, 0.12))'
                }}
              />

              {/* Card 1: Floating "Driver on way" (Top Left) */}
              <div style={{
                position: 'absolute',
                top: '20%',
                left: '-15px',
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '0.6rem 0.95rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.07)',
                border: '1px solid #eef2f6',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                zIndex: 5
              }} className="hero-floating-card hero-badge-driver">
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: '#EFF6FF',
                  color: '#1C61E4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} className="hero-badge-icon">
                  <Truck size={17} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1C61E4', lineHeight: 1.2 }} className="badge-title">
                    Driver on way
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2, marginTop: '2px' }} className="badge-subtitle">
                    Arriving in 14 mins
                  </div>
                </div>
              </div>

              {/* Card 2: Floating "100% Perc-Free" (Right Side - Placed low to keep shirt logo 100% visible) */}
              <div style={{
                position: 'absolute',
                top: '64%',
                right: '-32px',
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '0.6rem 0.95rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.07)',
                border: '1px solid #eef2f6',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                zIndex: 5
              }} className="hero-floating-card hero-badge-perc">
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: '#1C61E4',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} className="hero-badge-icon">
                  <Leaf size={16} />
                </div>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }} className="badge-title">
                    100% Perc-Free
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500, lineHeight: 1.2, marginTop: '2px' }} className="badge-subtitle">
                    Hospital-safe clean
                  </div>
                </div>
              </div>

              {/* Card 3: Floating "Next Available Pickup" Capsule (Bottom) */}
              <div style={{
                position: 'absolute',
                bottom: '10px',
                right: '-24px',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '0.75rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                boxShadow: '0 14px 35px rgba(0, 0, 0, 0.12)',
                border: '1px solid #eef2f6',
                zIndex: 5,
                minWidth: '350px'
              }} className="hero-floating-bottom-card">
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748b', lineHeight: 1.2 }}>
                    Next Available Pickup
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2, marginTop: '2px' }}>
                    Today, 11:00 AM – 12:00 PM
                  </div>
                </div>
                <button
                  onClick={() => openBookingWizard()}
                  className="btn btn-primary btn-sm"
                  style={{
                    backgroundColor: '#1C61E4',
                    fontWeight: 700,
                    padding: '0.5rem 1.15rem',
                    borderRadius: '8px',
                    fontSize: '0.86rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Schedule
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .hero-title {
            font-size: 2.7rem !important;
          }
          .hero-right-col {
            min-height: 520px !important;
            margin-top: 1rem !important;
          }
          /* Full scale visual container matching desktop proportions */
          .hero-visual-wrapper {
            transform: translateX(-16px) !important;
            max-width: 440px !important;
            height: 510px !important;
          }
          .hero-backdrop-shape {
            width: 420px !important;
            height: 420px !important;
            left: 48% !important;
          }
          /* Floating cards styled to leave shirt chest logo 100% visible */
          .hero-floating-card {
            display: flex !important;
            padding: 0.5rem 0.85rem !important;
            gap: 0.55rem !important;
            border-radius: 12px !important;
          }
          .hero-badge-driver {
            top: 12% !important;
            left: 2px !important;
          }
          .hero-badge-perc {
            top: 64% !important;
            right: 2px !important;
          }
          .hero-badge-icon {
            width: 28px !important;
            height: 28px !important;
          }
          .badge-title {
            font-size: 0.78rem !important;
          }
          .badge-subtitle {
            font-size: 0.72rem !important;
          }
          .hero-floating-bottom-card {
            right: 0px !important;
            left: 0px !important;
            bottom: 8px !important;
            min-width: auto !important;
            padding: 0.7rem 1.05rem !important;
          }
        }

        @media (max-width: 540px) {
          .hero-title {
            font-size: 2.1rem !important;
          }
          .hero-right-col {
            min-height: 440px !important;
            margin-top: 1rem !important;
            align-items: flex-end !important;
            overflow: visible !important;
          }
          .hero-visual-wrapper {
            max-width: 320px !important;
            height: 420px !important;
            transform: none !important;
            margin: 0 auto !important;
          }
          .hero-backdrop-shape {
            width: 290px !important;
            height: 350px !important;
            bottom: 0px !important;
            top: auto !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            border-radius: 36px 36px 0 0 !important;
            background-color: #D6E8FF !important;
            opacity: 0.9 !important;
          }
          .hero-badge-driver {
            top: 6% !important;
            left: 0px !important;
          }
          .hero-badge-perc {
            top: 58% !important;
            right: 0px !important;
          }
        }
      `}</style>
    </section>
  );
}
