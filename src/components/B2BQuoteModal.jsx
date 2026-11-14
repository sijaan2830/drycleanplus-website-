import React, { useState } from 'react';
import { X, Building2, Send, CheckCircle2, ShieldCheck, Mail, Phone, User, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function B2BQuoteModal() {
  const { isB2BModalOpen, setIsB2BModalOpen, showToast } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [b2bData, setB2BData] = useState({
    businessName: '',
    industry: 'Hotels & Luxury Airbnbs',
    contactPerson: '',
    email: '',
    phone: '',
    estimatedVolume: '50 - 150 kg per week',
    specialRequirements: ''
  });

  if (!isB2BModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("🎉 Corporate quote request received! Our B2B manager will contact you within 2 hours.");
  };

  const handleClose = () => {
    setIsB2BModalOpen(false);
    setSubmitted(false);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '640px',
          padding: '2.25rem',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: '6px'
          }}
        >
          <X size={22} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: '#ecfdf5',
                color: '#073B1B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Building2 size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: 'var(--font-heading)' }}>
                  Commercial & B2B Rates Quote
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  Tailored volume contracts with monthly VAT invoicing
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.75rem', lineHeight: 1.5 }}>
              Get wholesale corporate rates for hotel linens, guest laundry, Airbnb turnovers, spa towels, and staff uniforms.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }} className="b2b-form-grid">
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Business Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Luxury Suites"
                    value={b2bData.businessName}
                    onChange={e => setB2BData({ ...b2bData, businessName: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Industry Sector</label>
                  <select
                    value={b2bData.industry}
                    onChange={e => setB2BData({ ...b2bData, industry: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#ffffff' }}
                  >
                    <option>Hotels & Luxury Airbnbs</option>
                    <option>Wellness Spas & Salons</option>
                    <option>Corporate Teams & Uniforms</option>
                    <option>Gyms & Athletic Facilities</option>
                    <option>Medical & Healthcare Clinics</option>
                    <option>Other Commercial Enterprise</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Contact Person</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={b2bData.contactPerson}
                    onChange={e => setB2BData({ ...b2bData, contactPerson: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="s.jenkins@company.com"
                    value={b2bData.email}
                    onChange={e => setB2BData({ ...b2bData, email: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+44 20 7946 0912"
                    value={b2bData.phone}
                    onChange={e => setB2BData({ ...b2bData, phone: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Estimated Volume</label>
                  <select
                    value={b2bData.estimatedVolume}
                    onChange={e => setB2BData({ ...b2bData, estimatedVolume: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#ffffff' }}
                  >
                    <option>20 - 50 kg per week</option>
                    <option>50 - 150 kg per week</option>
                    <option>150 - 500 kg per week</option>
                    <option>500+ kg enterprise volume</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Special Requirements / Pickup Frequency</label>
                <textarea
                  rows="3"
                  placeholder="e.g. Daily morning pickups required, RFID linen tags requested..."
                  value={b2bData.specialRequirements}
                  onChange={e => setB2BData({ ...b2bData, specialRequirements: e.target.value })}
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#059669', fontWeight: 700 }}>
                  <ShieldCheck size={16} />
                  <span>NDA Protected • Dedicated Account Rep</span>
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#073B1B',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.85rem 1.85rem',
                    borderRadius: '10px',
                    fontWeight: 900,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    boxShadow: '0 4px 16px rgba(7, 59, 27, 0.25)'
                  }}
                >
                  <span>Submit Quote Request</span>
                  <Send size={15} />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: '#ecfdf5',
              color: '#059669',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
              border: '2px solid #a7f3d0'
            }}>
              <CheckCircle2 size={40} />
            </div>

            <div style={{
              display: 'inline-block',
              backgroundColor: '#ecfdf5',
              color: '#065f46',
              border: '1px solid #a7f3d0',
              padding: '0.25rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.78rem',
              fontWeight: 800,
              marginBottom: '0.65rem'
            }}>
              REQUEST RECEIVED
            </div>

            <h3 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
              Thank you, {b2bData.contactPerson || 'Partner'}!
            </h3>

            <p style={{ fontSize: '0.94rem', color: '#64748b', maxWidth: '440px', margin: '0 auto 1.75rem auto', lineHeight: 1.55 }}>
              Our Commercial Account Executive has received your requirements for <strong>{b2bData.businessName || 'your company'}</strong> and will send a custom discounted rate card within 2 business hours.
            </p>

            <button
              onClick={handleClose}
              style={{
                backgroundColor: '#073B1B',
                color: '#ffffff',
                border: 'none',
                padding: '0.8rem 1.75rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: 'pointer'
              }}
            >
              Done & Return
            </button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .b2b-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
