# DryClean Plus — Facility Intake & Factory Processing App Architecture & Implementation Plan

> **Interactive HTML Prototype:** Open [`./index.html`](file:///C:/Users/shaje/OneDrive/Desktop/dryclean%20website/facility_intake_app/index.html) in any browser to experience the full interactive factory station workflow (Conveyor Splash, Inspector Badge Login `INS-04`/`demo1234`, Hardware Barcode & Camera Scanner, Garment Reconciliation, Damage Photo Logger, Extra Items Auto-Pricing with VAT, Instant Push Notification Preview, 3-Column Factory Kanban Board).

---

## 1. Executive Summary & Tech Stack Recommendation

### Recommended Stack Options:
1. **Option A (Recommended for Mobile/Tablet): Flutter (Web / iPad / Android Tablet / Desktop)**
   - **Why?** Shares 100% of the data models (`OrderModel`, `ItemModel`, `DamageReportModel`) and Firestore services with the existing customer app (`drycleanplus_app`) and `admin_panel_dart`.
   - Native camera access for photographing garment defects and hardware Bluetooth/USB barcode gun input handling (`RawKeyboardListener` / `HardwareKeyboard`).
2. **Option B (Recommended for Pure Web/Browser Workstations): React (Vite / Next.js) + Tailwind CSS**
   - **Why?** Lightweight single-page web app running in Chrome on any touch screen, desktop PC, or POS terminal at the factory intake conveyor table without needing app store installations.

---

## 2. System Architecture & Project Structure

```
facility_intake_app/
├── index.html                   # Standalone interactive prototype for UI/UX reference
├── PLAN.md                      # This comprehensive architecture document
├── src/ (or lib/ in Flutter)
│   ├── config/
│   │   ├── theme.dart           # Industrial UI tokens: Navy #071B49, Slate #F2F6FD, Alert Amber #FFA000
│   │   └── constants.dart       # Damage types, garment categories, vat rate (20%)
│   ├── models/
│   │   ├── inspector_model.dart # Staff profile, station number, active shift
│   │   ├── intake_order_model.dart # Customer order, declared vs actual items, special care notes
│   │   ├── damage_report_model.dart# Garment fault, type (tear, stain, missing button), photo URL
│   │   └── factory_stage_enum.dart # AT_FACILITY -> IN_PROCESSING -> QUALITY_CHECK -> READY_FOR_DELIVERY
│   ├── services/
│   │   ├── barcode_scanner_service.dart # Listens to physical USB/Bluetooth barcode guns & camera feed
│   │   ├── intake_firestore_service.dart# Real-time sync with customer orders & factory queues
│   │   ├── photo_upload_service.dart   # Upload defect photos to Firebase Storage
│   │   └── customer_notify_service.dart# Trigger SMS / FCM push notifications on extra items & damage
│   ├── components/ (or widgets/)
│   │   ├── nav_rail.dart        # Left sidebar (Intake Station, Bag Queue, Factory Kanban, Settings)
│   │   ├── scanner_box.dart     # Camera viewport with animated green laser scan guide
│   │   ├── item_row_counter.dart# +/- item counter for checking items against customer booking
│   │   ├── add_item_modal.dart  # Modal for adding unlisted clothes sent in bag
│   │   ├── damage_logger_modal.dart # Garment fault picker + photo capture
│   │   ├── pricing_summary.dart # Live subtotal, dry clean surcharge, 20% VAT, updated grand total
│   │   ├── push_notification_card.dart # Live preview of SMS/Push alert sent to customer
│   │   └── kanban_board.dart    # 3-column factory workflow board with drag-and-drop
│   └── views/
│       ├── splash_view.dart     # Industrial steam conveyor animation
│       ├── login_view.dart      # Inspector ID (`INS-04`) & PIN entry
│       ├── intake_station_view.dart # Main 2-column unpacking & inspection dashboard
│       ├── kanban_view.dart     # Plant floor tracking overview
│       └── completion_view.dart # Success badge & automatic tag printing trigger
```

---

## 3. Database Schema (Firebase Firestore)

### `facility_inspectors/{inspectorId}`
```json
{
  "inspectorId": "INS-04",
  "name": "David Miller",
  "facilityLocation": "London Central Processing Hub (Hub-01)",
  "stationNumber": "Station 3 - Sorting & Inspection",
  "activeShift": true,
  "todayStats": {
    "bagsProcessed": 34,
    "damagesFlagged": 6,
    "extraItemsAdded": 11
  }
}
```

### `orders/{orderId}/intake_details` (Sub-collection or Embedded Document)
```json
{
  "orderId": "DC-8492",
  "inspectorId": "INS-04",
  "stationId": "Station 3",
  "intakeTimestamp": "2026-11-15T11:22:00Z",
  "bagTag": "BAG-8492-A",
  "originalDeclaredItems": [
    { "name": "Men's 2-Piece Suit", "qty": 1, "price": 8.95 }
  ],
  "actualInspectedItems": [
    { "name": "Men's 2-Piece Suit", "qty": 1, "price": 8.95 },
    { "name": "Silk Blouse", "qty": 1, "price": 5.95, "isExtra": true, "addedAtIntake": true },
    { "name": "Cashmere Scarf", "qty": 1, "price": 3.95, "isExtra": true, "addedAtIntake": true }
  ],
  "financialAdjustments": {
    "originalSubtotal": 8.95,
    "adjustedSubtotal": 18.85,
    "vat": 3.77,
    "adjustedGrandTotal": 22.62,
    "customerApprovalRequired": true,
    "approvalStatus": "PENDING_CUSTOMER_CONFIRMATION" // PENDING -> APPROVED -> REJECTED
  },
  "damageReports": [
    {
      "garment": "Men's 2-Piece Suit (Jacket)",
      "faultType": "Stain - Coffee / Food",
      "severity": "Medium",
      "notes": "Faint dark brown spot on left lapel near breast pocket.",
      "photoUrl": "gs://drycleanplus.appspot.com/intake/damages/DC-8492-stain-01.jpg",
      "loggedAt": "2026-11-15T11:24:15Z"
    }
  ],
  "factoryStatus": "IN_PROCESSING" // AT_FACILITY -> IN_PROCESSING -> READY_FOR_DELIVERY
}
```

---

## 4. Hardware Integration: Barcode Scanner Support

At factory intake stations, operators use **physical handheld USB/Bluetooth barcode scanner guns**. These guns operate in **HID Keyboard Emulation Mode**, sending keystrokes followed by an `Enter` (KeyCode 13) within 20-50 milliseconds.

### Implementation Pattern (Flutter & React):
- Attach a global listener on the main intake window.
- Buffer incoming keystrokes into a string:
  ```dart
  String _barcodeBuffer = '';
  DateTime? _lastKeystrokeTime;

  void handleKeyEvent(RawKeyEvent event) {
    if (event is RawKeyDownEvent) {
      final now = DateTime.now();
      // If keystroke arrived within 50ms, it is a hardware barcode scan
      if (_lastKeystrokeTime != null && now.difference(_lastKeystrokeTime!).inMilliseconds > 80) {
        _barcodeBuffer = ''; // Reset buffer if manually typed slowly
      }
      _lastKeystrokeTime = now;

      if (event.logicalKey == LogicalKeyboardKey.enter) {
        if (_barcodeBuffer.isNotEmpty) {
          processScannedTag(_barcodeBuffer);
          _barcodeBuffer = '';
        }
      } else {
        _barcodeBuffer += event.character ?? '';
      }
    }
  }
  ```
- Also provide camera-based scanning via `mobile_scanner` (Flutter) or `html5-qrcode` (Web) for tablet stations without USB guns.

---

## 5. Critical Factory Workflows & Implementation Steps

### 1. Order Unpacking & Counting
- When a bag is scanned (e.g. `BAG-8492-A`), the app fetches the customer booking in under 200ms.
- Inspector unzips the bag onto the sorting table and compares garments with the list on the screen.
- Each item has `+` and `-` buttons so the operator can adjust counts if the customer declared 2 shirts but sent 3.

### 2. "Add Extra Item" Flow & Auto-Pricing
- If the customer sent extra items not in the original booking (very common in "Send a bag" mode):
  - Inspector taps **"Add Extra Item"**.
  - A modal opens with instant category tabs (Dry Clean, Laundry & Ironing, Duvets & Bedding, Alterations).
  - Inspector selects the item (e.g. "Tweed Coat £7.95").
  - The app updates the subtotal, adds 20% VAT, and recalculates the grand total in real-time.

### 3. Pre-existing Damage Photo Logger (Dispute Shield)
- Prevents customer false damage claims!
- If an item has a tear, cigarette burn, broken zipper, or stubborn grease stain:
  - Inspector taps **"Log Damage / Photo"**.
  - Selects the affected garment.
  - Chooses fault tag: `Torn Seam`, `Stain / Discoloration`, `Missing Button`, `Broken Zip`, `Burn / Scorch`.
  - Takes a high-resolution photo with the station tablet camera.
  - The photo is watermarked with the Order ID, Timestamp, and Inspector Badge ID and saved to Firebase Storage.

### 4. Automatic Customer Notification & Consent
- As soon as extra items or damages are logged:
  - The app triggers a Cloud Function / Firebase Cloud Messaging (FCM) event:
    > *"DryClean Plus Update: We have unpacked your bag (DC-8492). We noticed 1 pre-existing stain on your suit and 2 extra items added (+£14.50). Please tap here to view photos and approve."*
  - The order enters `AWAITING_CUSTOMER_APPROVAL` status until confirmed.

### 5. Factory Kanban Floor Board
- The 3-column Kanban tracks every order moving through the physical factory:
  1. **Column 1: At Facility (Just Arrived)** — Bags unloaded from driver vans.
  2. **Column 2: In Processing** — Garments in eco-solvent dry clean drums, steam presses, and ironing stations.
  3. **Column 3: Ready for Delivery** — Garments wrapped in biodegradable protective plastic, hung on the motorized conveyor rack, ready for driver route loading.
- As an order moves columns, its status updates live across the Driver App and Customer Web Portal.
