import React from 'react';
import { Leaf, Check, X, ShieldCheck, Sparkles, Droplets, Zap, Truck, Recycle } from 'lucide-react';
import { ecoStats } from '../data/servicesData';

export default function EcoCleaningSection() {
  const comparisonItems = [
    {
      feature: "Cleaning Solvents",
      drycleanPlus: "100% Non-toxic GreenEarth & WetCare (Water-based)",
      traditional: "Toxic Perchloroethylene (Perc) solvent"
    },
    {
      feature: "Odor & Feel",
      drycleanPlus: "Odorless, soft natural texture, hypoallergenic",
      traditional: "Strong chemical smell, stiff feel"
    },
    {
      feature: "Delicate Fabric Safety",
      drycleanPlus: "Gentle on cashmeres, silks & embroidery",
      traditional: "Risk of fabric degradation & color bleed"
    },
    {
      feature: "Water & Energy",
      drycleanPlus: "70% water filtration recycling & smart low heat",
      traditional: "High water waste & heavy thermal energy"
    },
    {
      feature: "Packaging & Fleet",
      drycleanPlus: "100% Electric EV vans & reusable hampers",
      traditional: "Single-use disposable thin plastics & diesel vans"
    }
  ];

  const statIcons = [
    <Droplets size={17} color="#059669" />,
    <ShieldCheck size={17} color="#059669" />,
    <Truck size={17} color="#059669" />,
    <Recycle size={17} color="#059669" />
  ];

  return (
    <section id="eco-tech" style={{
      background: 'linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 100%)',
      padding: '3.25rem 0',
      borderTop: '1px solid #d1fae5',
      borderBottom: '1px solid #d1fae5'
    }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 1.75rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#d1fae5',
            color: '#065f46',
            border: '1px solid #a7f3d0',
            padding: '0.28rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 800,
            marginBottom: '0.6rem'
          }}>
            <Leaf size={13} />
            <span>100% Perc-Free Green Technology</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 34px)',
            fontWeight: 900,
            color: '#0f172a',
            lineHeight: 1.2,
            letterSpacing: '-0.025em',
            marginBottom: '0.65rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Healthier, Smarter Garment Care
          </h2>

          <p style={{
            fontSize: '0.94rem',
            color: '#64748b',
            lineHeight: 1.55,
            margin: 0
          }}>
            Most dry cleaners still use perchloroethylene (perc). We’ve modernized dry cleaning with certified organic solvents and closed-loop WetCare®.
          </p>
        </div>

        {/* 4 Compact Eco Stat Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '0.95rem',
          marginBottom: '2.5rem'
        }} className="eco-stats-responsive-grid">
          {ecoStats.map((stat, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '1.15rem 1.1rem',
                border: '1.5px solid #e2e8f0',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.18s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#073B1B';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(7, 59, 27, 0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.02)';
              }}
            >
              <div>
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9px',
                  backgroundColor: '#ecfdf5',
                  border: '1px solid #d1fae5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.65rem'
                }}>
                  {statIcons[idx]}
                </div>

                <div style={{
                  fontSize: '1.65rem',
                  fontWeight: 900,
                  fontFamily: 'var(--font-heading)',
                  color: '#073B1B',
                  lineHeight: 1.1,
                  marginBottom: '0.2rem'
                }}>
                  {stat.value}
                </div>

                <div style={{
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: '0.3rem',
                  lineHeight: 1.25
                }}>
                  {stat.label}
                </div>
              </div>

              <div style={{
                fontSize: '0.78rem',
                color: '#64748b',
                lineHeight: 1.4
              }}>
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* DryClean Plus vs Traditional Cleaners Comparison Table */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
          overflow: 'hidden'
        }} className="eco-comparison-card-wrapper">
          
          {/* Table Header Strip */}
          <div style={{
            backgroundColor: '#073B1B',
            color: '#ffffff',
            padding: '1.2rem 1.6rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem'
          }} className="eco-header-strip">
            <div>
              <h3 style={{
                fontSize: '1.15rem',
                fontWeight: 900,
                color: '#ffffff',
                marginBottom: '0.2rem',
                fontFamily: 'var(--font-heading)'
              }} className="eco-header-title">
                DryClean Plus vs Traditional Cleaners
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#D1FAE5', margin: 0 }} className="eco-header-sub">
                Why closed-loop organic WetCare® is superior for your wardrobe and health
              </p>
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'rgba(253, 224, 71, 0.15)',
              color: '#FDE047',
              border: '1px solid rgba(253, 224, 71, 0.35)',
              padding: '0.28rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.74rem',
              fontWeight: 800
            }} className="eco-header-badge">
              <ShieldCheck size={13} />
              <span>Dermatologically Tested</span>
            </div>
          </div>

          {/* 1. Desktop Full Table View (Visible on tablet & desktop) */}
          <div className="eco-desktop-table" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1.5px solid #e2e8f0' }}>
                  <th style={{ padding: '0.9rem 1.35rem', fontSize: '0.8rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', width: '25%' }}>
                    Feature
                  </th>
                  <th style={{ padding: '0.9rem 1.35rem', fontSize: '0.8rem', fontWeight: 800, color: '#073B1B', textTransform: 'uppercase', letterSpacing: '0.04em', width: '38%', backgroundColor: '#ecfdf5' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Sparkles size={14} color="#059669" />
                      <span>DryClean Plus (WetCare®)</span>
                    </div>
                  </th>
                  <th style={{ padding: '0.9rem 1.35rem', fontSize: '0.8rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em', width: '37%' }}>
                    Traditional Old Cleaners
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonItems.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: idx !== comparisonItems.length - 1 ? '1px solid #f1f5f9' : 'none',
                      backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafafa'
                    }}
                  >
                    <td style={{ padding: '1rem 1.35rem', fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>
                      {row.feature}
                    </td>

                    {/* DryClean Plus Column */}
                    <td style={{ padding: '1rem 1.35rem', backgroundColor: '#f0fdf4', borderLeft: '1px solid #d1fae5', borderRight: '1px solid #d1fae5' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          backgroundColor: '#059669',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Check size={11} strokeWidth={3} />
                        </div>
                        <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#065f46', lineHeight: 1.4 }}>
                          {row.drycleanPlus}
                        </span>
                      </div>
                    </td>

                    {/* Traditional Cleaners Column */}
                    <td style={{ padding: '1rem 1.35rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          backgroundColor: '#fee2e2',
                          color: '#dc2626',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <X size={11} strokeWidth={3} />
                        </div>
                        <span style={{ fontSize: '0.86rem', color: '#64748b', lineHeight: 1.4 }}>
                          {row.traditional}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2. Mobile Phone Zoomed-Out Sleek Comparison Cards */}
          <div className="eco-mobile-cards" style={{ display: 'none' }}>
            {comparisonItems.map((row, idx) => (
              <div
                key={idx}
                style={{
                  padding: '0.85rem 0.95rem',
                  borderBottom: idx !== comparisonItems.length - 1 ? '1px solid #f1f5f9' : 'none',
                  backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafafa'
                }}
              >
                {/* Feature Header Badge */}
                <div style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: '0.45rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#059669' }} />
                  <span>{row.feature}</span>
                </div>

                {/* 2 Side-by-Side Zoomed Out Micro Columns */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.45rem'
                }}>
                  {/* DryClean Plus Mini Bubble */}
                  <div style={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #bbf7d0',
                    borderRadius: '10px',
                    padding: '0.55rem 0.65rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      marginBottom: '0.25rem',
                      color: '#065f46',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      textTransform: 'uppercase'
                    }}>
                      <div style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: '#059669',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Check size={9} strokeWidth={3} />
                      </div>
                      <span>DryClean Plus</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#065f46', lineHeight: 1.3 }}>
                      {row.drycleanPlus}
                    </div>
                  </div>

                  {/* Traditional Mini Bubble */}
                  <div style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '0.55rem 0.65rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      marginBottom: '0.25rem',
                      color: '#64748b',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      textTransform: 'uppercase'
                    }}>
                      <div style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: '#fee2e2',
                        color: '#dc2626',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <X size={9} strokeWidth={3} />
                      </div>
                      <span>Traditional</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: 1.3 }}>
                      {row.traditional}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .eco-stats-responsive-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.65rem !important;
          }
        }
        @media (max-width: 680px) {
          .eco-desktop-table {
            display: none !important;
          }
          .eco-mobile-cards {
            display: block !important;
          }
          .eco-header-strip {
            padding: 0.9rem 1rem !important;
            border-radius: 18px 18px 0 0 !important;
          }
          .eco-header-title {
            font-size: 1rem !important;
          }
          .eco-header-sub {
            font-size: 0.74rem !important;
          }
          .eco-header-badge {
            font-size: 0.68rem !important;
            padding: 0.2rem 0.55rem !important;
          }
          .eco-stats-responsive-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.5rem !important;
            margin-bottom: 1.75rem !important;
          }
          .eco-stats-responsive-grid > div {
            padding: 0.85rem 0.75rem !important;
            border-radius: 12px !important;
          }
        }
        @media (max-width: 380px) {
          .eco-stats-responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
