import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight,
  Phone,
  Sparkles,
  Smartphone,
  HelpCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';

export default function Navbar() {
  const { 
    totalItemCount, 
    setIsCartOpen, 
    openBookingWizard, 
    openTracker, 
    currentPage, 
    navigateTo,
    startLoginTransition,
    isLoggedIn,
    user,
    logoutUser
  } = useCart();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionNav = (hash) => {
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Fixed Header Container */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        zIndex: 100,
        boxShadow: isScrolled 
          ? '0 10px 30px -5px rgba(28, 97, 228, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.05)' 
          : '0 2px 8px rgba(0, 0, 0, 0.02)',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Top Banner (Collapses on Scroll, Expands on Top) */}
        <div style={{
          backgroundColor: '#1245B5',
          background: 'linear-gradient(90deg, #1C61E4 0%, #1245B5 100%)',
          color: '#ffffff',
          maxHeight: isScrolled ? '0px' : '40px',
          opacity: isScrolled ? 0 : 1,
          padding: isScrolled ? '0 1.25rem' : '0.4rem 1.25rem',
          overflow: 'hidden',
          fontSize: '0.8rem',
          fontWeight: 500,
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: 0
          }}>
            {/* Left: Promo Code */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Sparkles size={14} color="#FDE047" />
              <span>
                <strong>20% OFF</strong> on your first pickup. Code:{' '}
                <span style={{ color: '#FDE047', fontWeight: 800 }}>FRESH20</span>
              </span>
            </div>

            {/* Right: Download App & Support */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', fontSize: '0.78rem' }} className="top-banner-right">
              <a 
                href="#faq" 
                onClick={(e) => { e.preventDefault(); handleSectionNav('#faq'); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#ffffff', opacity: 0.95 }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.95'}
              >
                <span>Download App</span>
              </a>
              <span style={{ opacity: 0.4 }}>|</span>
              <a 
                href="#faq" 
                onClick={(e) => { e.preventDefault(); handleSectionNav('#faq'); }}
                style={{ color: '#ffffff', opacity: 0.95 }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.95'}
              >
                Help & Support
              </a>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <header style={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.96)' : '#ffffff',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: isScrolled ? '1px solid rgba(7, 59, 27, 0.12)' : '1px solid #f1f5f9',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '54px' : '70px',
            transition: 'height 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}>
            
            {/* Left Area: Brand Logo + Generous Spaced Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2.75rem' }}>
              
              {/* Brand Logo (Navigates to Home) */}
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}
              >
                <DrycleanPlusLogo size={isScrolled ? "sm" : "md"} />
              </a>

              {/* Desktop Navigation Links (Clean & Direct, No Dropdowns, No Underlines) */}
              <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2.1rem' }}>
                
                {/* How It Works Link */}
                <button
                  onClick={() => navigateTo('how-it-works')}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontWeight: 600,
                    fontSize: isScrolled ? '0.88rem' : '0.94rem',
                    color: '#334155',
                    cursor: 'pointer',
                    padding: '0.4rem 0',
                    transition: 'color 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#073B1B'}
                  onMouseLeave={e => e.currentTarget.style.color = '#334155'}
                >
                  How it works
                </button>

                {/* Prices & Services Direct Link (No Dropdown) */}
                <button
                  onClick={() => navigateTo('services-directory')}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontWeight: currentPage === 'services-directory' || currentPage === 'pricing' ? 800 : 600,
                    fontSize: isScrolled ? '0.88rem' : '0.94rem',
                    color: currentPage === 'services-directory' || currentPage === 'pricing' ? '#1C61E4' : '#334155',
                    cursor: 'pointer',
                    padding: '0.4rem 0',
                    transition: 'color 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#1C61E4'}
                  onMouseLeave={e => e.currentTarget.style.color = currentPage === 'services-directory' || currentPage === 'pricing' ? '#1C61E4' : '#334155'}
                >
                  Prices & Services
                </button>

                {/* Prepaid Packs Direct Link */}
                <button
                  onClick={() => navigateTo('prepaid-packs')}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontWeight: currentPage === 'prepaid-packs' ? 800 : 600,
                    fontSize: isScrolled ? '0.88rem' : '0.94rem',
                    color: currentPage === 'prepaid-packs' ? '#1C61E4' : '#334155',
                    cursor: 'pointer',
                    padding: '0.4rem 0',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    transition: 'color 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#1C61E4'}
                  onMouseLeave={e => e.currentTarget.style.color = currentPage === 'prepaid-packs' ? '#1C61E4' : '#334155'}
                >
                  <span>Prepaid Packs</span>
                  <span style={{
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.12rem 0.45rem',
                    borderRadius: '9999px',
                    border: '1px solid #FDE68A'
                  }}>
                    SAVE 20%
                  </span>
                </button>

                {/* About Us Link */}
                <button
                  onClick={() => navigateTo('about')}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontWeight: currentPage === 'about' ? 800 : 600,
                    fontSize: isScrolled ? '0.88rem' : '0.94rem',
                    color: currentPage === 'about' ? '#073B1B' : '#334155',
                    cursor: 'pointer',
                    padding: '0.4rem 0',
                    transition: 'color 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#073B1B'}
                  onMouseLeave={e => e.currentTarget.style.color = currentPage === 'about' ? '#073B1B' : '#334155'}
                >
                  About us
                </button>

                {/* Business / Commercial Link */}
                <a 
                  href="#commercial" 
                  onClick={(e) => { e.preventDefault(); handleSectionNav('#commercial'); }}
                  className="nav-link" 
                  style={{ 
                    fontWeight: 600, 
                    fontSize: isScrolled ? '0.88rem' : '0.94rem', 
                    color: '#334155', 
                    transition: 'color 0.15s ease' 
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#073B1B'}
                  onMouseLeave={e => e.currentTarget.style.color = '#334155'}
                >
                  For business
                </a>
              </nav>

            </div>

            {/* Right Action Area: Track Order, Cart & Book Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }} className="nav-right-actions">
              
              {/* Track Order Button (Hidden on Mobile Header, Available in Hamburger Menu) */}
              <button
                onClick={() => openTracker()}
                className="track-order-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: isScrolled ? '0.35rem 0.75rem' : '0.45rem 0.95rem',
                  fontSize: isScrolled ? '0.8rem' : '0.84rem',
                  fontWeight: 700,
                  color: '#065f46',
                  backgroundColor: '#ecfdf5',
                  border: '1px solid #bbf7d0',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#d1fae5';
                  e.currentTarget.style.borderColor = '#86efac';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#ecfdf5';
                  e.currentTarget.style.borderColor = '#bbf7d0';
                }}
                aria-label="Track existing order"
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                <span className="track-text-full">Track Order</span>
                <span className="track-text-short">Track</span>
              </button>

              {/* Cart / Basket Icon Button (Hidden on Mobile Header) */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="header-cart-btn"
                style={{
                  position: 'relative',
                  background: 'none',
                  border: 'none',
                  padding: '0.35rem',
                  cursor: 'pointer',
                  color: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="View basket"
              >
                <ShoppingBag size={isScrolled ? 20 : 22} />
                {totalItemCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#0284c7',
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #ffffff'
                  }}>
                    {totalItemCount}
                  </span>
                )}
              </button>

              {/* Log in / Dashboard Portal Button */}
              {isLoggedIn ? (
                <button
                  onClick={() => navigateTo('dashboard')}
                  className="header-login-btn"
                  style={{
                    backgroundColor: '#ecfdf5',
                    border: '1px solid #a7f3d0',
                    fontWeight: 800,
                    fontSize: isScrolled ? '0.82rem' : '0.86rem',
                    color: '#065f46',
                    cursor: 'pointer',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#d1fae5'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ecfdf5'}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                  <span>My Portal</span>
                </button>
              ) : (
                <button
                  onClick={() => startLoginTransition('login')}
                  className="header-login-btn"
                  style={{
                    background: 'none',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: isScrolled ? '0.86rem' : '0.92rem',
                    color: '#334155',
                    cursor: 'pointer',
                    padding: '0.4rem 0.65rem',
                    borderRadius: '6px',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#073B1B';
                    e.currentTarget.style.backgroundColor = '#f1f5f9';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = '#334155';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  Log in
                </button>
              )}

              {/* Book a Pickup Button */}
              <button
                onClick={() => openBookingWizard()}
                className="btn btn-primary header-book-btn"
                style={{
                  background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: isScrolled ? '0.84rem' : '0.9rem',
                  padding: isScrolled ? '0.45rem 1.15rem' : '0.6rem 1.45rem',
                  borderRadius: '10px',
                  boxShadow: '0 4px 14px rgba(28, 97, 228, 0.3)',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <span className="book-btn-full">Book a Pickup</span>
                <span className="book-btn-short">Book</span>
              </button>

              {/* Mobile Hamburger Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="mobile-menu-btn"
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '0.4rem',
                  cursor: 'pointer',
                  color: '#073B1B',
                  display: 'none',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>

          {/* Mobile Drawer Navigation Menu */}
          {isMobileMenuOpen && (
            <div style={{
              backgroundColor: '#ffffff',
              borderTop: '1px solid #f1f5f9',
              padding: '1.25rem 1.5rem',
              boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('how-it-works');
                  }}
                  style={{ 
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    color: '#073B1B', 
                    padding: '0.3rem 0',
                    cursor: 'pointer' 
                  }}
                >
                  How It Works
                </button>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('services-directory');
                  }}
                  style={{ 
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    color: '#073B1B', 
                    padding: '0.3rem 0',
                    cursor: 'pointer' 
                  }}
                >
                  Prices & Services
                </button>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('prepaid-packs');
                  }}
                  style={{ 
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    color: '#1C61E4', 
                    padding: '0.3rem 0',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Prepaid Packs</span>
                  <span style={{
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.12rem 0.45rem',
                    borderRadius: '9999px',
                    border: '1px solid #FDE68A'
                  }}>
                    SAVE 20%
                  </span>
                </button>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigateTo('about');
                  }}
                  style={{ 
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    fontWeight: currentPage === 'about' ? 800 : 600, 
                    fontSize: '0.95rem', 
                    color: currentPage === 'about' ? '#073B1B' : '#1e293b', 
                    padding: '0.3rem 0',
                    cursor: 'pointer' 
                  }}
                >
                  About us
                </button>
                {isLoggedIn ? (
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigateTo('dashboard');
                    }}
                    style={{ 
                      textAlign: 'left',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      borderRadius: '8px',
                      fontWeight: 800, 
                      fontSize: '0.92rem', 
                      color: '#065f46', 
                      padding: '0.55rem 0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                    <span>My Account ({user?.name || 'Shajedur'})</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      startLoginTransition('login');
                    }}
                    style={{ 
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      fontWeight: 700, 
                      fontSize: '0.95rem', 
                      color: '#0284c7', 
                      padding: '0.3rem 0',
                      cursor: 'pointer' 
                    }}
                  >
                    Log in / Create account
                  </button>
                )}
                <a 
                  href="#commercial" 
                  onClick={(e) => { e.preventDefault(); handleSectionNav('#commercial'); }}
                  style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1e293b', padding: '0.3rem 0' }}
                >
                  For business
                </a>
                
                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {/* Track Order in Hamburger Drawer */}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openTracker();
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: '#ecfdf5',
                      color: '#065f46',
                      border: '1.5px solid #a7f3d0',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                    <span>Track Existing Order</span>
                  </button>

                  {/* View Shopping Basket (if items exist) */}
                  {totalItemCount > 0 && (
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsCartOpen(true);
                      }}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '10px',
                        backgroundColor: '#f0f9ff',
                        color: '#0369a1',
                        border: '1.5px solid #bae6fd',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <ShoppingBag size={17} />
                      <span>View Basket ({totalItemCount} items)</span>
                    </button>
                  )}

                  {/* Schedule Pickup Button */}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openBookingWizard();
                    }}
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      backgroundColor: '#073B1B',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '0.95rem'
                    }}
                  >
                    Schedule Pickup Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Spacer so the page content naturally starts below the fixed header */}
      <div style={{ height: isScrolled ? '54px' : '108px', transition: 'height 0.3s ease' }} className="fixed-header-spacer" />

      <style>{`
        .track-text-short { display: none; }
        .book-btn-short { display: none; }

        @media (max-width: 960px) {
          .desktop-nav {
            display: none !important;
          }
          .track-order-btn {
            display: none !important;
          }
          .header-cart-btn {
            display: none !important;
          }
          .header-login-btn {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .nav-right-actions {
            gap: 0.55rem !important;
          }
          .top-banner-right { display: none !important; }
          .book-btn-full { display: none !important; }
          .book-btn-short { display: inline !important; }
          .fixed-header-spacer {
            height: 94px !important;
          }
        }
      `}</style>
    </>
  );
}
