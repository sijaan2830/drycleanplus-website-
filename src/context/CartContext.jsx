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
  subscribeToOffers,
  subscribeToServices,
  subscribeToUserPrepaidPacks,
  subscribeToTimeSlots
} from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { subscribeToWebsiteSettings } from '../services/firebase';
import { SITE_DEFAULTS, mergeSite } from '../data/siteDefaults';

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
  // Mirrors the live Firestore `services` collection (price list Nov 2026).
  // Shown only if Firestore cannot be reached.
  {
    id: 'dry_clean',
    name: 'Dry Clean',
    title: 'Dry Clean',
    description: 'Expert dry cleaning for delicate fabrics and formal wear.',
    order: 1,
    items: [
      { name: 'T-Shirt', price: '£2.99', category: 'Everyday' },
      { name: 'Shirt', price: '£3.40', category: 'Everyday' },
      { name: 'Special shirt', price: '£4.90', category: 'Everyday', description: 'Silk, linen or designer shirts' },
      { name: 'Trousers', price: '£4.90', category: 'Everyday' },
      { name: 'Jeans', price: '£4.90', category: 'Everyday' },
      { name: 'Dress', price: '£7.90', category: 'Everyday' },
      { name: '2 piece suit', price: '£18.95', category: 'Suits' },
      { name: '3 piece suit', price: '£21.90', category: 'Suits' },
      { name: 'Gents dinner suit', price: '£20.95', category: 'Suits' },
      { name: 'Linen suit', price: '£20.95', category: 'Suits' },
      { name: 'Ladies dress suit', price: '£18.95', category: 'Suits' },
      { name: 'Jackets', price: '£9.50', category: 'Jackets and knitwear' },
      { name: 'Jacket linen', price: '£9.95', category: 'Jackets and knitwear' },
      { name: 'Designer jacket', price: '£10.20', category: 'Jackets and knitwear' },
      { name: 'School blazer', price: '£7.50', category: 'Jackets and knitwear' },
      { name: 'Waistcoat', price: '£5.65', category: 'Jackets and knitwear' },
      { name: 'Trousers linen', price: '£9.95', category: 'Jackets and knitwear' },
      { name: 'Silk tie', price: '£5.55', category: 'Jackets and knitwear' },
      { name: 'Jumper / cardigan', price: '£8.40', category: 'Jackets and knitwear' },
      { name: 'Designer jumper', price: '£9.20', category: 'Jackets and knitwear' },
      { name: 'Cashmere jumper', price: '£9.95', category: 'Jackets and knitwear' },
      { name: 'Scarf', price: '£1.45', category: 'Jackets and knitwear' },
      { name: 'Ladies plain dress', price: '£15.65', category: 'Dresses and blouses' },
      { name: 'Linen dress', price: '£17.20', category: 'Dresses and blouses' },
      { name: 'Evening dress / silk dress', price: '£18.25', category: 'Dresses and blouses' },
      { name: 'Long dress', price: '£18.95', category: 'Dresses and blouses' },
      { name: 'Evening dress, sequinned', price: '£24.95', category: 'Dresses and blouses' },
      { name: 'Blouse', price: '£7.95', category: 'Dresses and blouses' },
      { name: 'Silk / designer blouse', price: '£9.95', category: 'Dresses and blouses' },
      { name: 'Skirt', price: '£7.95', category: 'Dresses and blouses' },
      { name: 'Skirt, pleated', price: '£9.45', category: 'Dresses and blouses' },
      { name: 'Raincoat', price: '£17.95', category: 'Coats' },
      { name: 'Short coat', price: '£14.95', category: 'Coats' },
      { name: 'Three quarter coat', price: '£18.95', category: 'Coats' },
      { name: 'Long coat', price: '£19.95', category: 'Coats' },
      { name: 'Re-proofing (waterproof finish)', price: '£7.95', category: 'Coats' },
      { name: 'Premier hand finish — suit', price: '£3.50', category: 'Premier hand finish', description: 'Added to a suit: hand finished, wooden hangers, acid-free tissue' },
      { name: 'Premier hand finish — other item', price: '£2.50', category: 'Premier hand finish', description: 'Added to any other item' },
    ]
  },
  {
    id: 'duvets_bedding',
    name: 'Duvets & Bedding',
    title: 'Duvets & Bedding',
    description: 'Duvets, bedding, throws and mattress tops.',
    order: 2,
    items: [
      { name: 'Single hollow fibre', price: '£19.95', category: 'Synthetic Duvets' },
      { name: 'Double HF', price: '£21.95', category: 'Synthetic Duvets' },
      { name: 'King size HF', price: '£22.95', category: 'Synthetic Duvets' },
      { name: 'Super king HF', price: '£28.00', category: 'Synthetic Duvets' },
      { name: 'Feather Duvets Single', price: '£22.95', category: 'Feather Duvets' },
      { name: 'Feather Duvets Double', price: '£23.95', category: 'Feather Duvets' },
      { name: 'Feather Duvets King size', price: '£26.95', category: 'Feather Duvets' },
      { name: 'Feather Duvets Super king', price: '£29.95', category: 'Feather Duvets' },
      { name: 'Duvet cover', price: '£8.45', category: 'Bedding' },
      { name: 'Bedspread', price: '£17.95', category: 'Bedding' },
      { name: 'Throw (single)', price: '£16.95', category: 'Bedding' },
      { name: 'Throw (double)', price: '£17.95', category: 'Bedding' },
      { name: 'Pillowcase', price: '£2.95', category: 'Bedding' },
      { name: 'Bed sheet (king size)', price: '£7.45', category: 'Bedding' },
      { name: 'Mattress top (single)', price: '£24.95', category: 'Mattress Tops' },
      { name: 'Mattress top (double)', price: '£29.95', category: 'Mattress Tops' },
    ]
  },
  {
    id: 'household_items',
    name: 'Household Items',
    title: 'Household Items',
    description: 'Professional cleaning for curtains, rugs, and household textiles.',
    order: 3,
    items: [
      { name: 'Curtains (per kilo)', price: '£9.95', category: 'Curtains and blinds' },
      { name: 'Voile Curtains', price: '£12.95', category: 'Curtains and blinds' },
      { name: 'Roman Blinds', price: '£14.95', category: 'Curtains and blinds' },
      { name: 'Roller Blinds', price: '£12.95', category: 'Curtains and blinds' },
      { name: 'Cushion cover (small)', price: '£4.95', category: 'Cushions and table' },
      { name: 'Cushion cover (medium)', price: '£5.95', category: 'Cushions and table' },
      { name: 'Cushion cover (large)', price: '£7.25', category: 'Cushions and table' },
      { name: 'Tablecloth', price: '£8.95', category: 'Cushions and table' },
      { name: 'Napkins', price: '£2.95', category: 'Cushions and table' },
      { name: 'Rug — single', price: '£26.90', category: 'Rugs' },
      { name: 'Rug — single wide', price: '£24.95', category: 'Rugs' },
      { name: 'Rug — double', price: '£53.20', category: 'Rugs' },
      { name: 'Rug — double wide', price: '£49.95', category: 'Rugs' },
      { name: 'Rug — any size (per square metre, from)', price: '£18.95', category: 'Rugs' },
    ]
  },
  {
    id: 'laundry_&_ironing',
    name: 'Laundry & Ironing',
    title: 'Laundry & Ironing',
    description: 'For everyday laundry, bedsheets and towels with professional ironing.',
    order: 4,
    items: [
      { name: 'T-Shirt', price: '£1.95', category: 'Single items' },
      { name: 'Shirt (hung or folded)', price: '£3.10', category: 'Single items' },
      { name: 'Trousers', price: '£3.45', category: 'Single items' },
      { name: 'Jeans', price: '£3.95', category: 'Single items' },
      { name: 'Dress', price: '£5.95', category: 'Single items' },
      { name: 'Jacket', price: '£4.95', category: 'Single items' },
      { name: 'Shorts', price: '£2.45', category: 'Single items' },
      { name: 'Skirt', price: '£2.95', category: 'Single items' },
      { name: 'Blouse', price: '£2.95', category: 'Single items' },
      { name: 'Bed Sheets', price: '£4.95', category: 'Single items' },
      { name: 'Pillowcase', price: '£1.95', category: 'Single items' },
      { name: 'Towel', price: '£2.45', category: 'Single items' },
      { name: 'King size bedding set', price: '£12.99', category: 'Ironing — bedding sets', description: 'Bed sheet + duvet cover + 4 pillowcases' },
      { name: 'Double bedding set', price: '£10.99', category: 'Ironing — bedding sets', description: 'Bed sheet + duvet cover + 4 pillowcases' },
      { name: 'Single bedding set', price: '£7.99', category: 'Ironing — bedding sets', description: 'Bed sheet + duvet cover + 2 pillowcases' },
    ]
  },
  {
    id: 'service_wash',
    name: 'Wash',
    title: 'Wash',
    description: 'Professional service wash by weight (Wash, Dry & Fold).',
    order: 5,
    items: [
      { name: '6kg Bag Wash', price: '£18.50', category: 'Service Wash (By Weight)' },
      { name: '10kg Bag Wash', price: '£28.00', category: 'Service Wash (By Weight)' },
      { name: 'Wash, dry and fold (per kilo)', price: '£4.50', category: 'Service Wash (By Weight)' },
    ]
  },
  {
    id: 'special_items',
    name: 'Special Items',
    title: 'Special Items',
    description: 'Leather and suede deep cleaned and polished, plus wedding dresses, shoes, handbags and UGG boots.',
    order: 6,
    items: [
      { name: 'Leather jacket', price: '£54.99', category: 'Leather — deep clean and polish' },
      { name: 'Leather cardigan', price: '£38.65', category: 'Leather — deep clean and polish' },
      { name: 'Leather trousers', price: '£24.95', category: 'Leather — deep clean and polish' },
      { name: 'Leather bag (small)', price: '£25.90', category: 'Leather — deep clean and polish' },
      { name: 'Leather bag (medium)', price: '£29.95', category: 'Leather — deep clean and polish' },
      { name: 'Leather bag (large)', price: '£45.30', category: 'Leather — deep clean and polish' },
      { name: 'Suede jacket', price: '£54.99', category: 'Suede — deep clean and polish' },
      { name: 'Suede cardigan', price: '£38.65', category: 'Suede — deep clean and polish' },
      { name: 'Suede trousers', price: '£24.95', category: 'Suede — deep clean and polish' },
      { name: 'Suede bag (small)', price: '£25.90', category: 'Suede — deep clean and polish' },
      { name: 'Suede bag (medium)', price: '£29.95', category: 'Suede — deep clean and polish' },
      { name: 'Suede bag (large)', price: '£45.30', category: 'Suede — deep clean and polish' },
      { name: 'Sheepskin (from)', price: '£65.00', category: 'Sheepskin' },
      { name: 'Wedding shoes (from)', price: '£18.95', category: 'Shoes, bags and boots' },
      { name: 'Handbag (from)', price: '£18.95', category: 'Shoes, bags and boots' },
      { name: 'UGG boots (from)', price: '£18.95', category: 'Shoes, bags and boots' },
      { name: 'Wedding dress — cleaned, pressed and boxed', price: '£180.00', category: 'Wedding', description: 'Wedding dress offer' },
      { name: 'Wedding dress — specialist clean (from)', price: '£120.00', category: 'Wedding' },
    ]
  },
];

