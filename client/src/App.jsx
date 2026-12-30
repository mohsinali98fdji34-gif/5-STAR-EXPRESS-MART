import React, { useState, Suspense } from 'react';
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

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CategoriesPage from './pages/CategoriesPage';
import CafeteriaPage from './pages/CafeteriaPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AccountPage from './pages/AccountPage';
import MobileAppPage from './pages/MobileAppPage';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            {showIntro && (
              <Suspense fallback={null}>
                <LoadingScene onComplete={() => setShowIntro(false)} />
              </Suspense>
            )}
            <BrowserRouter>
              <ScrollToTop />
              <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
                <Navbar />
                <main className="flex-1">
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
