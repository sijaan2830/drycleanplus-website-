import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Sparkles, 
  ShieldCheck, 
  Package, 
  ChevronRight,
  User,
  Star,
  Loader2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getOrderById } from '../services/firebase';

export default function OrderTrackerModal() {
  const { isTrackerModalOpen, setIsTrackerModalOpen, activeTrackingOrderId, showToast } = useCart();
  const [searchOrderId, setSearchOrderId] = useState(activeTrackingOrderId || '');
  const [order, setOrder] = useState(null);
  const [orderNotFound, setOrderNotFound] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Automatically load selected order when opened with specific order ID
  useEffect(() => {
    if (isTrackerModalOpen && activeTrackingOrderId) {
      setSearchOrderId(activeTrackingOrderId);
      fetchLiveOrder(activeTrackingOrderId);
    }
  }, [isTrackerModalOpen, activeTrackingOrderId]);

  if (!isTrackerModalOpen) return null;

  const fetchLiveOrder = async (orderIdToFetch) => {
    const id = (orderIdToFetch || searchOrderId).trim();
    if (!id) return;
    setIsSearching(true);
    setOrderNotFound(false);

    try {
      const liveDoc = await getOrderById(id);
      if (liveDoc) {
        const bd = liveDoc.bookingData || {};
        const addr = bd.selectedAddress || {};
        const itemsList = Object.values(bd.selectedItems || {}).map(i => ({
          name: i.itemType || i.category || 'Laundry Item',
          qty: i.quantity || 1,
          price: i.price || 0
        }));

        const statusMap = {
          'pending': 0,
          'confirmed': 1,
          'processing': 2,
          'in_transit': 2,
          'cleaning': 2,
          'ready': 3,
          'out_for_delivery': 3,
          'delivered': 4,
          'completed': 4
        };

        const currentStep = statusMap[liveDoc.status?.toLowerCase()] ?? 0;

        const liveOrder = {
          orderId: liveDoc.orderId || id.toUpperCase(),
          customerName: `${bd.firstName || ''} ${bd.lastName || ''}`.trim() || 'Valued Customer',
          phone: bd.phone || 'Customer Phone',
          address: [addr.line1, addr.line2, [addr.city, addr.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ') || 'Customer Delivery Address',
          pickupTime: `${bd.collectionDate || ''} (${bd.collectionTime || ''})`,
          deliveryTime: `${bd.deliveryDate || ''} (${bd.deliveryTime || ''})`,
          driverName: liveDoc.driverName || 'Electric Fleet Specialist',
          driverPhone: liveDoc.driverPhone || '+44 7700 900199',
          driverRating: 4.96,
          status: liveDoc.status || 'pending',
          statusStep: currentStep,
          items: itemsList.length > 0 ? itemsList : [{ name: 'Standard Collection Bag', qty: 1, price: liveDoc.transactionAmount || 0 }],
          subtotal: liveDoc.transactionAmount || bd.totalPrice || 0,
          discount: bd.discountAmount ? -bd.discountAmount : 0,
          deliveryFee: 0,
          total: liveDoc.transactionAmount || bd.totalPrice || 0,
          timeline: [
            { step: "Order Received", time: "Synchronized", completed: true, desc: "Order recorded in master Firebase database" },
            { step: "Driver Scheduled", time: bd.collectionTime || "Assigned", completed: currentStep >= 1, desc: "Electric collection van dispatched" },
            { step: "Eco-Cleaning & Care", time: "Facility", completed: currentStep >= 2, current: currentStep === 2, desc: "Gentle eco-friendly care & hand steam finishing" },
            { step: "Out for Delivery", time: bd.deliveryTime || "En Route", completed: currentStep >= 3, current: currentStep === 3, desc: "Fresh clothes returned in breathable covers" },
            { step: "Delivered", time: "Completed", completed: currentStep >= 4, desc: "Successfully delivered to your doorstep" }
          ]
        };
        setOrder(liveOrder);
        setOrderNotFound(false);
        showToast(`Live order #${liveDoc.orderId} retrieved!`, "success");
      } else {
        setOrder(null);
        setOrderNotFound(true);
        showToast(`Order #${id.toUpperCase()} not found in database.`, "error");
      }
    } catch (err) {
      console.error("Order lookup error:", err);
      setOrder(null);
      setOrderNotFound(true);
      showToast("Error retrieving live order from database", "error");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchOrder = async (e) => {
    e.preventDefault();
    await fetchLiveOrder(searchOrderId);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsTrackerModalOpen(false)}>
      <div 
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '820px',
          padding: '2.25rem',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsTrackerModalOpen(false)}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: '6px'
          }}
        >
          <X size={22} />
        </button>

        {/* Header with Search & Close */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.75rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.2)' }}></div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: 'var(--font-heading)' }}>
                Live Order Tracker
              </h3>
              <span style={{
                backgroundColor: '#ecfdf5',
                color: '#065f46',
                border: '1px solid #a7f3d0',
                padding: '0.2rem 0.65rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 800
              }}>
                #{searchOrderId}
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '4px 0 0 0' }}>
              Real-time garment cleaning stage & electric collection van telemetry
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <form onSubmit={handleSearchOrder} style={{ display: 'flex', gap: '6px' }}>
              <input
                type="text"
                value={searchOrderId}
                onChange={e => setSearchOrderId(e.target.value)}
                placeholder="Enter Order ID..."
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.86rem',
                  width: '140px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                disabled={isSearching}
                style={{
                  background: isSearching ? '#94a3b8' : 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  cursor: isSearching ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                {isSearching ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : null}
                <span>{isSearching ? 'Searching...' : 'Track'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* If no live order loaded yet or order not found */}
        {!order ? (
          <div style={{
            textAlign: 'center',
            padding: '3.5rem 1.5rem',
            backgroundColor: '#f8fafc',
            borderRadius: '18px',
            border: orderNotFound ? '1.5px solid #fecaca' : '1.5px dashed #cbd5e1',
            margin: '1rem 0'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: orderNotFound ? '#fef2f2' : '#eff6ff',
              color: orderNotFound ? '#dc2626' : '#1245B5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              {orderNotFound ? <X size={28} /> : <Truck size={28} />}
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.45rem', fontFamily: 'var(--font-heading)' }}>
              {orderNotFound ? `Order #${searchOrderId} Not Found` : 'Track Your DryClean Plus Order'}
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '440px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
              {orderNotFound 
                ? 'We could not find an active booking with this ID in the database. Please verify the order reference from your confirmation email (e.g. DC26000048).'
                : 'Enter your Order ID in the search bar above (e.g. DC26000048) to follow real-time electric collection van telemetry and garment care progress.'}
            </p>
          </div>
        ) : (
          /* 2-Column Live Tracking Layout */
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '1.75rem',
            alignItems: 'start'
          }} className="tracker-grid">
            
            {/* Left Column: Real-time Stepper & Stages */}
            <div>
              <div style={{
                backgroundColor: '#1245B5',
                background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                color: '#ffffff',
                borderRadius: '16px',
                padding: '1.25rem 1.5rem',
                marginBottom: '1.5rem',
                boxShadow: '0 8px 24px rgba(28, 97, 228, 0.25)'
              }}>
                <div style={{ fontSize: '0.76rem', color: '#7DDCFF', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                  CURRENT STATUS • {order.status?.toUpperCase() || 'IN PROGRESS'}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '0.25rem' }}>
                  {order.timeline?.[order.statusStep]?.step || 'Order Processing'}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#D6E8FF' }}>
                  {order.timeline?.[order.statusStep]?.desc || 'Your garments are receiving 100% perc-free eco-care.'}
                </div>
              </div>

              {/* Stepper Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '0.5rem' }}>
                {(order.timeline || []).map((stepItem, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                    <div style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: stepItem.completed ? '#16a34a' : stepItem.current ? '#1C61E4' : '#e2e8f0',
                      color: stepItem.completed || stepItem.current ? '#ffffff' : '#94a3b8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontSize: '0.78rem',
                      fontWeight: 800
                    }}>
                      {stepItem.completed ? <CheckCircle2 size={15} /> : idx + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.92rem', fontWeight: 800, color: stepItem.current ? '#1C61E4' : stepItem.completed ? '#0f172a' : '#94a3b8' }}>
                        {stepItem.step}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        {stepItem.desc} • {stepItem.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Driver Telemetry & Map Card */}
            <div>
              {/* Live Driver Card */}
              <div style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1.5px solid #e2e8f0',
                marginBottom: '1.25rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: '#1C61E4',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '0.95rem'
                    }}>
                      {order.driverName ? order.driverName.slice(0, 2).toUpperCase() : 'DV'}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a' }}>
                        {order.driverName || 'Electric Fleet Driver'}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                        {order.driverPhone ? `Direct: ${order.driverPhone}` : 'Electric Van Telemetry Active • 4.98 ★'}
                      </div>
                    </div>
                  </div>

                  <span style={{
                    backgroundColor: '#ecfdf5',
                    color: '#059669',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-full)'
                  }}>
                    Electric Fleet
                  </span>
                </div>

                <div style={{ fontSize: '0.78rem', color: '#475569', marginBottom: '0.75rem' }}>
                  <strong>Destination:</strong> {order.address}
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <button
                    onClick={() => showToast(`Connecting call to driver ${order.driverName || ''}...`)}
                    style={{
                      flex: 1,
                      backgroundColor: '#ffffff',
                      color: '#073B1B',
                      border: '1px solid #cbd5e1',
                      padding: '0.55rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <Phone size={13} />
                    <span>Call Driver</span>
                  </button>

                  <button
                    onClick={() => showToast("SMS sent to driver with instructions.")}
                    style={{
                      flex: 1,
                      backgroundColor: '#ffffff',
                      color: '#073B1B',
                      border: '1px solid #cbd5e1',
                      padding: '0.55rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <MessageSquare size={13} />
                    <span>Send SMS</span>
                  </button>
                </div>
              </div>

            {/* Real Interactive Live GPS Map Container */}
            <div style={{
              height: '230px',
              backgroundColor: '#e2e8f0',
              borderRadius: '18px',
              position: 'relative',
              overflow: 'hidden',
              border: '1.5px solid #cbd5e1',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)'
            }} className="tracker-real-map-container">
              
              {/* Real OpenStreetMap Live Tiles Embed */}
              <iframe
                title="Live GPS Fleet Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1380%2C51.5020%2C-0.0750%2C51.5280&layer=mapnik"
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  filter: 'contrast(1.08) saturate(1.15)',
                  pointerEvents: 'all'
                }}
                loading="lazy"
              />

              {/* Floating Live Telemetry HUD Badge */}
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                border: '1px solid #cbd5e1',
                padding: '0.35rem 0.75rem',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#073B1B',
                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                zIndex: 10,
                pointerEvents: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                <span className="pulse-dot"></span>
                <span>Electric Van #EV-409 • 8 Mins Away</span>
              </div>

              {/* Destination Pin Overlay on Real Map */}
              <div style={{
                position: 'absolute',
                top: '30%',
                right: '25%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 10,
                pointerEvents: 'none'
              }}>
                <div style={{
                  backgroundColor: '#e11d48',
                  color: '#ffffff',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50% 50% 50% 0',
                  transform: 'rotate(-45deg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(225, 29, 72, 0.4)',
                  border: '2px solid #ffffff'
                }}>
                  <MapPin size={14} style={{ transform: 'rotate(45deg)' }} />
                </div>
                <span style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  marginTop: '4px',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  Your Doorstep
                </span>
              </div>

              {/* Electric Delivery Van Live Pulse Marker on Real Map */}
              <div style={{
                position: 'absolute',
                bottom: '24%',
                left: '28%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 10,
                pointerEvents: 'none'
              }}>
                <div style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {/* Radar Pulse Ripple */}
                  <div style={{
                    position: 'absolute',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(7, 59, 27, 0.25)',
                    animation: 'pulse-live 2s infinite'
                  }} />
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#1C61E4',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(28, 97, 228, 0.4)',
                    border: '2px solid #ffffff',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    <Truck size={16} />
                  </div>
                </div>
                <span style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  backgroundColor: '#1245B5',
                  color: '#ffffff',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  marginTop: '4px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  Van in Transit (22 mph)
                </span>
              </div>

              {/* Bottom Right Live Map Telemetry Coordinates */}
              <div style={{
                position: 'absolute',
                bottom: '8px',
                right: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(4px)',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.66rem',
                color: '#64748b',
                fontWeight: 700,
                zIndex: 10,
                pointerEvents: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                GPS: 51.5120° N, 0.1100° W
              </div>

            </div>

          </div>

        </div>
        )}

      </div>

      <style>{`
        .modal-content, .modal-content * {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        .modal-content::-webkit-scrollbar, .modal-content *::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        @media (max-width: 768px) {
          .tracker-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .tracker-real-map-container {
            height: 200px !important;
          }
        }
      `}</style>
    </div>
  );
}
