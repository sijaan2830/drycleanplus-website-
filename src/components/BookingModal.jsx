import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  ShoppingBag,
  CreditCard,
  CheckCircle2,
  Sliders,
  Plus,
  Minus,
  FileText,
  Loader2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createWebsiteOrder } from '../services/firebase';

// Helper to generate dynamic live dates from current system time
const generatePickupDates = () => {
  const dates = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const weekday = d.toLocaleDateString('en-GB', { weekday: 'short' });
    const day = d.getDate();
    const month = d.toLocaleDateString('en-GB', { month: 'short' });
    let prefix = '';
    if (i === 0) prefix = 'Today, ';
    else if (i === 1) prefix = 'Tomorrow, ';
    else prefix = `${weekday}, `;
    dates.push(`${prefix}${day} ${month}`);
  }
  return dates;
};

const generateDeliveryDates = (selectedPickupDateStr) => {
  const dates = [];
  const now = new Date();
  const pickupDates = generatePickupDates();
  const pickupIndex = pickupDates.indexOf(selectedPickupDateStr);
  const startOffset = Math.max(1, (pickupIndex >= 0 ? pickupIndex + 1 : 1));

  for (let i = startOffset; i < startOffset + 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const weekday = d.toLocaleDateString('en-GB', { weekday: 'short' });
    const day = d.getDate();
    const month = d.toLocaleDateString('en-GB', { month: 'short' });
    let prefix = '';
    if (i === 1) prefix = 'Tomorrow, ';
    else prefix = `${weekday}, `;
    dates.push(`${prefix}${day} ${month}`);
  }
  return dates;
};