const PREVIEW_SERVICES = FALLBACK_SERVICES;
const PREVIEW_PACKS = [
  { id: 'pk1', name: 'Shirts Pack', description: 'Crisp, pressed shirts on hangers.', discounts: [{ count: 10, label: 'shirts', new: '29', old: '35', off: '15%' }, { count: 20, label: 'shirts', new: '54', old: '70', off: '22%' }] },
  { id: 'pk2', name: 'Wash & Iron Pack', description: 'Everyday laundry, done.', discounts: [{ count: 5, label: 'bags', new: '80', old: '92.5', off: '13%' }] },
  { id: 'pk3', name: 'Suit Pack', description: 'Keep your suits sharp.', discounts: [{ count: 3, label: 'suits', new: '52', old: '58.5', off: '11%' }] },
];

// Direct order link: /track/DC26000050 (or ?track=DC26000050) — used in emails and texts
const DEEP_TRACK = (() => {
  try {
    const m = window.location.pathname.match(/^\/track\/([A-Za-z0-9_-]+)\/?$/);
    const q = new URLSearchParams(window.location.search).get('track');
    const fromPath = (m?.[1] || q || '').toUpperCase() || null;
    if (fromPath) {
      try { localStorage.setItem('dryclean_last_track_id', fromPath); } catch {}
      return fromPath;
    }
    if (window.location.pathname.startsWith('/track')) {
      return localStorage.getItem('dryclean_last_track_id') || null;
    }
    return null;
  } catch { return null; }
})();

