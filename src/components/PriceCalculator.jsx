import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Minus, 
  Clock, 
  ArrowRight,
  Package,
  Tag
} from 'lucide-react';
import { MdLocalLaundryService, MdDryCleaning, MdBed } from 'react-icons/md';
import { TbIroning3, TbScissors } from 'react-icons/tb';
import { FaShoePrints } from 'react-icons/fa6';
import { priceCalculatorItems } from '../data/servicesData';
import { useCart } from '../context/CartContext';

export default function PriceCalculator() {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    openBookingWizard,
    subtotal = 0,
    totalItemCount = 0,
    showToast
  } = useCart();

  const [activeCategory, setActiveCategory] = useState('all');
  const [filterTag, setFilterTag] = useState('all'); // 'all', 'popular', '24h'
  const [searchQuery, setSearchQuery] = useState('');

  const categoryTabs = [
    { id: 'all', label: 'All Services', icon: Package, count: priceCalculatorItems.length, desc: 'View Full Menu' },
    { id: 'wash-fold', label: 'Wash & Fold', icon: MdLocalLaundryService, count: 4, desc: 'Casuals & Gym' },
    { id: 'dry-clean', label: 'Dry Cleaning', icon: MdDryCleaning, count: 8, desc: 'Suits, Silks & Coats' },
    { id: 'wash-iron', label: 'Shirts & Iron', icon: TbIroning3, count: 5, desc: 'Office & Everyday' },
    { id: 'bedding-duvets', label: 'Bedding & Home', icon: MdBed, count: 5, desc: 'Duvets & Linens' },
    { id: 'shoes-leather', label: 'Shoes & Spa', icon: FaShoePrints, count: 4, desc: 'Sneakers & Boots' },
    { id: 'repairs-alterations', label: 'Tailoring', icon: TbScissors, count: 4, desc: 'Hemming & Zippers' }
  ];

  const filteredItems = useMemo(() => {
    return priceCalculatorItems.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTag = filterTag === 'all' 
        ? true 
        : filterTag === 'popular' 
          ? item.popular 
          : filterTag === '24h' 
            ? item.turnaround.includes('24') 
            : true;
      return matchCat && matchSearch && matchTag;
    });
  }, [activeCategory, searchQuery, filterTag]);

  const getItemQty = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const freeDeliveryThreshold = 30;
  const currentSubtotal = subtotal || 0;
  const deliveryLeft = Math.max(0, freeDeliveryThreshold - currentSubtotal);

  return (
    <section id="pricing" className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '4rem', paddingBottom: '4.5rem' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <div className="section-badge" style={{ backgroundColor: '#ecfdf5', color: '#073B1B', borderColor: '#bbf7d0' }}>
            <Tag size={13} /> Interactive Price Studio
          </div>
          <h2 className="section-title">
            Simple, Transparent Pricing
          </h2>
          <p className="section-subtitle">
            Explore per-item rates by fabric category or search below. Add items to calculate your instant collection total.
          </p>
        </div>

        {/* Category Tabs Strip (Swipeable Horizontal Carousel on Mobile) */}
        <div className="category-studio-strip">
          {categoryTabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategory(tab.id);
                  setFilterTag('all');
                }}
                className="category-tab-card"
                style={{
                  backgroundColor: isActive ? '#073B1B' : '#ffffff',
                  color: isActive ? '#ffffff' : '#1e293b',
                  border: isActive ? '2px solid #073B1B' : '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '0.85rem 0.65rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.45rem',
                  cursor: 'pointer',
                  boxShadow: isActive ? '0 8px 20px -4px rgba(7, 59, 27, 0.25)' : '0 2px 5px rgba(0,0,0,0.02)',
                  transition: 'all 0.15s ease',
                  textAlign: 'center'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : '#ecfdf5',
                  color: isActive ? '#ffffff' : '#073B1B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={16} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, lineHeight: 1.15, whiteSpace: 'nowrap' }}>
                    {tab.label}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: isActive ? '#86efac' : '#64748b', marginTop: '2px' }}>
                    {tab.count} items
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Studio Interactive Container */}
        <div style={{
          backgroundColor: '#f8fafc',
          borderRadius: '20px',
          padding: '1.5rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)'
        }}>
          
          {/* Controls Bar (Filter Tags & Search) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
            marginBottom: '1.25rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e2e8f0'
          }}>
            {/* Quick Filter Tags */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginRight: '2px', textTransform: 'uppercase' }}>
                Filter:
              </span>
              {[
                { id: 'all', label: 'All Garments' },
                { id: 'popular', label: '★ Most Popular' },
                { id: '24h', label: '⚡ 24h Express' }
              ].map(tag => (
                <button
                  key={tag.id}
                  onClick={() => setFilterTag(tag.id)}
                  style={{
                    padding: '0.3rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: filterTag === tag.id ? '1.5px solid #073B1B' : '1px solid #cbd5e1',
                    backgroundColor: filterTag === tag.id ? '#073B1B' : '#ffffff',
                    color: filterTag === tag.id ? '#ffffff' : '#334155',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* Instant Search Bar */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '280px' }}>
              <Search size={14} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search garment..."
                style={{
                  width: '100%',
                  padding: '0.5rem 0.8rem 0.5rem 2rem',
                  borderRadius: '9px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  fontSize: '0.82rem',
                  outline: 'none'
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 600 }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Luxury Interactive Item Rows (2-Column Studio Grid) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.75rem'
          }} className="studio-rows-grid">
            {filteredItems.map(item => {
              const qty = getItemQty(item.id);
              const isSelected = qty > 0;

              return (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: isSelected ? '#f0fdf4' : '#ffffff',
                    borderRadius: '12px',
                    padding: '0.85rem 1.05rem',
                    border: isSelected ? '1.5px solid #073B1B' : '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                    boxShadow: isSelected ? '0 6px 16px -4px rgba(7, 59, 27, 0.12)' : '0 1px 3px rgba(0,0,0,0.02)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {/* Item Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '2px' }}>
                      <span style={{
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        color: '#073B1B',
                        backgroundColor: '#ecfdf5',
                        padding: '1px 5px',
                        borderRadius: '4px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '2px'
                      }}>
                        <Clock size={10} /> {item.turnaround}
                      </span>

                      {item.popular && (
                        <span style={{
                          fontSize: '0.64rem',
                          fontWeight: 700,
                          color: '#b45309',
                          backgroundColor: '#fef3c7',
                          padding: '1px 5px',
                          borderRadius: '4px'
                        }}>
                          ★ Popular
                        </span>
                      )}
                    </div>

                    <div style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {item.name}
                    </div>

                    <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                      ${item.price.toFixed(2)} per {item.unit}
                    </div>
                  </div>

                  {/* Quantity Stepper or Add Button */}
                  <div style={{ flexShrink: 0 }}>
                    {qty > 0 ? (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        backgroundColor: '#ffffff',
                        borderRadius: '8px',
                        padding: '2px 3px',
                        border: '1.5px solid #073B1B',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.04)'
                      }}>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '4px',
                            backgroundColor: '#f1f5f9',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#073B1B',
                            cursor: 'pointer'
                          }}
                          aria-label="Decrease"
                        >
                          <Minus size={11} />
                        </button>
                        <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#073B1B', minWidth: '16px', textAlign: 'center' }}>
                          {qty}
                        </span>
                        <button
                          onClick={() => addToCart(item)}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '4px',
                            backgroundColor: '#073B1B',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            cursor: 'pointer'
                          }}
                          aria-label="Increase"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item)}
                        style={{
                          padding: '0.35rem 0.75rem',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          borderRadius: '7px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: '#1e293b',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          transition: 'all 0.15s ease'
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.backgroundColor = '#073B1B';
                          e.currentTarget.style.borderColor = '#073B1B';
                          e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.backgroundColor = '#ffffff';
                          e.currentTarget.style.borderColor = '#cbd5e1';
                          e.currentTarget.style.color = '#1e293b';
                        }}
                      >
                        <Plus size={11} />
                        <span>Add</span>
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

          {/* Slim & Sleek Live Studio Order Summary Bar (Optimized for Mobile) */}
          {totalItemCount > 0 && (
            <div className="studio-order-bar">
              <div className="bar-info-group">
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                  <span className="bar-price">
                    ${currentSubtotal.toFixed(2)}
                  </span>
                  <span className="bar-count">
                    ({totalItemCount} {totalItemCount === 1 ? 'item' : 'items'})
                  </span>
                </div>
                
                {/* Free Delivery Meter */}
                <div className="bar-meter">
                  {deliveryLeft > 0 
                    ? `Add $${deliveryLeft.toFixed(2)} more for FREE Collection` 
                    : '🎉 FREE Collection Unlocked!'}
                </div>
              </div>

              <button
                onClick={() => openBookingWizard()}
                className="btn btn-primary bar-btn"
                style={{
                  backgroundColor: '#FDE047',
                  color: '#073B1B',
                  fontWeight: 800,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  whiteSpace: 'nowrap'
                }}
              >
                <span>Schedule</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

        </div>

      </div>

      <style>{`
        /* Category Tabs: Grid on desktop, Smooth sliding carousel on mobile */
        .category-studio-strip {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.75rem;
        }

        /* Order Summary Bar Default Desktop */
        .studio-order-bar {
          margin-top: 1.5rem;
          background-color: #073B1B;
          border-radius: 14px;
          padding: 0.85rem 1.35rem;
          color: #ffffff;
          display: flex;
          align-items: center;
          justifyContent: space-between;
          gap: 1rem;
          box-shadow: 0 10px 25px rgba(7, 59, 27, 0.25);
          animation: slideUp 0.2s ease;
        }
        .bar-price {
          font-size: 1.2rem;
          font-weight: 800;
        }
        .bar-count {
          font-size: 0.8rem;
          color: #86efac;
        }
        .bar-meter {
          font-size: 0.72rem;
          color: #e2e8f0;
          margin-top: 1px;
        }
        .bar-btn {
          padding: 0.55rem 1.25rem;
          font-size: 0.86rem;
        }

        /* Responsive Mobile / Tablet Behavior */
        @media (max-width: 960px) {
          .category-studio-strip {
            display: flex !important;
            overflow-x: auto !important;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.6rem !important;
            margin-bottom: 1.25rem !important;
            gap: 0.6rem !important;
            scrollbar-width: none !important;
          }
          .category-studio-strip::-webkit-scrollbar {
            display: none !important;
          }
          .category-tab-card {
            flex: 0 0 auto !important;
            min-width: 115px !important;
            scroll-snap-align: start;
            padding: 0.65rem 0.5rem !important;
          }
          .studio-rows-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 640px) {
          .studio-order-bar {
            padding: 0.65rem 0.95rem !important;
            border-radius: 12px !important;
            gap: 0.6rem !important;
          }
          .bar-price {
            font-size: 1.02rem !important;
          }
          .bar-count {
            font-size: 0.74rem !important;
          }
          .bar-meter {
            font-size: 0.66rem !important;
          }
          .bar-btn {
            padding: 0.45rem 0.9rem !important;
            font-size: 0.78rem !important;
          }
        }
      `}</style>
    </section>
  );
}