export default function BookingModal() {
  const { 
    user,
    isBookingModalOpen, 
    setIsBookingModalOpen, 
    cartItems, 
    addToCart, 
    removeFromCart, 
    clearCart,
    subtotal, 
    discount, 
    deliveryFee, 
    grandTotal, 
    isPlusMember,
    openTracker,
    showToast
  } = useCart();

  const [step, setStep] = useState(1); // 1: Items & Mode, 2: Schedule & Care, 3: Address & Security, 4: Confirmation
  const [quickBagMode, setQuickBagMode] = useState(false);

  // Dynamic Live Scheduling State (No Hardcoded Dates)
  const pickupDatesList = useMemo(() => generatePickupDates(), []);
  const [pickupDate, setPickupDate] = useState(pickupDatesList[0]);
  const deliveryDatesList = useMemo(() => generateDeliveryDates(pickupDate), [pickupDate]);
  const [deliveryDate, setDeliveryDate] = useState(deliveryDatesList[0]);
  const [pickupSlot, setPickupSlot] = useState('11:00 AM - 12:00 PM');
  const [deliverySlot, setDeliverySlot] = useState('06:00 PM - 07:00 PM');

  // Ensure delivery date is adjusted when pickup date changes
  useEffect(() => {
    if (!deliveryDatesList.includes(deliveryDate)) {
      setDeliveryDate(deliveryDatesList[0]);
    }
  }, [deliveryDatesList, deliveryDate]);
  
  // Care Preferences
  const [preferences, setPreferences] = useState({
    hypoallergenic: true,
    woodenHangers: true,
    gentleSteam: true,
    contactless: true,
    buttonCheck: true
  });
  const [specialNotes, setSpecialNotes] = useState('');

  // Contact & Address - Pure Real User Data (NO DEMO DATA)
  const [formData, setFormData] = useState({
    fullName: user?.displayName || user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    postcode: user?.postcode || '',
    city: user?.city || 'London',
    paymentMethod: 'card_on_delivery'
  });

  // Sync user info into form if user logs in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.displayName || user.name || prev.fullName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        address: user.address || prev.address,
        postcode: user.postcode || prev.postcode,
        city: user.city || prev.city
      }));
    }
  }, [user]);

  const [generatedOrderId, setGeneratedOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  if (!isBookingModalOpen) return null;

  const handleTogglePref = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompleteBooking = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Validate inputs
    const cleanName = (formData.fullName || '').trim();
    const cleanEmail = (formData.email || '').trim();
    const cleanPhone = (formData.phone || '').trim();
    const cleanAddress = (formData.address || '').trim();
    const cleanPostcode = (formData.postcode || '').trim().toUpperCase();

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanAddress || !cleanPostcode) {
      setSubmitError("Please fill in all required contact and collection address fields.");
      return;
    }

    // London Postcode validation check
    const londonPostcodeRegex = /^(E|EC|N|NW|SE|SW|W|WC|BR|CR|DA|EN|HA|IG|KT|RM|SM|TW|UB)[0-9]/i;
    if (!londonPostcodeRegex.test(cleanPostcode)) {
      setSubmitError("Please enter a valid London postal code (e.g. E1 6AN, SW1A 1AA, SE1 2AA) for electric van collection.");
      return;
    }

    if (cleanPhone.length < 9) {
      setSubmitError("Please enter a valid mobile number for driver arrival SMS notifications.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      showToast("Connecting to live database & booking your pickup...", "info");

      const result = await createWebsiteOrder({
        formData: {
          ...formData,
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          address: cleanAddress,
          postcode: cleanPostcode
        },
        items: cartItems,
        quickBagMode,
        pickupDate,
        pickupSlot,
        deliveryDate,
        deliverySlot,
        preferences,
        specialNotes,
        totalPrice: grandTotal,
        userId: user?.uid || 'website_guest'
      });

      setGeneratedOrderId(result.orderId);
      setStep(4);
      if (typeof clearCart === 'function') {
        clearCart();
      }
      showToast(`Order #${result.orderId} placed! Stored in live database.`, "success");
    } catch (err) {
      console.error("Booking error:", err);
      const errMsg = err.message || "Failed to save order to database";
      setSubmitError(errMsg);
      showToast(`Order error: ${errMsg}`, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeSlots = [
    "07:00 AM - 08:00 AM",
    "08:30 AM - 09:30 AM",
    "11:00 AM - 12:00 PM",
    "02:00 PM - 03:00 PM",
    "06:00 PM - 07:00 PM",
    "08:00 PM - 09:00 PM"
  ];

  return (
    <div className="modal-overlay" onClick={() => setIsBookingModalOpen(false)}>
      <div 
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '680px',
          padding: '2.25rem',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsBookingModalOpen(false)}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: '50%',
            transition: 'background-color 0.15s ease'
          }}
          aria-label="Close booking modal"
        >
          <X size={22} />
        </button>

        {/* Modal Stepper Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: '#eff6ff',
                color: '#1C61E4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: 'var(--font-heading)' }}>
                  {step === 4 ? 'Order Confirmation' : 'Schedule Doorstep Collection'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  {step === 1 && "Step 1 of 3: Review Garments & Service Mode"}
                  {step === 2 && "Step 2 of 3: Pickup Slot & Artisan Care"}
                  {step === 3 && "Step 3 of 3: Doorstep Address & £0 Hold"}
                  {step === 4 && "Collection route active • Driver dispatched"}
                </span>
              </div>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          {step < 4 && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[1, 2, 3].map(s => (
                <div
                  key={s}
                  style={{
                    flex: 1,
                    height: '5px',
                    borderRadius: '3px',
                    backgroundColor: s <= step ? '#1C61E4' : '#e2e8f0',
                    transition: 'all 0.25s ease'
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* STEP 1: BASKET ITEMS & MODE SELECTION */}
        {step === 1 && (
          <div>
            {/* Quick Bag Option Toggle */}
            <div 
              onClick={() => setQuickBagMode(!quickBagMode)}
              style={{
                backgroundColor: quickBagMode ? '#eff6ff' : '#f8fafc',
                border: quickBagMode ? '2px solid #1C61E4' : '1.5px solid #e2e8f0',
                borderRadius: '14px',
                padding: '1rem 1.2rem',
                cursor: 'pointer',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.18s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: quickBagMode ? '#1C61E4' : '#e2e8f0',
                  color: quickBagMode ? '#ffffff' : '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    Quick Bag Drop (Driver Weighs / Itemizes for You)
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, marginTop: '2px' }}>
                    Don't want to count items? Hand over your dirty laundry bag; our master cleaner will send an itemized bill before washing.
                  </p>
                </div>
              </div>
              
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: quickBagMode ? '#1C61E4' : '#ffffff',
                border: '2px solid',
                borderColor: quickBagMode ? '#1C61E4' : '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {quickBagMode && <Check size={13} color="#ffffff" strokeWidth={3} />}
              </div>
            </div>

            {/* If Not Quick Bag: Show Itemized Cart Items */}
            {!quickBagMode && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginBottom: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Current Basket Items ({cartItems.length})
                </div>

                {cartItems.length === 0 ? (
                  <div style={{
                    padding: '2rem',
                    textAlign: 'center',
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px dashed #cbd5e1'
                  }}>
                    <ShoppingBag size={28} color="#94a3b8" style={{ margin: '0 auto 0.5rem auto' }} />
                    <div style={{ fontWeight: 700, color: '#334155', fontSize: '0.92rem' }}>Your basket is currently empty</div>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
                      Select Quick Bag Drop above or add items from our price list.
                    </p>
                  </div>
                ) : (
                  <div style={{
                    maxHeight: '220px',
                    overflowY: 'auto',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '0.5rem'
                  }}>
                    {cartItems.map(item => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.65rem 0.85rem',
                          borderBottom: '1px solid #f1f5f9'
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>{item.name}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>£{item.price.toFixed(2)} each</div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              width: '26px',
                              height: '26px',
                              borderRadius: '6px',
                              border: '1px solid #cbd5e1',
                              backgroundColor: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer'
                            }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontWeight: 800, fontSize: '0.88rem', minWidth: '16px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            style={{
                              width: '26px',
                              height: '26px',
                              borderRadius: '6px',
                              border: '1px solid #cbd5e1',
                              backgroundColor: '#ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer'
                            }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Price Summary Strip */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderRadius: '14px',
              padding: '1rem 1.25rem',
              border: '1px solid #e2e8f0',
              marginBottom: '1.75rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#64748b', marginBottom: '0.35rem' }}>
                <span>Subtotal:</span>
                <span style={{ fontWeight: 700, color: '#0f172a' }}>{quickBagMode ? "Calculated after pickup" : `£${subtotal.toFixed(2)}`}</span>
              </div>
              {isPlusMember && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#1C61E4', marginBottom: '0.35rem' }}>
                  <span>VIP Club Discount (15%):</span>
                  <span style={{ fontWeight: 800 }}>-£{discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: '#64748b', marginBottom: '0.35rem' }}>
                <span>Doorstep Collection & Delivery:</span>
                <span style={{ fontWeight: 800, color: deliveryFee === 0 ? '#16a34a' : '#0f172a' }}>
                  {deliveryFee === 0 ? "FREE" : `£${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 900, color: '#1245B5', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0' }}>
                <span>Estimated Total:</span>
                <span>{quickBagMode ? "Pay £0 Now" : `£${grandTotal.toFixed(2)}`}</span>
              </div>
            </div>

            {/* Step 1 Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setStep(2)}
                style={{
                  background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.85rem 1.75rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(28, 97, 228, 0.3)',
                  transition: 'all 0.18s ease'
                }}
              >
                <span>Continue to Scheduling</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PICKUP, DELIVERY & CARE PREFERENCES */}
        {step === 2 && (
          <div>
            {/* Pickup & Delivery Slots Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }} className="modal-slots-grid">
              
              {/* Pickup Slot Box */}
              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 800, color: '#073B1B', marginBottom: '0.65rem' }}>
                  <Truck size={15} />
                  <span>1. Collection Window</span>
                </div>
                
                <select
                  value={pickupDate}
                  onChange={e => setPickupDate(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.5rem', backgroundColor: '#ffffff' }}
                >
                  {pickupDatesList.map((d, idx) => (
                    <option key={idx} value={d}>{d}</option>
                  ))}
                </select>

                <select
                  value={pickupSlot}
                  onChange={e => setPickupSlot(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 600, backgroundColor: '#ffffff' }}
                >
                  {timeSlots.map((slot, idx) => (
                    <option key={idx} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              {/* Delivery Slot Box */}
              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 800, color: '#059669', marginBottom: '0.65rem' }}>
                  <Clock size={15} />
                  <span>2. Return Delivery (24h Express)</span>
                </div>

                <select
                  value={deliveryDate}
                  onChange={e => setDeliveryDate(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.5rem', backgroundColor: '#ffffff' }}
                >
                  {deliveryDatesList.map((d, idx) => (
                    <option key={idx} value={d}>{d}</option>
                  ))}
                </select>

                <select
                  value={deliverySlot}
                  onChange={e => setDeliverySlot(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 600, backgroundColor: '#ffffff' }}
                >
                  {timeSlots.map((slot, idx) => (
                    <option key={idx} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Custom Care Preferences */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                <Sliders size={14} />
                <span>Fabric & Care Customization</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem' }} className="modal-pref-grid">
                {[
                  { key: 'hypoallergenic', label: '100% Hypoallergenic Detergent' },
                  { key: 'woodenHangers', label: 'Return on Wooden Hangers' },
                  { key: 'gentleSteam', label: 'Gentle Steam Hand Pressing' },
                  { key: 'contactless', label: 'Contactless Doorstep Handover' },
                  { key: 'buttonCheck', label: 'Complimentary Button & Seam Check' }
                ].map(pref => (
                  <div
                    key={pref.key}
                    onClick={() => handleTogglePref(pref.key)}
                    style={{
                      padding: '0.6rem 0.85rem',
                      borderRadius: '10px',
                      backgroundColor: preferences[pref.key] ? '#ecfdf5' : '#ffffff',
                      border: preferences[pref.key] ? '1.5px solid #073B1B' : '1.5px solid #e2e8f0',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: preferences[pref.key] ? '#073B1B' : '#475569',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '4px',
                      backgroundColor: preferences[pref.key] ? '#073B1B' : '#ffffff',
                      border: '1.5px solid',
                      borderColor: preferences[pref.key] ? '#073B1B' : '#cbd5e1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {preferences[pref.key] && <Check size={11} color="#ffffff" strokeWidth={3} />}
                    </div>
                    <span>{pref.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Instructions */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                Driver Access / Stain Notes (Optional):
              </label>
              <input
                type="text"
                value={specialNotes}
                onChange={e => setSpecialNotes(e.target.value)}
                placeholder="e.g. Gate code #4012, please treat silk collar stain..."
                style={{
                  width: '100%',
                  padding: '0.7rem 0.95rem',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.86rem',
                  outline: 'none'
                }}
              />
            </div>

            {/* Step 2 Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <button
                onClick={() => setStep(3)}
                style={{
                  backgroundColor: '#073B1B',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.85rem 1.75rem',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(7, 59, 27, 0.25)'
                }}
              >
                <span>Continue to Address</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: ADDRESS, PHONE & £0 SECURITY */}
        {step === 3 && (
          <form onSubmit={handleCompleteBooking}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.25rem' }} className="modal-form-grid">
              
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. David Miller"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. david.miller@gmail.com"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Mobile Phone (for live driver arrival SMS) *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +44 7911 123456"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Street Address / Flat Number *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="e.g. Flat 4, 25 High Street"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>London Postcode *</label>
                <input
                  type="text"
                  name="postcode"
                  value={formData.postcode}
                  onChange={handleInputChange}
                  placeholder="e.g. E1 6AN or SW1A 1AA"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="London"
                  required
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                />
              </div>
            </div>

            {/* Payment & Security Section */}
            <div style={{
              backgroundColor: '#f8fafc',
              borderRadius: '14px',
              padding: '1.1rem 1.25rem',
              border: '1px solid #e2e8f0',
              marginBottom: '1.75rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
                  <CreditCard size={16} color="#1245B5" />
                  <span>Payment Method & Authorization</span>
                </div>
                <span style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={14} color="#059669" />
                  <span>256-Bit SSL Encrypted</span>
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  backgroundColor: formData.paymentMethod === 'card_on_delivery' ? '#EFF6FF' : '#ffffff',
                  border: formData.paymentMethod === 'card_on_delivery' ? '1.5px solid #1245B5' : '1px solid #cbd5e1',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card_on_delivery"
                    checked={formData.paymentMethod === 'card_on_delivery'}
                    onChange={handleInputChange}
                    style={{ accentColor: '#1245B5' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>
                      Pay On Delivery / Collection (Zero Risk)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                      Driver brings mobile chip & PIN terminal. Pay contactless via Card, Apple Pay or Google Pay.
                    </div>
                  </div>
                </label>

                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  backgroundColor: formData.paymentMethod === 'card_authorization' ? '#EFF6FF' : '#ffffff',
                  border: formData.paymentMethod === 'card_authorization' ? '1.5px solid #1245B5' : '1px solid #cbd5e1',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card_authorization"
                    checked={formData.paymentMethod === 'card_authorization'}
                    onChange={handleInputChange}
                    style={{ accentColor: '#1245B5' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a' }}>
                      Online Card Authorization (£0 Pre-Auth Hold)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                      Pay £0 now. Final invoice is settled only after clothes are inspected and weighed at facility.
                    </div>
                  </div>
                </label>
              </div>

              <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4, margin: 0 }}>
                You will not be charged before your items are collected. Final receipt and itemized breakdown are emailed immediately after facility check-in.
              </p>
            </div>

            {/* Submit Error Alert */}
            {submitError && (
              <div style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                color: '#b91c1c',
                fontSize: '0.84rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontWeight: 700 }}>Connection Alert:</span> {submitError}
              </div>
            )}

            {/* Step 3 Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={isSubmitting}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  opacity: isSubmitting ? 0.6 : 1
                }}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  background: isSubmitting
                    ? '#94a3b8'
                    : 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.9rem 2rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: isSubmitting ? 'none' : '0 8px 24px rgba(28, 97, 228, 0.35)',
                  transition: 'all 0.2s ease'
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>Saving to Firebase Database...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Schedule Free Pickup</span>
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: ORDER CONFIRMED SUCCESS SCREEN */}
        {step === 4 && (
          <div style={{ textAlign: 'center', padding: '0.5rem 0' }} className="modal-success-screen">
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#ecfdf5',
              color: '#059669',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto',
              border: '2px solid #a7f3d0'
            }}>
              <Check size={36} strokeWidth={3} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
              <div style={{
                display: 'inline-block',
                backgroundColor: '#eff6ff',
                color: '#1245B5',
                border: '1px solid #93c5fd',
                padding: '0.22rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                ORDER #{generatedOrderId}
              </div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                backgroundColor: '#ecfdf5',
                color: '#059669',
                border: '1px solid #a7f3d0',
                padding: '0.22rem 0.65rem',
                borderRadius: '9999px',
                fontSize: '0.72rem',
                fontWeight: 800
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#059669' }}></span>
                LIVE IN ADMIN PANEL
              </div>
            </div>

            <h3 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.45rem', fontFamily: "'Outfit', sans-serif" }}>
              Your Laundry is in Safe Hands!
            </h3>

            <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '480px', margin: '0 auto 1.5rem auto', lineHeight: 1.5, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Electric Van Driver will arrive at <strong>{formData.address}</strong> during your chosen slot: <strong>{pickupSlot}</strong>.
            </p>

            <div style={{
              backgroundColor: '#f8fafc',
              borderRadius: '14px',
              padding: '1rem 1.15rem',
              border: '1px solid #e2e8f0',
              maxWidth: '460px',
              margin: '0 auto 1.5rem auto',
              textAlign: 'left',
              fontSize: '0.84rem',
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ color: '#64748b' }}>Pickup Window:</span>
                <span style={{ fontWeight: 800, color: '#0f172a' }}>{pickupDate} • {pickupSlot}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ color: '#64748b' }}>24h Delivery:</span>
                <span style={{ fontWeight: 800, color: '#0f172a' }}>{deliveryDate} • {deliverySlot}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0' }}>
                <span style={{ color: '#64748b' }}>Authorization Total:</span>
                <span style={{ fontWeight: 900, color: '#1245B5', fontSize: '0.98rem' }}>
                  {quickBagMode ? "Pay £0 Now (Itemized Later)" : `£${grandTotal.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }} className="modal-success-actions">
              <button
                type="button"
                onClick={() => {
                  setIsBookingModalOpen(false);
                  openTracker(generatedOrderId);
                }}
                style={{
                  background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.75rem 1.45rem',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 6px 20px rgba(7, 59, 27, 0.25)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
                className="modal-action-btn"
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FDE047' }}></div>
                <span>Track Live Order #{generatedOrderId}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                style={{
                  backgroundColor: '#f1f5f9',
                  color: '#334155',
                  border: '1px solid #cbd5e1',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
                className="modal-action-btn"
              >
                Close
              </button>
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

        @media (max-width: 640px) {
          .modal-content {
            padding: 1.15rem 1rem 1.75rem 1rem !important;
            border-radius: 22px 22px 0 0 !important;
            max-height: 94vh !important;
          }
          .modal-slots-grid {
            grid-template-columns: 1fr !important;
            gap: 0.65rem !important;
            margin-bottom: 0.85rem !important;
          }
          .modal-form-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 0.5rem !important;
            margin-bottom: 0.85rem !important;
          }
          .modal-pref-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 0.45rem !important;
          }
          .modal-pref-grid > div {
            padding: 0.45rem 0.55rem !important;
            font-size: 0.72rem !important;
            border-radius: 8px !important;
          }
          .modal-action-btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
}
