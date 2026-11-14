import React, { useState } from 'react';
import { 
  Tag, 
  Menu as MenuIcon, 
  X, 
  ShieldCheck, 
  RotateCcw, 
  Heart, 
  Star, 
  Package, 
  Percent, 
  ChevronRight, 
  ChevronDown, 
  Smartphone, 
  Plus, 
  LogOut, 
  Share2, 
  Sparkles, 
  Check, 
  Clock, 
  ArrowRight,
  Truck,
  Shirt,
  Crown,
  Zap,
  Gift,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';

export default function DashboardPage() {
  const { 
    user, 
    userOrders,
    logoutUser, 
    navigateTo, 
    openBookingWizard, 
    openTracker, 
    openServicePricelist, 
    addToCart,
    showToast,
    isPlusMember,
    setIsPlusMember
  } = useCart();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'wallet' | 'prepaid' | 'subscriptions'
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [activeCountry, setActiveCountry] = useState('United Kingdom');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState(false);

  // Copy referral code
  const handleCopyReferral = () => {
    navigator.clipboard?.writeText(user?.referralCode || 'DC-8YC');
    showToast("Referral code copied to clipboard!");
  };

  const handleClaimPromo = () => {
    setAppliedPromo(true);
    showToast("10% discount applied to your next collection!");
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: '#0f172a'
    }}>

      {/* 1. TOP HEADER (Exact Match with Screenshot 2) */}
      <header style={{
        borderBottom: '1px solid #f1f5f9',
        padding: '0.85rem 1.5rem',
        backgroundColor: '#ffffff',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          
          {/* Left Brand Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}
          >
            <DrycleanPlusLogo size="md" />
          </a>

          {/* Right Header Navigation Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            
            {/* Place order Button */}
            <button
              onClick={openBookingWizard}
              style={{
                background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '0.62rem 1.45rem',
                borderRadius: '8px',
                fontWeight: 900,
                fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                boxShadow: '0 4px 14px rgba(28, 97, 228, 0.3)'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(135deg, #3282F8 0%, #1C61E4 100%)'}
              onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)'}
            >
              Place order
            </button>

            {/* Prices & Services Button */}
            <button
              onClick={() => navigateTo('services-directory')}
              className="dash-header-hide-sm"
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.58rem 1.15rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#1C61E4';
                e.currentTarget.style.color = '#1C61E4';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.color = '#1e293b';
              }}
            >
              <Tag size={15} color="#1C61E4" />
              <span>Prices & Services</span>
            </button>

            {/* Menu Drawer Toggle Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.58rem 1.05rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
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
              <MenuIcon size={16} />
              <span>Menu</span>
            </button>

          </div>

        </div>
      </header>

      {/* 2. MAIN DASHBOARD CONTENT (2-Column Grid matching Screenshot 2, 3, 4) */}
      <main style={{
        flex: 1,
        maxWidth: '1240px',
        width: '100%',
        margin: '0 auto',
        padding: '2.5rem 1.5rem 4rem 1.5rem'
      }} className="dash-main-container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '3.5rem',
          alignItems: 'start'
        }} className="dash-grid-layout">

          {/* LEFT COLUMN: My orders Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h1 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: 0,
                fontFamily: "'Outfit', sans-serif"
              }}>
                My orders
              </h1>
              {userOrders && userOrders.length > 0 && (
                <span style={{
                  backgroundColor: '#ecfdf5',
                  color: '#065f46',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  padding: '0.3rem 0.85rem',
                  borderRadius: '9999px',
                  border: '1px solid #a7f3d0'
                }}>
                  {userOrders.length} {userOrders.length === 1 ? 'Live Order' : 'Live Orders'} Synchronized
                </span>
              )}
            </div>

            {/* If user has real orders from Firestore */}
            {userOrders && userOrders.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {userOrders.map((ord, idx) => {
                  const bd = ord.bookingData || {};
                  const status = (ord.status || 'pending').toLowerCase();
                  const statusConfig = {
                    pending: { label: 'Order Placed', color: '#b45309', bg: '#fef3c7' },
                    confirmed: { label: 'Confirmed', color: '#1e40af', bg: '#dbeafe' },
                    in_transit: { label: 'Van in Transit', color: '#0369a1', bg: '#e0f2fe' },
                    collected: { label: 'Collected', color: '#0369a1', bg: '#e0f2fe' },
                    processing: { label: 'Cleaning & Care', color: '#6d28d9', bg: '#f3e8ff' },
                    cleaning: { label: 'Cleaning & Care', color: '#6d28d9', bg: '#f3e8ff' },
                    ready: { label: 'Ready for Delivery', color: '#047857', bg: '#d1fae5' },
                    out_for_delivery: { label: 'Out for Delivery', color: '#c2410c', bg: '#ffedd5' },
                    delivered: { label: 'Delivered', color: '#065f46', bg: '#ecfdf5' },
                    completed: { label: 'Completed', color: '#065f46', bg: '#ecfdf5' }
                  };
                  const st = statusConfig[status] || { label: ord.status || 'Active', color: '#047857', bg: '#ecfdf5' };
                  const orderNum = ord.orderId || ord.id || `DC-${idx}`;
                  const total = ord.transactionAmount || bd.totalPrice || 0;
                  const selectedItemsMap = bd.selectedItems || {};
                  const itemCount = Object.keys(selectedItemsMap).length || 1;

                  return (
                    <div key={ord.id || idx} style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '18px',
                      padding: '1.45rem 1.6rem',
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                      transition: 'all 0.18s ease'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <span className="pulse-dot" style={{ backgroundColor: st.color }}></span>
                          <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.05rem', fontFamily: "'Outfit', sans-serif" }}>
                            Order #{orderNum}
                          </span>
                        </div>
                        <span style={{
                          backgroundColor: st.bg,
                          color: st.color,
                          padding: '0.28rem 0.8rem',
                          borderRadius: '9999px',
                          fontSize: '0.78rem',
                          fontWeight: 800
                        }}>
                          {st.label}
                        </span>
                      </div>

                      {/* Order Schedule & Amount Grid */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                        gap: '0.85rem',
                        padding: '0.9rem',
                        backgroundColor: '#f8fafc',
                        borderRadius: '12px',
                        margin: '0.85rem 0'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Collection</div>
                          <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.86rem', marginTop: '3px' }}>
                            {bd.collectionDate || 'Scheduled'}
                          </div>
                          {bd.collectionTime && (
                            <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{bd.collectionTime}</div>
                          )}
                        </div>

                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Delivery</div>
                          <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.86rem', marginTop: '3px' }}>
                            {bd.deliveryDate || 'Scheduled'}
                          </div>
                          {bd.deliveryTime && (
                            <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{bd.deliveryTime}</div>
                          )}
                        </div>

                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Total Amount</div>
                          <div style={{ color: '#073B1B', fontWeight: 900, fontSize: '1.05rem', marginTop: '2px' }}>
                            £{Number(total).toFixed(2)}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                            {bd.paymentStatus === 'paid' ? 'Paid' : 'Pay on Delivery'}
                          </div>
                        </div>
                      </div>

                      {/* Items Summary & Action */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '0.85rem',
                        flexWrap: 'wrap',
                        gap: '0.75rem'
                      }}>
                        <div style={{ fontSize: '0.82rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Shirt size={15} color="#059669" />
                          <span>{itemCount} {itemCount === 1 ? 'service item' : 'service items'} • 100% Perc-Free Organic Care</span>
                        </div>

                        <button
                          onClick={() => openTracker(orderNum)}
                          style={{
                            background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                            color: '#ffffff',
                            border: 'none',
                            padding: '0.52rem 1.15rem',
                            borderRadius: '8px',
                            fontWeight: 800,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            boxShadow: '0 4px 12px rgba(28, 97, 228, 0.25)'
                          }}
                        >
                          <Truck size={14} />
                          <span>Track Live Delivery</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Empty State Card when user has 0 orders */
              <div style={{
                fontSize: '0.98rem',
                color: '#334155',
                padding: '1.5rem 0',
                lineHeight: 1.6
              }}>
                <span>You don't have any active orders. </span>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); openBookingWizard(); }}
                  style={{
                    color: '#0284c7',
                    fontWeight: 700,
                    textDecoration: 'none',
                    borderBottom: '1.5px solid #0284c7'
                  }}
                >
                  Book now
                </a>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Widgets Stack (Screenshot 2, 3, 4) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* WIDGET 1: Refer a friend (Screenshot 2) */}
            <div style={{
              backgroundColor: '#FFF1F2',
              borderRadius: '20px',
              padding: '1.65rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid #FFE4E6'
            }}>
              <div style={{ maxWidth: '240px' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: '#1E3A8A',
                  marginBottom: '0.4rem',
                  fontFamily: "'Outfit', sans-serif"
                }}>
                  Refer a friend
                </h3>
                <p style={{
                  fontSize: '0.84rem',
                  color: '#334155',
                  lineHeight: 1.45,
                  margin: '0 0 1rem 0'
                }}>
                  Your friend gets 15% off with <strong>{user?.referralCode || 'DC-8YC'}</strong> - you earn £15.00 on their first order!
                </p>

                <button
                  onClick={handleCopyReferral}
                  style={{
                    backgroundColor: '#1E3A8A',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.62rem 1.35rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    boxShadow: '0 2px 6px rgba(30, 58, 138, 0.25)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1e40af'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1E3A8A'}
                >
                  Invite friends
                </button>
              </div>

              {/* 3D Gift Box Graphic */}
              <div style={{
                width: '95px',
                height: '95px',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{
                  width: '74px',
                  height: '74px',
                  backgroundColor: '#0284c7',
                  borderRadius: '16px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 24px rgba(2, 132, 199, 0.35)',
                  transform: 'rotate(-6deg)'
                }}>
                  {/* Ribbon cross */}
                  <div style={{ position: 'absolute', width: '100%', height: '12px', backgroundColor: '#FDE047' }} />
                  <div style={{ position: 'absolute', height: '100%', width: '12px', backgroundColor: '#FDE047' }} />
                  {/* Bow */}
                  <div style={{
                    position: 'absolute',
                    top: '-10px',
                    width: '28px',
                    height: '14px',
                    borderRadius: '8px',
                    backgroundColor: '#FDE047',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                  }} />
                </div>
              </div>
            </div>

            {/* WIDGET 2: Promotions (App-Style Coupon Ticket) */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.85rem'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                  Promotions
                </h3>
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); showToast("Active vouchers automatically applied at checkout"); }}
                  style={{ color: '#1C61E4', fontSize: '0.86rem', fontWeight: 700, textDecoration: 'none' }}
                >
                  See all
                </a>
              </div>

              {/* Coupon Ticket Card */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '1.45rem',
                border: '1.5px solid #E2E8F0',
                boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                position: 'relative'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    backgroundColor: '#EFF6FF',
                    color: '#1C61E4',
                    border: '1px solid #BFDBFE',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem'
                  }}>
                    <Tag size={12} color="#1C61E4" />
                    <span>LIMITED OFFER</span>
                  </div>

                  <h4 style={{
                    fontSize: '1.18rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    margin: '0 0 0.35rem 0',
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    10% Off Mixed Wash & Fold
                  </h4>

                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 0.85rem 0', lineHeight: 1.4 }}>
                    Use code <strong style={{ color: '#0f172a' }}>DRYCLEAN10</strong> on collection orders over £20.
                  </p>

                  <button
                    onClick={handleClaimPromo}
                    style={{
                      background: appliedPromo ? '#059669' : 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.52rem 1.15rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      boxShadow: '0 2px 8px rgba(28, 97, 228, 0.25)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {appliedPromo ? <Check size={14} /> : <Zap size={14} />}
                    <span>{appliedPromo ? "Claimed ✓" : "Claim now"}</span>
                  </button>
                </div>

                {/* Vector Discount Circle */}
                <div style={{
                  width: '74px',
                  height: '74px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid #BFDBFE'
                }}>
                  <Percent size={32} color="#1C61E4" />
                </div>
              </div>
            </div>

            {/* WIDGET 3: Buy prepaid packs (App-Style Gradients & Vector Icons) */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.85rem'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                  Buy prepaid packs
                </h3>
                <button
                  type="button"
                  onClick={() => navigateTo('prepaid-packs')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#1C61E4',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  See all
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  {
                    title: "Shirts Prepaid Pack",
                    subtitle: "10x Washed & Hand-Pressed • £2.79 / shirt",
                    save: "Save 19%",
                    saveColor: '#92400e',
                    saveBg: '#fef3c7',
                    icon: <Shirt size={20} color="#ffffff" />,
                    gradient: 'linear-gradient(135deg, #B33A0B 0%, #D1470D 100%)',
                    price: "£27.90",
                    action: () => {
                      if (typeof addToCart === 'function') {
                        addToCart({ id: 'pack-shirts', name: 'Shirts Prepaid Pack (10 Shirts)', price: 27.90, category: 'Prepaid Pack' });
                      } else {
                        showToast("Added Shirts Prepaid Pack (10 Shirts) to basket!");
                      }
                    }
                  },
                  {
                    title: "Wash & Fold Bundle",
                    subtitle: "5x Standard Bags (up to 30kg) • £16.00 / bag",
                    save: "Save 15%",
                    saveColor: '#065f46',
                    saveBg: '#ecfdf5',
                    icon: <Package size={20} color="#ffffff" />,
                    gradient: 'linear-gradient(135deg, #0A1F52 0%, #14409A 100%)',
                    price: "£79.99",
                    action: () => {
                      if (typeof addToCart === 'function') {
                        addToCart({ id: 'pack-wash', name: 'Wash & Fold Prepaid Bundle (5 Bags)', price: 79.99, category: 'Prepaid Pack' });
                      } else {
                        showToast("Added 5x Wash & Fold Prepaid Bundle to basket!");
                      }
                    }
                  },
                  {
                    title: "Trousers & Suits Pack",
                    subtitle: "5x Trousers or 2x 2-Piece Suits",
                    save: "Save 20%",
                    saveColor: '#5b21b6',
                    saveBg: '#f5f3ff',
                    icon: <Layers size={20} color="#ffffff" />,
                    gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
                    price: "£39.00",
                    action: () => {
                      if (typeof addToCart === 'function') {
                        addToCart({ id: 'pack-trousers', name: 'Trousers & Suits Prepaid Pack', price: 39.00, category: 'Prepaid Pack' });
                      } else {
                        showToast("Added Trousers & Suits Prepaid Pack to basket!");
                      }
                    }
                  }
                ].map((pack, idx) => (
                  <div
                    key={idx}
                    onClick={pack.action}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: '16px',
                      padding: '0.95rem 1.15rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = '#1C61E4';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(28, 97, 228, 0.08)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.02)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: pack.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
                      }}>
                        {pack.icon}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2px' }}>
                          <span style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a' }}>
                            {pack.title}
                          </span>
                          <span style={{
                            backgroundColor: pack.saveBg,
                            color: pack.saveColor,
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '0.12rem 0.45rem',
                            borderRadius: '4px'
                          }}>
                            {pack.save}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                          {pack.subtitle}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 900, fontSize: '0.94rem', color: '#073B1B' }}>
                        {pack.price}
                      </span>
                      <ChevronRight size={18} color="#94a3b8" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WIDGET 4: Get the App (App Store & Google Play Official Links, No QR Code) */}
            <div style={{
              background: 'linear-gradient(135deg, #071A45 0%, #030D24 100%)',
              borderRadius: '20px',
              padding: '1.75rem 1.6rem',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 10px 30px rgba(7, 26, 69, 0.35)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8'
                }}>
                  <Smartphone size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                    DryClean Plus Mobile App
                  </h4>
                  <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Available on iOS & Android
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.84rem', color: '#cbd5e1', margin: '0 0 1.25rem 0', lineHeight: 1.45 }}>
                Order in 2 taps, track your driver's electric van on live GPS, and manage wardrobe care anywhere.
              </p>

              {/* Direct Official Store Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.15rem' }}>
                {/* Google Play */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: '1 1 140px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>GET IT ON</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>Google Play</div>
                  </div>
                </a>

                {/* Apple App Store */}
                <a
                  href="https://apps.apple.com/pk/app/drycleanplus/id6797293315"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: '1 1 140px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
                >
                  <svg width="20" height="20" viewBox="0 0 170 170" fill="#ffffff">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.85-11.7-14.42-6.19-9.9-10.9-20.78-14.13-32.65-3.23-11.87-4.85-23.01-4.85-33.43 0-14.45 3.73-26.37 11.2-35.77 7.46-9.4 16.7-14.2 27.7-14.42 5.02 0 10.3 1.25 15.86 3.76 5.56 2.5 9.4 3.76 11.53 3.76 1.9 0 5.86-1.32 11.87-3.97 6.01-2.65 11.38-3.79 16.12-3.41 12.58.63 22.75 5.34 30.5 14.13-11.05 6.72-16.45 16-16.2 27.85.25 9.27 3.8 17.08 10.65 23.42 6.85 6.35 15 9.77 24.46 10.28-2.12 6.53-4.76 13.06-7.92 19.59zM119.22 33.09c0-7.35 2.65-14.28 7.95-20.79 5.3-6.51 11.87-10.77 19.7-12.8 1.01 7.46-.96 14.45-5.91 20.97-4.95 6.52-11.66 10.77-20.14 12.76-.26-.14-1.6-.14-1.6-.14z" />
                  </svg>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Download on the</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>App Store</div>
                  </div>
                </a>
              </div>

              {/* Three Trust Pills */}
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.85rem' }}>
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Truck size={13} color="#38bdf8" /> Live GPS
                </span>
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Clock size={13} color="#38bdf8" /> 24h Turnaround
                </span>
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldCheck size={13} color="#38bdf8" /> 100% Eco-Care
                </span>
              </div>
            </div>

            {/* WIDGET 5: DryClean Plus+ Membership (Matches App's membership_screen.dart) */}
            <div style={{
              background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
              borderRadius: '20px',
              padding: '1.75rem 1.65rem',
              color: '#ffffff',
              boxShadow: '0 10px 25px rgba(28, 97, 228, 0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Background ambient circle */}
              <div style={{
                position: 'absolute',
                right: '-30px',
                top: '-30px',
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.08)',
                pointerEvents: 'none'
              }} />

              {/* Header Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: 'rgba(253, 224, 71, 0.18)',
                color: '#FDE047',
                border: '1px solid rgba(253, 224, 71, 0.35)',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                marginBottom: '0.75rem'
              }}>
                <Crown size={14} color="#FDE047" />
                <span>VIP CLUB MEMBERSHIP</span>
              </div>

              <h4 style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: '0 0 0.35rem 0',
                fontFamily: "'Outfit', sans-serif"
              }}>
                DryClean Plus+
              </h4>

              <p style={{
                fontSize: '0.86rem',
                color: '#E0F2FE',
                margin: '0 0 1rem 0',
                lineHeight: 1.45
              }}>
                Skip the service fee for just <strong>£3.99 / month</strong> (or £2.99/mo billed annually).
              </p>

              {/* Member Benefits List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#ffffff' }}>
                  <Check size={15} color="#8CF0BC" />
                  <span>Free doorstep collection & delivery on every order</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#ffffff' }}>
                  <Check size={15} color="#8CF0BC" />
                  <span>15% VIP discount on all dry cleaning & alterations</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#ffffff' }}>
                  <Check size={15} color="#8CF0BC" />
                  <span>Priority morning & evening electric van slots</span>
                </div>
              </div>

              {/* Toggle Membership CTA Button */}
              <button
                onClick={() => {
                  setIsPlusMember(!isPlusMember);
                  showToast(isPlusMember ? "DryClean Plus+ cancelled" : "Welcome to DryClean Plus+ VIP Club!");
                }}
                style={{
                  backgroundColor: isPlusMember ? '#8CF0BC' : '#FDE047',
                  color: '#073B1B',
                  border: 'none',
                  padding: '0.65rem 1.35rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
              >
                {isPlusMember ? <Check size={16} /> : <Crown size={16} />}
                <span>{isPlusMember ? "Active VIP Member (Click to Cancel)" : "Join for £3.99 / month"}</span>
              </button>
            </div>

          </div>

        </div>

      </main>

      {/* 3. MINIMAL SUB-FOOTER (Screenshot 4) */}
      <footer style={{
        borderTop: '1px solid #f1f5f9',
        padding: '1.75rem 1.5rem',
        backgroundColor: '#ffffff',
        fontSize: '0.82rem',
        color: '#64748b'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }} className="dash-footer-row">
          
          {/* Left Legal & Notice */}
          <div>
            <div style={{ marginBottom: '0.2rem', color: '#475569' }}>
              All rights reserved. © DryClean Plus 2026.
            </div>
            <div>
              By visiting this page you agree to our{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                privacy policy
              </a>{' '}
              and{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                terms & conditions
              </a>
            </div>
          </div>

          {/* Right Country Selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsCountryOpen(!isCountryOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                padding: '0.45rem 0.95rem',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#1e293b',
                cursor: 'pointer'
              }}
            >
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: '#1E3A8A',
                color: '#ffffff',
                fontSize: '0.62rem',
                fontWeight: 900
              }}>UK</span>
              <span>{activeCountry}</span>
              <ChevronDown size={14} />
            </button>

            {isCountryOpen && (
              <div style={{
                position: 'absolute',
                bottom: '115%',
                right: 0,
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                padding: '0.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
                minWidth: '165px',
                zIndex: 10
              }}>
                {['United Kingdom', 'United States', 'Ireland', 'United Arab Emirates'].map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveCountry(c);
                      setIsCountryOpen(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.45rem 0.75rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: activeCountry === c ? '#ecfdf5' : 'transparent',
                      color: activeCountry === c ? '#073B1B' : '#334155',
                      fontWeight: activeCountry === c ? 800 : 500,
                      cursor: 'pointer',
                      fontSize: '0.82rem'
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

      {/* 4. SLIDE-OUT RIGHT DRAWER MENU (Exact Match with Screenshot 1) */}
      {isDrawerOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(3px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.15s ease'
          }}
          onClick={() => setIsDrawerOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: '360px',
              maxWidth: '85vw',
              height: '100%',
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.75rem 1.5rem',
              boxShadow: '-10px 0 35px rgba(0,0,0,0.15)',
              animation: 'slideLeft 0.22s ease forwards',
              overflowY: 'auto'
            }}
          >
            {/* Top Close Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button
                onClick={() => setIsDrawerOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0f172a',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                aria-label="Close Menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* User Greeting with Avatar & Email */}
            <div style={{ marginBottom: '2rem', paddingLeft: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || user.name || "Customer"}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #FDE047',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                  />
                ) : (
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    backgroundColor: '#073B1B',
                    color: '#FDE047',
                    fontWeight: 900,
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(7, 59, 27, 0.25)'
                  }}>
                    {(user?.displayName || user?.name || user?.email || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 500 }}>
                    Hi,
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>
                    {user?.displayName || user?.name || "Customer"}
                  </div>
                  {user?.email && (
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                      {user.email}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Menu Links (Screenshot 1) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
              
              {/* My Orders (Active Link) */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigateTo('dashboard');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: '#f8fafc',
                  color: '#0f172a',
                  fontWeight: 800,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <ShieldCheck size={20} color="#64748b" />
                <span>My orders</span>
              </button>

              {/* Prices & Services */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigateTo('services-directory');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Tag size={20} color="#64748b" />
                <span>Prices & Services</span>
              </button>

              {/* Repeat orders */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  openBookingWizard();
                  showToast("Re-ordered previous bag preferences!");
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <RotateCcw size={20} color="#64748b" />
                <span>Repeat orders</span>
              </button>

              {/* Section Subtitle */}
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#94a3b8',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: '1.25rem',
                marginBottom: '0.35rem',
                paddingLeft: '0.85rem'
              }}>
                SAVE WITH DRYCLEAN PLUS
              </div>

              {/* My wallet (Highlighted Gold Pill in Screenshot 1) */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  showToast(`Wallet Balance: £${(user?.walletBalance ?? 0).toFixed(2)} available`);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: '#FEF08A',
                  color: '#073B1B',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: '0 2px 6px rgba(254, 240, 138, 0.4)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <Heart size={20} color="#073B1B" fill="#073B1B" />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>My wallet</div>
                    <div style={{ fontSize: '0.76rem', color: '#4d5700' }}>Buy or gift credits</div>
                  </div>
                </div>
                <span style={{ fontWeight: 900, fontSize: '0.92rem' }}>
                  £{(user?.walletBalance ?? 0).toFixed(2)}
                </span>
              </button>

              {/* Subscriptions */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsPlusMember(!isPlusMember);
                  showToast("Toggled VIP Club benefits");
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Star size={20} color="#64748b" />
                <span>Subscriptions</span>
              </button>

              {/* Prepaid packs */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigateTo('prepaid-packs');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Package size={20} color="#64748b" />
                <span>Prepaid packs</span>
              </button>

              {/* Promotions */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  handleClaimPromo();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Percent size={20} color="#64748b" />
                <span>Promotions</span>
              </button>

            </div>

            {/* Bottom Log out Button */}
            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9', marginTop: '1rem' }}>
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  logoutUser();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <LogOut size={18} />
                <span>Log out</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CSS Animations and Responsiveness */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 860px) {
          .dash-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .dash-header-hide-sm {
            display: none !important;
          }
          .dash-main-container {
            padding: 1.5rem 1.15rem 3rem 1.15rem !important;
          }
          .dash-footer-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 0.85rem !important;
          }
        }
      `}</style>

    </div>
  );
}
