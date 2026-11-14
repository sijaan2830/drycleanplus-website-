import React from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Zap, 
  Droplets, 
  Award, 
  Users, 
  Truck, 
  Heart, 
  Clock, 
  CheckCircle2, 
  Building2,
  Recycle,
  Star,
  Check
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DCIcon from './DCIcon';

export default function AboutPage() {
  const { openBookingWizard, navigateTo } = useCart();

  const milestones = [
    {
      year: '2014',
      title: 'The Toxic Perc Awakening',
      description: 'Founded with a singular mission: eliminate cancer-linked Perchloroethylene (Perc) solvent and replace outdated storefront dry cleaning with doorstep organic technology.'
    },
    {
      year: '2017',
      title: 'Miele Certified WetCare® Hub',
      description: 'Built our custom high-volume closed-loop facility utilizing biodegradable European enzyme solvents and precision water-recycling filtration.'
    },
    {
      year: '2021',
      title: '100% Electric EV Van Fleet',
      description: 'Transitioned all urban collection logistics to zero-emission electric delivery vans with live customer GPS driver tracking.'
    },
    {
      year: '2026',
      title: '250,000+ Happy Households',
      description: 'Now delivering 24-hour turnaround to families, executives, luxury Airbnbs, and boutique hotels across the nation with a 4.9/5 TrustScore.'
    }
  ];

  const values = [
    {
      icon: Leaf,
      title: '100% Non-Toxic & Hypoallergenic',
      description: 'Zero harsh petroleum distillates or artificial fragrances. Pure organic WetCare® safe for newborns, allergy sufferers, and ultra-fine cashmere.'
    },
    {
      icon: Zap,
      title: 'Zero-Emission Doorstep Fleet',
      description: 'Our bespoke electric collection vans quietly pick up and return laundry from your doorstep, reducing city congestion and urban carbon footprint.'
    },
    {
      icon: Droplets,
      title: 'Closed-Loop Water Conservation',
      description: 'Advanced micro-filtration saves 65% more water than household washing machines while recycling thermal heat for energy efficiency.'
    },
    {
      icon: ShieldCheck,
      title: 'Digital Barcode Security & Care',
      description: 'Every single garment is individually tagged with a unique digital barcode upon collection, ensuring 100% traceability and zero item loss.'
    }
  ];

  const leadershipStats = [
    { number: '250k+', label: 'Delighted Clients' },
    { number: '10+', label: 'Years of Craft' },
    { number: '1.2M+', label: 'Liters Water Saved' },
    { number: '4.9★', label: 'TrustScore Rating' }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      
      {/* 1. Hero Arc Header */}
      <section style={{
        backgroundColor: '#e6f7ee',
        paddingTop: '3.5rem',
        paddingBottom: '4.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderBottomLeftRadius: '50% 25px',
        borderBottomRightRadius: '50% 25px',
        borderBottom: '1px solid #bbf7d0'
      }}>
        {/* Ambient Overlay */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '750px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(230,247,238,0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '840px' }}>
          
          {/* Breadcrumb Back Button */}
          <div style={{ marginBottom: '1.25rem' }}>
            <button
              onClick={() => navigateTo('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: '1px solid #bbf7d0',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                color: '#073B1B',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#073B1B';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
                e.currentTarget.style.borderColor = '#bbf7d0';
              }}
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </button>
          </div>

          {/* Tag Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#073B1B',
            color: '#4ade80',
            padding: '0.35rem 0.95rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            boxShadow: '0 2px 8px rgba(7, 59, 27, 0.15)'
          }}>
            <Leaf size={14} color="#4ade80" />
            <span>OUR STORY & SUSTAINABLE MISSION</span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)',
            fontWeight: 900,
            color: '#073B1B',
            lineHeight: 1.15,
            letterSpacing: '-0.035em',
            margin: '0 0 1.15rem 0',
            fontFamily: 'var(--font-heading)'
          }}>
            Redefining garment care for a modern, cleaner world.
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.08rem',
            color: '#334155',
            lineHeight: 1.6,
            maxWidth: '680px',
            margin: '0 auto 2.25rem auto'
          }}>
            We believe you shouldn't have to sacrifice fabric longevity or planet health for convenience. DryClean Plus combines silent electric collection with certified organic WetCare® chemistry.
          </p>

          {/* Quick Metrics Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: '0 15px 35px -10px rgba(7, 59, 27, 0.1)',
            border: '1px solid #bbf7d0'
          }} className="about-stats-grid">
            {leadershipStats.map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                  fontWeight: 900,
                  color: '#073B1B',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1,
                  marginBottom: '0.25rem'
                }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Visual Story Bento with Organic Brand Shape */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)',
            gap: '3.5rem',
            alignItems: 'center'
          }} className="about-story-grid">
            
            {/* LEFT: Organic DC Shape Image Frame */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '480px',
                aspectRatio: '1.15 / 1',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                overflow: 'hidden',
                boxShadow: '0 25px 60px -15px rgba(6, 78, 59, 0.35), 0 0 0 6px #e6f7ee',
                backgroundColor: '#064e3b'
              }}>
                <img 
                  src="/images/about-eco-van.webp" 
                  alt="DryClean Plus Electric Logistics & Master Tailors"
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
              </div>

              {/* Floating Quality Badge */}
              <div style={{
                position: 'absolute',
                bottom: '-15px',
                right: '20px',
                backgroundColor: '#073B1B',
                color: '#ffffff',
                padding: '0.85rem 1.25rem',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                border: '1.5px solid #34d399'
              }}>
                <DCIcon size={32} />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 800 }}>Organic WetCare®</div>
                  <div style={{ fontSize: '0.72rem', color: '#a7f3d0' }}>Certified Non-Toxic</div>
                </div>
              </div>
            </div>

            {/* RIGHT: Our Founding Purpose */}
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: '#ecfdf5',
                color: '#065f46',
                border: '1px solid #a7f3d0',
                padding: '0.3rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem',
                fontWeight: 800,
                marginBottom: '0.85rem'
              }}>
                <Sparkles size={13} color="#059669" />
                <span>HOW WE STARTED</span>
              </div>

              <h2 style={{
                fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                letterSpacing: '-0.03em',
                margin: '0 0 1.25rem 0',
                fontFamily: 'var(--font-heading)'
              }}>
                Replacing toxic chemicals with museum-grade precision.
              </h2>

              <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.15rem' }}>
                For decades, the dry cleaning industry relied on Perchloroethylene — a harsh petroleum solvent notorious for chemical smells, stiff fabrics, and environmental runoff.
              </p>

              <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                We founded <strong>DryClean Plus</strong> to build an entirely different standard: utilizing closed-loop biodegradable organic WetCare® solvents that clean deeper than traditional chemicals while leaving your clothes touchably soft and fragrance-free.
              </p>

              {/* 3 Bullet Commitments */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {[
                  '100% Perc-Free, Safe for Children & Sensitive Skin',
                  'Doorstep Pickups within 1-Hour Precision Windows',
                  'Digital Item Tracking with High-Definition Fabric Inspection'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      backgroundColor: '#ecfdf5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1e293b' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={openBookingWizard}
                style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.85rem 1.85rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(7, 59, 27, 0.2)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#052a14';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#073B1B';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <span>Book Your First Collection</span>
                <ArrowRight size={17} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 3. The 4 Core Principles (Soft Sage Grid) */}
      <section style={{
        background: 'linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 100%)',
        padding: '4.5rem 0',
        borderTop: '1px solid #d1fae5',
        borderBottom: '1px solid #d1fae5'
      }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.75rem auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#d1fae5',
              color: '#065f46',
              border: '1px solid #a7f3d0',
              padding: '0.28rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 800,
              marginBottom: '0.65rem'
            }}>
              <ShieldCheck size={13} />
              <span>THE DRYCLEAN PLUS STANDARD</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(26px, 3.2vw, 36px)',
              fontWeight: 900,
              color: '#073B1B',
              letterSpacing: '-0.03em',
              margin: '0 0 0.5rem 0',
              fontFamily: 'var(--font-heading)'
            }}>
              Built on 4 Uncompromising Pillars
            </h2>
            <p style={{ fontSize: '0.96rem', color: '#475569', margin: 0 }}>
              How we protect your most cherished wardrobe items while protecting the planet.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {values.map((v, i) => {
              const VIcon = v.icon;
              return (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '2rem 1.75rem',
                    border: '1.5px solid #d1fae5',
                    boxShadow: '0 8px 24px -6px rgba(6, 78, 59, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    transition: 'transform 0.2s ease, border-color 0.2s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = '#073B1B';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = '#d1fae5';
                  }}
                >
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: '#e6f7ee',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    <VIcon size={24} />
                  </div>
                  <h3 style={{
                    fontSize: '1.12rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: '0 0 0.5rem 0',
                    lineHeight: 1.3
                  }}>
                    {v.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                    {v.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. Our Decade Timeline */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#ecfdf5',
              color: '#065f46',
              border: '1px solid #a7f3d0',
              padding: '0.28rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 800,
              marginBottom: '0.65rem'
            }}>
              <Clock size={13} />
              <span>A DECADE OF FABRIC MASTERY</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(26px, 3.2vw, 36px)',
              fontWeight: 900,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              margin: '0 0 0.5rem 0',
              fontFamily: 'var(--font-heading)'
            }}>
              The Journey to 250,000+ Customers
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {milestones.map((m, idx) => (
              <div 
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px 1fr',
                  gap: '1.75rem',
                  alignItems: 'flex-start',
                  backgroundColor: '#f8fafc',
                  padding: '1.5rem 1.75rem',
                  borderRadius: '18px',
                  border: '1px solid #e2e8f0'
                }}
                className="about-milestone-card"
              >
                <div style={{
                  fontSize: '1.65rem',
                  fontWeight: 900,
                  color: '#073B1B',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1
                }}>
                  {m.year}
                </div>
                <div>
                  <h3 style={{
                    fontSize: '1.08rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: '0 0 0.35rem 0'
                  }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Bottom Ready CTA Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #073B1B 0%, #052a14 55%, #031c0e 100%)',
        color: '#ffffff',
        padding: '4.5rem 1.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '680px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'rgba(253, 224, 71, 0.15)',
            color: '#FDE047',
            border: '1px solid rgba(253, 224, 71, 0.35)',
            padding: '0.35rem 0.95rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 800,
            marginBottom: '1rem'
          }}>
            <Sparkles size={14} />
            <span>20% OFF CODE: FRESH20</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            color: '#ffffff',
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-heading)'
          }}>
            Ready for pristine garments without the chore?
          </h2>

          <p style={{
            fontSize: '1rem',
            color: '#D1FAE5',
            lineHeight: 1.6,
            margin: '0 auto 2.25rem auto'
          }}>
            Join over 250,000 households enjoying 24-hour collection, organic WetCare® finish, and effortless doorstep convenience.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={openBookingWizard}
              style={{
                backgroundColor: '#FDE047',
                color: '#073B1B',
                border: 'none',
                padding: '0.85rem 2rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '1rem',
                fontWeight: 900,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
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
              <span>Book Collection Now</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() => navigateTo('services-directory')}
              style={{
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.45)',
                padding: '0.82rem 1.65rem',
                borderRadius: 'var(--radius-full)',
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
              <span>Explore All 6 Services</span>
            </button>
          </div>
        </div>

        {/* Responsive Overrides */}
        <style>{`
          @media (max-width: 768px) {
            .about-story-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
            .about-stats-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 1.25rem !important;
            }
            .about-milestone-card {
              grid-template-columns: 1fr !important;
              gap: 0.5rem !important;
            }
          }
        `}</style>
      </section>

    </div>
  );
}
