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
  Shirt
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
    showToast("🎉 Referral code DC-8YC copied to clipboard!");
  };

  const handleClaimPromo = () => {
    setAppliedPromo(true);
    showToast("🎉 10% discount applied to your next collection!");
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

            {/* WIDGET 2: Promotions (Screenshot 2) */}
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
                  onClick={(e) => { e.preventDefault(); showToast("Showing all active promotion vouchers"); }}
                  style={{ color: '#0284c7', fontSize: '0.86rem', fontWeight: 700, textDecoration: 'none' }}
                >
                  See all
                </a>
              </div>

              <div style={{
                backgroundColor: '#E0F2FE',
                borderRadius: '20px',
                padding: '1.35rem 1.5rem',
                border: '1px solid #BAE6FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}>
                <div>
                  <div style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    marginBottom: '0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}>
                    <span>💙</span>
                    <span>PROMOTION</span>
                  </div>

                  <h4 style={{
                    fontSize: '1.15rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    margin: '0 0 0.85rem 0',
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    10% off mixed wash!
                  </h4>

                  <button
                    onClick={handleClaimPromo}
                    style={{
                      backgroundColor: appliedPromo ? '#059669' : '#1E3A8A',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.55rem 1.15rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {appliedPromo ? "Claimed ✓" : "Claim now"}
                  </button>
                </div>

                {/* Visual Graphic */}
                <div style={{
                  width: '90px',
                  height: '74px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  flexShrink: 0
                }}>
                  <Shirt size={36} color="#0284c7" />
                </div>
              </div>
            </div>

            {/* WIDGET 3: Buy prepaid packs (Screenshot 3) */}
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
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); showToast("Viewing all bulk prepaid bundles"); }}
                  style={{ color: '#0284c7', fontSize: '0.86rem', fontWeight: 700, textDecoration: 'none' }}
                >
                  See all
                </a>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {[
                  {
                    title: "Shirts prepaid pack",
                    save: "Save up to 19%",
                    icon: "👔",
                    action: () => showToast("Added Shirts Prepaid Pack (10 Shirts) to basket!")
                  },
                  {
                    title: "Wash prepaid pack",
                    save: "Save up to 15%",
                    icon: "🧺",
                    action: () => showToast("Added 5x Wash & Fold Prepaid Bundle!")
                  },
                  {
                    title: "Trousers prepaid pack",
                    save: "Save up to 20%",
                    icon: "👖",
                    action: () => showToast("Added Trousers & Suits Prepaid Pack!")
                  }
                ].map((pack, idx) => (
                  <div
                    key={idx}
                    onClick={pack.action}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #f1f5f9',
                      borderRadius: '14px',
                      padding: '0.9rem 1.15rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = '#073B1B';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '#f1f5f9';
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: '#f8fafc',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                      }}>
                        {pack.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0f172a' }}>
                          {pack.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 700 }}>
                          {pack.save}
                        </div>
                      </div>
                    </div>

                    <ChevronRight size={18} color="#0284c7" />
                  </div>
                ))}
              </div>
            </div>

            {/* WIDGET 4: Get the app (Screenshot 3) */}
            <div style={{
              backgroundColor: '#E0F2FE',
              borderRadius: '20px',
              padding: '1.75rem 1.5rem',
              textAlign: 'center',
              border: '1px solid #BAE6FD'
            }}>
              {/* App Icon */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                margin: '0 auto 0.75rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 18px rgba(2, 132, 199, 0.25)'
              }}>
                <Smartphone size={28} />
              </div>

              <h4 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.25rem 0', fontFamily: "'Outfit', sans-serif" }}>
                Get the app
              </h4>
              <p style={{ fontSize: '0.84rem', color: '#475569', margin: '0 0 1.25rem 0' }}>
                Download our app for easy booking
              </p>

              {/* App Store Buttons */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => showToast("Redirecting to Google Play Store...")}
                  style={{
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <span>Google Play</span>
                </button>

                <button
                  onClick={() => showToast("Redirecting to Apple App Store...")}
                  style={{
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <span>App Store</span>
                </button>
              </div>

              {/* QR Code Demo Box */}
              <div style={{
                backgroundColor: '#ffffff',
                padding: '0.75rem',
                borderRadius: '12px',
                display: 'inline-block',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
              }}>
                <svg width="90" height="90" viewBox="0 0 100 100" fill="#0f172a">
                  <rect x="10" y="10" width="25" height="25" fill="#0f172a" />
                  <rect x="15" y="15" width="15" height="15" fill="#ffffff" />
                  <rect x="18" y="18" width="9" height="9" fill="#0f172a" />
                  
                  <rect x="65" y="10" width="25" height="25" fill="#0f172a" />
                  <rect x="70" y="15" width="15" height="15" fill="#ffffff" />
                  <rect x="73" y="18" width="9" height="9" fill="#0f172a" />

                  <rect x="10" y="65" width="25" height="25" fill="#0f172a" />
                  <rect x="15" y="70" width="15" height="15" fill="#ffffff" />
                  <rect x="18" y="73" width="9" height="9" fill="#0f172a" />

                  <rect x="45" y="20" width="10" height="10" />
                  <rect x="45" y="45" width="15" height="15" />
                  <rect x="70" y="55" width="15" height="10" />
                  <rect x="55" y="70" width="10" height="15" />
                  <rect x="75" y="75" width="10" height="10" />
                </svg>
              </div>
            </div>

            {/* WIDGET 5: DryClean Plus+ Membership (Screenshot 4) */}
            <div style={{
              backgroundColor: '#F0FDF4',
              borderRadius: '20px',
              padding: '1.5rem 1.65rem',
              border: '1px solid #BBF7D0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              position: 'relative'
            }}>
              <div>
                <h4 style={{
                  fontSize: '1.2rem',
                  fontWeight: 900,
                  color: '#073B1B',
                  margin: '0 0 0.3rem 0',
                  fontFamily: "'Outfit', sans-serif"
                }}>
                  DryClean Plus+
                </h4>
                <p style={{
                  fontSize: '0.84rem',
                  color: '#334155',
                  margin: '0 0 0.75rem 0',
                  lineHeight: 1.45
                }}>
                  Skip the service fee for just £3.99 / month
                </p>

                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsPlusMember(!isPlusMember);
                    showToast(isPlusMember ? "DryClean Plus+ cancelled" : "🎉 Welcome to DryClean Plus+ VIP Club!");
                  }}
                  style={{
                    color: '#0284c7',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    textDecoration: 'none'
                  }}
                >
                  {isPlusMember ? "Manage Membership" : "Join now"}
                </a>
              </div>

              {/* 3D Plus Icon */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 18px rgba(2, 132, 199, 0.3)',
                flexShrink: 0
              }}>
                <Plus size={30} strokeWidth={3} />
              </div>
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
              <span>🇬🇧</span>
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
                  showToast("Opened prepaid pack selector");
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
