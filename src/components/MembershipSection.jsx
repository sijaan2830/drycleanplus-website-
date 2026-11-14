import React from 'react';
import { Crown, CheckCircle2, ArrowRight } from 'lucide-react';
import { membershipTiers } from '../data/servicesData';
import { useCart } from '../context/CartContext';

export default function MembershipSection() {
  const { setIsPlusMember, openBookingWizard, showToast } = useCart();

  const handleJoinClub = () => {
    setIsPlusMember(true);
    showToast("🎉 DryClean Plus Club active! 15% discount & Free deliveries unlocked.");
    openBookingWizard();
  };

  return (
    <section style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '3.5rem 0' }}>
      <div className="container">
        
        {/* Compact Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto 2rem auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'rgba(251, 191, 36, 0.15)',
            color: '#fbbf24',
            border: '1px solid rgba(251, 191, 36, 0.3)',
            padding: '0.25rem 0.8rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: 800,
            marginBottom: '0.65rem'
          }}>
            <Crown size={12} />
            <span>VIP Subscription Club</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(22px, 2.5vw, 30px)',
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            marginBottom: '0.5rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Never Worry About Laundry Again
          </h2>

          <p style={{
            fontSize: '0.88rem',
            color: '#94a3b8',
            lineHeight: 1.5,
            margin: 0
          }}>
            Join over 15,000 members who save an average of £45 every month with unlimited free collections and member rates.
          </p>
        </div>

        {/* Compact 2-Tier Pricing Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.15rem',
          maxWidth: '720px',
          margin: '0 auto',
          alignItems: 'stretch'
        }} className="membership-compact-grid">
          {membershipTiers.map(tier => {
            const isHighlight = tier.popular;
            return (
              <div
                key={tier.id}
                style={{
                  backgroundColor: isHighlight ? '#1e293b' : 'rgba(30, 41, 59, 0.45)',
                  borderRadius: '14px',
                  padding: '1.25rem 1.35rem',
                  border: isHighlight ? '2px solid #f59e0b' : '1px solid #334155',
                  boxShadow: isHighlight ? '0 8px 24px -4px rgba(245, 158, 11, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}
              >
                {/* Popular Pill */}
                {isHighlight && (
                  <div style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#f59e0b',
                    color: '#0f172a',
                    padding: '0.15rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.03em',
                    whiteSpace: 'nowrap'
                  }}>
                    {tier.badge}
                  </div>
                )}

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      {isHighlight && <Crown size={15} color="#fbbf24" />}
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: 0, fontFamily: 'var(--font-heading)' }}>
                        {tier.name}
                      </h3>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.85rem', lineHeight: 1.35 }}>
                    {tier.subtitle}
                  </p>

                  {/* Price Header */}
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '0.9rem', paddingBottom: '0.85rem', borderBottom: '1px solid #334155' }}>
                    <span style={{ fontSize: '1.75rem', fontWeight: 900, color: isHighlight ? '#fbbf24' : '#ffffff', lineHeight: 1, fontFamily: 'var(--font-heading)' }}>
                      {tier.price}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                      {tier.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.15rem' }}>
                    {tier.features.map((feat, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.35 }}>
                        <CheckCircle2 size={13} color={isHighlight ? '#fbbf24' : '#10b981'} style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div>
                  {isHighlight ? (
                    <button
                      onClick={handleJoinClub}
                      style={{
                        width: '100%',
                        backgroundColor: '#f59e0b',
                        color: '#0f172a',
                        border: 'none',
                        fontWeight: 800,
                        fontSize: '0.84rem',
                        padding: '0.65rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.35rem',
                        boxShadow: '0 4px 12px rgba(245, 158, 11, 0.25)',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fbbf24'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f59e0b'}
                    >
                      <span>Join Club (Free Trial)</span>
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      onClick={() => openBookingWizard()}
                      style={{
                        width: '100%',
                        backgroundColor: 'transparent',
                        color: '#e2e8f0',
                        border: '1px solid #475569',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        padding: '0.65rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                        e.currentTarget.style.borderColor = '#94a3b8';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.borderColor = '#475569';
                      }}
                    >
                      <span>Get Started Free</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .membership-compact-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
