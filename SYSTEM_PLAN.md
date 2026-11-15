# DryClean Plus — Real-time Operations System Plan

One connected system for **customers, drivers, the facility (intake) and admins**, all updating live.
Builds on what already exists: the React website (this repo), the Flutter customer app
(`dryclean_app_dart`), the Flutter admin panel (`admin_panel_dart`), and the two HTML prototypes
(`driver_app/index.html`, `facility_intake_app/index.html`).

---

## 0. Do this first — security (before any new feature)

| # | Problem found | Risk | Fix |
|---|---|---|---|
| 1 | `admin_panel_dart/lib/services/fcm_sender_service.dart` contains a **Firebase service-account private key** in plain code, and it is committed to git (`origin/main`). | Anyone holding that file (repo access, or the built admin web app) gets **full admin control** of the `dryclean-flutter-app` Firebase project: every order, customer and payment record. | **You:** Google Cloud Console → IAM & Admin → Service Accounts → `firebase-adminsdk-…` → Keys → **delete that key**. **Code:** remove the key from the file; send push notifications from Cloud Functions instead (section 9). Optionally scrub it from git history. |
| 2 | Clients write order `status` directly (admin panel, website). | Any logged-in user with a crafted request could change any order's status/price if rules allow. | All status/price changes go through Cloud Functions; Firestore rules make those fields read-only for clients (section 11). |
| 3 | Postcoder key | OK — read from `--dart-define`, not hardcoded. | Keep. Proxy it through a Cloud Function for the website so it never ships to browsers. |

---

## 1. The big picture

```mermaid
flowchart LR
  subgraph Customers
    W[Website<br/>React · this repo]
    CA[Customer app<br/>Flutter]
  end
  D[Driver app<br/>Flutter · iOS/Android]
  I[Intake web system<br/>React · station PCs/tablets]
  A[Admin panel<br/>Flutter web]

  subgraph Firebase
    FS[(Firestore<br/>business data)]
    RT[(Realtime DB<br/>live locations)]
    ST[(Storage<br/>photos · signatures)]
    CF{{Cloud Functions<br/>rules · pricing · notifications}}
    AU[Auth + roles]
  end
  G[Google Maps Platform<br/>Maps · Routes · Geocoding]
  P[Postcoder<br/>UK addresses]
  N[FCM push · Twilio SMS · Email]
  $[Stripe<br/>payments]

  W & CA <--> FS
  W & CA -- live driver --> RT
  D -- GPS --> RT
  D <--> FS
  I <--> FS
  A <--> FS
  A -- fleet map --> RT
  FS <--> CF
  RT --> CF
  CF --> N
  CF --> G
  CF --> P
  CF --> $
  D & I --> ST
```

**Why two databases:** live GPS updates every few seconds are cheap and fast in **Realtime Database**
(billed by data, not per write). Everything else — orders, jobs, prices, history — stays in **Firestore**.

---

## 2. One order, end to end

### 2.1 Unified order status (one list for every app)

Today four different status lists exist (website `orderStatus.js`, customer app `order_status.dart`,
admin `orders_screen_realtime.dart`, and the two prototype plans). They are replaced by this one:

