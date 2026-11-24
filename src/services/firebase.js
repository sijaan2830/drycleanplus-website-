import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  OAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  updateProfile,
  onAuthStateChanged,
  sendPasswordResetEmail
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  doc, 
  getDoc,
  setDoc,
  updateDoc,
  runTransaction, 
  serverTimestamp,
  query,
  where,
  getDocs,
  onSnapshot,
  writeBatch,
  orderBy
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDqMZFODIhjPqAMUk0s7TWR4sS9I0hgSiQ",
  authDomain: "dryclean-flutter-app.firebaseapp.com",
  projectId: "dryclean-flutter-app",
  storageBucket: "dryclean-flutter-app.firebasestorage.app",
  messagingSenderId: "778802274663",
  appId: "1:778802274663:web:3fa960410a2219803b8fc2"
};

// Initialize Firebase App singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

// Authentication Providers
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const appleProvider = new OAuthProvider('apple.com');
appleProvider.addScope('email');
appleProvider.addScope('name');

/**
 * Synchronize user document in Firestore `users/{uid}` matching Flutter app schema
 */
export async function syncUserProfile(user, fallbackName = '') {
  if (!user || !user.uid) return null;
  const userRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(userRef);
    const rawName = user.displayName || fallbackName || (user.email ? user.email.split('@')[0] : 'Customer');
    const nameParts = rawName.trim().split(' ');
    const firstName = nameParts[0] || rawName;
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

    if (!snap.exists()) {
      const newUserData = {
        uid: user.uid,
        displayName: rawName,
        firstName: firstName,
        lastName: lastName,
        email: user.email || '',
        photoURL: user.photoURL || '',
        phoneNumber: user.phoneNumber || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isGuest: false,
        orderCount: 0,
        prepaidBalance: 0,
        fcmToken: null,
        notificationsEnabled: true
      };
      await setDoc(userRef, newUserData);
      return newUserData;
    } else {
      const existing = snap.data();
      const updates = {
        updatedAt: serverTimestamp()
      };
      if (user.displayName && !existing.displayName) updates.displayName = user.displayName;
      if (user.email && !existing.email) updates.email = user.email;
      if (user.photoURL && !existing.photoURL) updates.photoURL = user.photoURL;
      if (user.phoneNumber && !existing.phoneNumber) updates.phoneNumber = user.phoneNumber;
      if (!Object.prototype.hasOwnProperty.call(existing, 'fcmToken')) updates.fcmToken = null;
      if (!Object.prototype.hasOwnProperty.call(existing, 'notificationsEnabled')) updates.notificationsEnabled = true;
      
      if (Object.keys(updates).length > 1) {
        await updateDoc(userRef, updates);
      }
      return { ...existing, ...updates };
    }
  } catch (err) {
    console.error("Error syncing user profile to Firestore:", err);
    return null;
  }
}

/**
 * Sign In with Google
 */
export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  const profile = await syncUserProfile(result.user);
  return { user: result.user, profile };
}

/**
 * Sign In with Apple
 */
export async function loginWithApple() {
  const result = await signInWithPopup(auth, appleProvider);
  const profile = await syncUserProfile(result.user);
  return { user: result.user, profile };
}

/**
 * Sign In with Email & Password
 */
export async function loginWithEmail(email, password) {
  const result = await signInWithEmailAndPassword(auth, email, password);
  const profile = await syncUserProfile(result.user);
  return { user: result.user, profile };
}

/**
 * Register new user with Email & Password
 */
export async function registerWithEmail(name, email, password) {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  if (name && result.user) {
    try {
      await updateProfile(result.user, { displayName: name });
    } catch (e) {
      console.warn("Could not set display name on auth user:", e);
    }
  }
  const profile = await syncUserProfile(result.user, name);
  return { user: result.user, profile };
}

/**
 * Sign Out
 */
export async function logoutFirebase() {
  await signOut(auth);
}

/**
 * Reset password email
 */
export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

/**
 * Real-time listener for user profile from Firestore `users/{uid}`
 */
