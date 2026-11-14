import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Award,
  Clock,
  Shirt,
  Check,
  Heart
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function PerfectForSection() {
  const { openBookingWizard } = useCart();
  const [activePersona, setActivePersona] = useState('families');

  const personas = [
    {
      id: 'families',
      label: 'Families',
      icon: Users,
      badge: 'Chore-Free Home',
      headline: 'End the Weekend Laundry Cycle.',
      tagline: 'Spend time making memories, not folding mountains of clothes.',
      stat: '4.5 hrs',
      statLabel: 'saved every weekend',
      highlights: [
        'Massive 6kg & 12kg family hampers sorted by color',
        'Washed at 30°C with hypoallergenic baby-safe detergents',
        'Returned fresh, tumble-dried & precision folded',
        'Free doorstep collection & delivery to your porch'
      ],
      ctaText: 'Book Family Wash'
    },
    {
      id: 'professionals',
      label: 'Professionals',
      icon: Briefcase,
      badge: 'Executive Garment Care',
      headline: 'Crisp, Razor-Sharp Workwear.',
      tagline: 'Look impeccably polished for every presentation & client meeting.',
      stat: '85,000+',
      statLabel: 'business shirts perfected monthly',
      highlights: [
        'Dress shirts hand-pressed & delivered on wooden hangers',
        '100% Perc-free organic WetCare® for delicate wool suits',
        'Rapid 24-hour express return before Monday morning',
        '1-hour evening & morning collection slots'
      ],
      ctaText: 'Book Workwear Care'
    },
    {
      id: 'businesses',
      label: 'Airbnbs & Businesses',
      icon: Building2,
      badge: 'Hospitality & Commercial',
      headline: 'Guest Linen Turnover On Autopilot.',
      tagline: 'Reliable laundry operations for Airbnb hosts, boutique hotels & spas.',
      stat: '450+',
      statLabel: 'commercial partners',
      highlights: [
        'Next-day crisp bedsheets & plush towel turnovers',
        'Dedicated commercial account manager & SLAs',
        'Sanitized gym, clinic & corporate uniform care',
        'Consolidated monthly VAT digital invoicing'
      ],
      ctaText: 'Get Business Rates'
    },
    {
      id: 'you',
      label: 'Everyday Lifestyle',
      icon: Sparkles,
      badge: 'Effortless Living',
      headline: 'Laundry on Demand in 2 Taps.',
      tagline: 'No noisy washing machines, no bulky drying racks in your flat.',
      stat: '24h',
      statLabel: 'doorstep delivery turnaround',
      highlights: [
        'Schedule pickup in 45 seconds from phone or web',
        'Master care for knitwear, down jackets & sneakers',
        'Live electric van GPS tracking with instant SMS',
        'Transparent per-item pricing with zero hidden fees'
      ],
      ctaText: 'Schedule Collection'
    }
  ];

  const current = personas.find(p => p.id === activePersona) || personas[0];
  const CurrentIcon = current.icon;

  const trustPillars = [
    {
      icon: ShieldCheck,
      title: 'Secure & Barcoded Handling',
      description: 'Every garment is scanned into our digital tracking system from the moment our electric van collects it.'
    },
    {
      icon: Award,
      title: 'A Decade of Fabric Mastery',
      description: 'Over 10 years of artisan care and 250,000+ happy clients trusting us with their most delicate garments.'
    },
    {
      icon: Sparkles,
      title: '100% Organic WetCare®',
      description: 'Certified non-toxic, perc-free water-based solvents that preserve fiber elasticity, color vibrancy, and soft feel.'
    }
  ];

  return (
    <section id="perfect-for" style={{ backgroundColor: '#ffffff', padding: '3.5rem 0', position: 'relative' }}>
      <div className="container">
        
        {/* Figma Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 1.85rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#ecfdf5',
            color: '#065f46',
            border: '1px solid #a7f3d0',
            padding: '0.3rem 0.9rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 800,
            marginBottom: '0.65rem',
            letterSpacing: '0.02em'
          }}>
            <Sparkles size={13} color="#059669" />
            <span>TAILORED FOR YOUR LIFESTYLE</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(26px, 3.2vw, 38px)',
            fontWeight: 900,
            color: '#0f172a',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '0.65rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Focus on what you love.<br />
            <span style={{ color: '#073B1B' }}>Leave the laundry to us.</span>
          </h2>

          <p style={{
            fontSize: '0.96rem',
            color: '#64748b',
            lineHeight: 1.5,
            margin: 0
          }}>
            Whether you’re managing a busy household, prepping for crucial presentations, or hosting guests — we handle the dirty work so you live chore-free.
          </p>
        </div>

        {/* 4 Interactive Persona Selector Chips (Figma Dock Style) */}
        <div 
          className="perfect-chips-wrap"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
            marginBottom: '1.65rem'
          }}
        >
          {personas.map(p => {
            const PIcon = p.icon;
            const isSelected = activePersona === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePersona(p.id)}
                className="perfect-chip-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.75rem 1.4rem',
                  borderRadius: '16px',
                  border: isSelected ? '2px solid #073B1B' : '1.5px solid #e2e8f0',
                  backgroundColor: isSelected ? '#073B1B' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#334155',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: isSelected 
                    ? '0 10px 25px -5px rgba(7, 59, 27, 0.25)' 
                    : '0 2px 8px rgba(0, 0, 0, 0.02)',
                  transform: isSelected ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: isSelected ? 'rgba(253, 224, 71, 0.2)' : '#ecfdf5',
                  color: isSelected ? '#FDE047' : '#073B1B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <PIcon size={14} />
                </div>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Figma Hero Showcase Card (Dual-Tone Bento Architecture) */}
        <div style={{
          backgroundColor: '#073B1B',
          background: 'linear-gradient(135deg, #073B1B 0%, #052a14 55%, #031c0e 100%)',
          borderRadius: '24px',
          padding: 'clamp(1.5rem, 3.5vw, 2.5rem) clamp(1.25rem, 3vw, 2.5rem)',
          color: '#ffffff',
          boxShadow: '0 25px 60px -15px rgba(7, 59, 27, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.1) inset',
          marginBottom: '1.25rem',
          position: 'relative',
          overflow: 'hidden'
        }} className="perfect-hero-card">
          
          {/* Subtle Ambient Radial Glow */}
          <div style={{
            position: 'absolute',
            top: '-80px',
            right: '-80px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(253, 224, 71, 0.12) 0%, rgba(7, 59, 27, 0) 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.25fr 0.75fr',
            gap: '2.5rem',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2
          }} className="perfect-showcase-grid">
            
            {/* Left Content Column */}
            <div className="perfect-main-content">
              
              {/* Header Badges Row (Includes Integrated Stat on Mobile) */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                flexWrap: 'wrap',
                marginBottom: '1rem'
              }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  backgroundColor: 'rgba(253, 224, 71, 0.16)',
                  color: '#FDE047',
                  border: '1px solid rgba(253, 224, 71, 0.38)',
                  padding: '0.28rem 0.85rem',
                  borderRadius: '9999px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  <CurrentIcon size={14} />
                  <span>{current.badge}</span>
                </div>

                {/* Mobile-Only Integrated Stat Pill */}
                <div className="perfect-mobile-stat-pill" style={{
                  display: 'none',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  padding: '0.28rem 0.8rem',
                  borderRadius: '9999px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  <span style={{ color: '#FDE047', fontWeight: 900 }}>{current.stat}</span>
                  <span style={{ color: '#E2E8F0', fontWeight: 600 }}>{current.statLabel}</span>
                </div>
              </div>

              {/* Main Headline */}
              <h3 style={{
                fontSize: 'clamp(22px, 3vw, 38px)',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.16,
                letterSpacing: '-0.025em',
                marginBottom: '0.75rem',
                fontFamily: "'Outfit', sans-serif"
              }} className="perfect-headline">
                {current.headline}
              </h3>

              {/* Subtitle Tagline */}
              <p style={{
                fontSize: 'clamp(0.92rem, 1.6vw, 1.05rem)',
                color: '#A7F3D0',
                lineHeight: 1.6,
                marginBottom: '1.75rem',
                maxWidth: '520px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 500,
                letterSpacing: '0.01em'
              }} className="perfect-tagline">
                {current.tagline}
              </p>

              {/* 4 Feature Checklist Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.9rem 1.25rem',
                marginBottom: '2rem'
              }} className="perfect-perks-grid">
                {current.highlights.map((item, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: '0.65rem', 
                      fontSize: '0.88rem', 
                      color: '#f8fafc', 
                      fontWeight: 600, 
                      lineHeight: 1.45,
                      fontFamily: "'Plus Jakarta Sans', sans-serif" 
                    }}
                  >
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(52, 211, 153, 0.22)',
                      border: '1.5px solid #34d399',
                      color: '#34d399',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <Check size={11} strokeWidth={3.5} />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }} className="perfect-cta-row">
                <button
                  onClick={() => openBookingWizard()}
                  style={{
                    backgroundColor: '#FDE047',
                    color: '#073B1B',
                    border: 'none',
                    padding: '0.85rem 1.85rem',
                    borderRadius: '12px',
                    fontWeight: 900,
                    fontSize: '0.96rem',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                    transition: 'all 0.18s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#fef08a';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = '#FDE047';
                    e.currentTarget.style.transform = 'none';
                  }}
                  className="perfect-cta-btn"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight size={16} />
                </button>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.45rem', 
                  fontSize: '0.84rem', 
                  color: '#A7F3D0', 
                  fontWeight: 700,
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  <Clock size={15} />
                  <span>24h Express Doorstep Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Metric Card Column (Figma Glass Bento Card, Hidden on Small Mobile) */}
            <div 
              className="perfect-glass-metric-card"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(12px)',
                borderRadius: '22px',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                padding: '2.25rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(253, 224, 71, 0.15)',
                  border: '1px solid rgba(253, 224, 71, 0.35)',
                  color: '#FDE047',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <CurrentIcon size={26} />
                </div>

                <div style={{
                  fontSize: '3rem',
                  fontWeight: 900,
                  fontFamily: "'Outfit', sans-serif",
                  color: '#FDE047',
                  lineHeight: 1,
                  marginBottom: '0.4rem',
                  letterSpacing: '-0.025em'
                }}>
                  {current.stat}
                </div>

                <div style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  marginBottom: '1.15rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  textTransform: 'capitalize'
                }}>
                  {current.statLabel}
                </div>

                <p style={{
                  fontSize: '0.88rem',
                  color: '#D1FAE5',
                  lineHeight: 1.6,
                  margin: 0,
                  marginBottom: '1.75rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 400
                }}>
                  Experience museum-grade WetCare® technology that removes stubborn stains while protecting sensitive fabric fibers.
                </p>
              </div>

              <div style={{
                backgroundColor: 'rgba(0, 0, 0, 0.25)',
                borderRadius: '12px',
                padding: '0.85rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                <span style={{ color: '#94a3b8', fontWeight: 600 }}>Pickup Schedule:</span>
                <span style={{ color: '#ffffff', fontWeight: 800 }}>Daily 1-Hour Slots</span>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Compact Square-Shaped Trust & Quality Pillars */}
        <div 
          className="perfect-trust-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem'
          }}
        >
          {trustPillars.map((pillar, idx) => {
            const PIcon = pillar.icon;
            return (
              <div
                key={idx}
                className="perfect-trust-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  padding: '1.15rem 1.25rem',
                  border: '1.5px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  transition: 'border-color 0.18s ease, box-shadow 0.18s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#073B1B';
                  e.currentTarget.style.boxShadow = '0 6px 18px rgba(7, 59, 27, 0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.02)';
                }}
              >
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9px',
                  backgroundColor: '#ecfdf5',
                  color: '#073B1B',
                  border: '1px solid #d1fae5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.65rem',
                  flexShrink: 0
                }}>
                  <PIcon size={16} />
                </div>

                <h4 style={{
                  fontSize: '0.94rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: '0.25rem',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1.25
                }}>
                  {pillar.title}
                </h4>

                <p style={{
                  fontSize: '0.78rem',
                  color: '#64748b',
                  lineHeight: 1.4,
                  margin: 0
                }}>
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 980px) {
          .perfect-hero-card {
            padding: 1.75rem 1.35rem !important;
            border-radius: 20px !important;
          }
          .perfect-showcase-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .perfect-trust-grid {
            grid-template-columns: 1fr !important;
            gap: 0.85rem !important;
          }
        }

        @media (max-width: 768px) {
          .perfect-glass-metric-card {
            display: none !important;
          }
          .perfect-mobile-stat-pill {
            display: inline-flex !important;
          }
          .perfect-trust-grid {
            display: flex !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.4rem !important;
            gap: 0.65rem !important;
            scrollbar-width: none !important;
          }
          .perfect-trust-grid::-webkit-scrollbar {
            display: none !important;
          }
          .perfect-trust-card {
            flex: 0 0 230px !important;
            min-width: 230px !important;
            scroll-snap-align: start;
            padding: 0.85rem 0.95rem !important;
          }
        }

        @media (max-width: 640px) {
          #perfect-for {
            padding: 2.25rem 0 !important;
          }
          .perfect-chips-wrap {
            display: flex !important;
            overflow-x: auto !important;
            justify-content: flex-start !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.4rem !important;
            scrollbar-width: none !important;
            gap: 0.45rem !important;
            margin-bottom: 1rem !important;
          }
          .perfect-chips-wrap::-webkit-scrollbar {
            display: none !important;
          }
          .perfect-chip-btn {
            flex-shrink: 0 !important;
            scroll-snap-align: start;
            padding: 0.55rem 0.95rem !important;
            font-size: 0.82rem !important;
          }
          .perfect-perks-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 0.45rem !important;
          }
          .perfect-cta-btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .perfect-cta-row {
            flex-direction: column !important;
            align-items: center !important;
            gap: 0.65rem !important;
          }
        }
      `}</style>
    </section>
  );
}
