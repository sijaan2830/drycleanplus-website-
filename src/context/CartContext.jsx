import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  loginWithGoogle, 
  loginWithApple, 
  loginWithEmail, 
  registerWithEmail, 
  logoutFirebase, 
  resetPassword,
  subscribeToUserProfile, 
  subscribeToUserOrders,
  syncUserProfile,
  subscribeToPrepaidPacks,
  subscribeToServices,
  subscribeToUserPrepaidPacks
} from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

const CartContext = createContext();

// Dev-only design preview: open http://localhost:3000/?preview to see the signed-in
// dashboard with sample data (never active in production builds).
const PREVIEW = import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview');
const PREVIEW_USER = { uid: 'preview', name: 'Siyam Rashid', displayName: 'Siyam Rashid', email: 'siyam@example.com', photoURL: '', referralCode: 'DC-SIYA', walletBalance: 0, orderCount: 3 };
const PREVIEW_ORDERS = [
  { id: 'o1', orderId: 'DC-10482', status: 'cleaning', transactionAmount: 42.5, bookingData: { collectionDate: 'Thu 14 Nov', deliveryDate: 'Sat 16 Nov', totalPrice: 42.5, selectedItems: { a: { itemType: '2-Piece Business Suit', price: 19.5 }, b: { itemType: 'Dress Shirt (Hung)', price: 3.5 }, c: { itemType: 'Overcoat', price: 19.5 } } } },
  { id: 'o2', orderId: 'DC-10377', status: 'delivered', transactionAmount: 18.5, bookingData: { collectionDate: 'Mon 4 Nov', deliveryDate: 'Tue 5 Nov', totalPrice: 18.5, selectedItems: { a: { itemType: 'Wash & Fold Bag (6kg)', price: 18.5 } } } },
  { id: 'o3', orderId: 'DC-10211', status: 'delivered', transactionAmount: 36, bookingData: { collectionDate: 'Fri 18 Oct', deliveryDate: 'Sun 20 Oct', totalPrice: 36, selectedItems: { a: { itemType: 'King Duvet', price: 24 }, b: { itemType: 'Pillow x2', price: 12 } } } },
];
export const FALLBACK_SERVICES = [
  {
    id: 'dry-clean',
    name: 'Dry Clean',
    title: 'Dry Clean',
    description: 'Expert dry cleaning for delicate fabrics and formal wear.',
    items: [
      { name: 'Suit', price: '£8.95' },
      { name: 'Coat', price: '£7.95' },
      { name: 'Dress', price: '£5.95' },
      { name: 'Blouse', price: '£3.95' },
      { name: 'Shirt', price: '£3.45' },
      { name: 'Trousers', price: '£4.45' },
      { name: 'Skirt', price: '£3.95' },
      { name: 'Scarf', price: '£1.45' },
      { name: 'Tie', price: '£1.95' },
      { name: 'Jacket', price: '£5.95' }
    ]
  },
  {
    id: 'duvets-bedding',
    name: 'Duvets & Bedding',
    title: 'Duvets & Bedding',
    description: 'Expert cleaning for hollow fibre and feather duvets only.',
    items: [
      { name: 'Single hollow fibre', price: '£19.95' },
      { name: 'Double HF', price: '£21.95' },
      { name: 'King size HF', price: '£22.95' },
      { name: 'Super king HF', price: '£28.00' },
      { name: 'Feather Duvets Single', price: '£22.95' },
      { name: 'Feather Duvets Double', price: '£23.95' }
    ]
  },
  {
    id: 'household-items',
    name: 'Household Items',
    title: 'Household Items',
    description: 'Professional cleaning for curtains, rugs, and household textiles.',
    items: [
      { name: 'Curtains', price: '£15.95' },
      { name: 'Voile Curtains', price: '£12.95' },
      { name: 'Roman Blinds', price: '£14.95' },
      { name: 'Roller Blinds', price: '£12.95' },
      { name: 'Tablecloth', price: '£8.95' },
      { name: 'Napkins', price: '£2.95' },
      { name: 'Small Rug', price: '£15.95' },
      { name: 'Large Rug', price: '£25.95' },
      { name: 'Throw', price: '£9.95' }
    ]
  },
  {
    id: 'laundry-ironing',
    name: 'Laundry & Ironing',
    title: 'Laundry & Ironing',
    description: 'For everyday laundry, bedsheets and towels with professional ironing.',
    items: [
      { name: 'T-Shirt', price: '£1.95' },
      { name: 'Shirt', price: '£2.45' },
      { name: 'Trousers', price: '£3.45' },
      { name: 'Jeans', price: '£3.95' },
      { name: 'Dress', price: '£5.95' },
      { name: 'Jacket', price: '£4.95' },
      { name: 'Shorts', price: '£2.45' },
      { name: 'Skirt', price: '£2.95' },
      { name: 'Blouse', price: '£2.95' },
      { name: 'Bed Sheets', price: '£4.95' },
      { name: 'Pillowcase', price: '£1.95' },
      { name: 'Towel', price: '£2.45' }
    ]
  },
  {
    id: 'wash',
    name: 'Wash',
    title: 'Wash',
    description: 'Professional service wash by weight (Wash, Dry & Fold).',
    items: [
      { name: '6kg Bag Wash', price: '£18.50' },
      { name: '10kg Bag Wash', price: '£28.00' }
    ]
  }
];