export function subscribeToUserProfile(uid, callback) {
  if (!uid) {
    callback(null);
    return () => {};
  }
  const userRef = doc(db, 'users', uid);
  return onSnapshot(userRef, (snap) => {
    if (snap.exists()) {
      callback(snap.data());
    } else {
      callback(null);
    }
  }, (err) => {
    console.warn("User profile listener error:", err);
  });
}

/**
 * Real-time listener for orders from Firestore `orders` matching user UID
 */
export function subscribeToUserOrders(uid, email, callback) {
  if (!uid && !email) {
    callback([]);
    return () => {};
  }
  
  const ordersRef = collection(db, 'orders');
  const qUser = query(ordersRef, where('userId', '==', uid));

  return onSnapshot(qUser, (snapshot) => {
    const ordersMap = new Map();
    snapshot.docs.forEach(docSnap => {
      ordersMap.set(docSnap.id, { id: docSnap.id, ...docSnap.data() });
    });

    // Also look for matching email to catch any orders placed before login
    if (email) {
      const qEmail = query(ordersRef, where('bookingData.email', '==', email));
      getDocs(qEmail).then(emailSnap => {
        emailSnap.docs.forEach(docSnap => {
          ordersMap.set(docSnap.id, { id: docSnap.id, ...docSnap.data() });
        });
        const ordersList = Array.from(ordersMap.values());
        ordersList.sort((a, b) => {
          const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
          const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
          return tB - tA;
        });
        callback(ordersList);
      }).catch(() => {
        const ordersList = Array.from(ordersMap.values());
        ordersList.sort((a, b) => {
          const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
          const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
          return tB - tA;
        });
        callback(ordersList);
      });
    } else {
      const ordersList = Array.from(ordersMap.values());
      ordersList.sort((a, b) => {
        const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
        const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
        return tB - tA;
      });
      callback(ordersList);
    }
  }, (error) => {
    console.warn("Could not subscribe to user orders:", error);
    callback([]);
  });
}

/**
 * Generate official sequential Order ID (e.g. DC26000048) matching mobile app logic
 */
export async function generateOrderId() {
  try {
    const currentYear = new Date().getFullYear();
    const yearPrefix = `DC${currentYear.toString().slice(-2)}`;
    const counterRef = doc(db, 'counters', 'orders');

    let orderId = '';
    await runTransaction(db, async (transaction) => {
      const counterDoc = await transaction.get(counterRef);
      if (!counterDoc.exists()) {
        transaction.set(counterRef, { currentNumber: 1 });
        orderId = `${yearPrefix}000001`;
      } else {
        const currentNumber = counterDoc.data().currentNumber || 0;
        const nextNumber = currentNumber + 1;
        transaction.update(counterRef, { currentNumber: nextNumber });
        orderId = `${yearPrefix}${nextNumber.toString().padStart(6, '0')}`;
      }
    });
    return orderId;
  } catch (error) {
    console.warn("Falling back to timestamp orderId:", error);
    const ts = Date.now().toString().slice(-6);
    const currentYear = new Date().getFullYear();
    return `DC${currentYear.toString().slice(-2)}${ts}`;
  }
}

/**
 * Save new order directly to Firestore `orders` collection
 * Matches the schema expected by mobile app and Admin Panel
 */