| Status | Meaning | Set by | Customer sees (5 steps) |
|---|---|---|---|
| `pending` | Booked, waiting for checks | Website / app | **Placed** |
| `confirmed` | Slot accepted, zone found | Cloud Function | **Placed** |
| `pickup_assigned` | Driver allocated | Dispatcher / auto-dispatch | **Placed** · “Driver Ahmed will collect” |
| `pickup_en_route` | Driver heading to customer | Driver app | **Placed** · 🔴 live map + ETA |
| `pickup_arrived` | Driver within ~100 m / tapped Arrived | Driver app (geofence) | **Placed** · “Your driver is outside” |
| `collected` | Bags scanned + photo | Driver app | **Collected** |
| `at_facility` | Bags scanned in at the hub | Driver app / intake | **Collected** |
| `inspecting` | Being unpacked and checked | Intake | **Cleaning** |
| `awaiting_approval` | Extra items or damage found | Intake | **Cleaning** · ⚠️ “Approve new total” |
| `cleaning` | In production | Intake | **Cleaning** |
| `quality_check` | Final check, packing | Intake | **Cleaning** |
| `ready_for_delivery` | Packed, on the rail | Intake | **Cleaning** · “Ready — delivering Wed 18:00–21:00” |
| `delivery_assigned` | Driver allocated for return | Dispatcher | **On the way** (scheduled) |
| `out_for_delivery` | Driver heading to customer | Driver app | **On the way** · 🔴 live map + ETA |
| `delivery_arrived` | Driver outside | Driver app | **On the way** · “Your driver is outside” |
| `delivered` | Handed over + proof + payment | Driver app | **Delivered** |
| `pickup_failed` / `delivery_failed` | Nobody home, no access | Driver app | Reschedule prompt |
| `cancelled` | Cancelled before collection | Customer / admin | Cancelled |

Old values migrate once: `processing`/`in_progress` → `cleaning`, `ready` → `ready_for_delivery`,
`in_transit` → `out_for_delivery`, `completed` → `delivered`.

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> confirmed
  confirmed --> pickup_assigned
  pickup_assigned --> pickup_en_route
  pickup_en_route --> pickup_arrived
  pickup_arrived --> collected
  pickup_arrived --> pickup_failed
  collected --> at_facility
  at_facility --> inspecting
  inspecting --> awaiting_approval
  awaiting_approval --> cleaning
  inspecting --> cleaning
  cleaning --> quality_check
  quality_check --> ready_for_delivery
  ready_for_delivery --> delivery_assigned
  delivery_assigned --> out_for_delivery
  out_for_delivery --> delivery_arrived
  delivery_arrived --> delivered
  delivery_arrived --> delivery_failed
  pickup_failed --> confirmed: rescheduled
  delivery_failed --> ready_for_delivery: rescheduled
  pending --> cancelled
  confirmed --> cancelled
  delivered --> [*]
```

### 2.2 Orders vs driver jobs

One order needs **two driver trips**, so drivers work from **jobs**, not orders:

- **Pickup job** — created when the order is confirmed.
- **Delivery job** — created when the order reaches `ready_for_delivery`.

Each job has its own driver, route position, ETA, proof and status. This fixes the driver prototype's
`type: PICKUP | DELIVERY` field on the order, which can't represent both trips.

---

## 3. Data model

### Firestore

| Collection | Key fields | Notes |
|---|---|---|
| `orders/{orderId}` | `status`, `customerUid`, `bookingData` (existing), `zoneId`, `pickupJobId`, `deliveryJobId`, `pricing {estimated, final, adjustments}`, `approval {status, amount, requestedAt}`, `payment {method, status, stripeId}` | Keeps the website/app booking payload already written by `createWebsiteOrder`. |
| `orders/{id}/history/{eventId}` | `status`, `at`, `byUid`, `byRole`, `note`, `location` | Full audit trail, shown as the customer timeline. |
| `orders/{id}/intake/main` | `actualItems[]`, `extras[]`, `damages[] {garment, fault, photoUrl}`, `inspectorId`, `station` | From the intake plan, unchanged in shape. |
| `jobs/{jobId}` | `orderId`, `type` (`pickup`/`delivery`), `driverId`, `routeId`, `sequence`, `window {date, from, to}`, `address`, `geo {lat, lng}`, `accessNotes`, `handoff`, `status`, `etaMinutes`, `pod {photoUrl, signatureUrl, at, geo}`, `bagTags[]` | What the driver app streams. |
| `routes/{routeId}` | `date`, `driverId`, `hubId`, `jobIds[]` (ordered), `polyline`, `optimizedAt` | One per driver per shift. |
| `drivers/{driverUid}` | `name`, `photoUrl`, `phone`, `vehicle {make, reg, colour}`, `zones[]`, `isOnline`, `shift {startedAt}`, `stats` | From the driver plan. |
| `bags/{tagId}` | `orderId`, `status`, `lastScan {at, by, place}` | Printed QR bag tags (`BAG-…`). |
| `hubs/{hubId}`, `stations/{id}` | name, address, geo, opening hours | Facility + intake stations. |
| `zones/{zoneId}` | `postcodeDistricts[]` or polygon, `dailyCapacity`, `active` | **Admin-managed coverage** — replaces every hardcoded London list. |
| `slots` (existing) | add `zoneId`, `capacity`, `booked` | Capacity per zone per slot. |
| `staff/{uid}` | `role` (`admin`, `dispatcher`, `driver`, `inspector`), `hubId` | Mirrors Auth custom claims. |
| `notifications_outbox/{id}` | `to`, `channel`, `template`, `data`, `status` | Written by functions, sent by one sender function. |
| Existing | `users`, `addresses`, `services`, `prepaid_packs`, `offers`, `notices`, `settings`, `counters`, `analytics` | Unchanged. |

### Realtime Database (live only, deleted when done)

```
/live/drivers/{driverUid}   { lat, lng, heading, speed, acc, ts, jobId, online }   → admin fleet map
/live/orders/{orderId}      { customerUid, driverUid, phase, lat, lng, heading, ts,
                              etaMinutes, stopsBefore, driverFirstName, driverPhotoUrl, vehicle }