const PREVIEW_SERVICES = FALLBACK_SERVICES;
const PREVIEW_PACKS = [
  { id: 'pk1', name: 'Shirts Pack', description: 'Crisp, pressed shirts on hangers.', discounts: [{ count: 10, label: 'shirts', new: '29', old: '35', off: '15%' }, { count: 20, label: 'shirts', new: '54', old: '70', off: '22%' }] },
  { id: 'pk2', name: 'Wash & Iron Pack', description: 'Everyday laundry, done.', discounts: [{ count: 5, label: 'bags', new: '80', old: '92.5', off: '13%' }] },
  { id: 'pk3', name: 'Suit Pack', description: 'Keep your suits sharp.', discounts: [{ count: 3, label: 'suits', new: '52', old: '58.5', off: '11%' }] },
];

export const CartProvider = ({ children }) => {
  // Synchronous restoration from localStorage to eliminate 1s home flash on refresh
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const isAuth = PREVIEW || localStorage.getItem('dryclean_auth_active') === 'true';
      if (isAuth) return 'dashboard';
      return localStorage.getItem('dryclean_current_page') || 'home';
    } catch (e) {
      return 'home';
    }
  });
  const [activePricingService, setActivePricingService] = useState('wash-iron');

  const [cartItems, setCartItems] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isPlusMember, setIsPlusMember] = useState(false);
  const [activeTrackingData, setActiveTrackingData] = useState(null);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Loading organic detergent ...");

  // Real Firebase Auth & User State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return PREVIEW || localStorage.getItem('dryclean_auth_active') === 'true';
    } catch (e) {
      return false;
    }
  });
  const [user, setUser] = useState(() => {
    if (PREVIEW) return PREVIEW_USER;
    try {
      const cached = localStorage.getItem('dryclean_user_cache');
      return cached ? JSON.parse(cached) : null;
    } catch (e) {
      return null;
    }
  });
  const [userOrders, setUserOrders] = useState(PREVIEW ? PREVIEW_ORDERS : []);
  const [isAuthChecking, setIsAuthChecking] = useState(!PREVIEW);

  // Realtime Firestore Services & Prepaid Packs
  const [prepaidPacks, setPrepaidPacks] = useState(PREVIEW ? PREVIEW_PACKS : []);
  const [servicesList, setServicesList] = useState(FALLBACK_SERVICES);
  const [userPacks, setUserPacks] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);

  // Monitor Global Realtime Firestore collections (services & prepaid_packs)
  useEffect(() => {
    if (PREVIEW) return undefined;
    const unsubPacks = subscribeToPrepaidPacks((packs) => {
      if (packs && packs.length > 0) setPrepaidPacks(packs);
      setIsDataLoading(false);
    });

    const unsubServices = subscribeToServices((services) => {
      if (services && services.length > 0) setServicesList(services);
      setIsDataLoading(false);
    });

    return () => {
      if (unsubPacks) unsubPacks();
      if (unsubServices) unsubServices();
    };
  }, []);

  // Monitor Firebase Auth State Changes & Sync with Firestore
  useEffect(() => {
    let unsubProfile = null;
    let unsubOrders = null;
    let unsubUserPacks = null;
    if (PREVIEW) return undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (unsubProfile) {
        unsubProfile();
        unsubProfile = null;
      }
      if (unsubOrders) {
        unsubOrders();
        unsubOrders = null;
      }
      if (unsubUserPacks) {
        unsubUserPacks();
        unsubUserPacks = null;
      }

      if (fbUser) {
        setIsLoggedIn(true);
        localStorage.setItem('dryclean_auth_active', 'true');
        const baselineName = fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'Customer');
        
        const initialUserData = {
          uid: fbUser.uid,
          name: baselineName,
          displayName: baselineName,
          email: fbUser.email || '',
          photoURL: fbUser.photoURL || '',
          phone: fbUser.phoneNumber || '',
          walletBalance: 0,
          orderCount: 0,
          referralCode: `DC-${fbUser.uid.slice(-4).toUpperCase()}`
        };
        setUser(initialUserData);
        try {
          localStorage.setItem('dryclean_user_cache', JSON.stringify(initialUserData));
        } catch (e) {}

        // 1. Sync user document with Firestore `users/{uid}` matching mobile app
        syncUserProfile(fbUser).catch(err => console.warn("User sync warning:", err));

        // 2. Subscribe to user profile document in real-time
        unsubProfile = subscribeToUserProfile(fbUser.uid, (profileData) => {
          if (profileData) {
            setUser(prev => {
              const updated = {
                ...(prev || {}),
                uid: fbUser.uid,
                name: profileData.displayName || fbUser.displayName || baselineName,
                displayName: profileData.displayName || fbUser.displayName || baselineName,
                firstName: profileData.firstName || (fbUser.displayName ? fbUser.displayName.split(' ')[0] : 'Customer'),
                lastName: profileData.lastName || '',
                email: profileData.email || fbUser.email || '',
                phone: profileData.phoneNumber || fbUser.phoneNumber || '',
                photoURL: profileData.photoURL || fbUser.photoURL || '',
                walletBalance: typeof profileData.prepaidBalance === 'number' ? profileData.prepaidBalance : 0,
                orderCount: profileData.orderCount || 0,
                referralCode: `DC-${fbUser.uid.slice(-4).toUpperCase()}`
              };
              try {
                localStorage.setItem('dryclean_user_cache', JSON.stringify(updated));
              } catch (e) {}
              return updated;
            });
          }
        });

        // 3. Subscribe to real orders from Firestore `orders` collection
        unsubOrders = subscribeToUserOrders(fbUser.uid, fbUser.email, (orders) => {
          setUserOrders(orders);
        });

        // 4. Subscribe to user's purchased prepaid packs
        unsubUserPacks = subscribeToUserPrepaidPacks(fbUser.uid, (packs) => {
          setUserPacks(packs);
        });

      } else {
        localStorage.removeItem('dryclean_auth_active');
        localStorage.removeItem('dryclean_user_cache');
        setIsLoggedIn(false);
        setUser(null);
        setUserOrders([]);
        setUserPacks([]);
      }
      setIsAuthChecking(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubProfile) unsubProfile();
      if (unsubOrders) unsubOrders();
      if (unsubUserPacks) unsubUserPacks();
    };
  }, []);

  // Authentication Handlers
  const signInWithGoogle = async () => {
    const result = await loginWithGoogle();
    showToast(`🎉 Welcome ${result.user.displayName || result.user.email}!`, "success");
    setCurrentPage('dashboard');
    return result;
  };

  const signInWithApple = async () => {
    const result = await loginWithApple();
    showToast(`🎉 Signed in with Apple!`, "success");
    setCurrentPage('dashboard');
    return result;
  };

  const signInWithEmail = async (email, password) => {
    const result = await loginWithEmail(email, password);
    showToast(`🎉 Welcome back! Signed in as ${result.user.email}.`, "success");
    setCurrentPage('dashboard');
    return result;
  };

  const signUpWithEmail = async (name, email, password) => {
    const result = await registerWithEmail(name, email, password);
    showToast(`🎉 Account created successfully! Welcome to DryClean Plus.`, "success");
    setCurrentPage('dashboard');
    return result;
  };

  const handlePasswordReset = async (email) => {
    await resetPassword(email);
    showToast(`Password reset link sent to ${email}`, "info");
  };

  // Logout handler
  const logoutUser = async () => {
    try {
      localStorage.removeItem('dryclean_auth_active');
      localStorage.removeItem('dryclean_user_cache');
      localStorage.removeItem('dryclean_current_page');
      setIsLoggedIn(false);
      setUser(null);
      setUserOrders([]);
      setUserPacks([]);
      setCurrentPage('home');
      await logoutFirebase();
      showToast("Logged out successfully", "info");
    } catch (err) {
      console.error("Logout error:", err);
      showToast("Logout failed", "error");
    }
  };

  // Backward compatible loginUser helper
  const loginUser = (userData = {}) => {
    localStorage.setItem('dryclean_auth_active', 'true');
    setIsLoggedIn(true);
    setUser(prev => ({ ...prev, ...userData }));
    setCurrentPage('dashboard');
  };

  // Navigate to page with smooth scroll to top
  const navigateTo = (page) => {
    try {
      localStorage.setItem('dryclean_current_page', page);
    } catch (e) {}
    if (isLoggedIn && (page === 'home' || page === 'login')) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animated login transition with brand loader
  const startLoginTransition = (targetPage = 'login', customMessage = "Loading organic detergent ...") => {
    setLoadingMessage(customMessage);
    setIsPageLoading(true);
    setTimeout(() => {
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        setIsPageLoading(false);
      }, 300);
    }, 1500);
  };

  // Open specific service price list directly
  const openServicePricelist = (serviceId = 'wash-iron') => {
    setActivePricingService(serviceId);
    setCurrentPage('pricing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show auto-dismissing toast notification
  const showToast = (message, type = "success") => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Add Item to Basket
  const addToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added "${item.name}" to your basket!`);
  };

  // Remove or Decrement Item
  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (!existing) return prev;
      if (existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  // Delete Item completely
  const deleteFromCart = (itemId) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId));
    showToast("Item removed from basket", "info");
  };

  // Set exact quantity
  const updateQuantity = (itemId, qty) => {
    if (qty <= 0) {
      deleteFromCart(itemId);
      return;
    }
    setCartItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity: qty } : i));
  };

  // Clear Cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Cart calculations
  const totalItemCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
  const discount = isPlusMember ? subtotal * 0.15 : 0;
  const deliveryFee = (subtotal >= 30 || isPlusMember || totalItemCount === 0) ? 0 : 4.50;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  // Quick Open Booking Flow
  // Postcode a customer already checked (home page) so booking doesn't ask for it again
  const [bookingPrefill, setBookingPrefill] = useState(null);

  const openBookingWizard = (prefillItem = null, opts = {}) => {
    if (prefillItem) {
      addToCart(prefillItem);
    }
    if (opts.place) setBookingPrefill(opts.place);
    setIsCartOpen(false);
    navigateTo('new-order');
  };

  // Open Live Tracker
  const openTracker = (orderId = null) => {
    setActiveTrackingOrderId(orderId);
    setActiveTrackingData(null);
    navigateTo('track-order');
  };

  return (
    <CartContext.Provider value={{
      currentPage,
      setCurrentPage,
      navigateTo,
      activePricingService,
      setActivePricingService,
      openServicePricelist,
      cartItems,
      totalItemCount,
      subtotal,
      discount,
      deliveryFee,
      grandTotal,
      isPlusMember,
      setIsPlusMember,
      addToCart,
      removeFromCart,
      deleteFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      isB2BModalOpen,
      setIsB2BModalOpen,
      activeTrackingData,
      setActiveTrackingData,
      activeTrackingOrderId,
      setActiveTrackingOrderId,
      openBookingWizard,
      bookingPrefill,
      setBookingPrefill,
      openTracker,
      showToast,
      toastMessage,
      isPageLoading,
      loadingMessage,
      startLoginTransition,
      isLoggedIn,
      setIsLoggedIn,
      user,
      setUser,
      userOrders,
      setUserOrders,
      prepaidPacks,
      servicesList,
      userPacks,
      isDataLoading,
      isAuthChecking,
      loginUser,
      logoutUser,
      signInWithGoogle,
      signInWithApple,
      signInWithEmail,
      signUpWithEmail,
      handlePasswordReset
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
