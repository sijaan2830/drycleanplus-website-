import React from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Smartphone, 
  Moon, 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  RotateCcw,
  Zap,
  Leaf,
  Package
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MdLocalLaundryService, MdDryCleaning, MdIron } from 'react-icons/md';
import { TbWashEco, TbTruckDelivery } from 'react-icons/tb';

export default function HowItWorksPage() {
  const { openBookingWizard, navigateTo } = useCart();

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      
      {/* 1. Hero Arc Header */}
      <section style={{
        backgroundColor: '#e6f7ee', // Soft fresh mint-sage arc matching brand
        paddingTop: '3.5rem',
        paddingBottom: '4.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderBottomLeftRadius: '50% 25px',
        borderBottomRightRadius: '50% 25px',
        borderBottom: '1px solid #bbf7d0'
      }}>
        {/* Background Subtle Gradient Overlay */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '750px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(230,247,238,0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '840px' }}>
          
          {/* Breadcrumb Back Button */}
          <div style={{ marginBottom: '1.25rem' }}>
            <button
              onClick={() => navigateTo('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: '#ffffff',
                border: '1px solid #bbf7d0',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                color: '#073B1B',
                fontSize: '0.84rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(7, 59, 27, 0.05)',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#ecfdf5';
                e.currentTarget.style.transform = 'translateX(-2px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </button>
          </div>

          <h1 style={{
            fontSize: 'clamp(34px, 4.8vw, 56px)',
            fontWeight: 900,
            color: '#073B1B',
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: '0.85rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Effortless Care. Flawless Results.
          </h1>

          <p style={{
            fontSize: '1.15rem',
            fontWeight: 600,
            color: '#047857',
            marginBottom: '1.85rem'
          }}>
            How DryClean Plus Works — Doorstep Fabric Care in 4 Simple Steps
          </p>

          <button
            onClick={() => openBookingWizard()}
            className="btn btn-primary"
            style={{
              backgroundColor: '#073B1B',
              color: '#ffffff',
              padding: '0.85rem 2.4rem',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 800,
              boxShadow: '0 8px 24px rgba(7, 59, 27, 0.28)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}
          >
            <span>Schedule Your Free Pickup</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Main Process Overview Title */}
      <div style={{ textAlign: 'center', paddingTop: '3.5rem', paddingBottom: '2rem' }}>
        <div className="container">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#ecfdf5',
            color: '#073B1B',
            border: '1px solid #bbf7d0',
            padding: '0.3rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem',
            fontWeight: 800,
            marginBottom: '0.75rem'
          }}>
            <Sparkles size={13} /> The 4-Step Care Journey
          </div>
          <h2 style={{
            fontSize: '2.4rem',
            fontWeight: 900,
            color: '#0f172a',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.025em'
          }}>
            How DrycleanPlus works?
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.02rem', marginTop: '0.4rem', maxWidth: '600px', margin: '0.4rem auto 0 auto' }}>
            Zero laundry chores. Eco-friendly cleaning, transparent tracking, and 24-hour turnaround right at your doorstep.
          </p>
        </div>
      </div>

      {/* Step 1: Schedule Your 1-Hour Window */}
      <section style={{ padding: '3.5rem 0', overflow: 'hidden' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="how-step-row">
            
            {/* Left Content */}
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#073B1B',
                backgroundColor: '#ecfdf5',
                padding: '0.3rem 0.8rem',
                borderRadius: '6px',
                marginBottom: '1rem',
                letterSpacing: '0.05em',
                border: '1px solid #bbf7d0'
              }}>
                STEP 01 • 1-CLICK BOOKING
              </span>

              <h3 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                1. Schedule your collection window
              </h3>

              <p style={{
                fontSize: '1.02rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '1.75rem'
              }}>
                Plan your week without taking time off. Choose your preferred 1-hour collection and delivery windows with contactless concierge pickup options.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Smartphone size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    Book online in 60 seconds with 1-click preferences
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Moon size={18} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    Evening & weekend 1-hour slots available (7 AM – 10 PM)
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual + Floating Card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(7, 59, 27, 0.08)',
                height: '360px'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt="Customer scheduling pickup on phone"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Order Scheduled Card */}
              <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '1.35rem 1.5rem',
                boxShadow: '0 16px 36px rgba(7, 59, 27, 0.12)',
                border: '1px solid #bbf7d0',
                maxWidth: '280px',
                textAlign: 'center'
              }} className="floating-card-step">
                <div style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '50%',
                  backgroundColor: '#ecfdf5',
                  color: '#073B1B',
                  margin: '0 auto 0.65rem auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.6rem'
                }}>
                  👕
                </div>
                <div style={{ fontWeight: 900, fontSize: '1rem', color: '#073B1B', marginBottom: '0.3rem' }}>
                  Pickup Confirmed
                </div>
                <p style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4, margin: 0 }}>
                  We will notify you with live driver ETA when our electric van approaches.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Step 2: Pack Your Laundry (Alternating) */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f8fafc', overflow: 'hidden' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.05fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="how-step-row-reverse">
            
            {/* Left Visual + Floating Bag Card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                height: '360px'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80"
                  alt="Customer packing laundry bag"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Hamper Card */}
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '-20px',
                backgroundColor: '#FFECC8',
                borderRadius: '20px',
                padding: '1.4rem',
                boxShadow: '0 16px 36px rgba(0,0,0,0.12)',
                border: '2px solid #ffffff',
                maxWidth: '250px',
                textAlign: 'center'
              }} className="floating-card-step">
                <div style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  borderRadius: '14px',
                  padding: '1rem 0.75rem',
                  marginBottom: '0.5rem',
                  boxShadow: '0 8px 18px rgba(7,59,27,0.25)'
                }}>
                  <div style={{ fontSize: '1.3rem', marginBottom: '4px' }}>🛍️</div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#ffffff' }}>DrycleanPlus</div>
                  <div style={{ fontSize: '0.72rem', color: '#86efac' }}>Smart Reusable Hamper</div>
                </div>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#78350f' }}>
                  Free with your 1st order
                </span>
              </div>
            </div>

            {/* Right Content */}
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#073B1B',
                backgroundColor: '#ecfdf5',
                padding: '0.3rem 0.8rem',
                borderRadius: '6px',
                marginBottom: '1rem',
                letterSpacing: '0.05em',
                border: '1px solid #bbf7d0'
              }}>
                STEP 02 • ZERO COUNTING
              </span>

              <h3 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                2. Pack your laundry in seconds
              </h3>

              <p style={{
                fontSize: '1.02rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '1.75rem'
              }}>
                Pack your clothes in any disposable bag at home. Use one bag per service. Our driver will transfer them into reusable DrycleanPlus smart hampers which you keep for free.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Zap size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    1 bag per service category (Wash & Fold, Dry Clean, Ironing)
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <CheckCircle2 size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    No need to count garments or weigh bags beforehand
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Step 3: Wait For Our Driver (Live GPS) */}
      <section style={{ padding: '4rem 0', overflow: 'hidden' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="how-step-row">
            
            {/* Left Content */}
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#073B1B',
                backgroundColor: '#ecfdf5',
                padding: '0.3rem 0.8rem',
                borderRadius: '6px',
                marginBottom: '1rem',
                letterSpacing: '0.05em',
                border: '1px solid #bbf7d0'
              }}>
                STEP 03 • LIVE TRACKING
              </span>

              <h3 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                3. Doorstep collection with live GPS
              </h3>

              <p style={{
                fontSize: '1.02rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '1.75rem'
              }}>
                You will receive a live notification when our electric van is nearby. Each bag is QR-tagged on the spot and safely transported to our master cleaning facility.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Clock size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    Live SMS & in-app alerts when driver is 10 mins away
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Truck size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    100% Eco Electric Van fleet with zero emissions
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual + Live GPS Card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(7, 59, 27, 0.08)',
                height: '360px'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80"
                  alt="DryClean Plus electric van on street"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Live GPS Tracking Card */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                backgroundColor: '#ffffff',
                borderRadius: '18px',
                padding: '1.2rem 1.4rem',
                boxShadow: '0 16px 36px rgba(7, 59, 27, 0.12)',
                border: '1px solid #bbf7d0',
                minWidth: '270px'
              }} className="floating-card-step">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#073B1B',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.88rem'
                  }}>
                    SB
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>Sam Barkley</div>
                    <div style={{ fontSize: '0.76rem', color: '#059669', fontWeight: 800 }}>EV Van • Arriving in 8 mins</div>
                  </div>
                </div>

                {/* Mini Route Map Graphic */}
                <div style={{
                  backgroundColor: '#f1f5f9',
                  borderRadius: '10px',
                  height: '75px',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    position: 'absolute',
                    width: '80%',
                    height: '2px',
                    backgroundColor: '#cbd5e1'
                  }}></div>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: '#073B1B',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 10px rgba(7,59,27,0.3)',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <MapPin size={15} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Step 4: 24h Clean & Fresh Return */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f8fafc', overflow: 'hidden' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.05fr',
            gap: '4rem',
            alignItems: 'center'
          }} className="how-step-row-reverse">
            
            {/* Left Visual + Floating Delivery Card */}
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                height: '360px'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
                  alt="Happy relaxed customer at home"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating Reschedule Delivery Card */}
              <div style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '1.35rem 1.5rem',
                boxShadow: '0 16px 36px rgba(7, 59, 27, 0.12)',
                border: '1px solid #bbf7d0',
                minWidth: '270px',
                textAlign: 'center'
              }} className="floating-card-step">
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#047857', marginBottom: '0.25rem' }}>
                  Delivery Window:
                </div>
                <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#073B1B', marginBottom: '0.75rem' }}>
                  Tomorrow, 11:00 AM – 12:00 PM
                </div>
                
                <div style={{
                  backgroundColor: '#ecfdf5',
                  color: '#065f46',
                  borderRadius: '8px',
                  padding: '0.45rem',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}>
                  <RotateCcw size={13} />
                  <span>Not home? 1-Click Reschedule</span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#073B1B',
                backgroundColor: '#ecfdf5',
                padding: '0.3rem 0.8rem',
                borderRadius: '6px',
                marginBottom: '1rem',
                letterSpacing: '0.05em',
                border: '1px solid #bbf7d0'
              }}>
                STEP 04 • 100% PERC-FREE FRESHNESS
              </span>

              <h3 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                4. 24-Hour master clean & fresh return
              </h3>

              <p style={{
                fontSize: '1.02rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '1.75rem'
              }}>
                Garments are treated in our certified eco facility using non-toxic Perc-free solvents, finished with artisan steam pressing, and delivered back hung or crisply folded.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    flexShrink: 0
                  }}>
                    24
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    Guaranteed 24-hour turnaround on all essential items
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <TbWashEco size={20} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    100% Non-toxic, hypoallergenic & hospital-safe care
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#073B1B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Smartphone size={19} />
                  </div>
                  <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.96rem' }}>
                    1-Click reschedule or leave contactless delivery instructions
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => openBookingWizard()}
                className="btn btn-primary"
                style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  padding: '0.85rem 2.4rem',
                  borderRadius: '10px',
                  fontSize: '1rem',
                  fontWeight: 800,
                  boxShadow: '0 8px 24px rgba(7, 59, 27, 0.28)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem'
                }}
              >
                <span>Schedule Your Free Pickup</span>
                <ArrowRight size={18} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Conversion CTA Banner */}
      <section style={{
        backgroundColor: '#073B1B',
        color: '#ffffff',
        padding: '4.5rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            color: '#ffffff',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Ready for fresh, immaculate clothes?
          </h2>
          <p style={{ color: '#d1fae5', fontSize: '1.05rem', marginBottom: '2rem' }}>
            Book in 60 seconds. Enjoy 20% OFF your first pickup with code <strong>FRESH20</strong>.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => openBookingWizard()}
              style={{
                backgroundColor: '#FDE047',
                color: '#073B1B',
                border: 'none',
                padding: '0.85rem 2.2rem',
                borderRadius: '10px',
                fontWeight: 900,
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(0,0,0,0.2)'
              }}
            >
              Book First Pickup (20% OFF)
            </button>
            
            <button
              onClick={() => navigateTo('home')}
              style={{
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '2px solid rgba(255,255,255,0.4)',
                padding: '0.85rem 1.8rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              Explore Services & Pricing
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .how-step-row,
          .how-step-row-reverse {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .floating-card-step {
            position: relative !important;
            bottom: auto !important;
            left: auto !important;
            right: auto !important;
            top: auto !important;
            margin-top: -30px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            width: 90% !important;
            max-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
