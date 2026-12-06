import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import SiteHeader from './components/home/SiteHeader';
import HomePage from './components/home/HomePage';
import HowItWorksPage from './components/HowItWorksPage';
import AboutPage from './components/AboutPage';
import LoginPage from './components/LoginPage';
import BrandLoader from './components/BrandLoader';
import Footer from './components/Footer';
import B2BQuoteModal from './components/B2BQuoteModal';
import NotificationToast from './components/NotificationToast';
import NoticeBanner from './components/NoticeBanner';
import PortalShell from './components/portal/PortalShell';
import DashboardHome from './components/portal/DashboardHome';
import MyOrdersPage from './components/portal/MyOrdersPage';
import TrackOrderPage from './components/portal/TrackOrderPage';
import NewOrderPage from './components/portal/NewOrderPage';
import PricesPage from './components/portal/PricesPage';
import { PromotionsPage, VipPage, HelpPage, SupportPage, PrepaidPage } from './components/portal/InfoPages';
import QrAppExperience from './components/QrAppExperience';

// One page per menu item inside the customer portal
function PortalPage({ page }) {
  switch (page) {
    case 'my-orders': return <MyOrdersPage />;
    case 'repeat-orders': return <MyOrdersPage mode="repeat" />;
    case 'track-order': return <TrackOrderPage />;
    case 'new-order': return <NewOrderPage />;
    case 'pricing': case 'services-directory': return <PricesPage />;
    case 'prepaid-packs': return <PrepaidPage />;
    case 'how-it-works': return <HowItWorksPage />;
    case 'promotions': return <PromotionsPage />;
    case 'vip': return <VipPage />;
    case 'help': return <HelpPage />;
    case 'support': return <SupportPage />;
    default: return <DashboardHome />;
  }
}

function AppContent() {
  const { 
    currentPage, 
    isPageLoading, 
    loadingMessage,
    isLoggedIn,
    isAuthChecking 
  } = useCart();

  // PREVENT 1-SECOND FLASH OF LANDING PAGE ON REFRESH:
  // If user is logged in OR has an active saved session while Firebase verifies auth,
  // immediately show the customer portal/dashboard, NEVER the public landing page!
  const hasSavedAuth = typeof window !== 'undefined' && localStorage.getItem('dryclean_auth_active') === 'true';

  // Full-screen booking flow (Address → Contact → Services → Time slots → Review), same for guests and members
  if (currentPage === 'new-order') {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <NewOrderPage />
      </>
    );
  }

  // Dedicated mobile-first QR scan experience (/app, /qr, /go) on drycleanplus.co.uk
  if (currentPage === 'qr-app') {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <B2BQuoteModal />
        <QrAppExperience />
      </>
    );
  }

  if (isLoggedIn || (isAuthChecking && hasSavedAuth)) {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <B2BQuoteModal />
        <PortalShell><PortalPage page={currentPage} /></PortalShell>
      </>
    );
  }

  // If on Dedicated Minimalist Login Page
  if (currentPage === 'login') {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <LoginPage />
      </>
    );
  }

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Animated Brand Organic Shape Loader */}
      {isPageLoading && <BrandLoader message={loadingMessage} />}

      {/* Toast Notification */}
      <NotificationToast />

      {/* Global Modals */}
      <B2BQuoteModal />

      {/* Header */}
      <SiteHeader />

      {/* Live Firestore Notice Board & Delay Banner */}
      <NoticeBanner />

      {/* Main Page Flow (Conditional Dedicated Page Switcher) */}
      <main style={{ flex: 1 }}>
        {currentPage === 'track-order' ? (
          <TrackOrderPage />
        ) : currentPage === 'new-order' ? (
          <NewOrderPage />
        ) : currentPage === 'how-it-works' ? (
          <HowItWorksPage />
        ) : currentPage === 'services-directory' || currentPage === 'pricing' ? (
          <PricesPage />
        ) : currentPage === 'prepaid-packs' ? (
          <PrepaidPage />
        ) : currentPage === 'vip' ? (
          <VipPage />
        ) : currentPage === 'promotions' ? (
          <PromotionsPage />
        ) : currentPage === 'help' || currentPage === 'support' ? (
          <SupportPage />
        ) : currentPage === 'about' ? (
          <AboutPage />
        ) : (
          <HomePage />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
