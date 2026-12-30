import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Flame, Clock, Star, ShoppingCart, Plus, Minus } from 'lucide-react';
import TiltCard3D from '../components/ui/TiltCard3D';
import ProductShowcase3D from '../components/3d/ProductShowcase3D';
import { cafeteriaCategories, cafeteriaMenu } from '../data/cafeteriaMenu';
import { formatPKR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function CafeteriaPage() {
  const [activeCat, setActiveCat] = useState('all');
  const { items, addItem, updateQuantity } = useCart();

  const visibleMenu =
    activeCat === 'all'
      ? cafeteriaMenu
      : cafeteriaMenu.filter((item) => item.menuCategory === activeCat);

  return (
    <div className="bg-store-glow min-h-screen pb-16">
      {/* Immersive Cafeteria Hero */}
      <section className="relative bg-gradient-to-br from-[#022014] via-[#064E3B] to-[#006837] text-white overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FACC15]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/20 blur-[120px]" />

        <Suspense fallback={null}>
          <ProductShowcase3D className="hidden md:block absolute right-0 top-0 bottom-0 w-1/2 opacity-50" />
        </Suspense>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FACC15] text-[#052E16] text-xs font-black uppercase tracking-wider shadow-gold-glow">
              <Coffee className="w-4 h-4" /> 5 Stars Express Cafeteria
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Freshly Grilled.{' '}
              <span className="text-[#FACC15]">Hot &amp; Crafted Daily.</span>
            </h1>
            <p className="text-sm sm:text-lg text-emerald-50/90 max-w-xl leading-relaxed">
              Step into our signature Johar Town cafeteria — gourmet smash burgers, crispy masala fries, spiced tikka paratha wraps, thick shakes, and artisan barista coffee made to order.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm font-semibold text-emerald-100">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#FACC15]" /> Live Kitchen Preparation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#FACC15]" /> Ready in 4–12 Minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" /> 4.9 Café Rating
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-sm rounded-[2rem] bg-white p-3 shadow-3d"
            >
              <img
                src="/images/cat-cafeteria.png"
                alt="5 Stars Cafeteria Signature Burger & Fries"
                className="w-full h-64 sm:h-72 object-cover rounded-[1.5rem]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {cafeteriaCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeCat === cat.id
                  ? 'bg-[#064E3B] text-white shadow-emerald-glow'
                  : 'bg-white text-[#052E16] border border-emerald-900/10 hover:border-[#16A34A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3D Food Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleMenu.map((item, idx) => {
            const inCart = items.find((c) => c.id === item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="h-full"
              >
                <TiltCard3D
                  maxTilt={8}
                  className="h-full flex flex-col rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft hover:shadow-3d-hover overflow-hidden group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-emerald-50/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FACC15] text-[#052E16] text-[10px] font-black uppercase tracking-wider shadow-sm">
                      {item.badge}
                    </span>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#052E16]/85 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#FACC15]" /> {item.prepTime}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2 py-1 rounded-full bg-white/92 text-[#052E16] text-[11px] font-bold flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" /> {item.rating}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-display font-bold text-base text-[#052E16] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-emerald-900/65 mt-1.5 line-clamp-2 flex-1 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-700 mt-2">
                      {item.calories} • {item.unit}
                    </p>

                    <div className="mt-4 pt-3 border-t border-emerald-900/8 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-display font-black text-lg text-[#006837]">
                          {formatPKR(item.price)}
                        </span>
                      </div>
                      {inCart ? (
                        <div className="inline-flex items-center gap-1 bg-emerald-50 border border-[#006837]/20 rounded-full p-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-extrabold">{inCart.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-full bg-[#006837] text-white flex items-center justify-center shadow-sm"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addItem(item, 1)}
                          className="btn-3d-emerald h-9 px-4 rounded-full text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          Order
                        </button>
                      )}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
