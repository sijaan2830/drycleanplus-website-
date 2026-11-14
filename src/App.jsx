import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStats from './components/TrustStats';
import HowItWorks from './components/HowItWorks';
import HowItWorksPage from './components/HowItWorksPage';
import ServicesDirectoryPage from './components/ServicesDirectoryPage';
import PricingPage from './components/PricingPage';
import PrepaidPacksPage from './components/PrepaidPacksPage';
import AboutPage from './components/AboutPage';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import BrandLoader from './components/BrandLoader';
import ServicesSection from './components/ServicesSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import EcoCleaningSection from './components/EcoCleaningSection';
import PerfectForSection from './components/PerfectForSection';
import CoverageChecker from './components/CoverageChecker';
import CommercialSection from './components/CommercialSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import AboutBannerSection from './components/AboutBannerSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BookingModal from './components/BookingModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import B2BQuoteModal from './components/B2BQuoteModal';
import NotificationToast from './components/NotificationToast';
import NoticeBanner from './components/NoticeBanner';
import { ShoppingBag } from 'lucide-react';

function AppContent() {
  const { 
    totalItemCount, 
    grandTotal, 
    setIsCartOpen, 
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

  if (isLoggedIn || (isAuthChecking && hasSavedAuth)) {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <CartDrawer />
        <BookingModal />
        <OrderTrackerModal />
        <B2BQuoteModal />
        
        {currentPage === 'services-directory' ? (
          <ServicesDirectoryPage />
        ) : currentPage === 'pricing' ? (
          <PricingPage />
        ) : currentPage === 'prepaid-packs' ? (
          <PrepaidPacksPage />
        ) : currentPage === 'how-it-works' ? (
          <HowItWorksPage />
        ) : (
          <DashboardPage />
        )}
      </>
    );
  }

  // If on Dedicated Minimalist Login Page
  if (currentPage === 'login') {
    return (
      <>
        {isPageLoading && <BrandLoader message={loadingMessage} />}
        <NotificationToast />
        <BookingModal />
        <OrderTrackerModal />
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

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <BookingModal />
      <OrderTrackerModal />
      <B2BQuoteModal />

      {/* Header */}
      <Navbar />

      {/* Live Firestore Notice Board & Delay Banner */}
      <NoticeBanner />

      {/* Main Page Flow (Conditional Dedicated Page Switcher) */}
      <main style={{ flex: 1 }}>
        {currentPage === 'how-it-works' ? (
          <HowItWorksPage />
        ) : currentPage === 'services-directory' ? (
          <ServicesDirectoryPage />
        ) : currentPage === 'pricing' ? (
          <PricingPage />
        ) : currentPage === 'prepaid-packs' ? (
          <PrepaidPacksPage />
        ) : currentPage === 'about' ? (
          <AboutPage />
        ) : (
          <>
            <HeroSection />
            <TrustStats />
            <HowItWorks />
            <ServicesSection />
            <TestimonialsSection />
            <BeforeAfterSection />
            <EcoCleaningSection />
            <PerfectForSection />
            <CoverageChecker />
            <CommercialSection />
            <FaqSection />
            <AboutBannerSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Bottom Basket Icon Button */}
      {totalItemCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="floating-cart-icon-btn"
          aria-label={`View basket (${totalItemCount} items)`}
          title={`Basket: ${totalItemCount} items ($${grandTotal.toFixed(2)})`}
        >
          <ShoppingBag size={22} color="#ffffff" />
          <span className="cart-count-badge">
            {totalItemCount}
          </span>
        </button>
      )}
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
