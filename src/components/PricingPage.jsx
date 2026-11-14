import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Check, 
  ArrowRight,
  ShoppingBag,
  Shirt,
  Package,
  Layers,
  Sparkles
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
    navigateTo,
    showToast
  } = useCart();

  const [activeService, setActiveService] = useState(activePricingService || 'wash-iron');
  const [activeSubcategory, setActiveSubcategory] = useState('all');

  // Service Category Themes (100% Aligned with Flutter service_overview_screen.dart)
  const serviceCategoryThemes = {
    'dry-clean': {
      gradient: 'linear-gradient(135deg, #FFA3A8 0%, #FF7B86 100%)',
      titleColor: '#0B1F5B',
      description: 'Suits, coats, dresses & delicate garments expertly cleaned.',
      defaultFrom: 'From £2.50',
      badge: 'PERC-FREE',
      iconImg: '/icons/dry cleaning.png'
    },
    'wash-fold': {
      gradient: 'linear-gradient(135deg, #FFE58C 0%, #FFCB4F 100%)',
      titleColor: '#0B1F5B',
      description: 'Everyday wash, dry & fold service for clothing and linens.',
      defaultFrom: 'From £1.95',
      badge: 'POPULAR',
      iconImg: '/icons/Laundry & Ironing.png'
    },
    'wash-iron': {
      gradient: 'linear-gradient(135deg, #C9F78E 0%, #A6EB60 100%)',
      titleColor: '#0B1F5B',
      description: 'Washed, tumble-dried and crisply pressed shirts & trousers.',
      defaultFrom: 'From £1.95',
      badge: 'HAND PRESSED',
      iconImg: '/icons/Laundry & Ironing.png'
    },
    'duvets-bulky': {
      gradient: 'linear-gradient(135deg, #A9E3FF 0%, #7BCBFB 100%)',
      titleColor: '#0B1F5B',
      description: 'Feather & synthetic duvets, pillows, bedspreads & throws.',
      defaultFrom: 'From £11.95',
      badge: '3-DAY SERVICE',
      iconImg: '/icons/Duvets & Bedding.png'
    },
    'household': {
      gradient: 'linear-gradient(135deg, #DCD0FF 0%, #B9A8FF 100%)',
      titleColor: '#0B1F5B',
      description: 'Tablecloths, curtains, bed sheets & household fabrics.',
      defaultFrom: 'From £1.45',
      badge: 'DELICATE CARE',
      iconImg: '/icons/Household Items.png'
    },
    'tailoring': {
      gradient: 'linear-gradient(135deg, #FED7AA 0%, #FB923C 100%)',
      titleColor: '#0B1F5B',
      description: 'Expert alterations, hemming, zipper replacement & tailoring.',
      defaultFrom: 'From £4.50',
      badge: 'BESPOKE'
    }
  };

  // Top Prepaid Packs featured on the Pricing / Overview page (Matching App)
  const featuredPacks = [
    {
      id: 'pack-shirts-10',
      title: 'Shirts Prepaid Pack',
      subtitle: '10x Washed & Hand-Pressed',
      unitNote: '£2.79 / shirt',
      save: 'Save 19%',
      price: 27.90,
      oldPrice: 34.50,
      gradient: 'linear-gradient(135deg, #B33A0B 0%, #D1470D 100%)',
      icon: <Shirt size={20} color="#ffffff" />
    },
    {
      id: 'pack-wash-5',
      title: 'Wash & Fold Bundle',
      subtitle: '5x Standard Bags (up to 30kg)',
      unitNote: '£16.00 / bag',
      save: 'Save 15%',
      price: 79.99,
      oldPrice: 94.25,
      gradient: 'linear-gradient(135deg, #0A1F52 0%, #14409A 100%)',
      icon: <Package size={20} color="#ffffff" />
    },
    {
      id: 'pack-trousers-10',
      title: 'Trousers & Suits Pack',
      subtitle: '10x Trousers or 5x 2-Piece Suits',
      unitNote: '£8.00 / garment',
      save: 'Save 20%',
      price: 80.00,
      oldPrice: 99.00,
      gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
      icon: <Layers size={20} color="#ffffff" />
    }
  ];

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

        {/* App-Themed Category Hero Card (Matching Flutter service_overview_screen.dart) */}
        {(() => {
          const catTheme = serviceCategoryThemes[activeService] || serviceCategoryThemes['wash-iron'];
          return (
            <div style={{
              borderRadius: '24px',
              background: catTheme.gradient,
              padding: '2.2rem 2.4rem',
              marginBottom: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 16px 36px -10px rgba(11, 31, 91, 0.18)',
              border: '1.5px solid rgba(255, 255, 255, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}>
              {/* Background ambient circular rings matching Flutter app */}
              <div style={{
                position: 'absolute',
                right: '-60px',
                top: '-60px',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.28)',
                pointerEvents: 'none'
              }} />
              <div style={{
                position: 'absolute',
                left: '-36px',
                bottom: '-36px',
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                border: '14px solid rgba(255, 255, 255, 0.22)',
                pointerEvents: 'none'
              }} />

              {/* Left Content */}
              <div style={{ position: 'relative', zIndex: 2, maxWidth: '620px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                  <span style={{
                    backgroundColor: 'rgba(11, 31, 91, 0.12)',
                    color: '#0B1F5B',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    padding: '0.22rem 0.65rem',
                    borderRadius: '9999px',
                    textTransform: 'uppercase'
                  }}>
                    {catTheme.badge || 'OFFICIAL PRICE LIST'}
                  </span>
                  <span style={{
                    backgroundColor: '#ffffff',
                    color: '#0B1F5B',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    padding: '0.22rem 0.65rem',
                    borderRadius: '9999px',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                  }}>
                    {catTheme.defaultFrom}
                  </span>
                </div>

                <h1 style={{
                  fontSize: '2.1rem',
                  fontWeight: 900,
                  color: '#0B1F5B',
                  margin: '0 0 0.45rem 0',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  {currentService.title}
                </h1>

                <p style={{
                  fontSize: '1rem',
                  color: '#0B1F5B',
                  opacity: 0.88,
                  lineHeight: 1.45,
                  margin: 0,
                  fontWeight: 500
                }}>
                  {catTheme.description}
                </p>
              </div>

              {/* Right: Service Graphic / App Icon */}
              <div style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                {catTheme.iconImg ? (
                  <div style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '22px',
                    backgroundColor: 'rgba(255, 255, 255, 0.88)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.6)'
                  }}>
                    <img 
                      src={catTheme.iconImg} 
                      alt={currentService.title} 
                      style={{ width: '52px', height: '52px', objectFit: 'contain' }} 
                    />
                  </div>
                ) : null}
              </div>
            </div>
          );
        })()}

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

        {/* PREPAID PACKS SECTION (Matching Flutter _buildPrepaidSection() in service_overview_screen.dart) */}
        <div style={{
          marginTop: '3.5rem',
          backgroundColor: '#071A45',
          borderRadius: '24px',
          padding: '2rem 2.25rem',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 12px 32px rgba(10, 37, 105, 0.25)',
          color: '#ffffff'
        }}>
          {/* Header row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 210, 94, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255, 210, 94, 0.3)'
              }}>
                <Sparkles size={20} color="#FFD25E" />
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  Save up to 20% with our prepaid packs!
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: '0.2rem 0 0 0' }}>
                  Pay in advance for your regular laundry & dry cleaning at guaranteed discounted rates.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigateTo('prepaid-packs')}
              style={{
                backgroundColor: '#FFD25E',
                color: '#071A45',
                border: 'none',
                padding: '0.55rem 1.15rem',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 900,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span>View all packs</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Featured 3 Prepaid Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}>
            {featuredPacks.map(pack => (
              <div
                key={pack.id}
                style={{
                  background: pack.gradient,
                  borderRadius: '20px',
                  padding: '1.35rem 1.45rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '190px',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(255, 255, 255, 0.22)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.18)'
                }}
              >
                {/* Top Row: Icon + Starburst Discount Pill */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(4px)'
                  }}>
                    {pack.icon}
                  </div>

                  <span style={{
                    backgroundColor: '#FFC73A',
                    color: '#071A45',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    padding: '0.22rem 0.65rem',
                    borderRadius: '9999px',
                    letterSpacing: '0.02em',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.18)'
                  }}>
                    {pack.save}
                  </span>
                </div>

                {/* Middle details */}
                <div style={{ margin: '0.85rem 0' }}>
                  <h4 style={{
                    fontSize: '1.18rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    margin: '0 0 0.25rem 0',
                    fontFamily: "'Plus Jakarta Sans', sans-serif"
                  }}>
                    {pack.title}
                  </h4>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.88)' }}>
                    {pack.subtitle} • <span style={{ color: '#FFD25E', fontWeight: 700 }}>{pack.unitNote}</span>
                  </div>
                </div>

                {/* Bottom Row: Price + Add Button */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.18)'
                }}>
                  <div>
                    <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                      £{pack.price.toFixed(2)}
                    </span>
                    <span style={{
                      fontSize: '0.84rem',
                      color: 'rgba(255, 255, 255, 0.65)',
                      textDecoration: 'line-through',
                      marginLeft: '0.45rem'
                    }}>
                      £{pack.oldPrice.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart({
                        id: pack.id,
                        name: pack.title,
                        price: pack.price,
                        category: 'Prepaid Pack',
                        quantity: 1
                      });
                      if (typeof showToast === 'function') {
                        showToast(`Added ${pack.title} to basket!`);
                      }
                    }}
                    style={{
                      backgroundColor: '#ffffff',
                      color: '#071A45',
                      border: 'none',
                      padding: '0.45rem 0.95rem',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 900,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <Plus size={14} />
                    <span>Add Pack</span>
                  </button>
                </div>
              </div>
            ))}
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
