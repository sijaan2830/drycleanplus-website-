import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ChevronRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { 
  WashFoldIcon, 
  WashIronIcon, 
  DryCleanIcon 
} from './ServiceIcons';

export default function ServicesSection() {
  const { openBookingWizard, navigateTo, openServicePricelist } = useCart();
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section 
      id="services" 
      style={{ 
        backgroundColor: '#ffffff', 
        paddingTop: '2.5rem', 
        paddingBottom: '3.5rem' 
      }}
    >
      <div className="container">
        
        {/* Luxury Royal Blue Container (Matching Mobile App Theme) */}
        <div 
          style={{
            backgroundColor: '#1245B5',
            background: 'linear-gradient(145deg, #1C61E4 0%, #1245B5 60%, #0A2C7A 100%)',
            borderRadius: '26px',
            padding: '3.2rem 3.4rem 2.4rem 3.4rem',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 55px -10px rgba(18, 69, 181, 0.4), 0 8px 20px -4px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(255, 255, 255, 0.14)'
          }}
          className="services-luxury-container"
        >
          {/* Luminous Ambient Glows */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(7, 59, 27, 0) 70%)',
            pointerEvents: 'none'
          }} />

          {/* Top 2-Column Presentation Grid */}
          <div 
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: '1fr 1.1fr',
              gap: '3.5rem',
              alignItems: 'center',
              marginBottom: '2.5rem'
            }}
            className="services-luxury-grid"
          >
            
            {/* Left Column: 2 Minimal Compact Cards (Unified Single Brand Color Scheme) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', maxWidth: '380px' }}>
              
              {/* Card 1: Wash & Fold */}
              <div
                onMouseEnter={() => setHoveredCard('wash-fold')}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openServicePricelist('wash-fold')}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.25rem 1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  boxShadow: hoveredCard === 'wash-fold' 
                    ? '0 12px 28px rgba(0, 0, 0, 0.2), 0 0 0 2px #FDE047' 
                    : '0 4px 16px rgba(0, 0, 0, 0.08)',
                  cursor: 'pointer',
                  transform: hoveredCard === 'wash-fold' ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s ease',
                  position: 'relative'
                }}
                className="services-minimal-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {/* Round Illustration Circle (Mobile App Icon) */}
                  <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    backgroundColor: '#EFF6FF',
                    border: '1.5px solid #BFDBFE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <img src="/icons/Laundry & Ironing.png" alt="Laundry & Ironing" style={{ width: '34px', height: '34px', objectFit: 'contain' }} />
                  </div>

                  <div>
                    <h3 style={{
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      marginBottom: '0.2rem',
                      lineHeight: 1.2,
                      fontFamily: 'var(--font-heading)'
                    }}>
                      Laundry & Ironing
                    </h3>
                    <div style={{
                      fontSize: '0.92rem',
                      color: '#334155',
                      fontWeight: 600
                    }}>
                      from £18.85 / 6kg
                    </div>
                  </div>
                </div>

                {/* Popular Pill Badge */}
                <span style={{
                  backgroundColor: '#FEF3C7',
                  color: '#92400E',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap'
                }}>
                  Popular
                </span>
              </div>

              {/* Card 2: Dry Cleaning */}
              <div
                onMouseEnter={() => setHoveredCard('dry-cleaning')}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openServicePricelist('dry-clean')}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.25rem 1.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  boxShadow: hoveredCard === 'dry-cleaning' 
                    ? '0 12px 28px rgba(0, 0, 0, 0.2), 0 0 0 2px #FDE047' 
                    : '0 4px 16px rgba(0, 0, 0, 0.08)',
                  cursor: 'pointer',
                  transform: hoveredCard === 'dry-cleaning' ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s ease'
                }}
                className="services-minimal-card"
              >
                {/* Round Illustration Circle (Mobile App Icon) */}
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  backgroundColor: '#E0F2FE',
                  border: '1.5px solid #BAE6FD',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <img src="/icons/dry cleaning.png" alt="Dry Cleaning" style={{ width: '34px', height: '34px', objectFit: 'contain' }} />
                </div>

                <div>
                  <h3 style={{
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    marginBottom: '0.2rem',
                    lineHeight: 1.2,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    Dry Cleaning
                  </h3>
                  <div style={{
                    fontSize: '0.92rem',
                    color: '#334155',
                    fontWeight: 600
                  }}>
                    from £2.95 / item
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Headline & Gold Button */}
            <div style={{ color: '#ffffff' }}>
              
              <h2 style={{
                fontSize: 'clamp(28px, 3.2vw, 42px)',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                Artisan Garment Care.<br />
                Doorstep Convenience.
              </h2>

              <p style={{
                fontSize: '1rem',
                lineHeight: 1.6,
                color: '#D6E8FF',
                marginBottom: '1.8rem',
                maxWidth: '470px',
                fontWeight: 400
              }}>
                We pick up, clean with 100% eco-friendly solvents, and deliver your fresh clothes back in 24 hours. Zero chore, transparent pricing, and master care.
              </p>

              {/* Action Button: Sunny Gold (#FDE047) - Opens Services Directory Page */}
              <button
                onClick={() => navigateTo('services-directory')}
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#1245B5',
                  border: 'none',
                  padding: '0.8rem 1.85rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25), 0 2px 6px rgba(255, 255, 255, 0.35)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#EBF3FF';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Check prices</span>
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>

            </div>

          </div>

          {/* Bottom Interactive Category Pill Bar */}
          <div 
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              flexWrap: 'wrap',
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
              paddingTop: '1.6rem'
            }}
            className="services-footer-row"
          >
            {/* 4 Main App Service Pills navigating directly to specific Price List */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                overflowX: 'auto',
                paddingBottom: '4px',
                scrollbarWidth: 'none'
              }}
              className="services-footer-pills-wrap"
            >
              {[
                { key: 'dry-clean', label: 'Dry Clean', icon: '/icons/dry cleaning.png', price: 'from £2.95' },
                { key: 'wash-fold', label: 'Laundry & Ironing', icon: '/icons/Laundry & Ironing.png', price: 'from £1.95' },
                { key: 'duvets-bulky', label: 'Duvets & Bedding', icon: '/icons/Duvets & Bedding.png', price: 'from £11.95' },
                { key: 'household-items', label: 'Household Items', icon: '/icons/Household Items.png', price: 'from £8.95' }
              ].map((pill) => (
                <div
                  key={pill.key}
                  onClick={() => openServicePricelist(pill.key)}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    padding: '0.55rem 1.15rem',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease',
                    flexShrink: 0
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#EFF6FF',
                    border: '1px solid #BFDBFE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    <img src={pill.icon} alt={pill.label} style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                  </div>
                  <span>{pill.label}</span>
                  <span style={{ fontSize: '0.75rem', color: '#1C61E4', fontWeight: 700, backgroundColor: '#EFF6FF', padding: '2px 8px', borderRadius: '10px' }}>
                    {pill.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Link to Dedicated Services Directory Page */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('services-directory');
              }}
              style={{
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.92rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'opacity 0.15s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <span>See all 5 services</span>
              <ArrowRight size={16} />
            </a>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .services-luxury-container {
            padding: 2rem 1.25rem 1.6rem 1.25rem !important;
            border-radius: 20px !important;
          }
          .services-luxury-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            margin-bottom: 2rem !important;
          }
          .services-luxury-grid > div:nth-child(2) {
            order: -1;
          }
          .services-footer-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.15rem !important;
          }
          .services-footer-pills-wrap {
            width: 100% !important;
            max-width: 100% !important;
            -webkit-overflow-scrolling: touch;
          }
        }
      `}</style>
    </section>
  );
}
