import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Tag, 
  Mail, 
  Sparkles, 
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  User as UserIcon,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';

export default function LoginPage() {
  const { 
    navigateTo, 
    openBookingWizard, 
    showToast, 
    signInWithGoogle, 
    signInWithApple, 
    signInWithEmail, 
    signUpWithEmail, 
    handlePasswordReset 
  } = useCart();

  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginProvider, setLoginProvider] = useState('');
  const [authError, setAuthError] = useState(null);
  const [activeCountry, setActiveCountry] = useState('United Kingdom');
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);

  // Helper to format friendly error messages
  const getFriendlyAuthError = (err) => {
    if (err.code === 'auth/unauthorized-domain') {
      return `Domain Authorization Required: আপনার ডোমেইন (${window.location.hostname}) Firebase Console-এ অথোরাইজ করা নেই। Firebase Console > Authentication > Settings > Authorized domains-এ "${window.location.hostname}" অ্যাড করুন।`;
    }
    if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
      return 'Incorrect email or password. Please try again or click "Forgot password?".';
    }
    if (err.code === 'auth/user-not-found') {
      return 'No account found with this email. Switch to "Create Account" above!';
    }
    if (err.code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Switch to "Sign In" above.';
    }
    if (err.code === 'auth/weak-password') {
      return 'Password should be at least 6 characters.';
    }
    return err.message || 'Authentication encountered an error. Please try again.';
  };

  // Real Google Sign-In
  const handleGoogleLogin = async () => {
    try {
      setIsLoggingIn(true);
      setAuthError(null);
      setLoginProvider('Google');
      await signInWithGoogle();
    } catch (err) {
      console.error("Google login error:", err);
      if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') {
        const message = getFriendlyAuthError(err);
        setAuthError(message);
        showToast(message, 'error');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Real Apple Sign-In
  const handleAppleLogin = async () => {
    try {
      setIsLoggingIn(true);
      setAuthError(null);
      setLoginProvider('Apple');
      await signInWithApple();
    } catch (err) {
      console.error("Apple login error:", err);
      if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') {
        const message = getFriendlyAuthError(err);
        setAuthError(message);
        showToast(message, 'error');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Real Email & Password Sign In / Sign Up
  const handleEmailAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    if (!password || password.length < 6) {
      showToast('Password must be at least 6 characters', 'info');
      return;
    }

    try {
      setIsLoggingIn(true);
      setAuthError(null);
      setLoginProvider(authMode === 'signup' ? 'Create Account' : 'Email Sign In');

      if (authMode === 'signup') {
        if (!fullName.trim()) {
          showToast('Please enter your full name', 'info');
          setIsLoggingIn(false);
          return;
        }
        await signUpWithEmail(fullName.trim(), email.trim(), password);
      } else {
        await signInWithEmail(email.trim(), password);
      }
    } catch (err) {
      console.error("Email auth error:", err);
      const msg = getFriendlyAuthError(err);
      setAuthError(msg);
      showToast(msg, 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Forgot password
  const handleForgotPassword = async () => {
    if (!email.trim() || !email.includes('@')) {
      showToast('Please type your email address first to reset password', 'info');
      return;
    }
    try {
      await handlePasswordReset(email.trim());
    } catch (err) {
      showToast(err.message || 'Failed to send password reset email', 'error');
    }
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    }}>
      
      {/* 1. Minimal Responsive Top Navigation */}
      <header style={{
        borderBottom: '1px solid #f1f5f9',
        padding: '0.85rem 1.25rem',
        backgroundColor: '#ffffff'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem'
        }}>
          
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}
          >
            <DrycleanPlusLogo size="md" />
          </a>

          {/* Header Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            
            {/* Prices & Services Button */}
            <button
              onClick={() => navigateTo('services-directory')}
              className="login-header-hide-mobile"
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.52rem 0.95rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#073B1B';
                e.currentTarget.style.color = '#073B1B';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.color = '#1e293b';
              }}
            >
              <Tag size={14} color="#073B1B" />
              <span>Prices & Services</span>
            </button>

            {/* Place Order / Book Collection */}
            <button
              onClick={openBookingWizard}
              style={{
                backgroundColor: '#FDE047',
                color: '#073B1B',
                border: 'none',
                padding: '0.52rem 1.05rem',
                borderRadius: '8px',
                fontWeight: 900,
                fontSize: '0.86rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)'
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef08a'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FDE047'}
            >
              Book
            </button>

            {/* Back to Home Button */}
            <button
              onClick={() => navigateTo('home')}
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.52rem 0.85rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#073B1B';
                e.currentTarget.style.color = '#073B1B';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.color = '#1e293b';
              }}
            >
              <ArrowLeft size={15} />
              <span>Home</span>
            </button>

          </div>

        </div>
      </header>

      {/* 2. Main Login Layout */}
      <main style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.5rem 1.25rem'
      }} className="login-main-wrapper">
        <div style={{
          width: '100%',
          maxWidth: '980px',
          display: 'grid',
          gridTemplateColumns: '1.05fr 1fr',
          gap: '3.5rem',
          alignItems: 'center'
        }} className="login-grid-container">
          
          {/* Left Column: Customer Enjoying Life Image with Warm Organic Backdrop */}
          <div className="login-hero-col" style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
          }}>
            {/* Warm Golden Organic Background Shape */}
            <div className="login-hero-img-box" style={{
              position: 'relative',
              width: '100%',
              maxWidth: '380px',
              aspectRatio: '1 / 1',
              borderRadius: '50%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(234, 179, 8, 0.25), 0 0 0 8px #fef9c3',
              backgroundColor: '#fef08a'
            }}>
              <img 
                src="/images/login-customer-relaxed.webp" 
                alt="Relaxed customer enjoying laundry-free lifestyle"
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>

            {/* Mobile Hero Trust Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#ecfdf5',
              color: '#065f46',
              border: '1px solid #a7f3d0',
              padding: '0.35rem 0.85rem',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              marginTop: '1rem'
            }} className="login-hero-pill">
              <Sparkles size={14} color="#059669" />
              <span>Doorstep Pickup • 24h Turnaround</span>
            </div>
          </div>

          {/* Right Column: Social Login Card & Form */}
          <div style={{ maxWidth: '420px', width: '100%', margin: '0 auto' }}>
            
            <h1 style={{
              fontSize: '1.65rem',
              fontWeight: 900,
              color: '#0f172a',
              marginBottom: '1.5rem',
              lineHeight: 1.25,
              fontFamily: "'Outfit', sans-serif"
            }} className="login-title">
              Log in or create an account
            </h1>

            {/* Auth Error Banner if any */}
            {authError && (
              <div style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                fontSize: '0.84rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                lineHeight: 1.4
              }}>
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{authError}</span>
              </div>
            )}

            {/* Social Login Buttons Stack (Facebook Removed, Real Google & Real Apple) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              
              {/* Real Google Login Button */}
              <button
                onClick={handleGoogleLogin}
                disabled={isLoggingIn}
                style={{
                  width: '100%',
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '0.8rem 1.15rem',
                  fontSize: '0.94rem',
                  fontWeight: 700,
                  cursor: isLoggingIn ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.18s ease',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)'
                }}
                onMouseEnter={e => {
                  if (!isLoggingIn) {
                    e.currentTarget.style.borderColor = '#cbd5e1';
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }
                }}
                onMouseLeave={e => {
                  if (!isLoggingIn) {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.backgroundColor = '#ffffff';
                  }
                }}
              >
                {/* Official Multi-Color Google "G" SVG */}
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* Real Apple Login Button */}
              <button
                onClick={handleAppleLogin}
                disabled={isLoggingIn}
                style={{
                  width: '100%',
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '0.8rem 1.15rem',
                  fontSize: '0.94rem',
                  fontWeight: 700,
                  cursor: isLoggingIn ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.18s ease',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)'
                }}
                onMouseEnter={e => {
                  if (!isLoggingIn) {
                    e.currentTarget.style.borderColor = '#cbd5e1';
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }
                }}
                onMouseLeave={e => {
                  if (!isLoggingIn) {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.backgroundColor = '#ffffff';
                  }
                }}
              >
                {/* Official Apple Logo SVG */}
                <svg width="20" height="20" viewBox="0 0 170 170" fill="#000000">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.85-11.7-14.42-6.19-9.9-10.9-20.78-14.13-32.65-3.23-11.87-4.85-23.01-4.85-33.43 0-14.45 3.73-26.37 11.2-35.77 7.46-9.4 16.7-14.2 27.7-14.42 5.02 0 10.3 1.25 15.86 3.76 5.56 2.5 9.4 3.76 11.53 3.76 1.9 0 5.86-1.32 11.87-3.97 6.01-2.65 11.38-3.79 16.12-3.41 12.58.63 22.75 5.34 30.5 14.13-11.05 6.72-16.45 16-16.2 27.85.25 9.27 3.8 17.08 10.65 23.42 6.85 6.35 15 9.77 24.46 10.28-2.12 6.53-4.76 13.06-7.92 19.59zM119.22 33.09c0-7.35 2.65-14.28 7.95-20.79 5.3-6.51 11.87-10.77 19.7-12.8 1.01 7.46-.96 14.45-5.91 20.97-4.95 6.52-11.66 10.77-20.14 12.76-.26-.14-1.6-.14-1.6-.14z" />
                </svg>
                <span>Continue with Apple</span>
              </button>

              {/* Email Login Button (Expands Interactive Form) */}
              <button
                onClick={() => setShowEmailForm(!showEmailForm)}
                style={{
                  width: '100%',
                  backgroundColor: showEmailForm ? '#ecfdf5' : '#ffffff',
                  color: showEmailForm ? '#073B1B' : '#0f172a',
                  border: showEmailForm ? '1.5px solid #073B1B' : '1.5px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '0.8rem 1.15rem',
                  fontSize: '0.94rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  transition: 'all 0.18s ease',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)'
                }}
                onMouseEnter={e => {
                  if (!showEmailForm) {
                    e.currentTarget.style.borderColor = '#cbd5e1';
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                  }
                }}
                onMouseLeave={e => {
                  if (!showEmailForm) {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.backgroundColor = '#ffffff';
                  }
                }}
              >
                <Mail size={19} color={showEmailForm ? '#073B1B' : '#64748b'} />
                <span>Continue with Email & Password</span>
              </button>

            </div>

            {/* Expandable Email Input Form with Sign In / Sign Up Tabs */}
            {showEmailForm && (
              <form onSubmit={handleEmailAuthSubmit} style={{
                marginTop: '1.15rem',
                padding: '1.25rem',
                backgroundColor: '#f8fafc',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                animation: 'fadeIn 0.2s ease forwards'
              }}>
                {/* Auth Mode Toggle Tabs */}
                <div style={{
                  display: 'flex',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '8px',
                  padding: '3px'
                }}>
                  <button
                    type="button"
                    onClick={() => { setAuthMode('signin'); setAuthError(null); }}
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: authMode === 'signin' ? '#ffffff' : 'transparent',
                      color: authMode === 'signin' ? '#073B1B' : '#64748b',
                      fontWeight: authMode === 'signin' ? 800 : 600,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      boxShadow: authMode === 'signin' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAuthMode('signup'); setAuthError(null); }}
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: authMode === 'signup' ? '#ffffff' : 'transparent',
                      color: authMode === 'signup' ? '#073B1B' : '#64748b',
                      fontWeight: authMode === 'signup' ? 800 : 600,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      boxShadow: authMode === 'signup' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    Create Account
                  </button>
                </div>

                {/* Full Name Field (Only in Sign Up mode) */}
                {authMode === 'signup' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '0.3rem' }}>
                      Full Name
                    </label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        placeholder="e.g. John Smith"
                        style={{
                          width: '100%',
                          padding: '0.65rem 0.85rem 0.65rem 2.2rem',
                          borderRadius: '8px',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.94rem',
                          outline: 'none',
                          backgroundColor: '#ffffff'
                        }}
                        onFocus={e => e.target.style.borderColor = '#073B1B'}
                        onBlur={e => e.target.style.borderColor = '#cbd5e1'}
                      />
                      <UserIcon size={16} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                    </div>
                  </div>
                )}

                {/* Email Address */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '0.3rem' }}>
                    Email Address
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem 0.65rem 2.2rem',
                        borderRadius: '8px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.94rem',
                        outline: 'none',
                        backgroundColor: '#ffffff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#073B1B'}
                      onBlur={e => e.target.style.borderColor = '#cbd5e1'}
                    />
                    <Mail size={16} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                      Password
                    </label>
                    {authMode === 'signin' && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#0284c7',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          padding: 0
                        }}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder={authMode === 'signup' ? 'Create a secure password (min 6 chars)' : 'Enter your password'}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem 0.65rem 2.2rem',
                        borderRadius: '8px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.94rem',
                        outline: 'none',
                        backgroundColor: '#ffffff'
                      }}
                      onFocus={e => e.target.style.borderColor = '#073B1B'}
                      onBlur={e => e.target.style.borderColor = '#cbd5e1'}
                    />
                    <Lock size={16} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  style={{
                    backgroundColor: '#073B1B',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: isLoggingIn ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    marginTop: '0.35rem',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => { if (!isLoggingIn) e.currentTarget.style.backgroundColor = '#052a14'; }}
                  onMouseLeave={e => { if (!isLoggingIn) e.currentTarget.style.backgroundColor = '#073B1B'; }}
                >
                  <span>{isLoggingIn ? 'Connecting...' : (authMode === 'signup' ? 'Create Account' : 'Sign In')}</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            )}

            {/* Seamless App Sync Notice */}
            <div style={{
              marginTop: '1.75rem',
              padding: '0.85rem 1rem',
              backgroundColor: '#f8fafc',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <ShieldCheck size={22} color="#059669" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>
                <strong style={{ color: '#0f172a' }}>Single Account for App & Web:</strong> Use the same Google or Apple ID you use on the iOS/Android app to automatically see your orders and wallet balance here.
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* 3. Minimal Responsive Footer */}
      <footer style={{
        borderTop: '1px solid #f1f5f9',
        padding: '1.25rem 1.25rem',
        backgroundColor: '#ffffff',
        fontSize: '0.8rem',
        color: '#64748b'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.85rem'
        }} className="login-footer-row">
          
          {/* Left: Copyright & Legal Notice */}
          <div>
            <div style={{ marginBottom: '0.15rem', color: '#475569' }}>
              All rights reserved. © DryClean Plus 2026.
            </div>
            <div>
              By visiting this page you agree to our{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                privacy policy
              </a>{' '}
              and{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                terms
              </a>
            </div>
          </div>

          {/* Right: Country Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#1e293b',
                cursor: 'pointer'
              }}
            >
              <span>🇬🇧</span>
              <span>{activeCountry}</span>
              <ChevronDown size={13} />
            </button>

            {isCountryDropdownOpen && (
              <div style={{
                position: 'absolute',
                bottom: '110%',
                right: 0,
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                padding: '0.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
                minWidth: '160px',
                zIndex: 10
              }}>
                {['United Kingdom', 'United States', 'Ireland', 'United Arab Emirates'].map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveCountry(c);
                      setIsCountryDropdownOpen(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.4rem 0.65rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: activeCountry === c ? '#ecfdf5' : 'transparent',
                      color: activeCountry === c ? '#073B1B' : '#334155',
                      fontWeight: activeCountry === c ? 800 : 500,
                      cursor: 'pointer',
                      fontSize: '0.8rem'
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </footer>

      {/* 4. Organic-Shape Custom WetCare® Loader Overlay */}
      {isLoggingIn && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(7, 59, 27, 0.72)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          animation: 'fadeIn 0.2s ease'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '28px',
            padding: '2.25rem 2rem',
            maxWidth: '360px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 30px 70px rgba(0,0,0,0.4)',
            border: '2px solid rgba(253, 224, 71, 0.4)',
            position: 'relative',
            animation: 'slideUp 0.25s ease'
          }}>
            {/* Matching Organic Shape Drum Spinner */}
            <div style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              backgroundColor: '#fef08a',
              margin: '0 auto 1.25rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 0 8px #fef9c3, 0 10px 25px rgba(234, 179, 8, 0.3)'
            }}>
              {/* Outer Spin Ring */}
              <div style={{
                position: 'absolute',
                inset: '-6px',
                borderRadius: '50%',
                border: '3px solid transparent',
                borderTopColor: '#073B1B',
                borderRightColor: '#10b981',
                animation: 'spin 1s linear infinite'
              }} />

              {/* Center Icon */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: '#073B1B',
                color: '#FDE047',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(7, 59, 27, 0.3)'
              }}>
                <Sparkles size={26} />
              </div>
            </div>

            <div style={{
              display: 'inline-block',
              backgroundColor: '#ecfdf5',
              color: '#065f46',
              border: '1px solid #a7f3d0',
              padding: '0.2rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.74rem',
              fontWeight: 800,
              marginBottom: '0.65rem',
              letterSpacing: '0.03em'
            }}>
              AUTHENTICATING WITH FIREBASE
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.4rem 0', fontFamily: "'Outfit', sans-serif" }}>
              Connecting to {loginProvider}...
            </h3>

            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
              Connecting your account with 100% perc-free eco care and 24h pickup routes.
            </p>
          </div>
        </div>
      )}

      {/* Responsive & Animation Styles */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 860px) {
          .login-grid-container {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .login-hero-img-box {
            max-width: 130px !important;
            box-shadow: 0 10px 25px -6px rgba(234, 179, 8, 0.25), 0 0 0 5px #fef9c3 !important;
          }
          .login-hero-pill {
            margin-top: 0.65rem !important;
          }
          .login-title {
            font-size: 1.4rem !important;
            text-align: center !important;
            margin-bottom: 1.15rem !important;
          }
          .login-header-hide-mobile {
            display: none !important;
          }
          .login-main-wrapper {
            padding: 1.5rem 1rem !important;
          }
          .login-footer-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>

    </div>
  );
}
