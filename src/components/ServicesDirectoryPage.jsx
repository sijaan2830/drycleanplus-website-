import React, { useState } from 'react';
import { 
  ChevronRight, 
  ArrowLeft, 
  Sparkles, 
  Star, 
  Clock, 
  ShieldCheck, 
  Tag, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ServicesDirectoryPage() {
  const { openServicePricelist, navigateTo } = useCart();
  const [hoveredCard, setHoveredCard] = useState(null);

  // 1. Featured Service: Dry Cleaning (Exact match with Mobile App FeaturedPriceCard)
  const featuredService = {
    id: 'dry-clean',
    title: 'Dry Cleaning',
    description: 'Expert eco-friendly dry cleaning for suits, coats, evening dresses and delicate formal fabrics.',
    badge: 'POPULAR',
    price: '£1.45',
    priceLabel: 'From · per item',
    tags: ['Dry cleaning', 'Ironing', 'PERC-Free Eco Care'],
    gradient: 'linear-gradient(135deg, #FFA3A8 0%, #FF7B86 100%)',
    assetImg: '/images/app_assets/price_dryclean.png',
    iconImg: '/icons/dry cleaning.png',
    rotation: '6deg'
  };

  // 2. Core Service Categories Grid (Exact match with Mobile App StaggeredPriceCard & 0 Emojis)
  const gridServices = [
    {
      id: 'wash-fold',
      title: 'Laundry & Ironing',
      description: 'Everyday wash, tumble dry and hand-pressed finishing for shirts, bedsheets and towels.',
      badge: 'EVERYDAY ESSENTIAL',
      price: '£1.95',
      priceLabel: 'From · per item',
      tags: ['Wash & Iron', 'Bedsheets', 'Towels'],
      gradient: 'linear-gradient(135deg, #A9E3FF 0%, #7BCBFB 100%)',
      assetImg: '/images/app_assets/price_laundry.png',
      iconImg: '/icons/Laundry & Ironing.png',
      rotation: '-6deg'
    },
    {
      id: 'duvets-bulky',
      title: 'Duvets & Bedding',
      description: 'Specialized deep thermal sanitization for hollow fibre and luxury feather duvets.',
      badge: 'THERMAL SANITIZED',
      price: '£19.95',
      priceLabel: 'From · per item',
      tags: ['Hollowfibre', 'Feather Duvets', 'Pillows'],
      gradient: 'linear-gradient(135deg, #FFE58C 0%, #FFCB4F 100%)',
      assetImg: '/images/app_assets/price_duvet.png',
      iconImg: '/icons/Duvets & Bedding.png',
      rotation: '-8deg'
    },
    {
      id: 'household',
      title: 'Household Items',
      description: 'Specialist gentle care for curtains, tablecloths, rugs, and delicate home furnishings.',
      badge: 'HOME CARE',
      price: '£2.95',
      priceLabel: 'From · per item',
      tags: ['Curtains', 'Rugs', 'Tablecloths'],
      gradient: 'linear-gradient(135deg, #C9F78E 0%, #A6EB60 100%)',
      assetImg: '/images/app_assets/price_household.png',
      iconImg: '/icons/Household Items.png',
      rotation: '7deg'
    },
    {
      id: 'wash-iron',
      title: 'Wash & Iron',
      description: 'Professional service wash by weight (Wash, Dry & Fold) plus crisp hand-pressing.',
      badge: 'SERVICE WASH',
      price: '£18.50',
      priceLabel: 'From · per 6kg bag',
      tags: ['Bag Wash', 'Hand Press', 'Folded'],
      gradient: 'linear-gradient(135deg, #DCD0FF 0%, #B9A8FF 100%)',
      assetImg: '/images/app_assets/price_wash.png',
      iconImg: '/icons/Laundry & Ironing.png',
      rotation: '8deg'
    }
  ];

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', paddingBottom: '6rem' }}>
      
      <div className="container" style={{ maxWidth: '1040px', paddingTop: '2.5rem' }}>
        
        {/* Top Navigation Row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <button
            onClick={() => navigateTo('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#ffffff',
              border: '1.5px solid #E2E8F0',
              color: '#0F172A',
              padding: '0.55rem 1.15rem',
              borderRadius: '10px',
              fontSize: '0.9rem',
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#1C61E4';
              e.currentTarget.style.color = '#1C61E4';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#E2E8F0';
              e.currentTarget.style.color = '#0F172A';
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#EFF6FF',
            color: '#1C61E4',
            border: '1px solid #BFDBFE',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 800,
            letterSpacing: '0.02em'
          }}>
            <ShieldCheck size={14} color="#1C61E4" />
            <span>Official Facility Price List</span>
          </div>
        </div>

        {/* Section Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{
            fontSize: '2.35rem',
            fontWeight: 900,
            color: '#0F172A',
            margin: '0 0 0.5rem 0',
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '-0.02em'
          }}>
            Prices & Services
          </h1>
          <p style={{
            fontSize: '1rem',
            color: '#64748B',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.5
          }}>
            Select a service to view full item pricing and add items directly into your collection bag.
          </p>
        </div>

        {/* 1. FEATURED HERO CARD (Dry Cleaning) */}
        <div
          onMouseEnter={() => setHoveredCard(featuredService.id)}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => openServicePricelist(featuredService.id)}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: hoveredCard === featuredService.id ? '2px solid #1C61E4' : '1.5px solid #E2E8F0',
            boxShadow: hoveredCard === featuredService.id
              ? '0 16px 36px rgba(28, 97, 228, 0.12), 0 2px 8px rgba(0,0,0,0.04)'
              : '0 4px 18px rgba(15, 23, 42, 0.04)',
            padding: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            cursor: 'pointer',
            transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: hoveredCard === featuredService.id ? 'translateY(-3px)' : 'none',
            position: 'relative',
            overflow: 'hidden',
            marginBottom: '2rem'
          }}
          className="featured-price-card"
        >
          {/* Subtle Ambient Corner Glow */}
          <div style={{
            position: 'absolute',
            right: '-40px',
            bottom: '-40px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 163, 168, 0.35) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          {/* Left Details */}
          <div style={{ flex: 1, zIndex: 2 }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#071A45',
              color: '#FFD25E',
              padding: '0.28rem 0.8rem',
              borderRadius: '999px',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              marginBottom: '0.85rem'
            }}>
              <Star size={12} color="#FFD25E" fill="#FFD25E" />
              <span>{featuredService.badge}</span>
            </div>

            <h2 style={{
              fontSize: '1.85rem',
              fontWeight: 900,
              color: '#0F172A',
              margin: '0 0 0.45rem 0',
              fontFamily: "'Outfit', sans-serif"
            }}>
              {featuredService.title}
            </h2>

            <p style={{
              fontSize: '0.96rem',
              color: '#475569',
              margin: '0 0 1.25rem 0',
              lineHeight: 1.5,
              maxWidth: '520px'
            }}>
              {featuredService.description}
            </p>

            {/* Tags Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {featuredService.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  style={{
                    backgroundColor: '#F1F5F9',
                    color: '#334155',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Price & Action Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '0.76rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>
                  {featuredService.priceLabel}
                </div>
                <div style={{
                  fontSize: '1.85rem',
                  fontWeight: 900,
                  color: '#0F172A',
                  fontFamily: "'Outfit', sans-serif",
                  lineHeight: 1.1
                }}>
                  {featuredService.price}
                </div>
              </div>

              <button
                type="button"
                style={{
                  backgroundColor: '#1C61E4',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(28, 97, 228, 0.28)',
                  transition: 'all 0.15s ease'
                }}
              >
                <span>View full price list</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Graphic Banner Container */}
          <div style={{
            width: '180px',
            height: '180px',
            borderRadius: '24px',
            background: featuredService.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            flexShrink: 0,
            boxShadow: '0 12px 28px rgba(255, 123, 134, 0.28)'
          }}>
            <img
              src={featuredService.assetImg}
              alt={featuredService.title}
              style={{
                width: '135px',
                height: '135px',
                objectFit: 'contain',
                transform: `rotate(${featuredService.rotation})`,
                filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))'
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = featuredService.iconImg;
              }}
            />
          </div>
        </div>

        {/* 2. GRID SYSTEM FOR OTHER SERVICES (2 Columns Responsive) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
          gap: '1.5rem'
        }} className="services-grid-layout">
          {gridServices.map((svc) => {
            const isHovered = hoveredCard === svc.id;

            return (
              <div
                key={svc.id}
                onMouseEnter={() => setHoveredCard(svc.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => openServicePricelist(svc.id)}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '22px',
                  border: isHovered ? '2px solid #1C61E4' : '1.5px solid #E2E8F0',
                  boxShadow: isHovered
                    ? '0 14px 32px rgba(28, 97, 228, 0.1), 0 2px 6px rgba(0,0,0,0.03)'
                    : '0 4px 16px rgba(15, 23, 42, 0.03)',
                  padding: '1.65rem',
                  cursor: 'pointer',
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isHovered ? 'translateY(-3px)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top Row: Graphic Banner + Badge */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
                  
                  {/* Category Graphic Squircle matching Mobile App */}
                  <div style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '20px',
                    background: svc.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 8px 18px rgba(0,0,0,0.08)'
                  }}>
                    <img
                      src={svc.assetImg}
                      alt={svc.title}
                      style={{
                        width: '68px',
                        height: '68px',
                        objectFit: 'contain',
                        transform: `rotate(${svc.rotation})`,
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.18))'
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = svc.iconImg;
                      }}
                    />
                  </div>

                  {/* Flag Badge & Price Preview */}
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      backgroundColor: '#EFF6FF',
                      color: '#1C61E4',
                      border: '1px solid #BFDBFE',
                      padding: '0.22rem 0.65rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      marginBottom: '0.5rem'
                    }}>
                      <Sparkles size={11} color="#1C61E4" />
                      <span>{svc.badge}</span>
                    </div>

                    <div>
                      <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, display: 'block' }}>
                        {svc.priceLabel}
                      </span>
                      <span style={{
                        fontSize: '1.45rem',
                        fontWeight: 900,
                        color: '#0F172A',
                        fontFamily: "'Outfit', sans-serif"
                      }}>
                        {svc.price}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle: Title & Description */}
                <div>
                  <h3 style={{
                    fontSize: '1.35rem',
                    fontWeight: 900,
                    color: '#0F172A',
                    margin: '0 0 0.35rem 0',
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    {svc.title}
                  </h3>

                  <p style={{
                    fontSize: '0.88rem',
                    color: '#64748B',
                    lineHeight: 1.48,
                    margin: '0 0 0.95rem 0'
                  }}>
                    {svc.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {svc.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          backgroundColor: '#F8FAFC',
                          color: '#475569',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                          border: '1px solid #E2E8F0'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: View Price list CTA Button */}
                <div style={{
                  paddingTop: '0.95rem',
                  borderTop: '1px solid #F1F5F9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    color: isHovered ? '#1C61E4' : '#0F172A',
                    transition: 'color 0.15s ease'
                  }}>
                    View full price list
                  </span>

                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: isHovered ? '#1C61E4' : '#F1F5F9',
                    color: isHovered ? '#ffffff' : '#64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.18s ease'
                  }}>
                    <ChevronRight size={18} strokeWidth={2.4} />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-grid-layout {
            grid-template-columns: 1fr !important;
          }
          .featured-price-card {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.25rem !important;
            padding: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
