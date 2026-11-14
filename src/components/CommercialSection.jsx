import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Briefcase, 
  Dumbbell, 
  Check, 
  PhoneCall, 
  ArrowRight, 
  ShieldCheck,
  Clock,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CommercialSection() {
  const { setIsB2BModalOpen } = useCart();
  const [activeTab, setActiveTab] = useState(0);

  const industries = [
    {
      id: 'hospitality',
      title: 'Hotels & Luxury Airbnbs',
      tagline: 'High-thread bed linens, bathrobes & guest laundry',
      icon: Building2,
      sla: 'Guaranteed 24h Turnaround',
      metric: '45,000+ Linens / Week',
      description: 'Streamline your housekeeping operations with guaranteed daily collection and next-day delivery of crisp bedsheets, plush bath sheets, duvet covers, and guest garments.',
      perks: [
        'Dedicated account manager & daily scheduled pickup slots',
        'RFID linen inventory tracking & zero item loss guarantee',
        'Hypoallergenic thermal wash & pristine hotel ironed finish',
        'Consolidated monthly VAT digital invoicing with PO reference'
      ]
    },
    {
      id: 'spas',
      title: 'Spas, Wellness & Salons',
      tagline: 'Anti-bacterial ozone sanitization for massage towels & robes',
      icon: Sparkles,
      sla: 'Anti-Bacterial Ozone Wash',
      metric: '100% Oil Breakdown',
      description: 'Specialized deep-clean cycles formulated to completely dissolve essential oils, massage lotions, and wax residue without degrading fluffy cotton towel texture.',
      perks: [
        'Advanced chemical-free ozone thermal wash sanitization',
        'Restorative low-temperature drying preserving towel plushness',
        'Scheduled morning & evening swaps for salon schedules',
        'Custom bulk volume rate tiers with zero minimum contracts'
      ]
    },
    {
      id: 'corporate',
      title: 'Corporate & Uniforms',
      tagline: 'Executive suits, staff uniforms & employee care perks',
      icon: Briefcase,
      sla: 'RFID Garment Invoicing',
      metric: '85,000+ Shirts Monthly',
      description: 'Keep your team looking razor-sharp with regular uniform laundry, executive dry cleaning, and tailored employee subsidized laundry benefit programs.',
      perks: [
        'Airlines, hospitality, security & retail uniform programs',
        'Barcoded employee allowance vouchers & digital payroll integration',
        'Direct office floor & desk delivery options available',
        'Hand-pressed finishing delivered on premium hangers'
      ]
    },
    {
      id: 'athletics',
      title: 'Gyms & Athletic Clubs',
      tagline: 'High-volume sweat & odor neutralization for athletic kits',
      icon: Dumbbell,
      sla: 'Rapid 12h Athletic Turn',
      metric: 'Zero Odor Guarantee',
      description: 'Hospital-grade sanitization wash cycles for workout towels, sports team jerseys, microfiber cloths, and fitness center locker room amenities.',
      perks: [
        'Thermal enzyme wash eliminating deep bacterial sweat odors',
        'Rapid 12-hour turnaround for high-traffic fitness studios',
        'Custom bundles & individually wrapped towel packs',
        'Flexible monthly volume billing with emergency top-up collections'
      ]
    }
  ];

  const current = industries[activeTab];
  const CurrentIcon = current.icon;

  return (
    <section id="commercial" style={{ backgroundColor: '#ffffff', padding: '3.5rem 0' }} className="commercial-section-wrap">
      <div className="container" style={{ maxWidth: '1020px' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 1.85rem auto' }} className="commercial-header-wrap">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#ecfdf5',
            color: '#065f46',
            border: '1px solid #a7f3d0',
            padding: '0.28rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.74rem',
            fontWeight: 800,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            marginBottom: '0.65rem',
            letterSpacing: '0.04em',
            textTransform: 'uppercase'
          }}>
            <Building2 size={13} color="#059669" />
            <span>B2B & Enterprise Contracts</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(22px, 3vw, 36px)',
            fontWeight: 900,
            color: '#0f172a',
            lineHeight: 1.18,
            letterSpacing: '-0.025em',
            marginBottom: '0.65rem',
            fontFamily: "'Outfit', sans-serif"
          }} className="commercial-heading">
            Commercial Laundry &<br />
            <span style={{ color: '#1C61E4' }}>Linen Turnaround on Autopilot.</span>
          </h2>

          <p style={{
            fontSize: '0.94rem',
            color: '#64748b',
            lineHeight: 1.55,
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }} className="commercial-subheading">
            Select your industry sector below to view tailored volume specs, turnaround SLAs, and wholesale commercial perks.
          </p>
        </div>

        {/* Mobile-Only Interactive Horizontal Industry Dock */}
        <div className="b2b-mobile-dock" style={{ display: 'none' }}>
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            const isSelected = activeTab === idx;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.65rem 1rem',
                  borderRadius: '12px',
                  border: isSelected ? '2px solid #1C61E4' : '1.5px solid #e2e8f0',
                  backgroundColor: isSelected ? '#1C61E4' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#334155',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  boxShadow: isSelected ? '0 4px 14px rgba(7, 59, 27, 0.2)' : 'none',
                  transition: 'all 0.18s ease'
                }}
              >
                <Icon size={15} color={isSelected ? '#FDE047' : '#059669'} />
                <span>{ind.title.split('&')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Master-Detail Showcase Card */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          border: '1.5px solid #e2e8f0',
          padding: '1.5rem',
          boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.35fr',
          gap: '1.5rem',
          marginBottom: '2rem'
        }} className="b2b-master-detail-card">
          
          {/* Left Column: Desktop Industry Vertical Selector List */}
          <div className="b2b-desktop-tabs-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              const isSelected = activeTab === idx;

              return (
                <div
                  key={ind.id}
                  onClick={() => setActiveTab(idx)}
                  className="b2b-tab-item"
                  style={{
                    backgroundColor: isSelected ? '#073B1B' : '#f8fafc',
                    color: isSelected ? '#ffffff' : '#0f172a',
                    borderRadius: '16px',
                    padding: '1.15rem 1.25rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    border: isSelected ? '1.5px solid #073B1B' : '1.5px solid #e2e8f0',
                    boxShadow: isSelected ? '0 8px 20px rgba(7, 59, 27, 0.2)' : 'none',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={e => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      backgroundColor: isSelected ? 'rgba(253, 224, 71, 0.2)' : '#ecfdf5',
                      color: isSelected ? '#FDE047' : '#073B1B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4 style={{
                        fontSize: '0.98rem',
                        fontWeight: 800,
                        margin: 0,
                        marginBottom: '2px',
                        color: isSelected ? '#ffffff' : '#0f172a',
                        fontFamily: "'Outfit', sans-serif"
                      }}>
                        {ind.title}
                      </h4>
                      <div style={{
                        fontSize: '0.76rem',
                        color: isSelected ? '#D1FAE5' : '#64748b',
                        lineHeight: 1.3,
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                      }}>
                        {ind.tagline}
                      </div>
                    </div>
                  </div>

                  <ChevronRight size={18} color={isSelected ? '#FDE047' : '#94a3b8'} strokeWidth={2.5} />
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Rich Details Showcase */}
          <div style={{
            backgroundColor: '#f8fafc',
            borderRadius: '20px',
            border: '1.5px solid #e2e8f0',
            padding: '1.85rem 1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }} className="b2b-detail-pane">
            <div>
              {/* Header with Title & SLA Tag */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.85rem', gap: '0.85rem', flexWrap: 'wrap' }} className="b2b-detail-header-row">
                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    backgroundColor: '#ecfdf5',
                    color: '#065f46',
                    padding: '0.22rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    marginBottom: '0.35rem',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    textTransform: 'uppercase'
                  }}>
                    <CurrentIcon size={12} />
                    <span>Sector Solution</span>
                  </div>

                  <h3 style={{
                    fontSize: 'clamp(1.2rem, 2.2vw, 1.45rem)',
                    fontWeight: 900,
                    color: '#0f172a',
                    margin: 0,
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    {current.title}
                  </h3>
                </div>

                <span style={{
                  backgroundColor: '#ffffff',
                  color: '#073B1B',
                  border: '1.5px solid #cbd5e1',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  <Clock size={12} color="#059669" />
                  <span>{current.sla}</span>
                </span>
              </div>

              <p style={{
                fontSize: '0.88rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '1.25rem',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }} className="b2b-detail-desc">
                {current.description}
              </p>

              {/* 4 Feature Checklist Pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }} className="b2b-perks-list">
                {current.perks.map((perk, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.84rem', color: '#1e293b', fontWeight: 600, fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.4 }}>
                    <div style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '1.15rem',
              borderTop: '1px solid #e2e8f0',
              flexWrap: 'wrap',
              gap: '0.85rem'
            }} className="b2b-detail-bottom-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: '#065f46', fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <TrendingUp size={15} />
                <span>Volume Capacity: {current.metric}</span>
              </div>

              <button
                onClick={() => setIsB2BModalOpen(true)}
                style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.75rem 1.65rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  boxShadow: '0 4px 14px rgba(7, 59, 27, 0.25)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  transition: 'all 0.18s ease'
                }}
                className="b2b-quote-btn"
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#052a14'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#073B1B'}
              >
                <span>Request B2B Quote</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom B2B Callout Strip */}
        <div style={{
          backgroundColor: '#1245B5',
          background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
          borderRadius: '20px',
          padding: '1.65rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
          boxShadow: '0 15px 35px -10px rgba(18, 69, 181, 0.35)',
          border: '1px solid rgba(255, 255, 255, 0.12)'
        }} className="b2b-cta-card">
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: '#FDE047',
              backgroundColor: 'rgba(253, 224, 71, 0.15)',
              padding: '0.18rem 0.65rem',
              borderRadius: '9999px',
              fontSize: '0.7rem',
              fontWeight: 800,
              marginBottom: '0.4rem',
              letterSpacing: '0.04em',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              textTransform: 'uppercase'
            }}>
              <ShieldCheck size={12} />
              <span>CUSTOM VOLUME CONTRACTS</span>
            </div>

            <h4 style={{
              fontSize: '1.2rem',
              fontWeight: 900,
              color: '#ffffff',
              margin: 0,
              marginBottom: '0.25rem',
              fontFamily: "'Outfit', sans-serif"
            }} className="b2b-cta-title">
              Need a Dedicated Account Manager for Your Enterprise?
            </h4>

            <p style={{ fontSize: '0.84rem', color: '#D6E8FF', margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Speak directly with our commercial logistics team for custom pickup routes and monthly invoicing.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }} className="b2b-cta-buttons-wrap">
            <button
              onClick={() => setIsB2BModalOpen(true)}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#1245B5',
                border: 'none',
                padding: '0.75rem 1.45rem',
                borderRadius: '10px',
                fontWeight: 900,
                fontSize: '0.88rem',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef08a'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FDE047'}
              className="b2b-cta-primary-btn"
            >
              Get Custom Quote
            </button>

            <a
              href="tel:+442080045678"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                padding: '0.75rem 1.25rem',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)'}
              className="b2b-cta-call-btn"
            >
              <PhoneCall size={14} />
              <span>Call Sales</span>
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 860px) {
          .commercial-section-wrap {
            padding: 2.25rem 0 !important;
          }
          .b2b-desktop-tabs-list {
            display: none !important;
          }
          .b2b-mobile-dock {
            display: flex !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.5rem !important;
            margin-bottom: 1rem !important;
            gap: 0.5rem !important;
            scrollbar-width: none !important;
          }
          .b2b-mobile-dock::-webkit-scrollbar {
            display: none !important;
          }
          .b2b-mobile-dock button {
            flex-shrink: 0 !important;
            scroll-snap-align: start;
          }
          .b2b-master-detail-card {
            grid-template-columns: 1fr !important;
            padding: 0 !important;
            border: none !important;
            background: transparent !important;
            box-shadow: none !important;
            margin-bottom: 1.5rem !important;
          }
          .b2b-detail-pane {
            padding: 1.25rem 1.15rem !important;
            border-radius: 16px !important;
          }
          .b2b-quote-btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .b2b-detail-bottom-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .b2b-cta-card {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding: 1.35rem 1.15rem !important;
            gap: 1rem !important;
            border-radius: 16px !important;
          }
          .b2b-cta-buttons-wrap {
            width: 100% !important;
            flex-direction: column !important;
          }
          .b2b-cta-primary-btn, .b2b-cta-call-btn {
            width: 100% !important;
            justify-content: center !important;
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  );
}
