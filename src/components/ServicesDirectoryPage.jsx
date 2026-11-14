import React, { useState } from 'react';
import { ChevronRight, ArrowLeft, Sparkles, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { 
  WashFoldIcon, 
  WashIronIcon, 
  DryCleanIcon, 
  IronOnlyIcon, 
  DuvetsBulkyIcon, 
  TailoringIcon 
} from './ServiceIcons';

export default function ServicesDirectoryPage() {
  const { openServicePricelist, navigateTo } = useCart();
  const [hoveredCard, setHoveredCard] = useState(null);

  // Official Service Categories with Mobile App PNG Icons
  const services = [
    {
      id: 'dry-clean',
      title: 'Dry Cleaning',
      description: 'Expert dry cleaning for suits, coats, dresses and delicate fabrics.',
      badge: 'PERC-FREE',
      iconImg: '/icons/dry cleaning.png'
    },
    {
      id: 'wash-fold',
      title: 'Laundry & Ironing',
      description: 'For everyday laundry, casuals, shirts, bedsheets and towels.',
      badge: 'POPULAR',
      iconImg: '/icons/Laundry & Ironing.png'
    },
    {
      id: 'duvets-bulky',
      title: 'Duvets & Bedding',
      description: 'Specialized deep thermal sanitization for duvets, pillows, and bedding.',
      badge: '3-DAY SERVICE',
      iconImg: '/icons/Duvets & Bedding.png'
    },
    {
      id: 'household',
      title: 'Household Items',
      description: 'Professional care for curtains, tablecloths, rugs, and home textiles.',
      badge: null,
      iconImg: '/icons/Household Items.png'
    },
    {
      id: 'wash-iron',
      title: 'Wash & Iron',
      description: 'Hand-pressed crisp finish for business shirts and formal trousers.',
      badge: null,
      iconImg: '/icons/Laundry & Ironing.png'
    },
    {
      id: 'tailoring',
      title: 'Tailoring & Alterations',
      description: 'Precision hemming, zipper replacement, and garment adjustments.',
      badge: null,
      icon: <TailoringIcon size={32} />
    }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', paddingBottom: '6rem' }}>
      
      <div className="container" style={{ maxWidth: '920px', paddingTop: '2.5rem' }}>
        
        {/* Top Back Navigation Link */}
        <div style={{ marginBottom: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => navigateTo('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'none',
              border: 'none',
              color: '#1C61E4',
              fontSize: '0.94rem',
              fontWeight: 800,
              cursor: 'pointer',
              padding: 0
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <span style={{ fontSize: '0.86rem', color: '#64748b', fontWeight: 600 }}>
            Select a service to view full price list
          </span>
        </div>

        {/* Prepaid Packs Promo Card */}
        <div 
          onClick={() => navigateTo('prepaid-packs')}
          style={{
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #0A2569 0%, #1245B5 100%)',
            borderRadius: '16px',
            padding: '1.25rem 1.65rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            cursor: 'pointer',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 8px 24px rgba(10, 37, 105, 0.18)',
            transition: 'all 0.2s ease',
            color: '#ffffff'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(10, 37, 105, 0.28)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(10, 37, 105, 0.18)';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 210, 94, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255, 210, 94, 0.35)',
              flexShrink: 0
            }}>
              <Sparkles size={22} color="#FFD25E" />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff' }}>
                  Prepaid Packs & Bundles
                </span>
                <span style={{
                  backgroundColor: '#FFD25E',
                  color: '#071A45',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  padding: '0.15rem 0.5rem',
                  borderRadius: '9999px',
                  letterSpacing: '0.02em'
                }}>
                  SAVE UP TO 26%
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.35 }}>
                Pay once and save on regular laundry bags, shirts, trousers, suits & duvets.
              </p>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            padding: '0.45rem 0.95rem',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 800,
            whiteSpace: 'nowrap'
          }}>
            <span>Explore packs</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Clean Vertical List Cards with Unified Brand Icons & Royal Blue Hover Border */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
          {services.map(service => {
            const isHovered = hoveredCard === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openServicePricelist(service.id)}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.3rem 1.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  cursor: 'pointer',
                  border: isHovered 
                    ? '1.5px solid #1C61E4' // Royal Blue Border on Hover
                    : '1.5px solid #e2e8f0', // Neutral faint border
                  boxShadow: isHovered
                    ? '0 10px 25px -4px rgba(28, 97, 228, 0.15), 0 2px 6px -1px rgba(0, 0, 0, 0.04)'
                    : '0 2px 8px rgba(0, 0, 0, 0.02)',
                  transform: isHovered ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
                className="service-list-card"
              >
                {/* Left Area: Round Unified Icon Circle + Title + Description */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.35rem', flex: 1 }}>
                  
                  {/* Round Illustration Circle (Mobile App Soft Sky/Blue) */}
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    backgroundColor: '#EFF6FF',
                    border: '1.5px solid #BFDBFE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    overflow: 'hidden'
                  }}>
                    {service.iconImg ? (
                      <img src={service.iconImg} alt={service.title} style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                    ) : (
                      service.icon
                    )}
                  </div>

                  {/* Service Text Details */}
                  <div>
                    <h3 style={{
                      fontSize: '1.1rem',
                      fontWeight: 800,
                      color: '#0f172a',
                      marginBottom: '0.2rem',
                      fontFamily: 'var(--font-heading)',
                      lineHeight: 1.2
                    }}>
                      {service.title}
                    </h3>
                    
                    <p style={{
                      fontSize: '0.88rem',
                      color: '#64748b',
                      lineHeight: 1.4,
                      margin: 0
                    }}>
                      {service.description}
                    </p>

                    {service.badge && (
                      <div style={{
                        marginTop: '0.35rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#065f46',
                        backgroundColor: '#ecfdf5',
                        padding: '0.15rem 0.55rem',
                        borderRadius: '4px',
                        border: '1px solid #a7f3d0'
                      }}>
                        <span>⏱️</span>
                        <span>{service.badge}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Area: "View full price list" + Arrow Indicator */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: isHovered ? '#073B1B' : '#94a3b8',
                  transition: 'color 0.2s ease',
                  flexShrink: 0
                }}>
                  <span className="view-pricelist-text" style={{ color: isHovered ? '#073B1B' : '#64748b' }}>
                    View full price list
                  </span>
                  <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    backgroundColor: isHovered ? '#ecfdf5' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isHovered ? '#073B1B' : '#94a3b8',
                    transition: 'all 0.2s ease'
                  }}>
                    <ChevronRight size={18} strokeWidth={2.5} />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .view-pricelist-text {
            display: none !important;
          }
          .service-list-card {
            padding: 1.1rem 1.15rem !important;
          }
        }
      `}</style>
    </div>
  );
}
