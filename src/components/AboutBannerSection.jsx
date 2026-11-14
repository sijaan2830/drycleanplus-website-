import React from 'react';
import { 
  Zap, 
  Droplets, 
  Check, 
  ArrowRight, 
  Sparkles,
  Leaf
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AboutBannerSection() {
  const { navigateTo, openBookingWizard } = useCart();

  return (
    <section 
      id="about-brand-section"
      style={{
        backgroundColor: '#f8fafc',
        padding: '4.5rem 1.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div 
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          position: 'relative',
          borderRadius: '32px',
          background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 55%, #0A2C7A 100%)',
          padding: 'clamp(2.5rem, 5vw, 4.5rem) clamp(1.5rem, 4vw, 3.5rem)',
          boxShadow: '0 25px 60px -15px rgba(10, 44, 122, 0.45), 0 0 0 1px rgba(125, 220, 255, 0.25)',
          overflow: 'hidden',
          color: '#ffffff'
        }}
      >
        {/* Ambient background organic light diffusions */}
        <div 
          style={{
            position: 'absolute',
            top: '-25%',
            right: '-10%',
            width: '550px',
            height: '550px',
            background: 'radial-gradient(circle, rgba(74, 222, 128, 0.22) 0%, rgba(3, 43, 31, 0) 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}
        />
        <div 
          style={{
            position: 'absolute',
            bottom: '-20%',
            left: '-10%',
            width: '450px',
            height: '450px',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, rgba(3, 43, 31, 0) 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }}
        />

        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
        
        {/* LEFT: Organic DC-Shape Masked Image */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative'
        }}>
          {/* Subtle Outer Glowing Organic Shape Ring */}
          <div className="about-van-glow-ring" style={{
            position: 'absolute',
            width: '104%',
            height: '104%',
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            background: 'rgba(255, 255, 255, 0.15)',
            filter: 'blur(12px)',
            transform: 'rotate(-2deg)',
            zIndex: 1
          }} />

          {/* Primary DC Organic Mask Container */}
          <div className="about-van-mask" style={{
            position: 'relative',
            width: '100%',
            maxWidth: '490px',
            aspectRatio: '1.15 / 1',
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            overflow: 'hidden',
            boxShadow: '0 24px 50px -12px rgba(4, 47, 36, 0.45), 0 0 0 4px rgba(255, 255, 255, 0.25)',
            zIndex: 2,
            transition: 'transform 0.4s ease',
            backgroundColor: '#064e3b'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {/* Real High-Resolution Electric Delivery Van & Driver Photo */}
            <img 
              src="/images/about-eco-van.webp" 
              alt="DryClean Plus 100% Electric Zero-Emission Delivery Fleet and Sustainable Garment Care"
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 40%',
                display: 'block'
              }}
            />

            {/* Floating Mini Badge Inside the Mask */}
            <div className="about-van-floating-badge" style={{
              position: 'absolute',
              bottom: '1.25rem',
              left: '1.5rem',
              backgroundColor: 'rgba(6, 78, 59, 0.92)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(74, 222, 128, 0.4)',
              padding: '0.45rem 0.9rem',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)'
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#4ade80',
                display: 'inline-block',
                boxShadow: '0 0 8px #4ade80'
              }} />
              <span style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.02em',
                textTransform: 'uppercase'
              }}>
                100% Electric Fleet
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Content & Value Propositions */}
        <div>
          {/* Tag Pill */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            padding: '0.35rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            marginBottom: '1.25rem'
          }}>
            <Leaf size={14} color="#86efac" />
            <span>Sustainable Doorstep Revolution</span>
          </div>

          {/* Heading */}
          <h2 style={{
            fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            margin: '0 0 1.75rem 0',
            fontFamily: 'var(--font-heading)'
          }}>
            Reinventing the future of laundry & garment care.
          </h2>

          {/* 3 Core Value Pillars */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.15rem',
            marginBottom: '2.25rem'
          }}>
            
            {/* Pillar 1: Zero-Emission */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.9rem'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                <Zap size={18} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  margin: '0 0 0.15rem 0',
                  lineHeight: 1.3
                }}>
                  Zero-emission electric delivery vehicles
                </h3>
                <p style={{
                  fontSize: '0.88rem',
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: 0,
                  lineHeight: 1.45
                }}>
                  Quiet, eco-smart doorstep pickup and 24h return across all urban routes.
                </p>
              </div>
            </div>

            {/* Pillar 2: Water & Perc-Free Organic */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.9rem'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                <Droplets size={18} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  margin: '0 0 0.15rem 0',
                  lineHeight: 1.3
                }}>
                  Closed-loop water conservation & WetCare®
                </h3>
                <p style={{
                  fontSize: '0.88rem',
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: 0,
                  lineHeight: 1.45
                }}>
                  Saves 65% more water with 100% organic, toxic Perc-free gentle solvent technology.
                </p>
              </div>
            </div>

            {/* Pillar 3: Master Artisans (Brand Organic Logo Shape with Checkmark) */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.9rem'
            }}>
              {/* Signature DC Organic Logo Shape with clean Checkmark */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                <Check size={17} color="#ffffff" strokeWidth={3} />
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  margin: '0 0 0.15rem 0',
                  lineHeight: 1.3
                }}>
                  Certified master dry cleaners & digital tracking
                </h3>
                <p style={{
                  fontSize: '0.88rem',
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: 0,
                  lineHeight: 1.45
                }}>
                  Barcoded item protection with museum-grade fabric longevity protocols.
                </p>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              onClick={() => navigateTo('about')}
              style={{
                backgroundColor: '#ffffff',
                color: '#047857',
                border: 'none',
                padding: '0.85rem 1.85rem',
                borderRadius: '9999px',
                fontSize: '0.98rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 0, 0, 0.22)';
                e.currentTarget.style.backgroundColor = '#f8fafc';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.backgroundColor = '#ffffff';
              }}
            >
              <span>About us</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={openBookingWizard}
              style={{
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.45)',
                padding: '0.82rem 1.65rem',
                borderRadius: '9999px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = '#ffffff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
              }}
            >
              <Sparkles size={16} />
              <span>Book Collection</span>
            </button>
          </div>

        </div>

      </div>
      </div>

      {/* Responsive Style Overrides */}
      <style>{`
        @media (max-width: 900px) {
          #about-brand-section > div > div {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
            text-align: center;
          }
          .about-van-mask {
            border-radius: 20px !important;
            aspect-ratio: 16 / 10 !important;
            max-width: 100% !important;
            margin: 0 auto !important;
          }
          .about-van-glow-ring {
            border-radius: 24px !important;
            transform: none !important;
            width: 100% !important;
            height: 100% !important;
          }
          .about-van-floating-badge {
            bottom: 0.85rem !important;
            left: 0.85rem !important;
            padding: 0.35rem 0.75rem !important;
            font-size: 0.75rem !important;
          }
          #about-brand-section .pillar-item {
            text-align: left;
          }
          #about-brand-section button {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
