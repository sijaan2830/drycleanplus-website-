# DryClean Plus — Driver Mobile App Architecture & Implementation Plan

> **Interactive HTML Prototype:** Open [`./index.html`](file:///C:/Users/shaje/OneDrive/Desktop/dryclean%20website/driver_app/index.html) in any browser to experience the complete live workflow (Splash, Login `DRV-01`/`demo1234`, Order Manifest, GPS Navigation, QR Scanner, Digital Signature & Photo POD, Earnings).

---

## 1. Executive Summary & Tech Stack Recommendation

### Recommended Stack: **Flutter (Dart) — iOS & Android**
**Why Flutter is the optimal choice for the Driver App:**
1. **Existing Ecosystem Consistency:** The customer mobile app (`drycleanplus_app`) and the admin management portal (`admin_panel_dart`) are already written in Flutter / Dart. Developers can share models, Firebase services, validation logic, and design tokens directly without rewriting.
2. **Native Device Hardware Access:**
   - **60fps Camera QR Scanning:** `mobile_scanner` provides instant barcode/QR recognition for laundry bag tags.
   - **Background GPS & Geolocation:** `geolocator` and `flutter_background_service` maintain reliable driver location updates even when the phone screen is locked or in the driver's pocket.
   - **Turn-by-Turn Map:** `google_maps_flutter` for real-time driver route navigation, waypoint markers, and distance calculations.
   - **Proof of Delivery (POD) Canvas:** `signature` allows high-precision, low-latency finger signing on capacitive screens.
   - **Doorstep Camera:** `image_picker` or native `camera` for high-resolution delivery photo verification.
3. **Offline Resilience:** Using `hive` or `sqflite`, drivers can scan bags and collect signatures in basements, high-rise buildings, or underground parking with zero cellular coverage. The actions sync to Firestore automatically once connection is restored.

---

## 2. System Architecture & Project Structure

```
driver_app/
├── index.html                   # Standalone interactive prototype for UI/UX reference
├── PLAN.md                      # This comprehensive architecture document
├── android/                     # Native Android runner & permissions (Camera, Fine Location)
├── ios/                         # Native iOS runner & Info.plist permissions
├── pubspec.yaml                 # Dependencies & asset configuration
└── lib/
    ├── main.dart                # App entrypoint, theme & Firebase initialization
    ├── config/
    │   ├── app_theme.dart       # Brand colors (Navy #071B49, Electric Blue #1550E8, Green #12B76A)
    │   └── routes.dart          # Named routing / GoRouter
    ├── models/
    │   ├── driver_model.dart    # Driver profile, shift status, vehicle info, today stats
    │   ├── order_task_model.dart# Manifest item (Pickup vs Delivery, time slot, addresses, items)
    │   └── earnings_model.dart  # Shift payouts, tips, drop bonuses, weekly breakdown
    ├── services/
    │   ├── auth_service.dart    # Driver login via Badge ID (`DRV-XX`) or phone OTP
    │   ├── firestore_service.dart# Real-time manifest subscription, status transitions
    │   ├── location_service.dart # Background GPS tracking & live location broadcasting
    │   ├── storage_service.dart # Upload signatures & doorstep photos to Firebase Storage
    │   └── offline_sync_service.dart # Hive queue for pending offline actions
    ├── providers/
    │   ├── auth_provider.dart   # Current active driver state
    │   ├── shift_provider.dart  # Online/Offline toggle, break tracking
    │   ├── manifest_provider.dart# Task queue (Pending, In-Progress, Completed)
    │   └── nav_provider.dart    # Current active route & turn-by-turn guidance
    ├── screens/
    │   ├── splash_screen.dart   # Brand van animation & auto-login check
    │   ├── login_screen.dart    # Driver ID & PIN / Password keypad
    │   ├── home_manifest_screen.dart # Daily task overview, status pill, earnings summary
    │   ├── task_details_screen.dart  # Customer notes, gate codes, call customer button
    │   ├── navigation_screen.dart    # Full-screen GPS navigation & simulated route
    │   ├── scan_bag_screen.dart      # Camera QR scanner for bag tag verification
    │   ├── bag_counter_screen.dart   # Multi-bag quantity confirmation modal
    │   ├── proof_of_delivery_screen.dart # Signature pad + doorstep photo capture
    │   ├── completion_screen.dart    # Green checkmark, payout sound & next job prompt
    │   ├── earnings_screen.dart      # Detailed breakdown of daily earnings, weekly chart
    │   └── profile_screen.dart       # Vehicle details, support chat, logout
    └── widgets/
        ├── signature_pad.dart   # Smooth touch canvas with Clear & Save actions
        ├── camera_pod_box.dart  # Camera preview box with retake option
        ├── task_card.dart       # Reusable manifest order card with urgency badges
        └── van_svg_icon.dart    # Custom vector graphics
```

---

## 3. Database Schema (Firebase Firestore)

### `drivers/{driverId}`
```json
{
  "driverId": "DRV-01",
  "name": "Marcus Vance",
  "phone": "+44 7700 900123",
  "vehicle": {
    "make": "Ford Transit Electric",
    "reg": "LD73 DCV",
    "color": "White / Blue Decal"
  },
  "isOnline": true,
  "currentLocation": {
    "latitude": 51.5074,
    "longitude": -0.1278,
    "heading": 182.5,
    "speed": 24.2,
    "updatedAt": "2026-11-15T10:45:00Z"
  },
  "activeRouteId": "ROUTE-20261115-01",
  "todayStats": {
    "completedPickups": 8,
    "completedDeliveries": 12,
    "totalEarnings": 142.50,
    "tips": 18.00
  }
}
```

### `orders/{orderId}` (Driver Specific Fields)
```json
{
  "orderId": "DC-8492",
  "assignedDriverId": "DRV-01",
  "type": "PICKUP", // or "DELIVERY"
  "status": "OUT_FOR_PICKUP", // PENDING -> ASSIGNED -> EN_ROUTE -> ARRIVED -> COLLECTED / DELIVERED
  "customer": {
    "name": "Sarah Jenkins",
    "phone": "+44 7911 123456",
    "address": "42 Kensington Park Gardens, W11 2QT",
    "floorUnit": "Flat 3B, 2nd Floor",
    "accessCode": "Key Safe: 4921",
    "coordinates": { "lat": 51.5123, "lng": -0.2045 }
  },
  "slot": "10:00 - 12:00",
  "bagTags": ["BAG-8492-A", "BAG-8492-B"],
  "totalBags": 2,
  "proofOfDelivery": {
    "signatureUrl": "gs://drycleanplus.appspot.com/pod/signatures/DC-8492.png",
    "photoUrl": "gs://drycleanplus.appspot.com/pod/photos/DC-8492.jpg",
    "signedBy": "Sarah Jenkins",
    "timestamp": "2026-11-15T11:14:00Z",
    "location": { "lat": 51.5123, "lng": -0.2045 }
  }
}
```

---

## 4. Key Dependencies (`pubspec.yaml`)

```yaml
dependencies:
  flutter:
    sdk: flutter
  # State Management
  flutter_riverpod: ^2.5.1
  # Firebase Ecosystem
  firebase_core: ^2.30.0
  firebase_auth: ^4.19.0
  cloud_firestore: ^4.17.0
  firebase_storage: ^11.7.0
  firebase_messaging: ^14.8.0
  # Hardware & Native Features
  mobile_scanner: ^5.1.0        # High performance camera barcode/QR scanner
  geolocator: ^11.0.0            # High accuracy GPS location
  google_maps_flutter: ^2.6.0   # Real-time vector map rendering
  flutter_polyline_points: ^2.0.0 # Route polylines between driver & customer
  signature: ^5.4.1              # Pressure-sensitive digital signature canvas
  image_picker: ^1.1.0          # Doorstep delivery camera photo
  # Offline Storage & Utilities
  hive: ^2.2.3
  hive_flutter: ^1.1.0
  intl: ^0.19.0
  url_launcher: ^6.2.6          # Direct phone dialer & native Google/Apple Maps
  vibration: ^2.0.0             # Haptic feedback on barcode scan success
```

---

## 5. Step-by-Step Developer Implementation Roadmap

### Step 1: Authentication & Shift State
- Build the keypad login screen matching the prototype (`DRV-01` / `demo1234`).
- Implement the "Go Online" slider / toggle button on top header.
- On going online, start the background location isolate (`LocationService`) which writes `{lat, lng, heading}` to Firestore every 30 seconds.

### Step 2: Manifest & Task Queue
- Stream today's assigned tasks from `orders` collection where `assignedDriverId == currentDriverId`.
- Partition tasks into:
  - **Up Next / Active:** High priority job currently being navigated to.
  - **Upcoming:** Remaining jobs ordered by optimized route sequence.
  - **Completed:** History with proof badges.

### Step 3: Turn-by-Turn GPS Navigation
- When the driver taps **"Start Navigation"**, fetch route coordinates from Google Directions API or OpenRouteService.
- Render smooth polyline with custom Van icon moving along the path.
- Provide a quick fallback button: `"Open in Google Maps / Waze"` using `url_launcher`.

### Step 4: Bag Tag QR Scanner & Bag Counter
- Integrate `MobileScanner` with camera torch toggle.
- On scanning bag QR code (e.g. `BAG-8492-A`), trigger haptic vibration and validate if the tag matches the current order.
- If it's an unassigned bag, allow the driver to bind it to the order instantly.
- Show the multi-bag stepper counter (1, 2, 3+ bags).

### Step 5: Electronic Proof of Collection / Delivery (e-POD)
- Implement `SignaturePad`:
  - Canvas width 100%, background `#ffffff`, stroke `#1550E8`, 3px stroke width.
  - Export to PNG Uint8List.
- Implement `Doorstep Camera`:
  - Capture photo of laundry bag at customer's door.
  - Compress image before uploading to Firebase Storage `/pod/photos/{orderId}.jpg`.
- On completion:
  - Update order status to `COLLECTED` (for pickups) or `DELIVERED` (for deliveries).
  - Send instant push notification to customer app: *"Your driver Marcus has safely collected your laundry bags."*

### Step 6: Earnings & Offline Mode
- Calculate driver payouts dynamically: Base Shift Pay + £3.50 per completed drop + 100% of customer tips.
- Cache all manifest orders locally with Hive so that drivers never get blocked by network dead zones.