export async function createWebsiteOrder({
  formData,
  items,
  quickBagMode,
  services = null, // bag booking (same as the customer app): services picked, items counted at the facility
  serviceRequests = {},
  pack = null, // prepaid pack bought with this order ({ name, count, label, price })
  pickupDate,
  pickupSlot,
  deliveryDate,
  deliverySlot,
  preferences,
  specialNotes,
  totalPrice,
  userId = 'website_guest',
  extra = {}
}) {
  // 1. Generate Order ID from atomic Firestore counter
  const orderId = await generateOrderId();

  // 2. Format Items map
  const selectedItems = {};
  const bagBooking = (Array.isArray(services) && services.length > 0) || !!pack;
  if (pack) {
    // same shape as the app's Prepaid Pack order
    selectedItems['pack_1'] = { category: 'Prepaid Pack', itemType: `${pack.name} - ${pack.count} ${pack.label}`, price: Number(pack.price) || 0, quantity: 1 };
  }
  if (bagBooking) {
    // nothing to price yet — the facility counts the bag (app format: empty item map)
  } else if (quickBagMode || !items || items.length === 0) {
    selectedItems['quick_bag'] = {
      category: 'Quick Bag Drop',
      itemType: 'Standard Collection Bag',
      price: 0,
      description: 'Quick Bag Drop selected. Garments will be sorted, counted, and priced upon facility arrival.'
    };
  } else {
    items.forEach((item, index) => {
      selectedItems[`item_${index + 1}`] = {
        category: item.category || 'Dry Clean',
        itemType: item.name,
        price: typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0,
        quantity: item.quantity || 1,
        description: `${item.name} x${item.quantity || 1}`
      };
    });
  }

  // 3. Prepare special instructions string
  const activePrefs = Object.entries(preferences || {})
    .filter(([_, val]) => !!val)
    .map(([key]) => key)
    .join(', ');
  
  const requestText = Object.entries(serviceRequests || {}).filter(([, v]) => String(v || '').trim()).map(([k, v]) => `${k}: ${String(v).trim()}`).join(' · ');
  const combinedInstructions = [
    requestText,
    activePrefs ? `Preferences: ${activePrefs}` : '',
    specialNotes ? `Customer Note: ${specialNotes}` : ''
  ].filter(Boolean).join(' | ');

  // 4. Split name
  const nameParts = (formData.fullName || 'Guest Customer').trim().split(' ');
  const firstName = nameParts[0] || 'Guest';
  const lastName = nameParts.slice(1).join(' ') || '';

  // 5. Structure payload to match Flutter app & Admin Panel schema
  // bag booking: only the tip is known now (the counted price is added at the facility)
  const finalAmount = quickBagMode && !bagBooking ? 0 : (Number(totalPrice) || 0);

  const addressObj = extra.address || {
    line1: formData.address || '',
    line2: '',
    city: formData.city || '',
    postalCode: formData.postcode || '',
    latitude: formData.latitude ?? null,
    longitude: formData.longitude ?? null,
    isDefault: true
  };

  const geoCoords = (addressObj.latitude && addressObj.longitude) ? {
    lat: Number(addressObj.latitude),
    lng: Number(addressObj.longitude)
  } : null;

  // Booking-flow details shared with the driver / facility / admin apps
  const flowDetails = {
    customerType: extra.customerType || 'individual',
    companyName: extra.companyName || '',
    taxNumber: extra.taxNumber || '',
    collectionHandoff: extra.collectionHandoff || '',
    deliveryHandoff: extra.deliveryHandoff || '',
    repeatOrder: extra.repeatOrder || '',
    tipAmount: Number(extra.tipAmount) || 0,
    promoCode: extra.promoCode || '',
    discountAmount: Number(extra.discountAmount) || 0,
    vipInterest: !!extra.vipInterest
  };

  const effectiveUserId = userId && userId !== 'guest' ? userId : 'website_guest';

  const orderPayload = {
    orderId: orderId,
    userId: effectiveUserId,
    type: pack ? 'prepaid_pack' : bagBooking || quickBagMode ? 'quick_bag' : 'regular',
    status: 'pending',
    transactionAmount: finalAmount,
    transactionId: '',
    paymentMethod: formData.paymentMethod || 'card',
    paymentStatus: 'pay_on_delivery',
    source: 'website',
    address: addressObj,
    ...(geoCoords ? { geo: geoCoords } : {}),
    tipAmount: flowDetails.tipAmount,
    promoCode: flowDetails.promoCode,
    repeatOrder: flowDetails.repeatOrder,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    bookingData: {
      firstName: firstName,
      lastName: lastName,
      email: formData.email || '',
      phone: formData.phone || '',
      collectionDate: pickupDate,
      collectionTime: pickupSlot,
      deliveryDate: deliveryDate,
      deliveryTime: deliverySlot,
      selectedAddress: addressObj,
      deliveryAddress: addressObj,
      addresses: [addressObj],
      ...(geoCoords ? { geo: geoCoords, latitude: geoCoords.lat, longitude: geoCoords.lng } : {}),
      selectedItems: selectedItems,
      ...(bagBooking ? { selectedServices: services || [], serviceRequests: serviceRequests || {}, priceMode: services?.length ? 'estimate' : 'fixed' } : {}),
      ...(pack ? { prepaidPackName: pack.name } : {}),
      specialInstructions: combinedInstructions,
      instructions: specialNotes || '',
      acceptedTerms: true,
      bookingReference: orderId,
      status: 'pending',
      ...flowDetails,
      paymentMethod: formData.paymentMethod || 'card',
      paymentStatus: 'pay_on_delivery',
      totalPrice: finalAmount,
      source: 'website'
    }
  };

  // 6. Write to Firestore 'orders' collection
  const ordersRef = collection(db, 'orders');
  const docRef = await addDoc(ordersRef, orderPayload);

  // Send automated booking confirmation email via Resend (100% Free)
  if (formData.email && formData.email.includes('@')) {
    try {
      fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'order_confirmed',
          order: { orderId, ...orderPayload },
          recipientEmail: formData.email
        })
      }).catch(err => console.warn('Could not dispatch confirmation email:', err));
    } catch (e) {
      console.warn('Confirmation email dispatch error:', e);
    }
  }

  // If logged in, also bump orderCount in user doc
  if (effectiveUserId !== 'website_guest') {
    try {
      const userRef = doc(db, 'users', effectiveUserId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const currentCount = userSnap.data().orderCount || 0;
        await updateDoc(userRef, {
          orderCount: currentCount + 1,
          updatedAt: serverTimestamp()
        });
      }
    } catch (e) {
      console.warn("Could not bump orderCount on userDoc:", e);
    }
  }

  return {
    docId: docRef.id,
    orderId: orderId
  };
}

