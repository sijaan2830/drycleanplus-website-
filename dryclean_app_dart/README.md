# DryClean Plus - Customer Mobile App (Flutter)

This directory contains the complete, editable source code and configurations for the **DryClean Plus Customer Mobile Application** (iOS & Android).

---

## 📁 Project Architecture & Key Directories

```
dryclean_app_dart/
├── lib/
│   ├── config/              # App themes, brand colors, typography, routes & constants
│   ├── models/              # Data models (Order, Item, Category, User, Service, etc.)
│   ├── providers/           # State management providers (Cart, Auth, Orders, Notification)
│   ├── screens/             # UI screens & pages
│   │   ├── booking/         # Full 4-step booking & checkout flow screens
│   │   ├── home_screen.dart # Customer home dashboard
│   │   ├── prices_screen.dart # Interactive catalog & price list
│   │   ├── track_order_screen.dart # Live order tracking & timeline
│   │   ├── membership_screen.dart  # VIP Plus+ Club & savings calculator
│   │   ├── orders_screen.dart      # Active and past order history
│   │   ├── onboarding_screen.dart  # User onboarding & sign-in
│   │   └── settings_screen.dart    # Account, address & preferences
│   ├── services/            # Firebase, Firestore, FCM & REST API services
│   ├── utils/               # Formatting, currency, date & validator helpers
│   ├── widgets/             # Reusable custom UI components & design system badges
│   ├── firebase_options.dart # Live Firebase project credentials
│   └── main.dart            # Flutter application entry point
├── assets/                  # Brand logos, van art, icons, illustrations & graphics
├── android/                 # Clean native Android project configuration (build.gradle, Manifest)
├── ios/                     # Clean native iOS project configuration (Info.plist, Podfile)
├── test/                    # Unit and component test suites
├── pubspec.yaml             # Flutter SDK dependencies and asset declarations
├── firebase.json            # Firebase CLI setup
├── analysis_options.yaml    # Dart analyzer & linter rules
└── codemagic.yaml           # Automated App Store & Play Store CI/CD pipeline
```

---

## 🚀 Getting Started for Developers

### Prerequisites
- **Flutter SDK**: `>= 3.19.0`
- **Dart SDK**: `>= 3.3.0`
- **Android Studio** (with Android SDK) or **Xcode** (for macOS/iOS development)

### Quick Run Commands

```bash
# 1. Navigate to this directory
cd dryclean_app_dart

# 2. Install all dependencies
flutter pub get

# 3. Check connected devices or emulators
flutter devices

# 4. Run in debug mode on connected device
flutter run

# 5. Build production bundle (Android App Bundle / APK)
flutter build appbundle
# or for iOS
flutter build ipa
```

---

## 🛠️ How to Edit & Customize

1. **Services & Pricing**: Edit items, categories, and prices in `lib/services/` or `lib/screens/prices_screen.dart`.
2. **Branding & Colors**: Update theme tokens, hex colors, and typography inside `lib/config/`.
3. **Booking Workflow**: Modify steps, address picker, slot selection, and checkout in `lib/screens/booking/`.
4. **State Management**: Modify cart actions, discounts, user profiles, or active order streams in `lib/providers/`.
