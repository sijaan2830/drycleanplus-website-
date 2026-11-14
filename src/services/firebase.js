import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  doc, 
  runTransaction, 
  serverTimestamp,
  query,
  where,
  getDocs,
  onSnapshot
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
export const db = getFirestore(app);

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
  pickupDate,
  pickupSlot,
  deliveryDate,
  deliverySlot,
  preferences,
  specialNotes,
  totalPrice
}) {
  // 1. Generate Order ID from atomic Firestore counter
  const orderId = await generateOrderId();

  // 2. Format Items map
  const selectedItems = {};
  if (quickBagMode || !items || items.length === 0) {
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
  
  const combinedInstructions = [
    activePrefs ? `Preferences: ${activePrefs}` : '',
    specialNotes ? `Customer Note: ${specialNotes}` : ''
  ].filter(Boolean).join(' | ');

  // 4. Split name
  const nameParts = (formData.fullName || 'Guest Customer').trim().split(' ');
  const firstName = nameParts[0] || 'Guest';
  const lastName = nameParts.slice(1).join(' ') || '';

  // 5. Structure payload to match Flutter app & Admin Panel schema
  const finalAmount = quickBagMode ? 0 : (Number(totalPrice) || 0);

  const addressObj = {
    line1: formData.address || '',
    line2: '',
    city: formData.city || 'London',
    postalCode: formData.postcode || '',
    isDefault: true
  };

  const orderPayload = {
    orderId: orderId,
    userId: 'website_guest',
    type: quickBagMode ? 'quick_bag' : 'regular',
    status: 'pending',
    transactionAmount: finalAmount,
    transactionId: '',
    paymentMethod: formData.paymentMethod || 'card',
    paymentStatus: 'pay_on_delivery',
    source: 'website',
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
      selectedItems: selectedItems,
      specialInstructions: combinedInstructions,
      instructions: specialNotes || '',
      acceptedTerms: true,
      bookingReference: orderId,
      status: 'pending',
      customerType: 'individual',
      companyName: '',
      paymentMethod: formData.paymentMethod || 'card',
      paymentStatus: 'pay_on_delivery',
      totalPrice: finalAmount,
      discountAmount: 0,
      source: 'website'
    }
  };

  // 6. Write to Firestore 'orders' collection
  const ordersRef = collection(db, 'orders');
  const docRef = await addDoc(ordersRef, orderPayload);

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
    const cleanId = orderId.trim().toUpperCase();
    const ordersRef = collection(db, 'orders');
    const q = query(ordersRef, where('orderId', '==', cleanId));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const docSnap = snapshot.docs[0];
      return { id: docSnap.id, ...docSnap.data() };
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
