import React, { createContext, useContext, useState, useEffect } from 'react';
import { demoOrderData } from '../data/servicesData';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'how-it-works' | 'services-directory' | 'pricing'
  const [activePricingService, setActivePricingService] = useState('wash-iron');

  // Real-time Basket state (starts empty by default, persists during session)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('dc_plus_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync basket changes to localStorage in real-time
  useEffect(() => {
    try {
      localStorage.setItem('dc_plus_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.warn("Could not save basket to localStorage", e);
    }
  }, [cartItems]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isPlusMember, setIsPlusMember] = useState(false);
  const [activeTrackingData, setActiveTrackingData] = useState(demoOrderData);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Loading organic detergent ...");

  // User Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: "Shajedur Rashid",
    email: "shajedur.rashid@example.com",
    walletBalance: 25.00,
    referralCode: "DC-8YC",
    phone: "+44 7700 900482"
  });
  const [userOrders, setUserOrders] = useState([]);

  // Login handler
  const loginUser = (userData = {}) => {
    setIsLoggedIn(true);
    setUser(prev => ({ ...prev, ...userData }));
    setCurrentPage('dashboard');
  };

  // Logout handler
  const logoutUser = () => {
    setIsLoggedIn(false);
    showToast("Logged out successfully", "info");
    setCurrentPage('home');
  };

  // Navigate to page with smooth scroll to top
  const navigateTo = (page) => {
    if (isLoggedIn && (page === 'home' || page === 'login')) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animated login transition with 2.5 sec brand loader
  const startLoginTransition = (targetPage = 'login', customMessage = "Loading organic detergent ...") => {
    setLoadingMessage(customMessage);
    setIsPageLoading(true);
    setTimeout(() => {
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        setIsPageLoading(false);
      }, 300);
    }, 2500);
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
    }, 3500);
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
      loginUser,
      logoutUser
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