```

`/live/orders/{orderId}` exists **only** while that order's job is `*_en_route` or `*_arrived`, then it is
removed — the customer never sees the driver outside their own visit.

---

## 4. Real-time maps & live location

### 4.1 Driver app → server
- On **Go online**: start a foreground location service (Android notification “DryClean Plus — on shift”;
  iOS “Always” location with background mode).
- Update cadence (battery-friendly):
  - en route to a customer: every **5 s or 20 m**;
  - online, no active trip: every **60 s**;
  - offline / on break: **none**.
- Writes `/live/drivers/{uid}` and, during an active trip, `/live/orders/{orderId}`.
- **Auto-arrive**: inside ~100 m of the stop for 20 s → `pickup_arrived`/`delivery_arrived`
  (driver can also tap). Customer gets “Your driver is outside”.

### 4.2 ETA
- A Cloud Function runs for each active trip about every **60 s** and calls Google **Routes API**
  (traffic-aware) → writes `etaMinutes` and the route `polyline`.
- `stopsBefore` = number of unfinished jobs ahead of this one in the driver's route.
- Fallback with no Google key: straight-line distance ÷ average London van speed.

### 4.3 What the customer sees (website + app)
Track screen while the driver is coming:
- **Map**: van marker gliding smoothly between updates (interpolated), home pin, route line.
- **Driver card**: first name, photo, vehicle colour + make, plate last 3 characters, rating.
- **ETA chip**: “Arriving in 12 min · 2 stops before you”, live.
- **Actions**: Call driver (masked number via Twilio later), Message, Add gate code / instructions.
- **Timeline** under the map from `orders/{id}/history`.
- Outside an active trip the map is hidden; the timeline and next slot show instead.

### 4.4 Maps used where
| App | Map | Notes |
|---|---|---|
| Website | Google Maps JS (already supported via `VITE_GOOGLE_MAPS_API_KEY`), OpenStreetMap fallback | Key restricted to your domains. |
| Customer app | `google_maps_flutter` | |
| Driver app | `google_maps_flutter` overview + **Navigate** button that opens Google Maps / Waze | Turn-by-turn from Google/Waze is better and cheaper than building our own. |
| Admin | Google Maps (Flutter web) **fleet map** | All drivers, coloured by status; job pins; click to reassign. |
| Intake | none | |

### 4.5 Addresses
- Customer app already uses **Postcoder** (real UK PAF addresses from a postcode / GPS).
- Website: same Postcoder lookups through a Cloud Function proxy → customer types a postcode and
  **picks their exact address from a list** (house number included), or uses the live map.

```mermaid
sequenceDiagram
  participant C as Customer (web/app)
  participant F as Cloud Functions
  participant D as Driver app
  participant R as Realtime DB
  participant G as Google Routes
  C->>F: Book order (slot, address, items)
  F->>F: validate zone + slot capacity
  F-->>C: confirmed (push/email)
  F->>D: pickup job assigned (push)
  D->>F: Start trip → pickup_en_route
  F-->>C: "Ahmed is on the way" (push)
  loop every 5 s
    D->>R: lat, lng, heading
    R-->>C: live position on map
  end
  loop every 60 s
    F->>G: route + traffic
    G-->>F: ETA
    F->>R: etaMinutes, stopsBefore
  end
  D->>F: inside 100 m → pickup_arrived
  F-->>C: "Your driver is outside"
  D->>F: scan bags + photo → collected
  F->>R: remove /live/orders/{id}
  F-->>C: "Collected — 2 bags" (push)