// Path-to-page resolver so direct URLs and page refreshes maintain the active view
const parsePathToPage = () => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (DEEP_TRACK || path.startsWith('/track')) return 'track-order';
  if (path === '/app' || path === '/qr' || path === '/go') return 'qr-app';
  if (path === '/vip' || path === '/membership') return 'vip';
  if (path === '/prepaid-packs' || path === '/prepaid') return 'prepaid-packs';
  if (path === '/pricing' || path === '/services' || path === '/prices' || path === '/services-directory') return 'pricing';
  if (path === '/how-it-works') return 'how-it-works';
  if (path === '/about') return 'about';
  if (path === '/promotions' || path === '/offers') return 'promotions';
  if (path === '/my-orders' || path === '/orders') return 'my-orders';
  if (path === '/addresses') return 'addresses';
  if (path === '/profile' || path === '/settings') return 'profile';
  if (path === '/help' || path === '/support') return 'support';
  if (path === '/new-order' || path === '/book') return 'new-order';
  if (path === '/login') return 'login';
  if (path === '/dashboard') return 'dashboard';
  return null;
};

const PAGE_ROUTES = {
  'home': '/',
  'dashboard': '/dashboard',
  'vip': '/vip',
  'prepaid-packs': '/prepaid-packs',
  'pricing': '/pricing',
  'services-directory': '/pricing',
  'how-it-works': '/how-it-works',
  'about': '/about',
  'promotions': '/promotions',
  'my-orders': '/my-orders',
  'repeat-orders': '/my-orders',
  'addresses': '/addresses',
  'profile': '/profile',
  'support': '/support',
  'help': '/support',
  'new-order': '/new-order',
  'login': '/login',
  'qr-app': '/app',
};

