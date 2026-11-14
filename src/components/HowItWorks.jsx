import React, { useState } from 'react';
import { ArrowRight, Truck, ShieldCheck, Bell } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function HowItWorks() {
  const { openBookingWizard, navigateTo } = useCart();
  const [hoveredCard, setHoveredCard] = useState(null);

  const steps = [
    {
      id: '01',
      title: 'Book & bag it',
      description: "Schedule a pickup at your convenience. We'll handle the rest.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      )
    },
    {
      id: '02',
      title: 'Expertly cleaned',
      description: 'Our specialists care for your fabrics with precision and premium products.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.5a2 2 0 0 0 1.97 1.67L7 11v10a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V11l2.17-.14a2 2 0 0 0 1.97-1.67l.58-3.5a2 2 0 0 0-1.34-2.23z"/>
        </svg>
      )
    },
    {
      id: '03',
      title: 'Delivered fresh',
      description: 'Get your clothes back fresh, pressed & ready to wear.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3c0 1.3.8 2.4 2 2.8L2.4 14.6A2 2 0 0 0 4 18h16a2 2 0 0 0 1.6-3.4L13 7.8c.6-.2 1-.8 1-1.8a2 2 0 0 0-2-2z"/>
        </svg>
      )
    }
  ];

  return (
    <section 
      id="how-it-works" 
      style={{ 
        backgroundColor: '#ffffff', 
        paddingTop: '2rem', 
        paddingBottom: '2.5rem' 
      }}
    >
      <div className="container">
        
        {/* Main Golden Yellow Hero Card */}
        <div 
          style={{
            backgroundColor: '#F8C847', // Warm sunny gold background
            borderRadius: '24px',
            padding: '2.4rem 2.8rem 1.6rem 2.8rem',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 8px 30px rgba(248, 200, 71, 0.2)',
            minHeight: '430px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
          className="how-same-to-same-card"
        >
          {/* Background Illustration / Customer Image on Right */}
          <div 
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '54%',
              height: '100%',
              zIndex: 1,
              pointerEvents: 'none'
            }}
            className="how-banner-image-wrap"
          >
            <img 
              src="/how_it_work.webp" 
              alt="DrycleanPlus specialist with dry cleaned suit"
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center right'
              }}
              className="how-banner-img"
            />
            {/* Subtle Gradient overlay for seamless left blending */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, #F8C847 0%, rgba(248, 200, 71, 0.45) 30%, transparent 60%)'
              }}
              className="how-banner-gradient-mask"
            />
          </div>

          {/* Top Content: Headline & Subtitle */}
          <div 
            style={{ 
              position: 'relative', 
              zIndex: 2, 
              maxWidth: '520px',
              marginBottom: '1.8rem' 
            }}
            className="how-banner-header"
          >
            <h2 style={{
              fontSize: 'clamp(28px, 3.4vw, 44px)',
              fontWeight: 900,
              color: '#0f172a',
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              marginBottom: '0.65rem',
              fontFamily: 'var(--font-heading)'
            }} className="how-title-text">
              Fresh looks. Flawless<br />
              care. Delivered.
            </h2>

            <p style={{
              fontSize: '0.98rem',
              fontWeight: 500,
              color: '#1e293b',
              lineHeight: 1.4,
              marginBottom: '1rem',
              maxWidth: '380px'
            }} className="how-subtitle-text">
              Premium dry cleaning & fabric care with zero hassle.
            </p>

            <button
              onClick={() => navigateTo('how-it-works')}
              className="btn btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '0.6rem 1.35rem',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.94rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(28, 97, 228, 0.3)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #3282F8 0%, #1C61E4 100%)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(28, 97, 228, 0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(28, 97, 228, 0.3)';
              }}
            >
              <span>How it works</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* 3 White Floating Step Cards (Grid on Desktop, Sliding Carousel on Mobile) */}
          <div 
            style={{
              position: 'relative',
              zIndex: 3,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              marginBottom: '1.6rem'
            }}
            className="how-three-white-cards"
          >
            {steps.map((step, idx) => (
              <div
                key={step.id}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openBookingWizard()}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '1rem 1.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  boxShadow: hoveredCard === idx 
                    ? '0 10px 24px rgba(0, 0, 0, 0.1)' 
                    : '0 3px 12px rgba(0, 0, 0, 0.04)',
                  transform: hoveredCard === idx ? 'translateY(-2px)' : 'translateY(0)',
                  transition: 'all 0.18s ease',
                  cursor: 'pointer'
                }}
                className="how-step-item-card"
              >
                {/* Mint Green Rounded Icon Box */}
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: '#e6f7ee',
                  border: '1px solid #bbf7d0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} className="how-step-icon-box">
                  {step.icon}
                </div>

                {/* Card Title & Subtitle */}
                <div style={{ minWidth: 0 }}>
                  <h3 style={{
                    fontSize: '0.94rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    lineHeight: 1.2,
                    marginBottom: '0.2rem',
                    fontFamily: 'var(--font-heading)'
                  }} className="how-step-title">
                    {step.title}
                  </h3>
                  <p style={{
                    fontSize: '0.76rem',
                    color: '#475569',
                    lineHeight: 1.35,
                    margin: 0
                  }} className="how-step-desc">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Trust Features Row */}
          <div 
            style={{
              position: 'relative',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '2.2rem',
              flexWrap: 'wrap',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#0f172a'
            }}
            className="how-trust-row"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Truck size={17} color="#0f172a" />
              <span>Free collection and delivery</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={17} color="#047857" />
              <span>24/7 customer support</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={16} color="#0284c7" />
              <span>Live order updates</span>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .how-same-to-same-card {
            padding: 1.6rem 1.25rem 1.25rem 1.25rem !important;
            border-radius: 20px !important;
            min-height: auto !important;
          }
          /* Seamless background integration on mobile (no awkward separate box) */
          .how-banner-image-wrap {
            position: absolute !important;
            right: 0 !important;
            top: 0 !important;
            width: 48% !important;
            height: 180px !important;
            opacity: 0.65 !important;
            border-radius: 0 20px 0 0 !important;
            overflow: hidden !important;
          }
          .how-banner-gradient-mask {
            display: block !important;
            background: linear-gradient(to right, #F8C847 0%, rgba(248, 200, 71, 0.6) 40%, transparent 100%) !important;
          }
          .how-banner-header {
            margin-bottom: 1.4rem !important;
            max-width: 260px !important;
          }
          .how-title-text {
            font-size: 1.65rem !important;
          }
          .how-subtitle-text {
            font-size: 0.85rem !important;
          }
          
          /* 3 Cards Mobile Touch-Sliding Carousel */
          .how-three-white-cards {
            display: flex !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.5rem !important;
            gap: 0.75rem !important;
            margin-bottom: 1.25rem !important;
            scrollbar-width: none !important;
            width: 100% !important;
            max-width: 100% !important;
          }
          .how-three-white-cards::-webkit-scrollbar {
            display: none !important;
          }
          .how-step-item-card {
            flex: 0 0 235px !important;
            min-width: 235px !important;
            max-width: 250px !important;
            scroll-snap-align: start;
            padding: 0.85rem 0.95rem !important;
            border-radius: 14px !important;
          }
          .how-step-icon-box {
            width: 38px !important;
            height: 38px !important;
          }
          .how-step-title {
            font-size: 0.88rem !important;
          }
          .how-step-desc {
            font-size: 0.72rem !important;
          }
          .how-trust-row {
            gap: 0.75rem 1.15rem !important;
            font-size: 0.76rem !important;
          }
        }
      `}</style>
    </section>
  );
}