/**
 * Fetch an order by orderId from Firestore
 */
export async function getOrderById(orderId) {
  try {
    // customers type "DC26000050", "dc 2600 0050" or "DC-26000050" — order numbers have no spaces or dashes
    const typed = orderId.trim().toUpperCase();
    const ordersRef = collection(db, 'orders');
    for (const id of [...new Set([typed.replace(/[\s-]+/g, ''), typed])]) {
      const snapshot = await getDocs(query(ordersRef, where('orderId', '==', id)));
      if (!snapshot.empty) {
        const docSnap = snapshot.docs[0];
        return { id: docSnap.id, ...docSnap.data() };
      }
    }
    return null;
  } catch (error) {
    console.error("Error fetching order by orderId:", error);
    return null;
  }
}

/**
 * Real-time subscription to active notices from Firestore
 */
export function subscribeToActiveNotices(callback) {
  try {
    const noticesRef = collection(db, 'notices');
    const q = query(noticesRef, where('isActive', '==', true));
    return onSnapshot(
      q,
      (snapshot) => {
        const notices = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data()
        }));
        // Sort descending by createdAt in memory
        notices.sort((a, b) => {
          const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
          const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
          return tB - tA;
        });
        callback(notices);
      },
      (error) => {
        console.warn("Could not subscribe to notices (rules or network):", error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn("Failed to initiate notice listener:", err);
    callback([]);
    return () => {};
  }
}

/**
 * Real-time subscription to prepaid packs from Firestore
 * Returns live data sorted by 'order'
 */
/**
 * Live offers managed in the admin panel (`offers` — same collection the customer app uses):
 * only active ones that haven't expired, soonest-ending first.
 * Fields: title, description, discountCode, discountValue, discountType ('percentage' | 'fixed'),
 * tag, image, expiryDate, isActive.
 */
