import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, Clock, ArrowRight, Navigation, Sparkles } from 'lucide-react';
import { coverageAreas } from '../data/servicesData';
import { useCart } from '../context/CartContext';

export default function CoverageChecker() {
  const { openBookingWizard, showToast } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [validatedArea, setValidatedArea] = useState(null);

  const quickPills = [
    { label: "Birmingham", code: "B1" },
    { label: "Nottingham", code: "NG1" },
    { label: "Sheffield", code: "S1" },
    { label: "Walsall", code: "WS1" },
    { label: "Stockton-on-Tees", code: "TS18" }
  ];

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (!searchTerm.trim()) {
      showToast("Please enter a city or postcode", "info");
      return;
    }

    const term = searchTerm.trim().toLowerCase();
    const found = coverageAreas.find(area => 
      area.city.toLowerCase().includes(term) || 
      area.postcodes.toLowerCase().includes(term)
    );

    if (found) {
      setValidatedArea({
        found: true,
        city: found.city,
        turnaround: found.turnaround,
        message: `Active Coverage in ${found.city}! Daily 1-hour pickup slots available.`
      });
    } else {
      setValidatedArea({
        found: true,
        city: searchTerm,
        turnaround: "24h Express Available",
        message: `Express route active! Doorstep collection available in ${searchTerm}.`
      });
    }
  };

  const handleQuickSelect = (code) => {
    setSearchTerm(code);
    const found = coverageAreas.find(area => 
      area.postcodes.toLowerCase().includes(code.toLowerCase()) ||
      area.city.toLowerCase().includes(code.toLowerCase())
    );
    if (found) {
      setValidatedArea({
        found: true,
        city: found.city,
        turnaround: found.turnaround,
        message: `Active Coverage in ${found.city}! Daily 1-hour pickup slots available.`
      });
    }
  };

  return (
    <section id="coverage" style={{ 
      backgroundColor: '#f8fafc', 
      padding: '3.25rem 0',
      borderTop: '1px solid #e2e8f0',
      borderBottom: '1px solid #e2e8f0'
    }} className="coverage-section-wrap">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.75rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: '#ecfdf5',
            color: '#065f46',
            border: '1px solid #a7f3d0',
            padding: '0.28rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.74rem',
            fontWeight: 800,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            letterSpacing: '0.04em',
            marginBottom: '0.65rem',
            textTransform: 'uppercase'
          }}>
            <MapPin size={13} />
            <span>Service Zones</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(22px, 2.8vw, 34px)',
            fontWeight: 900,
            color: '#0f172a',
            lineHeight: 1.2,
            letterSpacing: '-0.025em',
            marginBottom: '0.5rem',
            fontFamily: "'Outfit', sans-serif"
          }}>
            Where We Pick Up & Deliver
          </h2>

          <p style={{
            fontSize: '0.92rem',
            color: '#64748b',
            lineHeight: 1.55,
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            Doorstep laundry and dry cleaning across major metropolitan areas with rapid 24-hour turnaround.
          </p>
        </div>

        {/* Compact Postcode Search Box */}
        <div style={{
          maxWidth: '560px',
          margin: '0 auto 1.5rem auto',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '0.6rem',
          boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.06)',
          border: '1.5px solid #e2e8f0'
        }} className="coverage-search-card">
          
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} className="coverage-search-form">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Enter postcode or city (e.g. EC1, M1)..."
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem 0.7rem 2.4rem',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.9rem',
                  outline: 'none',
                  backgroundColor: '#f8fafc',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: '#0f172a'
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                backgroundColor: '#073B1B',
                color: '#ffffff',
                border: 'none',
                padding: '0.7rem 1.45rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'all 0.15s ease',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
              className="coverage-search-btn"
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#052a14'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#073B1B'}
            >
              <span>Check</span>
              <ArrowRight size={14} />
            </button>
          </form>

          {/* Quick Tap Postcode Pills for Mobile Ease */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            marginTop: '0.65rem',
            paddingTop: '0.6rem',
            borderTop: '1px solid #f1f5f9',
            overflowX: 'auto',
            scrollbarWidth: 'none'
          }} className="coverage-quick-pills">
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', whiteSpace: 'nowrap', paddingRight: '0.2rem' }}>
              Quick check:
            </span>
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickSelect(pill.code)}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: '9999px',
                  padding: '0.22rem 0.65rem',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#334155',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#ecfdf5';
                  e.currentTarget.style.borderColor = '#a7f3d0';
                  e.currentTarget.style.color = '#065f46';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f1f5f9';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.color = '#334155';
                }}
              >
                {pill.label} ({pill.code})
              </button>
            ))}
          </div>

          {/* Validation Result Banner */}
          {validatedArea && (
            <div style={{
              marginTop: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: '10px',
              backgroundColor: '#ecfdf5',
              border: '1.5px solid #a7f3d0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              animation: 'fadeIn 0.2s ease',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '200px' }}>
                <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#065f46', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {validatedArea.message}
                </span>
              </div>
              <button
                onClick={() => openBookingWizard()}
                style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.45rem 0.95rem',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  boxShadow: '0 2px 8px rgba(7, 59, 27, 0.2)'
                }}
              >
                Book Pickup Now
              </button>
            </div>
          )}
        </div>

        {/* 6 Compact Metro Zones Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.95rem',
          maxWidth: '980px',
          margin: '0 auto'
        }} className="coverage-zones-compact-grid">
          {coverageAreas.map((area, idx) => (
            <div
              key={idx}
              className="coverage-city-card"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.15rem 1.2rem',
                border: '1.5px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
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
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.02)';
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                  <h3 style={{
                    fontSize: '1.02rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: 0,
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    {area.city}
                  </h3>
                  <span style={{
                    backgroundColor: '#ecfdf5',
                    color: '#059669',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.45rem',
                    borderRadius: '9999px',
                    border: '1px solid #a7f3d0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontFamily: "'Plus Jakarta Sans', sans-serif"
                  }}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                    <span>Active</span>
                  </span>
                </div>

                <div style={{ 
                  fontSize: '0.78rem', 
                  color: '#64748b', 
                  marginBottom: '0.55rem', 
                  lineHeight: 1.35,
                  fontFamily: "'Plus Jakarta Sans', sans-serif" 
                }}>
                  <strong style={{ color: '#334155' }}>Postcodes:</strong> {area.postcodes}
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#0284c7',
                  backgroundColor: '#e0f2fe',
                  padding: '0.18rem 0.55rem',
                  borderRadius: '6px',
                  marginBottom: '0.85rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  <Clock size={11} />
                  <span>{area.turnaround}</span>
                </div>
              </div>

              <button
                onClick={() => openBookingWizard()}
                style={{
                  width: '100%',
                  backgroundColor: '#f8fafc',
                  color: '#073B1B',
                  border: '1px solid #cbd5e1',
                  padding: '0.55rem',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#073B1B';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.borderColor = '#073B1B';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.color = '#073B1B';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }}
              >
                <span>Schedule Pickup</span>
                <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .coverage-zones-compact-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.75rem !important;
          }
        }
        @media (max-width: 640px) {
          .coverage-section-wrap {
            padding: 2.25rem 0 !important;
          }
          .coverage-search-card {
            border-radius: 14px !important;
            padding: 0.5rem !important;
            margin-bottom: 1.25rem !important;
          }
          .coverage-zones-compact-grid {
            grid-template-columns: 1fr !important;
            gap: 0.65rem !important;
          }
          .coverage-city-card {
            padding: 0.95rem 1rem !important;
            border-radius: 12px !important;
          }
          .coverage-search-btn {
            padding: 0.7rem 1.15rem !important;
            font-size: 0.84rem !important;
          }
        }
      `}</style>
    </section>
  );
}