```

---

## 5. Customer experience (website + Flutter app)

- **Booking** (done on the website): postcode → address → contact → services → slots → review.
- **Notifications** (push, plus SMS for the time-critical ones — see section 10).
- **Track order**: live map during trips (4.3); 5-step progress; timeline.
- **Approve changes**: when intake finds extra items or damage → screen with photos, item list,
  old vs new total → **Approve** / **Return unprocessed** / **Call me**. Default if no answer in 2 hours:
  clean the originally booked items, hold the extras (rule configurable in admin).
- **After delivery**: receipt email, rate the driver + service (1–5), reorder in one tap.
- **Reschedule / cancel** until the driver is en route.

---

## 6. Driver app (Flutter, iOS + Android)

Built from the prototype in `driver_app/index.html` (screens: splash, login, home, job details,
navigation, scan, bag count, signature/photo, done, profile) — restyled to the DryClean Plus brand.

| Screen | What it does |
|---|---|
| Login | Phone number + OTP (or email + password issued by admin). Role `driver` required. |
| Home / manifest | Online toggle, today's stats, **Up next** card, remaining jobs in route order, completed list. Live updates when dispatch changes the route. |
| Job details | Customer first name, address, slot, access notes, handoff choice, bag count, call/message, **Start trip**. |
| Trip | Map with route + ETA; **Navigate** (Google Maps/Waze); auto-arrive; **I'm here**. |
| Collect | Scan each QR bag tag (binds tag → order), bag count, doorstep photo, optional signature → **Collected**. Failed visit flow with reason + photo. |
| Deliver | Scan bags out, photo/signature, **take payment** (Tap to Pay / cash) → **Delivered**. |
| Hub drop-off | Scan all bags at the facility → `at_facility` for each order. |
| Earnings | Per day/week: jobs, tips, payout. |
| Profile | Vehicle, documents, support, log out. |

Must-haves: **offline queue** (actions saved locally and synced when signal returns), background GPS,
big tap targets, haptic feedback on scans, dark mode for evening shifts.

---

## 7. Intake web system (React, runs on station PCs/tablets)

Recommended: **React web app in this repo** (e.g. `intake/` route or `intake.` subdomain). It shares
the Firebase client, brand styles and service prices with the website, and runs on any PC or
tablet without app-store installs. Built from `facility_intake_app/index.html`.

| View | What it does |
|---|---|
| Station login | Inspector badge + PIN; role `inspector`, hub + station. |
| Arrivals queue | Bags arrived today, newest first; overdue highlighted. |
| Scan | USB/Bluetooth barcode gun (keyboard mode) **or** camera; opens the order in < 1 s. |
| Inspect | Booked items vs actual, **+/−** counters; **Add extra item** from the live `services` price list; **Log damage** with photo (watermarked with order ID, time, inspector); notes. Totals recalculated **server-side**. |
| Send for approval | If anything changed → `awaiting_approval` + customer push/SMS with photos. Live badge when the customer answers. |
| Production board | Kanban: Inspecting → Cleaning → Quality check → Ready for delivery. Drag or scan to move; every move updates the customer instantly. |
| Labels | Print order/garment tickets (browser print, or Zebra label printer later). |
| Ready rail | Orders ready by delivery slot, for loading vans. |

Station design: light, high-contrast, **56 px+ touch targets**, keyboard-first, big status colours,
works on a 10" tablet and a 24" monitor.

---

## 8. Admin panel (extend the existing Flutter web app)

Keep: Dashboard, Orders, Customers, Services, Time slots, Prepaid packs, Offers, Notices,
Analytics, Settings. **Add:**

| New screen | Purpose |
|---|---|
| **Live operations** | Today at a glance: pickups/deliveries done vs due, late jobs, approvals waiting, drivers online. |
| **Dispatch board** | Unassigned jobs by zone + slot; drag onto a driver; **Auto-assign** (zone + capacity + nearest driver); **Optimise route** (Google Route Optimization, or VROOM self-hosted). |
| **Fleet map** | All drivers live, colour by status; job pins; click → details, call, reassign. |
| **Drivers** | Create driver accounts, vehicles, documents, zones, shifts, performance, payouts. |
| **Facility** | Hubs/stations, inspectors, production board (read-only view of intake), turnaround times. |
| **Approvals & disputes** | Pending approvals, damage photos, refunds, notes. |
| **Zones & capacity** | Coverage map (postcode districts), daily/slot capacity, open/close areas — the website and apps read this instead of hardcoded lists. |
| **Payments** | Payments, refunds, cash reconciliation per driver. |
| **Staff & roles** | Admin, dispatcher, driver, inspector accounts (sets Auth custom claims). |
| **Notification templates** | Edit push/SMS/email wording per event. |
| **Audit log** | Who changed what and when. |

Design: forest-green sidebar, white workspace, dense tables with filters, map views full-bleed.

---

## 9. Backend logic (Cloud Functions, Firebase Blaze plan)

| Function | Trigger | Does |
|---|---|---|
| `onOrderCreated` | Firestore create `orders` | Validate address zone + slot capacity → `confirmed` (or reject), create pickup job, notify. |
| `assignJob` | Callable (dispatcher) | Set driver, update route, notify driver. |
| `autoDispatch` | Every 5 min | Suggest/assign unassigned jobs. |
| `updateJobStatus` | Callable (driver) | Check the transition is allowed, write history, update order status, manage `/live/orders`, notify. |
| `computeEtas` | Every 60 s | Routes API for active trips → ETA + polyline. |
| `submitInspection` | Callable (inspector) | Re-price from `services`, store intake, create approval if needed. |
| `respondToApproval` | Callable (customer) | Approve/decline → next status. |
| `approvalTimeouts` | Every 10 min | Apply the default rule after the deadline. |
| `onReadyForDelivery` | Status change | Create delivery job for the customer's chosen slot. |
| `sendNotifications` | `notifications_outbox` create | FCM push, Twilio SMS, email — **replaces the key in the admin app**. |
| `setStaffRole` | Callable (admin) | Custom claims for staff. |
| `addressLookup` | Callable | Postcoder proxy (key stays server-side). |
| `nightlyStats` | Daily | Aggregates for analytics. |

---

## 10. Notifications

| Event | Customer | Driver | Admin |
|---|---|---|---|
| Order confirmed | Push + email | — | — |
| Driver assigned | Push | Push “New job” | — |
| Driver en route | Push + **SMS** (“Track live”) | — | — |
| Driver arrived | Push + **SMS** | — | — |
| Collected | Push | — | — |
| Approval needed | Push + **SMS** + email | — | Dashboard badge |
| Ready for delivery | Push | — | — |
| Out for delivery / arrived | Push + **SMS** | — | — |
| Delivered | Push + receipt email | Earnings updated | — |
| Failed visit | Push + SMS (reschedule link) | — | Alert |
| Job late > 15 min | Push (“running late”) | Push | Alert |

---

## 11. Accounts, roles & security rules

- **Customers**: existing Firebase Auth (email, Google, Apple).
- **Staff**: created by admins only; role in Auth **custom claims** (`admin`, `dispatcher`, `driver`, `inspector`).
- **Firestore rules** (summary):
  - customers: read/write own profile + addresses; create orders; read own orders/history;
    **cannot** change `status`, `pricing`, `driverId`.
  - drivers: read jobs assigned to them; all changes via `updateJobStatus`.
  - inspectors: read/write intake for their hub via functions.
  - admin/dispatcher: full read; writes via functions for status/pricing.
- **Realtime DB rules**: driver writes only `/live/drivers/{ownUid}` and `/live/orders/{id}` where
  `driverUid == auth.uid`; customer reads `/live/orders/{id}` only where `customerUid == auth.uid`.
- Photos in Storage readable only by that order's customer and staff.

---

## 12. Design system (all five apps)

| Token | Value | Use |
|---|---|---|
| Forest | `#073B1B` | Headers, primary dark actions |
| Emerald | `#059669` | Done states, progress |
| Mint | `#ECFDF5` | Selected backgrounds, soft cards |
| Gold | `#FDE047` | Main call-to-action (“Schedule pickup”, “Start trip”) |
| Brand blue | `#1C61E4` | Links, information |
| Ink | `#0F172A` | Text |
| Fonts | Outfit (headings) · Plus Jakarta Sans (body) | |

