import React, { createContext, useContext, useState, useEffect } from 'react';
import { demoOrderData } from '../data/servicesData';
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

export const CartProvider = ({ children }) => {
  // Synchronous restoration from localStorage to eliminate 1s home flash on refresh
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const isAuth = localStorage.getItem('dryclean_auth_active') === 'true';
      if (isAuth) return 'dashboard';
      return localStorage.getItem('dryclean_current_page') || 'home';
    } catch (e) {
      return 'home';
    }
  });
  const [activePricingService, setActivePricingService] = useState('wash-iron');

  const [cartItems, setCartItems] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isPlusMember, setIsPlusMember] = useState(false);
  const [activeTrackingData, setActiveTrackingData] = useState(demoOrderData);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Loading organic detergent ...");

  // Real Firebase Auth & User State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return localStorage.getItem('dryclean_auth_active') === 'true';
    } catch (e) {
      return false;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem('dryclean_user_cache');
      return cached ? JSON.parse(cached) : null;
    } catch (e) {
      return null;
    }
  });
  const [userOrders, setUserOrders] = useState([]);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Realtime Firestore Services & Prepaid Packs
  const [prepaidPacks, setPrepaidPacks] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [userPacks, setUserPacks] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(true);

  // Monitor Global Realtime Firestore collections (services & prepaid_packs)
  useEffect(() => {
    const unsubPacks = subscribeToPrepaidPacks((packs) => {
      setPrepaidPacks(packs);
      setIsDataLoading(false);
    });

    const unsubServices = subscribeToServices((services) => {
      setServicesList(services);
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
  const openBookingWizard = (prefillItem = null) => {
    if (prefillItem) {
      addToCart(prefillItem);
    }
    setIsCartOpen(false);
    setIsBookingModalOpen(true);
  };

  // Open Live Tracker
  const openTracker = (orderId = "DC-8492") => {
    setActiveTrackingOrderId(orderId);
    setActiveTrackingData(demoOrderData);
    setIsTrackerModalOpen(true);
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
      isBookingModalOpen,
      setIsBookingModalOpen,
      isTrackerModalOpen,
      setIsTrackerModalOpen,
      isB2BModalOpen,
      setIsB2BModalOpen,
      activeTrackingData,
      setActiveTrackingData,
      activeTrackingOrderId,
      setActiveTrackingOrderId,
      openBookingWizard,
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
