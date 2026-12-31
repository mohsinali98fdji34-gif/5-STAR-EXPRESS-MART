import React, { useState, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Sparkles,
  Coffee,
  Star,
  Clock,
  Tag,
  Smile,
  MapPin,
  Flame,
} from 'lucide-react';
import HeroScene3D from '../components/3d/HeroScene3D';
import CategoryCard3D from '../components/ui/CategoryCard3D';
import ProductCard from '../components/ui/ProductCard';
import TiltCard3D from '../components/ui/TiltCard3D';
import { categories } from '../data/categories';
import { products } from '../data/products';
import MobileAppPage from './MobileAppPage';

const featuredTabs = [
  { id: 'all', label: 'All Favorites' },
  { id: 'groceries', label: 'Groceries' },
  { id: 'snacks-beverages', label: 'Snacks' },
  { id: 'bakery', label: 'Bakery' },
  { id: 'personal-care', label: 'Personal Care' },
  { id: 'household', label: 'Household' },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('all');

  const featuredProducts =
    activeTab === 'all'
      ? products.filter((p) => p.category !== 'cafeteria').slice(0, 8)
      : products.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <>
      {/* On mobile phones, show ONLY the clean 4D mobile front screen */}
      <div className="md:hidden">
        <MobileAppPage />
      </div>

      {/* Desktop View */}
      <div className="hidden md:block bg-store-glow overflow-hidden">
      {/* ============================================= */}
      {/* 1. CINEMATIC 3D HERO SECTION                  */}
      {/* ============================================= */}
      <section className="relative min-h-[600px] lg:min-h-[650px] flex items-center bg-[#064E3B] overflow-hidden">
        {/* Real Storefront Photograph with cinematic reveal */}
        <motion.div
          initial={{ scale: 1.09, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/storefront-photo.jpg"
            alt="5 Stars Express Mart and Cafeteria real storefront in Johar Town, Lahore"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center lg:object-right"
          />
        </motion.div>

        {/* Emerald Cinematic Gradient Overlay (preserves real shop sign on right) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(4,47,34,0.97) 0%, rgba(6,78,59,0.92) 34%, rgba(0,104,55,0.62) 56%, rgba(4,42,31,0.18) 80%, rgba(4,42,31,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,47,34,0.9) 0%, rgba(6,78,59,0.78) 55%, rgba(4,42,31,0.92) 100%)',
          }}
        />

        {/* Animated Emerald Light Sweeps */}
        <div className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-emerald-400/20 blur-[130px] animate-pulse-glow" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#FACC15]/18 blur-[120px] animate-pulse-glow" />

        {/* Live 3D Floating Objects (Three.js / R3F) */}
        <Suspense fallback={null}>
          <HeroScene3D className="hidden md:block absolute inset-0 z-10 opacity-90" />
        </Suspense>

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-white">
              {/* Top Pill */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-emerald-50 shadow-sm"
              >
                <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                <span>Welcome to Johar Town&apos;s Flagship Mart</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight drop-shadow-sm"
              >
                5 Stars
                <span className="block text-[#FACC15] mt-1">Express Mart</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.55 }}
                className="mt-4 text-base sm:text-xl font-medium text-emerald-50/95 max-w-xl leading-relaxed"
              >
                Your One Stop Shop for Fresh Groceries, Bakery, Household Essentials &amp; Gourmet Cafeteria Dining!
              </motion.p>

              {/* 3 Store Promises matching banner */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.5 }}
                className="mt-7 grid grid-cols-3 gap-3 sm:gap-5 max-w-lg"
              >
                {[
                  { icon: ShoppingCart, label: 'Easy Shopping' },
                  { icon: ShieldCheck, label: 'Safe & Secure Payments' },
                  { icon: Truck, label: 'Fast Delivery' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#FACC15]" />
                    <span className="text-[11px] sm:text-xs font-bold leading-snug text-white">
                      {label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* 3D CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/products"
                  className="btn-3d-yellow h-14 px-8 rounded-full font-display font-black text-base inline-flex items-center gap-2.5"
                >
                  Shop Now
                  <span className="w-7 h-7 rounded-full bg-[#052E16] text-[#FACC15] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <Link
                  to="/cafeteria"
                  className="h-14 px-7 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-md border border-white/30 text-white font-display font-bold text-base inline-flex items-center gap-2 transition-all active:scale-95"
                >
                  <Coffee className="w-5 h-5 text-[#FACC15]" />
                  Explore Cafeteria
                </Link>
              </motion.div>
            </div>

            {/* Right Floating Glass Store Info Card (Desktop) */}
            <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end pb-2">
              <motion.div
                initial={{ opacity: 0, y: 24, rotateY: -8 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ delay: 0.45, duration: 0.7 }}
                className="p-4 rounded-3xl bg-white/90 backdrop-blur-xl text-[#052E16] shadow-3d border border-white max-w-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#064E3B] text-[#FACC15] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                      Real Store • Open Now
                    </p>
                    <p className="font-display font-extrabold text-sm leading-tight">
                      Johar Town, Lahore
                    </p>
                    <p className="text-xs text-emerald-900/70 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> 8:00 AM – 11:00 PM Daily
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* 2. SHOP BY CATEGORY (3D CARDS)                */}
      {/* ============================================= */}
      <section className="max-w-7xl mx-auto px-4 pt-14 sm:pt-18">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-3 w-full max-w-md justify-center">
            <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#16A34A]" />
            <span className="inline-flex items-center gap-2 font-display font-black text-xl sm:text-3xl text-[#052E16] whitespace-nowrap">
              <Star className="w-5 h-5 fill-[#006837] text-[#006837]" />
              Shop by Category
              <Star className="w-5 h-5 fill-[#006837] text-[#006837]" />
            </span>
            <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#16A34A]" />
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-emerald-900/70 max-w-xl">
            Hover or tap any 3D card to explore curated essentials across groceries, snacks, home care, bakery, and our live cafeteria.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <CategoryCard3D key={cat.id} category={cat} index={idx} />
          ))}
        </div>
      </section>

      {/* ============================================= */}
      {/* 3. DELICIOUS CAFETERIA 3D SPOTLIGHT           */}
      {/* ============================================= */}
      <section className="max-w-7xl mx-auto px-4 pt-16 sm:pt-20">
        <TiltCard3D
          maxTilt={4}
          className="relative rounded-[2rem] overflow-hidden bg-gradient-to-r from-[#042A1F] via-[#064E3B] to-[#16A34A] text-white shadow-3d border border-emerald-400/20"
        >
          <div className="pointer-events-none absolute -top-24 -left-16 w-80 h-80 rounded-full bg-[#22C55E]/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 right-16 w-96 h-96 rounded-full bg-[#FACC15]/25 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-7 sm:p-10 lg:p-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#052E16] text-xs font-black uppercase tracking-wider shadow-gold-glow">
                <Flame className="w-3.5 h-3.5" /> In-Store Live Kitchen
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl leading-[1.08]">
                Delicious Food at Our{' '}
                <span className="text-[#FACC15]">Cafeteria</span>
              </h2>
              <p className="text-sm sm:text-base text-emerald-50/90 max-w-xl leading-relaxed">
                Juicy double smash burgers, crispy golden fries, spicy tikka paratha wraps, and freshly brewed iced caramel lattes — prepared hot to order and ready for pickup or fast home delivery.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/cafeteria"
                  className="btn-3d-yellow h-12 px-7 rounded-full font-display font-black text-sm inline-flex items-center gap-2"
                >
                  Enjoy Great Taste! <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-semibold text-emerald-100/85 inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#FACC15]" />
                  Served hot 8 AM – 11 PM
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-white p-2.5 shadow-3d rotate-1 hover:rotate-0 transition-transform duration-500"
              >
                <img
                  src="/images/cat-cafeteria.png"
                  alt="Gourmet burger, fries and iced drink from 5 Stars Cafeteria"
                  className="w-full h-56 sm:h-64 object-cover rounded-2xl"
                />
                <div className="absolute bottom-5 left-5 right-5 px-4 py-2.5 rounded-2xl bg-[#052E16]/90 backdrop-blur-md text-white flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                      Combo Deal
                    </p>
                    <p className="font-display font-bold text-sm">Double Smash Combo</p>
                  </div>
                  <span className="font-display font-black text-[#FACC15] text-base">
                    Rs. 890
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </TiltCard3D>
      </section>

      {/* ============================================= */}
      {/* 4. FEATURED PRODUCTS WITH FILTER TABS         */}
      {/* ============================================= */}
      <section className="max-w-7xl mx-auto px-4 pt-16 sm:pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#16A34A]">
              <Sparkles className="w-3.5 h-3.5" /> Curated Freshness
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#052E16] mt-1">
              Trending &amp; Best Sellers
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#006837] hover:text-[#16A34A] transition-colors"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          {featuredTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-[#064E3B] text-white shadow-emerald-glow'
                  : 'bg-white text-[#052E16] border border-emerald-900/10 hover:border-[#16A34A] hover:text-[#006837]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* ============================================= */}
      {/* 5. VALUE PROMISE BAR (MATCHING STOREFRONT)    */}
      {/* ============================================= */}
      <section className="max-w-7xl mx-auto px-4 pt-16 sm:pt-20">
        <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 w-full">
            {[
              { icon: Sparkles, title: 'Best Quality Products', desc: '100% authentic & fresh' },
              { icon: Tag, title: 'Reasonable Prices', desc: 'Everyday value deals' },
              { icon: Smile, title: 'Happy Customers', desc: '5-star rated service' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#006837] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#052E16]">
                    {title}
                  </h3>
                  <p className="text-xs text-emerald-900/60">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/products"
            className="btn-3d-emerald h-14 px-8 rounded-full font-display font-extrabold text-sm sm:text-base inline-flex items-center gap-2.5 shrink-0 w-full lg:w-auto justify-center"
          >
            <ShoppingCart className="w-5 h-5" />
            Shop Online Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      </div>
    </>
  );
}