export function subscribeToOffers(callback) {
  try {
    return onSnapshot(collection(db, 'offers'), (snap) => {
      const now = Date.now();
      const toMs = (v) => (v?.toMillis ? v.toMillis() : v ? new Date(v).getTime() : null);
      const list = snap.docs
        .map((d) => { const o = { id: d.id, ...d.data() }; return { ...o, expiresAt: toMs(o.expiryDate) }; })
        .filter((o) => o.isActive !== false && (!o.expiresAt || o.expiresAt > now))
        .sort((a, b) => (a.expiresAt || Infinity) - (b.expiresAt || Infinity));
      callback(list);
    }, () => callback([]));
  } catch {
    callback([]);
    return () => {};
  }
}

export function subscribeToPrepaidPacks(callback) {
  try {
    const packsRef = collection(db, 'prepaid_packs');
    return onSnapshot(
      packsRef,
      (snapshot) => {
        const packs = snapshot.docs
          .map(d => ({
            id: d.id,
            ...d.data()
          }))
          .filter(p => p.isActive !== false)
          .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
        callback(packs);
      },
      (error) => {
        console.warn("Could not subscribe to prepaid_packs:", error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn("Failed to initiate prepaid_packs listener:", err);
    callback([]);
    return () => {};
  }
}

/**
 * Real-time subscription to services from Firestore
 * Returns live services sorted by 'order'
 */
export function subscribeToServices(callback) {
  try {
    const servicesRef = collection(db, 'services');
    return onSnapshot(
      servicesRef,
      (snapshot) => {
        const services = snapshot.docs
          .map(d => ({
            id: d.id,
            ...d.data()
          }))
          .filter(s => s.isActive !== false)
          .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
        callback(services);
      },
      (error) => {
        console.warn("Could not subscribe to services:", error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn("Failed to initiate services listener:", err);
    callback([]);
    return () => {};
  }
}

/**
 * Real-time subscription to user's purchased prepaid packs
 */
export function subscribeToUserPrepaidPacks(userId, callback) {
  if (!userId) {
    callback([]);
    return () => {};
  }
  try {
    const userPacksRef = collection(db, 'users', userId, 'prepaid_packs');
    return onSnapshot(
      userPacksRef,
      (snapshot) => {
        const userPacks = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data()
        }));
        callback(userPacks);
      },
      (error) => {
        console.warn("Could not subscribe to user prepaid packs:", error);
        callback([]);
      }
    );
  } catch (err) {
    console.warn("Failed to initiate user prepaid packs listener:", err);
    callback([]);
    return () => {};
  }
}


/* ---------------------------------------------------------------------------
 * Real-time order tracking (shared with the customer, driver and intake apps)
 * ------------------------------------------------------------------------- */

/** Every step the order went through (written by the apps, driver, intake and admin), oldest first. */
export function subscribeToOrderHistory(docId, callback) {
  return onSnapshot(query(collection(db, 'orders', docId, 'history'), orderBy('at', 'asc')),
    (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), () => callback([]));
}

/** What the facility counted in the bag (intake app). Null until it has been checked. */
export function subscribeToIntake(docId, callback) {
  return onSnapshot(doc(db, 'orders', docId, 'intake', 'main'), (snap) => callback(snap.exists() ? snap.data() : null), () => callback(null));
}

/** Customer changes how the bags are handed over (same as the app's Track Driver screen). */
export async function updateHandoff(order, kind, value, note = '') {
  const b = writeBatch(db);
  const ref = doc(db, 'orders', order.id);
  const field = kind === 'delivery' ? 'deliveryHandoff' : 'collectionHandoff';
  const appField = kind === 'delivery' ? 'deliveryMethod' : 'collectionMethod';
  b.update(ref, { [`bookingData.${field}`]: value, [`bookingData.${appField}`]: value, customerNote: note, updatedAt: serverTimestamp() });
  const jobId = kind === 'delivery' ? order.deliveryJobId : order.pickupJobId;
  if (jobId) b.update(doc(db, 'jobs', jobId), { handoff: value, customerNote: note });
  await b.commit();
}

/** Live order document by Firestore id. Returns an unsubscribe function. */
export function subscribeToOrderDoc(docId, callback) {
  return onSnapshot(doc(db, 'orders', docId), (snap) => callback(snap.exists() ? { id: snap.id, ...snap.data() } : null), () => callback(null));
}

/**
 * Live driver position for an order. The driver app writes `live_tracking/{orderId}`
 * while the driver is on the way and deletes it when the stop is done.
 */
export function subscribeToLiveTracking(orderId, callback) {
  return onSnapshot(doc(db, 'live_tracking', orderId), (snap) => callback(snap.exists() ? snap.data() : null), () => callback(null));
}

/** Customer approves the new total found at the facility → cleaning starts. */
export async function approveOrderChanges(docId) {
  const b = writeBatch(db);
  const ref = doc(db, 'orders', docId);
  b.update(ref, { status: 'cleaning', 'approval.status': 'approved', 'approval.respondedAt': serverTimestamp(), updatedAt: serverTimestamp() });
  b.set(doc(collection(db, 'orders', docId, 'history')), { status: 'cleaning', at: serverTimestamp(), byRole: 'customer', note: 'New total approved on the website' });
  await b.commit();
}

/* ---------------------------------------------------------------------------
 * Website settings managed in the admin console (settings/website)
 * ------------------------------------------------------------------------- */
export function subscribeToWebsiteSettings(callback) {
  return onSnapshot(doc(db, 'settings', 'website'), (snap) => callback(snap.exists() ? snap.data() : {}), () => callback({}));
}

/**
 * Realtime subscription to collection & delivery time slots set in Admin Panel.
 * Listens to collection_slots and delivery_slots and their subcollections.
 */
export function subscribeToTimeSlots(callback) {
  const daysList = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const state = {
    collection: { days: {}, slotsByDay: {} },
    delivery: { days: {}, slotsByDay: {} }
  };

  const unsubs = [];

  const emit = () => {
    callback({
      collection: { ...state.collection },
      delivery: { ...state.delivery }
    });
  };

  const setupKind = (kind, targetKey) => {
    try {
      const daysRef = collection(db, kind);
      const unsubDays = onSnapshot(daysRef, (snapshot) => {
        snapshot.docs.forEach((d) => {
          const dayId = d.id.toLowerCase();
          const data = d.data();
          state[targetKey].days[dayId] = {
            id: dayId,
            name: data.day_name || dayId,
            isOpen: data.isOpen !== false,
            order: data.order ?? daysList.indexOf(dayId) + 1
          };
        });
        emit();
      }, (err) => console.warn(`Error subscribing to ${kind} days:`, err));
      unsubs.push(unsubDays);

      daysList.forEach((dayId) => {
        try {
          const slotsRef = collection(db, kind, dayId, 'slots');
          const unsubSlots = onSnapshot(slotsRef, (snapshot) => {
            const slots = snapshot.docs.map((sd) => {
              const data = sd.data();
              const start = data.start || data.startTime || '';
              const end = data.end || data.endTime || '';
              const rawMax = data.max ?? data.maxBookings;
              const max = rawMax != null ? Number(rawMax) : 15;
              const rawCurrent = data.current ?? data.currentBookings ?? 0;
              const current = Number(rawCurrent);
              const isActive = data.isActive !== false;
              const isOpen = data.isOpen !== false;
              const isAvailable = isActive && isOpen && (max <= 0 || (max - current) > 0);
              return {
                id: sd.id,
                start,
                end,
                timeRange: `${start} - ${end}`,
                max,
                current,
                isActive,
                isOpen,
                isAvailable
              };
            });
            slots.sort((a, b) => (a.start || '').localeCompare(b.start || ''));
            state[targetKey].slotsByDay[dayId] = slots;
            emit();
          }, (err) => console.warn(`Error subscribing to ${kind}/${dayId}/slots:`, err));
          unsubs.push(unsubSlots);
        } catch (e) {
          console.warn(`Could not listen to ${kind}/${dayId}/slots:`, e);
        }
      });
    } catch (e) {
      console.warn(`Could not listen to ${kind}:`, e);
    }
  };

  setupKind('collection_slots', 'collection');
  setupKind('delivery_slots', 'delivery');

  return () => {
    unsubs.forEach((u) => {
      try { u(); } catch {}
    });
  };
}
