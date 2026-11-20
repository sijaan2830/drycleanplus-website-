import React, { useState } from 'react';
import { 
  Sparkles, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Send, 
  Leaf,
  Heart,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { telHref } from '../data/siteDefaults';
import DrycleanPlusLogo from './DrycleanPlusLogo';

export default function Footer() {
  const { openBookingWizard, navigateTo, openServicePricelist, showToast, site = {} } = useCart();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast("Please enter a valid email address", "info");
      return;
    }
    showToast("🎉 Thank you for subscribing! 20% promo code sent to your email.");
    setEmail('');
  };

  return (
    <footer style={{ backgroundColor: '#071536', color: '#ffffff', paddingTop: '4.5rem', paddingBottom: '2.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <div className="container">
        
        {/* Top Figma Newsletter Callout Card */}
        <div style={{
          backgroundColor: '#1245B5',
          background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
          borderRadius: '24px',
          padding: '2.25rem 2.75rem',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '3.5rem',
          boxShadow: '0 20px 40px rgba(10, 44, 122, 0.35)'
        }} className="footer-cta-grid">
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#FDE047',
              backgroundColor: 'rgba(253, 224, 71, 0.12)',
              padding: '0.2rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.74rem',
              fontWeight: 800,
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              <Leaf size={13} />
              <span>Eco Garment Care Club</span>
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.35rem', fontFamily: 'var(--font-heading)' }}>
              Get 20% OFF Your First Collection
            </h3>
            <p style={{ color: '#D1FAE5', fontSize: '0.92rem', margin: 0 }}>
              Subscribe for exclusive laundry perks, fabric care guides, and priority holiday collection slots.
            </p>
          </div>

          <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email..."
              style={{
                flex: '1 1 200px',
                padding: '0.8rem 1.15rem',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                color: '#ffffff',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: '#FDE047',
                color: '#073B1B',
                border: 'none',
                padding: '0.8rem 1.45rem',
                fontWeight: 900,
                borderRadius: '10px',
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.18s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef08a'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FDE047'}
            >
              <span>Claim</span>
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* 4 Footer Columns (2-Column Grid on Mobile) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr 1fr 1fr',
          gap: '2.5rem',
          marginBottom: '3rem'
        }} className="footer-links-grid">
          
          {/* Brand Info (Spans full width on mobile) */}
          <div className="footer-brand-col">
            <div style={{ marginBottom: '1.15rem' }}>
              <DrycleanPlusLogo size="md" isDark={true} />
            </div>

            <p style={{ fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.25rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              On-demand organic laundry and 100% perc-free dry cleaning. Picked up from your door, cared for with artisan precision, and delivered back in 24 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.84rem', color: '#cbd5e1', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={15} color="#FDE047" />
                <span>Daily 7:00 AM - 10:00 PM Service</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={15} color="#34d399" />
                <span>Zero-Emission Electric Fleet</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('about'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  About Us (Our Story)
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('how-it-works'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('services-directory'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Prices & Services
                </a>
              </li>
              <li>
                <a href="#coverage" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Service Zones
                </a>
              </li>
              <li>
                <a href="#testimonials" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Verified Reviews (4.9★)
                </a>
              </li>
            </ul>
          </div>

          {/* Services Price Lists Column 2 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); openServicePricelist('wash-fold'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Wash & Fold
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); openServicePricelist('wash-iron'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Wash & Iron
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); openServicePricelist('dry-clean'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Eco Dry Cleaning
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); openServicePricelist('duvets-bulky'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Duvets & Bedding
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); openServicePricelist('tailoring'); }} style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Tailoring & Repairs
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions & Support Column 3 */}
          <div className="footer-col">
            <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Solutions
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <li>
                <a href="#commercial" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Airbnb & Hotels
                </a>
              </li>
              <li>
                <a href="#commercial" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Corporate Accounts
                </a>
              </li>
              <li>
                <a href="#faq" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Help & FAQs
                </a>
              </li>
              <li>
                <a href="#faq" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => e.target.style.color = '#ffffff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                  Mobile App
                </a>
              </li>
              <li>
                <a href={telHref(site.phone)} style={{ color: '#7DDCFF', textDecoration: 'none', fontWeight: 700, transition: 'color 0.15s' }}>
                  {site.phone}
                </a>
              </li>
              {site.email && <li><a href={`mailto:${site.email}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{site.email}</a></li>}
              {site.address && <li style={{ color: '#94a3b8', lineHeight: 1.5 }}>{site.address}</li>}
            </ul>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.82rem',
          color: '#64748b',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}>
          <div>
            © 2026 DryClean Plus Ltd. All rights reserved. 100% Perc-Free WetCare®.
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: '#64748b', textDecoration: 'none' }}>Sustainability Report</a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .footer-cta-grid {
            grid-template-columns: 1fr !important;
            padding: 1.75rem 1.5rem !important;
          }
          .footer-links-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2rem 1.5rem !important;
          }
          .footer-brand-col {
            grid-column: 1 / -1 !important;
            margin-bottom: 0.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .footer-links-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.75rem 1rem !important;
            margin-bottom: 2rem !important;
          }
          .footer-brand-col {
            grid-column: 1 / -1 !important;
            margin-bottom: 0.75rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
