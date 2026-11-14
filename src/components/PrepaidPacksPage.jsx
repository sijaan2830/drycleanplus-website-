import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Shirt, 
  Package, 
  Layers, 
  Sparkles, 
  Check, 
  ChevronRight, 
  ShieldCheck, 
  Tag, 
  Zap, 
  Percent, 
  ShoppingBag, 
  Info, 
  Clock, 
  Plus, 
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';

export default function PrepaidPacksPage() {
  const { 
    navigateTo, 
    addToCart, 
    openBookingWizard, 
    showToast, 
    isLoggedIn,
    totalItemCount,
    setIsCartOpen
  } = useCart();

  const [activeTab, setActiveTab] = useState('shop'); // 'shop' | 'my-packs'
  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all' | 'shirts' | 'wash' | 'trousers' | 'suits' | 'bedding'
  const [myPacksList, setMyPacksList] = useState([]); // Simulated local or Firestore active packs

  // Comprehensive prepaid pack categories and bundles matching mobile app
  const packCategories = [
    {
      id: 'shirts',
      name: 'Shirts Prepaid Pack',
      description: 'Washed, hand-steamed and returned crisp on wooden hangers',
      category: 'shirts',
      gradient: 'linear-gradient(135deg, #B33A0B 0%, #D1470D 100%)',
      icon: <Shirt size={22} color="#ffffff" />,
      items: [
        {
          id: 'pack-shirts-5',
          count: '5',
          label: 'Shirts',
          oldPrice: 17.25,
          newPrice: 14.50,
          off: '16%',
          pricePerItem: 2.90,
          isBestValue: false
        },
        {
          id: 'pack-shirts-10',
          count: '10',
          label: 'Shirts',
          oldPrice: 34.50,
          newPrice: 27.90,
          off: '19%',
          pricePerItem: 2.79,
          isBestValue: true
        },
        {
          id: 'pack-shirts-20',
          count: '20',
          label: 'Shirts',
          oldPrice: 69.00,
          newPrice: 53.00,
          off: '23%',
          pricePerItem: 2.65,
          isBestValue: false
        }
      ]
    },
    {
      id: 'wash',
      name: 'Wash & Fold Prepaid Bundle',
      description: 'Everyday casuals, gym wear & towels washed, tumbled and neatly folded',
      category: 'wash',
      gradient: 'linear-gradient(135deg, #0A1F52 0%, #14409A 100%)',
      icon: <Package size={22} color="#ffffff" />,
      items: [
        {
          id: 'pack-wash-3',
          count: '3 Bags',
          label: 'Standard Bags (up to 18kg)',
          oldPrice: 56.55,
          newPrice: 49.99,
          off: '12%',
          pricePerItem: 16.66,
          isBestValue: false
        },
        {
          id: 'pack-wash-5',
          count: '5 Bags',
          label: 'Standard Bags (up to 30kg)',
          oldPrice: 94.25,
          newPrice: 79.99,
          off: '15%',
          pricePerItem: 16.00,
          isBestValue: true
        },
        {
          id: 'pack-wash-10',
          count: '10 Bags',
          label: 'Standard Bags (up to 60kg)',
          oldPrice: 188.50,
          newPrice: 149.99,
          off: '20%',
          pricePerItem: 15.00,
          isBestValue: false
        }
      ]
    },
    {
      id: 'trousers',
      name: 'Trousers Prepaid Pack',
      description: 'For dry cleaning or delicate wash & iron finishing',
      category: 'trousers',
      gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
      icon: <Layers size={22} color="#ffffff" />,
      items: [
        {
          id: 'pack-trousers-5',
          count: '5',
          label: 'Trousers',
          oldPrice: 44.75,
          newPrice: 42.00,
          off: '6%',
          pricePerItem: 8.40,
          isBestValue: false
        },
        {
          id: 'pack-trousers-10',
          count: '10',
          label: 'Trousers',
          oldPrice: 89.50,
          newPrice: 80.00,
          off: '11%',
          pricePerItem: 8.00,
          isBestValue: true
        }
      ]
    },
    {
      id: 'suits',
      name: '2-Piece Suits Prepaid Pack',
      description: 'Handcrafted eco couture dry cleaning for business & evening suits',
      category: 'suits',
      gradient: 'linear-gradient(135deg, #0A5A5E 0%, #0E7C7B 100%)',
      icon: <Briefcase size={22} color="#ffffff" />,
      items: [
        {
          id: 'pack-suits-5',
          count: '5×2-Piece',
          label: 'Business Suits',
          oldPrice: 74.75,
          newPrice: 71.00,
          off: '5%',
          pricePerItem: 14.20,
          isBestValue: false
        },
        {
          id: 'pack-suits-10',
          count: '10×2-Piece',
          label: 'Business Suits',
          oldPrice: 149.50,
          newPrice: 135.00,
          off: '10%',
          pricePerItem: 13.50,
          isBestValue: true
        }
      ]
    },
    {
      id: 'bedding',
      name: 'Duvets & Bedding Pack',
      description: 'Thermal steam sanitization for feather & synthetic duvets and luxury linens',
      category: 'bedding',
      gradient: 'linear-gradient(135deg, #7A1FA2 0%, #A62C99 100%)',
      icon: <Sparkles size={22} color="#ffffff" />,
      items: [
        {
          id: 'pack-duvet-2',
          count: '2',
          label: 'Duvets (Any Size)',
          oldPrice: 29.90,
          newPrice: 24.00,
          off: '20%',
          pricePerItem: 12.00,
          isBestValue: false
        },
        {
          id: 'pack-duvet-5',
          count: '5',
          label: 'Duvets (Any Size)',
          oldPrice: 74.75,
          newPrice: 55.00,
          off: '26%',
          pricePerItem: 11.00,
          isBestValue: true
        }
      ]
    }
  ];

  const filteredCategories = selectedCategory === 'all'
    ? packCategories
    : packCategories.filter(cat => cat.category === selectedCategory);

  const handleBuyPack = (cat, item) => {
    const packPayload = {
      id: item.id,
      name: `${cat.name} (${item.count} ${item.label})`,
      price: item.newPrice,
      category: 'Prepaid Pack',
      quantity: 1
    };
    if (typeof addToCart === 'function') {
      addToCart(packPayload);
    }
    showToast(`Added ${cat.name} (${item.count}) to basket! Save ${item.off}`, "success");
  };

  return (
    <div style={{
      backgroundColor: '#0A2569',
      minHeight: '100vh',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* 1. Header Bar */}
      <header style={{
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '0.85rem 1.25rem',
        backgroundColor: '#071A45',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          {/* Back button */}
          <button
            onClick={() => {
              if (isLoggedIn) navigateTo('dashboard');
              else navigateTo('home');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              cursor: 'pointer',
              padding: '0.4rem 0.6rem',
              borderRadius: '8px'
            }}
          >
            <ArrowLeft size={18} />
            <span>{isLoggedIn ? "Dashboard" : "Home"}</span>
          </button>

          {/* Center Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <DrycleanPlusLogo size="sm" />
          </div>

          {/* Right Basket pill */}
          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              backgroundColor: '#FDE047',
              color: '#073B1B',
              border: 'none',
              padding: '0.45rem 0.95rem',
              borderRadius: '9999px',
              fontSize: '0.84rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
          >
            <ShoppingBag size={15} />
            <span>Basket ({totalItemCount})</span>
          </button>
        </div>
      </header>

      {/* 2. Hero Header with Ambient Lighting */}
      <section style={{
        background: 'linear-gradient(180deg, #071A45 0%, #0A2569 100%)',
        padding: '2.5rem 1.25rem 1.5rem 1.25rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow ambient background circles */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          backgroundColor: 'rgba(56, 189, 248, 0.12)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-40px',
          left: '-40px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          backgroundColor: 'rgba(253, 224, 71, 0.08)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'rgba(253, 224, 71, 0.15)',
            border: '1px solid rgba(253, 224, 71, 0.35)',
            color: '#FDE047',
            padding: '0.3rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.76rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            marginBottom: '0.85rem'
          }}>
            <Sparkles size={14} color="#FDE047" />
            <span>BULK BUNDLE SAVINGS</span>
          </div>

          <h1 style={{
            fontSize: '2.4rem',
            fontWeight: 900,
            color: '#ffffff',
            margin: '0 0 0.5rem 0',
            letterSpacing: '-0.03em',
            fontFamily: "'Outfit', sans-serif"
          }}>
            Prepaid packs
          </h1>

          <p style={{
            fontSize: '0.98rem',
            color: '#cbd5e1',
            margin: '0 auto 1.5rem auto',
            maxWidth: '520px',
            lineHeight: 1.5
          }}>
            Unlock maximum savings on your frequent laundry and dry cleaning. Pay once, save up to 26% on every single collection.
          </p>

          {/* Toggle Tabs (Shop Packs vs My Packs) */}
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            borderRadius: '9999px',
            padding: '4px',
            border: '1px solid rgba(255, 255, 255, 0.18)'
          }}>
            <button
              onClick={() => setActiveTab('shop')}
              style={{
                backgroundColor: activeTab === 'shop' ? '#ffffff' : 'transparent',
                color: activeTab === 'shop' ? '#071A45' : '#ffffff',
                border: 'none',
                padding: '0.55rem 1.6rem',
                borderRadius: '9999px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.18s ease',
                boxShadow: activeTab === 'shop' ? '0 2px 8px rgba(0,0,0,0.15)' : 'none'
              }}
            >
              Shop packs
            </button>
            <button
              onClick={() => setActiveTab('my-packs')}
              style={{
                backgroundColor: activeTab === 'my-packs' ? '#ffffff' : 'transparent',
                color: activeTab === 'my-packs' ? '#071A45' : '#ffffff',
                border: 'none',
                padding: '0.55rem 1.6rem',
                borderRadius: '9999px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.18s ease',
                boxShadow: activeTab === 'my-packs' ? '0 2px 8px rgba(0,0,0,0.15)' : 'none'
              }}
            >
              My Packs ({myPacksList.length})
            </button>
          </div>
        </div>
      </section>

      {/* 3. Main Body Content */}
      <main style={{ flex: 1, padding: '1.75rem 1.25rem 4rem 1.25rem' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>

          {activeTab === 'shop' ? (
            <>
              {/* Promo Banner Pill */}
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '16px',
                padding: '0.85rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                marginBottom: '1.75rem'
              }}>
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  backgroundColor: '#FFC73A',
                  color: '#071A45',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Percent size={18} strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.9rem', color: '#ffffff', lineHeight: 1.4 }}>
                  <span>Pay once, </span>
                  <strong style={{ color: '#FFC73A' }}>save up to 26%</strong>
                  <span> on every door collection. Valid for 6 months.</span>
                </div>
              </div>

              {/* Category Pills Filter */}
              <div style={{
                display: 'flex',
                gap: '0.5rem',
                overflowX: 'auto',
                paddingBottom: '0.75rem',
                marginBottom: '2rem'
              }}>
                {[
                  { id: 'all', label: 'All Packs' },
                  { id: 'shirts', label: 'Shirts' },
                  { id: 'wash', label: 'Wash & Fold' },
                  { id: 'trousers', label: 'Trousers' },
                  { id: 'suits', label: '2-Piece Suits' },
                  { id: 'bedding', label: 'Duvets & Bedding' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      backgroundColor: selectedCategory === cat.id ? '#ffffff' : 'rgba(255, 255, 255, 0.1)',
                      color: selectedCategory === cat.id ? '#071A45' : '#ffffff',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      padding: '0.45rem 1rem',
                      borderRadius: '9999px',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Prepaid Packs Grid by Category */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {filteredCategories.map(cat => (
                  <div key={cat.id}>
                    {/* Section Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                      <div style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '11px',
                        background: cat.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
                      }}>
                        {cat.icon}
                      </div>
                      <div>
                        <h2 style={{
                          fontSize: '1.25rem',
                          fontWeight: 900,
                          color: '#ffffff',
                          margin: 0,
                          fontFamily: "'Outfit', sans-serif"
                        }}>
                          {cat.name}
                        </h2>
                        <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                          {cat.description}
                        </div>
                      </div>
                    </div>

                    {/* Cards Grid */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                      gap: '1.25rem'
                    }}>
                      {cat.items.map(item => {
                        const savings = (item.oldPrice - item.newPrice).toFixed(2);
                        return (
                          <div
                            key={item.id}
                            style={{
                              borderRadius: '22px',
                              background: cat.gradient,
                              border: item.isBestValue ? '2px solid #FFC73A' : '1px solid rgba(255, 255, 255, 0.25)',
                              padding: '1.35rem 1.25rem',
                              position: 'relative',
                              overflow: 'hidden',
                              boxShadow: item.isBestValue 
                                ? '0 10px 28px rgba(0,0,0,0.35), 0 0 12px rgba(255, 199, 58, 0.3)' 
                                : '0 10px 24px rgba(0,0,0,0.3)',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              minHeight: '260px',
                              transition: 'transform 0.18s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                          >
                            {/* Decorative background circles matching app */}
                            <div style={{
                              position: 'absolute',
                              top: '-25px',
                              right: '-25px',
                              width: '100px',
                              height: '100px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                              pointerEvents: 'none'
                            }} />

                            {/* Top row: Count + Label and Starburst Discount Sticker */}
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                  <div style={{
                                    fontSize: '2rem',
                                    fontWeight: 900,
                                    color: '#ffffff',
                                    lineHeight: 1,
                                    letterSpacing: '-0.03em',
                                    fontFamily: "'Outfit', sans-serif"
                                  }}>
                                    {item.count}
                                  </div>
                                  <div style={{
                                    fontSize: '0.86rem',
                                    fontWeight: 700,
                                    color: '#ffffff',
                                    marginTop: '4px'
                                  }}>
                                    {item.label}
                                  </div>
                                </div>

                                {/* Starburst Sticker */}
                                <div style={{
                                  backgroundColor: '#FFC73A',
                                  color: '#071A45',
                                  padding: '0.35rem 0.55rem',
                                  borderRadius: '8px',
                                  textAlign: 'center',
                                  fontWeight: 900,
                                  fontSize: '0.82rem',
                                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                                  transform: 'rotate(4deg)'
                                }}>
                                  <div>{item.off}</div>
                                  <div style={{ fontSize: '0.62rem', letterSpacing: '0.05em' }}>OFF</div>
                                </div>
                              </div>

                              {item.isBestValue && (
                                <div style={{
                                  display: 'inline-block',
                                  backgroundColor: '#FFC73A',
                                  color: '#071A45',
                                  padding: '0.15rem 0.55rem',
                                  borderRadius: '9999px',
                                  fontSize: '0.68rem',
                                  fontWeight: 900,
                                  marginTop: '0.75rem',
                                  letterSpacing: '0.04em'
                                }}>
                                  BEST VALUE
                                </div>
                              )}
                            </div>

                            {/* Middle & Bottom: Pricing & Buy Button */}
                            <div style={{ marginTop: '1.25rem' }}>
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '2px' }}>
                                <span style={{
                                  fontSize: '1.45rem',
                                  fontWeight: 900,
                                  color: '#ffffff',
                                  fontFamily: "'Outfit', sans-serif"
                                }}>
                                  £{item.newPrice.toFixed(2)}
                                </span>
                                <span style={{
                                  fontSize: '0.92rem',
                                  color: 'rgba(255, 255, 255, 0.7)',
                                  textDecoration: 'line-through'
                                }}>
                                  £{item.oldPrice.toFixed(2)}
                                </span>
                              </div>

                              <div style={{ fontSize: '0.76rem', color: '#E0F2FE', marginBottom: '1rem' }}>
                                Save £{savings} • £{item.pricePerItem.toFixed(2)} / item
                              </div>

                              <button
                                onClick={() => handleBuyPack(cat, item)}
                                style={{
                                  width: '100%',
                                  backgroundColor: '#ffffff',
                                  color: '#071A45',
                                  border: 'none',
                                  padding: '0.65rem 1rem',
                                  borderRadius: '12px',
                                  fontWeight: 800,
                                  fontSize: '0.88rem',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '0.45rem',
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                  transition: 'all 0.15s ease'
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
                              >
                                <Plus size={16} />
                                <span>Add Pack to Basket</span>
                              </button>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* My Packs Tab Content */
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '24px',
              padding: '3rem 2rem',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}>
                <Package size={36} color="#ffffff" />
              </div>

              <h3 style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: '0 0 0.4rem 0',
                fontFamily: "'Outfit', sans-serif"
              }}>
                No prepaid packs yet
              </h3>

              <p style={{
                fontSize: '0.92rem',
                color: '#cbd5e1',
                margin: '0 auto 1.75rem auto',
                maxWidth: '420px',
                lineHeight: 1.5
              }}>
                Purchase a pack to save on your frequent items. Your active credits and remaining balance will appear here.
              </p>

              <button
                onClick={() => setActiveTab('shop')}
                style={{
                  backgroundColor: '#FDE047',
                  color: '#073B1B',
                  border: 'none',
                  padding: '0.75rem 1.75rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)'
                }}
              >
                Browse Prepaid Packs
              </button>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