export const CartProvider = ({ children }) => {
  // Synchronous restoration from pathname or localStorage to eliminate reset on refresh
  const [currentPage, setCurrentPage] = useState(() => {
    const fromPath = parsePathToPage();
    if (fromPath) return fromPath;
    try {
      const saved = localStorage.getItem('dryclean_current_page');
      if (saved && saved !== 'home' && saved !== 'track-order' && saved !== 'qr-app') {
        return saved;
      }
      const isAuth = PREVIEW || localStorage.getItem('dryclean_auth_active') === 'true';
      if (isAuth) return 'dashboard';
      return 'home';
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
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState(() => {
    return DEEP_TRACK || (typeof window !== 'undefined' ? localStorage.getItem('dryclean_last_track_id') : null);
  });
  // Keep the address bar synchronized with the active page so refreshes and direct links stay intact
  useEffect(() => {
    try {
      if (activeTrackingOrderId) {
        localStorage.setItem('dryclean_last_track_id', activeTrackingOrderId);
      }
      localStorage.setItem('dryclean_current_page', currentPage);

      const want = currentPage === 'track-order'
        ? (activeTrackingOrderId ? `/track/${activeTrackingOrderId}` : '/track')
        : (PAGE_ROUTES[currentPage] || '/');

      const keep = window.location.search || '';
      if (window.location.pathname !== want) {
        window.history.replaceState(null, '', want + keep);
      }
    } catch { /* ignore */ }
  }, [currentPage, activeTrackingOrderId]);

  // Handle browser back and forward navigation
  useEffect(() => {
    const onPopState = () => {
      const target = parsePathToPage();
      setCurrentPage(target || 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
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
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);
  const [isAuthChecking, setIsAuthChecking] = useState(!PREVIEW);

  // Realtime Firestore Services & Prepaid Packs
  const [prepaidPacks, setPrepaidPacks] = useState(PREVIEW ? PREVIEW_PACKS : []);
  // offers made in the admin panel — live, shown on the dashboard and Promotions page
  const [offers, setOffers] = useState([]);
  useEffect(() => subscribeToOffers(setOffers), []);
  const [servicesList, setServicesList] = useState(FALLBACK_SERVICES);
  const [userPacks, setUserPacks] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);

  // Website settings from the admin console (settings/website) — live
  const [site, setSite] = useState(SITE_DEFAULTS);
  useEffect(() => {
    if (PREVIEW) return undefined;
    const unsub = subscribeToWebsiteSettings((saved) => setSite(mergeSite(saved)));
    return () => { if (typeof unsub === 'function') unsub(); };
  }, []);

  // Realtime Time Slots from Admin Panel (collection_slots & delivery_slots)
  const [timeSlotsData, setTimeSlotsData] = useState({
    collection: { days: {}, slotsByDay: {} },
    delivery: { days: {}, slotsByDay: {} }
  });
  useEffect(() => {
    if (PREVIEW) return undefined;
    const unsub = subscribeToTimeSlots((slots) => {
      if (slots) setTimeSlotsData(slots);
    });
    return () => { if (typeof unsub === 'function') unsub(); };
  }, []);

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
          setIsOrdersLoading(false);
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
        setIsOrdersLoading(false);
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
  const deliveryFee = (subtotal >= site.freeDeliveryThreshold || isPlusMember || totalItemCount === 0) ? 0 : site.deliveryFee;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  // Quick Open Booking Flow
  // Postcode a customer already checked (home page) so booking doesn't ask for it again
  const [bookingPrefill, setBookingPrefill] = useState(null);
  // Services to pre-pick in the booking flow (Reorder of a bag order)
  const [bookingServices, setBookingServices] = useState(null);
  // Prepaid pack being booked ({ name, count, label, price }) — same as the app's Prepaid Pack order
  const [bookingPack, setBookingPack] = useState(null);

  const openBookingWizard = (prefillItem = null, opts = {}) => {
    if (!site.bookingsOpen) {
      // bookings paused from the admin console
      showToast(site.bookingsClosedMessage, 'info');
      return;
    }
    if (prefillItem) {
      addToCart(prefillItem);
    }
    if (opts.place) setBookingPrefill(opts.place);
    if (opts.services?.length) setBookingServices(opts.services);
    if (opts.pack) setBookingPack(opts.pack);
    try {
      if (currentPage === 'qr-app') {
        sessionStorage.setItem('dryclean_booking_return', 'qr-app');
      } else if (currentPage !== 'new-order') {
        sessionStorage.removeItem('dryclean_booking_return');
      }
    } catch {}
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
      site,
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
      bookingServices,
      setBookingServices,
      bookingPack,
      setBookingPack,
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
      isOrdersLoading,
      prepaidPacks,
      offers,
      servicesList,
      userPacks,
      timeSlotsData,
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
