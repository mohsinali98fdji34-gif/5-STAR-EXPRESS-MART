import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomNav from './components/layout/MobileBottomNav';
import CartDrawer from './components/layout/CartDrawer';
import ScrollToTop from './components/layout/ScrollToTop';
import LoadingScene from './components/3d/LoadingScene';

// Lazy-load pages so initial Vercel load is blazing fast
const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'));
const CafeteriaPage = lazy(() => import('./pages/CafeteriaPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const MobileAppPage = lazy(() => import('./pages/MobileAppPage'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-9 h-9 rounded-full border-4 border-emerald-200 border-t-[#16A34A] animate-spin" />
    </div>
  );
}

export default function App() {
  // Play the 3D intro video once per session so repeat visits/refreshes are instant
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('5sm_intro_seen');
    } catch {
      return false;
    }
  });

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            {showIntro && <LoadingScene onComplete={() => setShowIntro(false)} />}
            <BrowserRouter>
              <ScrollToTop />
              <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
                <Navbar />
                <main className="flex-1">
                  <Suspense fallback={<PageFallback />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/products" element={<ProductsPage />} />
                      <Route path="/product/:slug" element={<ProductDetailsPage />} />
                      <Route path="/categories" element={<CategoriesPage />} />
                      <Route path="/cafeteria" element={<CafeteriaPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/account" element={<AccountPage />} />
                      <Route path="/mobile" element={<MobileAppPage />} />
                      <Route path="*" element={<HomePage />} />
                    </Routes>
                  </Suspense>
                </main>
                <Footer />
                <MobileBottomNav />
                <CartDrawer />
              </div>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
