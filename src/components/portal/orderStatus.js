export const STEPS = ['Placed', 'Confirmed', 'Cleaning', 'On the way', 'Delivered'];
const MAP = { pending: 0, confirmed: 1, in_transit: 2, collected: 2, processing: 2, cleaning: 2, ready: 3, out_for_delivery: 3, delivered: 4, completed: 4 };
export const stepOf = (s) => MAP[(s || 'pending').toLowerCase()] ?? 0;
export const labelOf = (s) => ['Order placed', 'Confirmed', 'Cleaning & care', 'Out for delivery', 'Delivered'][stepOf(s)];
