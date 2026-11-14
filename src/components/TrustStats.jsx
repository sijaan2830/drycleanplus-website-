import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { TbWashEco, TbIroning3 } from 'react-icons/tb';
import { MdDryCleaning } from 'react-icons/md';

export default function TrustStats() {
  const features = [
    {
      icon: TbWashEco,
      title: "Eco-Friendly Cleaning",
      subtitle: "Safe for you & the planet"
    },
    {
      icon: MdDryCleaning,
      title: "Expert Fabric Care",
      subtitle: "Trusted by thousands"
    },
    {
      icon: TbIroning3,
      title: "Premium Quality",
      subtitle: "Best care for your clothes"
    },
    {
      icon: ShieldCheck,
      title: "Satisfaction Guarantee",
      subtitle: "100% happiness promise"
    }
  ];

  return (
    <div style={{
      backgroundColor: '#f8fafc',
      borderTop: '1px solid #f1f5f9',
      borderBottom: '1px solid #e2e8f0',
      paddingTop: '1.75rem',
      paddingBottom: '1.75rem'
    }}>
      <div className="container">
        
        {/* 4 Feature Cards (4 on desktop, 2x2 on mobile) */}
        <div className="stats-feature-grid">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="feature-stat-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '1rem 1.15rem',
                  borderRadius: '14px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#bbf7d0';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 14px rgba(7, 59, 27, 0.06)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.02)';
                }}
              >
                {/* Circular Mint Icon */}
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: '#ecfdf5',
                  color: '#073B1B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }} className="feature-card-icon">
                  <Icon size={20} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    fontFamily: 'var(--font-heading)',
                    lineHeight: 1.2
                  }} className="feature-card-title">
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '2px' }} className="feature-card-sub">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        /* Desktop: 4 columns in 1 row */
        .stats-feature-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        /* Mobile & Tablet: Exactly 2 cards per row (2x2 Grid) */
        @media (max-width: 960px) {
          .stats-feature-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.75rem !important;
          }
          .feature-stat-card {
            padding: 0.85rem 0.95rem !important;
            gap: 0.65rem !important;
            border-radius: 12px !important;
          }
          .feature-card-icon {
            width: 32px !important;
            height: 32px !important;
          }
          .feature-card-title {
            font-size: 0.82rem !important;
          }
          .feature-card-sub {
            font-size: 0.68rem !important;
          }
        }

        @media (max-width: 480px) {
          .stats-feature-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.6rem !important;
          }
          .feature-stat-card {
            padding: 0.75rem 0.75rem !important;
            gap: 0.5rem !important;
          }
          .feature-card-icon {
            width: 30px !important;
            height: 30px !important;
          }
          .feature-card-title {
            font-size: 0.76rem !important;
          }
          .feature-card-sub {
            font-size: 0.64rem !important;
          }
        }
      `}</style>
    </div>
  );
}
