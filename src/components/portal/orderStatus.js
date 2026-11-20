// One status list for every DryClean Plus app (website, customer app, driver app,
// intake app, admin panel). Customers see five steps.
export const STEPS = ['Placed', 'Collected', 'Cleaning', 'On the way', 'Delivered'];

// old values from earlier app versions → shared list
const LEGACY = { processing: 'cleaning', in_progress: 'cleaning', ready: 'ready_for_delivery', in_transit: 'out_for_delivery', completed: 'delivered' };
export const norm = (s) => { const v = (s || 'pending').toLowerCase(); return LEGACY[v] || v; };

const STEP = {
  pending: 0, confirmed: 0, pickup_assigned: 0, pickup_en_route: 0, pickup_arrived: 0, pickup_failed: 0,
  collected: 1, at_facility: 1,
  inspecting: 2, awaiting_approval: 2, cleaning: 2, quality_check: 2, ready_for_delivery: 2,
  delivery_assigned: 3, out_for_delivery: 3, delivery_arrived: 3, delivery_failed: 3,
  delivered: 4, cancelled: 0,
};
const LABEL = {
  pending: 'Order placed', confirmed: 'Confirmed', pickup_assigned: 'Driver assigned', pickup_en_route: 'Driver on the way',
  pickup_arrived: 'Driver is outside', pickup_failed: 'Collection missed', collected: 'Collected', at_facility: 'At our facility',
  inspecting: 'Checking items', awaiting_approval: 'Needs your approval', cleaning: 'Cleaning', quality_check: 'Quality check',
  ready_for_delivery: 'Ready for delivery', delivery_assigned: 'Delivery booked', out_for_delivery: 'Out for delivery',
  delivery_arrived: 'Driver is outside', delivery_failed: 'Delivery missed', delivered: 'Delivered', cancelled: 'Cancelled',
};

export const stepOf = (s) => STEP[norm(s)] ?? 0;
export const labelOf = (s) => LABEL[norm(s)] || STEPS[stepOf(s)];
export const isCancelled = (s) => norm(s) === 'cancelled';
export const isDone = (s) => stepOf(s) === 4 || isCancelled(s);
/** The driver is on the road to this customer — show the live map. */
export const isLive = (s) => ['pickup_en_route', 'pickup_arrived', 'out_for_delivery', 'delivery_arrived'].includes(norm(s));

// one line under the big status (same words as the customer app)
const DESC = {
  pending: 'We have your booking and will confirm it shortly.', confirmed: 'Your collection slot is booked.',
  pickup_assigned: 'A driver will collect in your slot.', pickup_en_route: 'Follow your driver live on the map.',
  pickup_arrived: 'Your driver has arrived to collect.', pickup_failed: 'We couldn’t collect — please call us to rebook.',
  collected: 'Your driver has your bags.', at_facility: 'Your bags have arrived at our facility.',
  inspecting: 'We’re counting and checking every item.', awaiting_approval: 'Please approve the updated total so we can start cleaning.',
  cleaning: 'Your items are being cleaned.', quality_check: 'Final checks and packing.', ready_for_delivery: 'Packed and ready for delivery.',
  delivery_assigned: 'A driver will deliver in your slot.', out_for_delivery: 'Follow your driver live on the map.',
  delivery_arrived: 'Your driver has arrived with your order.', delivery_failed: 'We couldn’t deliver — please call us to rebook.',
  delivered: 'Your order has been delivered. Enjoy!', cancelled: 'This order was cancelled.',
};
export const descOf = (s) => DESC[norm(s)] || '';
export const isProblem = (s) => ['pickup_failed', 'delivery_failed', 'cancelled'].includes(norm(s));
