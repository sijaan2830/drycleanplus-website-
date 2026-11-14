# DrycleanPlus UK - Official Web Application

DrycleanPlus is a modern, high-converting on-demand dry cleaning and laundry web application designed with the exact branding, colors, and experience of the official DrycleanPlus mobile app (Laundryheap benchmark layout).

---

## 🚀 Quick Start for Developers

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### 1. Installation
Extract the zip file to your preferred folder and install dependencies:
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or the port Vite prints in your console).

### 3. Production Build
```bash
npm run build
```
The optimized production bundle will be generated in the `/dist` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🎨 Theme & Brand Design System

Matches the official DrycleanPlus mobile app design system:

- **Primary Brand Blue:** `#1C61E4` (Royal Blue)
- **Primary Blue Light:** `#3282F8`
- **Primary Blue Dark:** `#1245B5`
- **Deep Navy / Ink:** `#0B1F5B` / `#071B49`
- **Brand Signature Accent:** Signature Forest Green (`#042407`) & Vibrant Red (`#E5262D`)
- **Fonts:**
  - Headings & UI: `Plus Jakarta Sans`, `Outfit`, `Inter`
  - Cursive Signature: `Satisfy`

---

## 📁 Project Structure

```
dryclean website/
├── public/                     # Static assets, SVG favicons, brand images
│   ├── favicon.svg             # Official DC+ badge icon
│   ├── images/                 # Hero graphics, shopfront, vans, app assets
│   └── hero.png
├── src/
│   ├── components/             # Reusable UI & section components
│   │   ├── Navbar.jsx          # Header with navigation, basket count, CTA
│   │   ├── HeroSection.jsx     # Hero banner with postcode lookup & quick booking
│   │   ├── ServicesSection.jsx # Services carousel / grid
│   │   ├── HowItWorks.jsx      # 4-step doorstep collection & delivery flow
│   │   ├── PricingPage.jsx     # Complete transparent pricing catalog
│   │   ├── PriceCalculator.jsx # Live itemized price estimator
│   │   ├── FaqSection.jsx      # Laundryheap 2-column FAQ + Mobile App QR card
│   │   ├── CartDrawer.jsx      # Slide-out interactive basket & order drawer
│   │   ├── BookingModal.jsx    # Collection & Delivery date/slot selector
│   │   ├── OrderTrackerModal.jsx # Live step-by-step order tracker
│   │   ├── DashboardPage.jsx   # Logged-in customer portal
│   │   ├── BrandLoader.jsx     # Signature animated brand loader
│   │   ├── DrycleanPlusLogo.jsx# Vector brand logo component
│   │   └── Footer.jsx          # UK coverage, contact details & opening hours
│   ├── context/
│   │   └── CartContext.jsx     # Global cart, auth, and booking state
│   ├── data/
│   │   └── servicesData.js     # Live pricing, item lists, and descriptions
│   ├── App.jsx                 # Main application controller
│   ├── index.css               # Global styles & design system CSS
│   └── main.jsx                # React DOM entry point
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── netlify.toml                # Netlify SPA redirect rules
├── vercel.json                 # Vercel SPA rewrite rules
└── README.md                   # Developer documentation
```

---

## 🌐 1-Click Deployment

- **Netlify:** Connect your repository or drag & drop the `/dist` folder. `netlify.toml` handles routing automatically.
- **Vercel:** Run `vercel` or link via GitHub. `vercel.json` ensures all routes resolve to `index.html`.
