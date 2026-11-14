import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Check, 
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { 
  MdLocalLaundryService, 
  MdDryCleaning, 
  MdBed 
} from 'react-icons/md';
import { useCart } from '../context/CartContext';
import { 
  WashFoldIcon, 
  WashIronIcon, 
  DryCleanIcon, 
  IronOnlyIcon, 
  DuvetsBulkyIcon, 
  TailoringIcon 
} from './ServiceIcons';

export default function PricingPage() {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    totalItemCount, 
    grandTotal, 
    subtotal,
    activePricingService,
    setActivePricingService,
    openBookingWizard, 
    navigateTo 
  } = useCart();

  const [activeService, setActiveService] = useState(activePricingService || 'wash-iron');
  const [activeSubcategory, setActiveSubcategory] = useState('all');

  // Top Service Tabs (Aligned with Mobile App Core Categories)
  const serviceTabs = [
    { id: 'dry-clean', label: 'DRY CLEANING' },
    { id: 'wash-fold', label: 'LAUNDRY & IRONING' },
    { id: 'duvets-bulky', label: 'DUVETS & BEDDING' },
    { id: 'household', label: 'HOUSEHOLD ITEMS' },
    { id: 'wash-iron', label: 'WASH & IRON' },
    { id: 'tailoring', label: 'TAILORING & REPAIRS' }
  ];

  // Comprehensive, realistic item pricing dataset by service
  const pricingData = {
    'wash-iron': {
      title: 'Wash & Iron',
      icon: <WashIronIcon size={26} color="#e11d48" bgColor="#ffe4e6" />,
      tagline: 'For everyday laundry that requires ironing.',
      formula: 'WASH + TUMBLE-DRY + IRONING + ON HANGERS',
      subcategories: ['All', 'Shirts', 'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Children'],
      sections: [
        {
          heading: 'Shirts',
          items: [
            { id: 'wi-shirt-hanger', name: 'Shirt on Hanger', price: 2.95, sub: 'Shirts' },
            { id: 'wi-shirt-delicate', name: 'Delicate Shirt on Hanger', price: 5.70, note: '* Delicate (sensitive fabrics: silk, wool, lace, suede, etc)', sub: 'Shirts' },
            { id: 'wi-shirt-folded', name: 'Shirt (Folded)', price: 3.80, sub: 'Shirts' },
            { id: 'wi-blouse', name: 'Blouse on Hanger', price: 4.50, sub: 'Shirts' }
          ]
        },
        {
          heading: 'Tops',
          items: [
            { id: 'wi-jumper', name: 'Jumper / Cardigan', price: 8.15, sub: 'Tops' },
            { id: 'wi-jumper-delicate', name: 'Jumper / Cardigan - Delicate', price: 7.50, note: '* Delicate (sensitive fabrics: silk, wool, lace, suede, etc)', sub: 'Tops' },
            { id: 'wi-polo', name: 'Polo Shirt on Hanger', price: 4.40, sub: 'Tops' },
            { id: 'wi-tshirt', name: 'T-Shirt on Hanger', price: 4.40, sub: 'Tops' },
            { id: 'wi-sweatshirt', name: 'Sweatshirt / Hoodie', price: 7.20, sub: 'Tops' }
          ]
        },
        {
          heading: 'Bottoms',
          items: [
            { id: 'wi-trousers', name: 'Trousers / Chinos', price: 6.50, sub: 'Bottoms' },
            { id: 'wi-jeans', name: 'Jeans on Hanger', price: 5.80, sub: 'Bottoms' },
            { id: 'wi-shorts', name: 'Shorts', price: 4.50, sub: 'Bottoms' },
            { id: 'wi-skirt', name: 'Skirt on Hanger', price: 6.20, sub: 'Bottoms' }
          ]
        },
        {
          heading: 'Dresses',
          items: [
            { id: 'wi-day-dress', name: 'Day Dress / Midi Dress', price: 11.50, sub: 'Dresses' },
            { id: 'wi-evening-gown', name: 'Evening Gown / Maxi Dress', price: 18.00, sub: 'Dresses' }
          ]
        }
      ]
    },

    'wash-fold': {
      title: 'Laundry & Ironing',
      icon: <img src="/icons/Laundry & Ironing.png" alt="Laundry & Ironing" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />,
      tagline: 'For everyday laundry, casuals, shirts, bedsheets and towels.',
      formula: 'WASH + TUMBLE-DRY + OPTIONAL IRONING + ON HANGERS / FOLDED',
      subcategories: ['All', 'By Weight / Bags', 'Individual Items'],
      sections: [
        {
          heading: 'Laundry Bags & Weight',
          items: [
            { id: 'wf-bag-small', name: '6kg Bag Wash & Fold', price: 18.85, note: '* Everyday casual wear, t-shirts, socks & underwear', sub: 'By Weight / Bags' },
            { id: 'wf-bag-large', name: 'Family Wash & Fold Bag (up to 12kg)', price: 32.00, note: '* Large load for households, bedding & weekly casuals', sub: 'By Weight / Bags' }
          ]
        },
        {
          heading: 'Individual Garments (App Price List)',
          items: [
            { id: 'li-tshirt', name: 'T-Shirt', price: 1.95, sub: 'Individual Items' },
            { id: 'li-shirt', name: 'Shirt', price: 2.45, sub: 'Individual Items' },
            { id: 'li-trousers', name: 'Trousers', price: 3.45, sub: 'Individual Items' },
            { id: 'li-jeans', name: 'Jeans', price: 3.95, sub: 'Individual Items' },
            { id: 'li-dress', name: 'Dress', price: 5.95, sub: 'Individual Items' },
            { id: 'li-jacket', name: 'Jacket', price: 4.95, sub: 'Individual Items' },
            { id: 'li-bedsheets', name: 'Bed Sheets', price: 4.95, sub: 'Individual Items' }
          ]
        }
      ]
    },

    'dry-clean': {
      title: 'Dry Cleaning',
      icon: <img src="/icons/dry cleaning.png" alt="Dry Cleaning" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />,
      tagline: 'Eco WetCare® perc-free dry cleaning for delicate fabrics and formal wear.',
      formula: '100% PERC-FREE + STAIN DETAILED + ARTISAN HAND PRESSED + ON HANGERS',
      subcategories: ['All', 'Garments', 'Suits & Coats'],
      sections: [
        {
          heading: 'Garments (App Price List)',
          items: [
            { id: 'dc-shirt', name: 'Shirt', price: 3.45, sub: 'Garments' },
            { id: 'dc-blouse', name: 'Blouse', price: 3.95, sub: 'Garments' },
            { id: 'dc-skirt', name: 'Skirt', price: 3.95, sub: 'Garments' },
            { id: 'dc-trousers', name: 'Trousers', price: 4.45, sub: 'Garments' },
            { id: 'dc-dress', name: 'Dress', price: 5.95, sub: 'Garments' },
            { id: 'dc-jacket', name: 'Jacket', price: 5.95, sub: 'Garments' }
          ]
        },
        {
          heading: 'Suits & Outerwear',
          items: [
            { id: 'dc-suit', name: 'Full 2-Piece Suit', price: 8.95, sub: 'Suits & Coats' },
            { id: 'dc-coat', name: 'Overcoat / Wool Coat', price: 7.95, sub: 'Suits & Coats' }
          ]
        }
      ]
    },

    'iron-only': {
      title: 'Ironing Only',
      icon: <IronOnlyIcon size={26} color="#d97706" bgColor="#fef3c7" />,
      tagline: 'High-pressure hand steam pressing for pre-washed clothes.',
      formula: 'HIGH PRESSURE STEAM + HAND PRESSED + ON HANGERS',
      subcategories: ['All', 'Shirts', 'Trousers', 'Bed Linen'],
      sections: [
        {
          heading: 'Garments Pressing',
          items: [
            { id: 'io-shirt', name: 'Shirt Steam Pressing (on Hanger)', price: 2.20, sub: 'Shirts' },
            { id: 'io-trousers', name: 'Trousers / Chinos Pressing', price: 4.50, sub: 'Trousers' },
            { id: 'io-dress', name: 'Dress Steam Pressing', price: 7.50, sub: 'Shirts' },
            { id: 'io-skirt', name: 'Skirt Pressing', price: 4.80, sub: 'Trousers' }
          ]
        },
        {
          heading: 'Bed Linen Pressing',
          items: [
            { id: 'io-sheet-single', name: 'Single Bedsheet Press', price: 5.00, sub: 'Bed Linen' },
            { id: 'io-sheet-double', name: 'Double / King Bedsheet Press', price: 7.50, sub: 'Bed Linen' },
            { id: 'io-pillowcase', name: 'Pillowcase Press (Pair)', price: 3.00, sub: 'Bed Linen' }
          ]
        }
      ]
    },

    'duvets-bulky': {
      title: 'Duvets & Bedding',
      icon: <img src="/icons/Duvets & Bedding.png" alt="Duvets & Bedding" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />,
      tagline: 'Specialized deep cleaning for duvets, pillows, and bedding items.',
      formula: 'DUVETS + PILLOWS + BEDSPREADS + THERMAL SANITIZED',
      subcategories: ['All', 'Duvets', 'Pillows & Bedding'],
      sections: [
        {
          heading: 'Duvets (App Price List)',
          items: [
            { id: 'duvet-single', name: 'Single Duvet', price: 11.95, sub: 'Duvets' },
            { id: 'duvet-double', name: 'Double Duvet', price: 15.95, sub: 'Duvets' },
            { id: 'duvet-king', name: 'King Duvet', price: 19.95, sub: 'Duvets' },
            { id: 'duvet-super-king', name: 'Super King Duvet', price: 24.95, sub: 'Duvets' }
          ]
        },
        {
          heading: 'Pillows & Bedspreads',
          items: [
            { id: 'bl-pillows', name: 'Pillows', price: 6.95, sub: 'Pillows & Bedding' },
            { id: 'bl-bedspread', name: 'Bedspread', price: 12.95, sub: 'Pillows & Bedding' }
          ]
        }
      ]
    },

    'household': {
      title: 'Household Items',
      icon: <img src="/icons/Household Items.png" alt="Household Items" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />,
      tagline: 'Professional cleaning for curtains, rugs, and household textiles.',
      formula: 'CURTAINS + RUGS + THROWS + TABLECLOTHS',
      subcategories: ['All', 'Curtains & Rugs', 'Linens & Throws'],
      sections: [
        {
          heading: 'Household Items (App Price List)',
          items: [
            { id: 'hh-curtains', name: 'Curtains', price: 15.95, sub: 'Curtains & Rugs' },
            { id: 'hh-tablecloth', name: 'Tablecloth', price: 8.95, sub: 'Linens & Throws' },
            { id: 'hh-rug-small', name: 'Small Rug', price: 15.95, sub: 'Curtains & Rugs' },
            { id: 'hh-rug-large', name: 'Large Rug', price: 25.95, sub: 'Curtains & Rugs' },
            { id: 'hh-throw', name: 'Throw', price: 9.95, sub: 'Linens & Throws' }
          ]
        }
      ]
    },

    'tailoring': {
      title: 'Tailoring & Repairs',
      icon: <TailoringIcon size={26} color="#be123c" bgColor="#fff1f2" />,
      tagline: 'Expert alterations, hemming, zipper replacement & tailoring.',
      formula: 'INVISIBLE SEAMS + CUSTOM FIT + PRECISION STITCHING',
      subcategories: ['All', 'Hemming & Resizing', 'Zippers & Buttons'],
      sections: [
        {
          heading: 'Hemming & Resizing',
          items: [
            { id: 'alt-trouser-hem', name: 'Trouser / Jeans Hemming (Shorten / Lengthen)', price: 14.00, sub: 'Hemming & Resizing' },
            { id: 'alt-waist-adjust', name: 'Waist Adjustment (Take in / Let out)', price: 19.00, sub: 'Hemming & Resizing' },
            { id: 'alt-dress-hem', name: 'Dress / Skirt Hemming', price: 18.00, sub: 'Hemming & Resizing' },
            { id: 'alt-jacket-sleeves', name: 'Jacket Sleeves Shorten (Plain / with Buttons)', price: 28.00, sub: 'Hemming & Resizing' }
          ]
        },
        {
          heading: 'Zippers & Buttons',
          items: [
            { id: 'alt-zip-trousers', name: 'Trouser / Jeans Zipper Replacement', price: 16.00, sub: 'Zippers & Buttons' },
            { id: 'alt-zip-jacket', name: 'Jacket / Coat Heavy Zipper Replacement', price: 24.00, sub: 'Zippers & Buttons' },
            { id: 'alt-buttons', name: 'Button Replacement & Reinforcement (5 pcs)', price: 8.00, sub: 'Zippers & Buttons' },
            { id: 'alt-seam-repair', name: 'Seam / Tear Repair (Small to Medium)', price: 12.00, sub: 'Zippers & Buttons' }
          ]
        }
      ]
    }
  };

  const currentService = pricingData[activeService] || pricingData['wash-iron'];

  // Filter sections by selected subcategory
  const filteredSections = useMemo(() => {
    if (activeSubcategory === 'all' || activeSubcategory === 'All') {
      return currentService.sections;
    }
    return currentService.sections.map(sec => {
      const matched = sec.items.filter(i => i.sub === activeSubcategory);
      return { ...sec, items: matched };
    }).filter(sec => sec.items.length > 0);
  }, [currentService, activeSubcategory]);

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', paddingBottom: '6rem' }}>
      
      <div className="container" style={{ maxWidth: '1100px', paddingTop: '2.5rem' }}>
        
        {/* Back Link (Matching Screenshot: < Service list) */}
        <div style={{ marginBottom: '1.75rem' }}>
          <button
            onClick={() => navigateTo('services-directory')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'none',
              border: 'none',
              color: '#0f172a',
              fontSize: '0.94rem',
              fontWeight: 800,
              cursor: 'pointer',
              padding: 0
            }}
          >
            <ArrowLeft size={16} />
            <span>Service list</span>
          </button>
        </div>

        {/* Top Oval Service Tabs (Matching Screenshot) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
          overflowX: 'auto',
          paddingBottom: '0.5rem',
          marginBottom: '2.5rem',
          scrollbarWidth: 'none'
        }}>
          {serviceTabs.map(tab => {
            const isActive = activeService === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveService(tab.id);
                  setActiveSubcategory('all');
                }}
                style={{
                  backgroundColor: isActive ? '#0284c7' : '#f1f5f9', // Solid blue when active, soft grey inactive
                  color: isActive ? '#ffffff' : '#64748b',
                  border: 'none',
                  padding: '0.6rem 1.4rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#e2e8f0';
                }}
                onMouseLeave={e => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#f1f5f9';
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Main Layout (Left: Clean Item Table, Right: Sticky Card) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '3.5rem',
          alignItems: 'flex-start'
        }} className="pricing-split-layout">
          
          {/* LEFT COLUMN: Subcategory Tabs & Clean Item Price Rows */}
          <div>
            
            {/* Subcategory Underline Tabs (Matching Screenshot) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.75rem',
              overflowX: 'auto',
              borderBottom: '2px solid #f1f5f9',
              paddingBottom: '0.35rem',
              marginBottom: '2.5rem',
              scrollbarWidth: 'none'
            }}>
              {currentService.subcategories.map((sub, idx) => {
                const isActive = (activeSubcategory === 'all' && idx === 0) || activeSubcategory === sub;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveSubcategory(sub)}
                    style={{
                      background: 'none',
                      border: 'none',
                      borderBottom: isActive ? '3px solid #0284c7' : '3px solid transparent',
                      padding: '0.5rem 0.1rem',
                      fontWeight: isActive ? 800 : 500,
                      fontSize: '0.92rem',
                      color: isActive ? '#0284c7' : '#64748b',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      whiteSpace: 'nowrap',
                      marginBottom: '-2px'
                    }}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>

            {/* Sections & Clean Minimal Price Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {filteredSections.map((sec, sIdx) => (
                <div key={sIdx}>
                  
                  {/* Section Sub-Heading (e.g. Shirts, Tops) */}
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {sec.heading}
                  </h3>

                  {/* List of Rows */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                    {sec.items.map(item => {
                      const inCart = cartItems.find(c => c.id === item.id);
                      const count = inCart ? inCart.quantity : 0;

                      return (
                        <div 
                          key={item.id}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            paddingBottom: '0.85rem',
                            borderBottom: '1px solid #f8fafc',
                            transition: 'background-color 0.15s ease'
                          }}
                        >
                          {/* Item Title & Optional Delicate Note */}
                          <div style={{ flex: 1 }}>
                            <div style={{
                              fontSize: '0.95rem',
                              fontWeight: 600,
                              color: '#1e293b',
                              marginBottom: item.note ? '0.2rem' : '0'
                            }}>
                              {item.name}
                            </div>
                            {item.note && (
                              <div style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.35 }}>
                                {item.note}
                              </div>
                            )}
                          </div>

                          {/* Price & Add Counter Button */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                            <div style={{
                              fontSize: '0.98rem',
                              fontWeight: 700,
                              color: '#0f172a',
                              whiteSpace: 'nowrap'
                            }}>
                              £{item.price.toFixed(2)}
                            </div>

                            {/* Quick Add Stepper */}
                            {count > 0 ? (
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                backgroundColor: '#ecfdf5',
                                border: '1px solid #a7f3d0',
                                borderRadius: '6px',
                                padding: '0.2rem 0.4rem'
                              }}>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  style={{
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    color: '#065f46',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: 0
                                  }}
                                >
                                  <Minus size={13} />
                                </button>
                                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#065f46', minWidth: '14px', textAlign: 'center' }}>
                                  {count}
                                </span>
                                <button
                                  onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: activeService })}
                                  style={{
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    color: '#065f46',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: 0
                                  }}
                                >
                                  <Plus size={13} />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: activeService })}
                                style={{
                                  backgroundColor: '#f8fafc',
                                  border: '1px solid #e2e8f0',
                                  borderRadius: '6px',
                                  padding: '0.25rem 0.65rem',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  color: '#0f172a',
                                  cursor: 'pointer',
                                  transition: 'all 0.15s ease'
                                }}
                                onMouseEnter={e => {
                                  e.currentTarget.style.backgroundColor = '#0284c7';
                                  e.currentTarget.style.color = '#ffffff';
                                  e.currentTarget.style.borderColor = '#0284c7';
                                }}
                                onMouseLeave={e => {
                                  e.currentTarget.style.backgroundColor = '#f8fafc';
                                  e.currentTarget.style.color = '#0f172a';
                                  e.currentTarget.style.borderColor = '#e2e8f0';
                                }}
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN: Floating Card (Exact Match to Screenshot) */}
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            {/* White Service Info Card (Matching Screenshot) */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '1.6rem 1.75rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.06)'
            }}>
              {/* Card Header: Icon + Title + Learn more */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#ecfdf5',
                    border: '1px solid #d1fae5'
                  }}>
                    {currentService.icon}
                  </div>

                  <h3 style={{
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: 0,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {currentService.title}
                  </h3>
                </div>

                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); navigateTo('how-it-works'); }}
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: '#0284c7',
                    textDecoration: 'none'
                  }}
                >
                  Learn more
                </a>
              </div>

              {/* Tagline */}
              <p style={{
                fontSize: '0.88rem',
                color: '#475569',
                lineHeight: 1.45,
                marginBottom: '0.85rem'
              }}>
                {currentService.tagline}
              </p>

              {/* Step details formula */}
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#64748b',
                letterSpacing: '0.04em',
                marginBottom: '1.4rem'
              }}>
                {currentService.formula}
              </div>

              {/* Primary BOOK NOW Button (Matching App Theme) */}
              <button
                onClick={() => openBookingWizard()}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.85rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(28, 97, 228, 0.35)',
                  transition: 'all 0.18s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0369a1'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0284c7'}
              >
                BOOK NOW
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .pricing-split-layout {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
