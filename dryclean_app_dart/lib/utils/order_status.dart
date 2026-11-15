import 'package:flutter/material.dart';

/// Single source of truth for how an order status looks (orders list,
/// track order, past orders). 'completed' and 'delivered' are the same thing.
class OrderStatusInfo {
  final String label;
  final String description;
  final Color color;
  final IconData icon;

  /// 0 = placed … 4 = delivered, -1 = cancelled.
  final int step;

  const OrderStatusInfo({
    required this.label,
    required this.description,
    required this.color,
    required this.icon,
    required this.step,
  });
}

const List<(String, String, IconData)> kOrderSteps = [
  ('Order placed', 'Your order has been placed successfully', Icons.receipt_long_rounded),
  ('Processing', 'We are preparing your order', Icons.inventory_2_rounded),
  ('In progress', 'Your items are being cleaned', Icons.local_laundry_service_rounded),
  ('Out for delivery', 'Your order is on the way', Icons.local_shipping_rounded),
  ('Delivered', 'Your order has been delivered', Icons.check_circle_rounded),
];

OrderStatusInfo orderStatusInfo(String status) {
  switch (status.toLowerCase()) {
    case 'pending':
      return const OrderStatusInfo(
        label: 'Pending',
        description: 'Waiting for confirmation',
        color: Color(0xFFD6EAFF),
        icon: Icons.hourglass_top_rounded,
        step: 0,
      );
    case 'processing':
      return const OrderStatusInfo(
        label: 'Processing',
        description: 'We are preparing your order',
        color: Color(0xFF9AD0FF),
        icon: Icons.inventory_2_rounded,
        step: 1,
      );
    case 'in_progress':
      return const OrderStatusInfo(
        label: 'In progress',
        description: 'Your items are being cleaned',
        color: Color(0xFF7DDCFF),
        icon: Icons.local_laundry_service_rounded,
        step: 2,
      );
    case 'out_for_delivery':
      return const OrderStatusInfo(
        label: 'Out for delivery',
        description: 'Your order is on the way',
        color: Color(0xFFB8E6FF),
        icon: Icons.local_shipping_rounded,
        step: 3,
      );
    case 'completed':
    case 'delivered':
      return const OrderStatusInfo(
        label: 'Delivered',
        description: 'Your order has been delivered',
        color: Color(0xFF7CFFB0),
        icon: Icons.check_circle_rounded,
        step: 4,
      );
    case 'cancelled':
      return const OrderStatusInfo(
        label: 'Cancelled',
        description: 'This order was cancelled',
        color: Color(0xFFFF8A80),
        icon: Icons.cancel_rounded,
        step: -1,
      );
    default:
      return OrderStatusInfo(
        label: status.isEmpty ? 'Unknown' : status,
        description: '',
        color: const Color(0xFFCFD8DC),
        icon: Icons.help_outline_rounded,
        step: 0,
      );
  }
}

bool isOrderDelivered(String status) {
  final s = status.toLowerCase();
  return s == 'delivered' || s == 'completed';
}

const _months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

String formatOrderDate(DateTime d) => '${d.day} ${_months[d.month - 1]} ${d.year}';

/// 'cod' → "Pay on delivery", 'sumup' → "Paid online", otherwise null.
String? paymentMethodLabel(String? method) {
  switch (method) {
    case 'cod':
      return 'Pay on delivery';
    case 'sumup':
      return 'Paid online';
    default:
      return null;
  }
}