The driver and intake prototypes currently use navy/blue — they will be restyled to these tokens so
every app feels like one brand. Status colours are shared: amber = waiting, blue = in progress,
emerald = done, red = problem.

---

## 13. Services & costs (estimates — check current pricing before committing)

| Service | Used for | Cost note |
|---|---|---|
| Firebase **Blaze** | Functions, Firestore, RTDB, Storage, FCM | Pay-as-you-go; small at pilot scale. FCM is free. Required for Cloud Functions. |
| Google Maps Platform | Maps, Routes (ETA), Geocoding, Route Optimization | Monthly free usage, then per 1,000 requests. Restrict keys by app/domain; cap quotas. |
| Postcoder | UK addresses | Already in use; per-lookup credits. |
| Twilio | SMS (+ masked calls later) | A few pence per UK SMS; only for time-critical messages. |
| Stripe | Card payments, Tap to Pay for drivers, refunds | Per-transaction fee. |

---

## 14. Roadmap

| Phase | Weeks | Deliverables | Done when |
|---|---|---|---|
| **0. Foundations** | 1 | Rotate leaked key; Cloud Functions project; unified statuses + migration; `jobs`, `zones`, `staff`; security rules; notification sender | Admin can still notify customers with no key in client code; all apps show the new statuses. |
| **1. Live pickup & delivery** | 2–4 | Driver app MVP (login, manifest, trip, auto-arrive, scan, photo, offline); dispatch board + fleet map; customer live tracking (web + app); ETA | A test order is picked up and delivered with the customer watching the van live. |
| **2. Facility** | 5–7 | Intake web (scan, inspect, extras, damage photos, approvals, board, labels); QR bag tags; hub drop-off scan | A bag scanned at intake shows the customer “Approve new total” within seconds. |
| **3. Money & optimisation** | 8–10 | Payments on delivery or card-on-file; route optimisation; late alerts; earnings; SMS; reports | Driver payouts and cash reconcile automatically. |
| **4. Pilot & launch** | 11–12 | 1–2 drivers in one zone, real customers; fixes; app store release | Two weeks of pilot without manual workarounds. |

Testing throughout: Firebase **Emulator Suite**, a GPS **route simulator** that replays a drive through
London for the driver app, and an end-to-end script that walks one order through every status.

---

## 15. Decisions needed from you

1. **Rotate the service-account key now** (section 0) — only you can do this in Google Cloud.
2. **Google Maps billing account + API key** (Maps JS, Routes, Geocoding), or stay on the free map for now.
3. **Payment model**: keep *pay on delivery* (driver takes card/cash), or *save card at booking and charge
   after cleaning* (recommended — no cash, final price after intake).
4. **Intake system as React web** (recommended) or Flutter.
5. **SMS via Twilio** for time-critical updates: yes / no.
6. **Hardware**: barcode scanners, label printer, station tablets, printed QR bag tags.
7. **Default approval rule** when a customer doesn't answer (suggested: 2 hours, clean booked items only).
