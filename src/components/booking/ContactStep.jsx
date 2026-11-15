import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Radio, NextBar } from './ui';

const EMAIL = /\S+@\S+\.\S+/;
export const contactValid = (c) => c.firstName.trim() && c.lastName.trim() && EMAIL.test(c.email) && c.phone.replace(/\D/g, '').length >= 9 && (c.customerType !== 'company' || c.companyName.trim());

export default function ContactStep({ c, setC, onNext }) {
  const set = (k) => (e) => setC({ ...c, [k]: e.target.value });
  const F = (k, label, p = {}) => (
    <label key={k} className={`bk-field ${c[k] ? 'has' : ''} ${p.ro ? 'ro' : ''}`}>
      <input value={c[k]} onChange={set(k)} placeholder=" " type={p.type || 'text'} autoComplete={p.ac} inputMode={p.mode} readOnly={p.ro} />
      <span>{label}</span>
    </label>
  );
  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 2 · Contact</span>
      <h1>Your contact details</h1>
      <p className="lead">We only use your details to keep you updated about your order.</p>
      <div className="bk-radios">
        {[['individual', 'Individual'], ['company', 'Company']].map(([v, l]) => (
          <label key={v} onClick={() => setC({ ...c, customerType: v })}><Radio on={c.customerType === v} />{l}</label>))}
      </div>
      {F('firstName', 'First name', { ac: 'given-name' })}
      {F('lastName', 'Last name', { ac: 'family-name' })}
      {c.customerType === 'company' && <>{F('companyName', 'Company name', { ac: 'organization' })}{F('taxNumber', 'VAT number (optional)')}</>}
      <p className="bk-sect">Phone</p>
      <div className="bk-phone">
        <div className="bk-cc">🇬🇧 +44 <ChevronDown size={18} /></div>
        <label className={`bk-field ${c.phone ? 'has' : ''}`}><input value={c.phone} onChange={set('phone')} placeholder=" " type="tel" inputMode="tel" autoComplete="tel-national" /><span>Your mobile number</span></label>
      </div>
      {F('email', 'Email', { type: 'email', ac: 'email', mode: 'email' })}
      <p className="dc-mut" style={{ fontSize: '.82rem', marginTop: '.2rem' }}>Your driver will text this number when they’re on the way.</p>
      <NextBar onClick={onNext} disabled={!contactValid(c)} />
    </div>
  );
}
