import React, { useState, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import ProductShowcase3D from '../components/3d/ProductShowcase3D';
import ProductCard from '../components/ui/ProductCard';
import TiltCard3D from '../components/ui/TiltCard3D';
import { products, formatPKR } from '../data/products';
import { cafeteriaMenu } from '../data/cafeteriaMenu';
import { useCart } from '../context/CartContext';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const allItems = [...products, ...cafeteriaMenu];
  const product = allItems.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="font-display font-black text-3xl text-[#052E16]">Product not found</h2>
        <p className="text-sm text-emerald-900/60 mt-2">
          The item you&apos;re looking for may have moved or sold out.
        </p>
        <Link to="/products" className="mt-6 btn-3d-emerald px-7 py-3 rounded-full text-sm font-bold">
          Back to Products
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="bg-store-glow min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        <Link
          to={product.category === 'cafeteria' ? '/cafeteria' : '/products'}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#006837] hover:text-[#16A34A] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {product.category === 'cafeteria' ? 'Cafeteria' : 'Products'}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 3D Product Stage */}
          <div className="lg:col-span-6 relative">
            <TiltCard3D
              maxTilt={8}
              className="relative rounded-[2rem] bg-white border border-emerald-900/10 shadow-3d p-6 sm:p-10 overflow-hidden"
            >
              <Suspense fallback={null}>
                <ProductShowcase3D className="absolute inset-0 opacity-70" />
              </Suspense>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 aspect-[4/3] rounded-2xl overflow-hidden bg-emerald-50/40 shadow-md"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#064E3B] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    {product.badge}
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FACC15] text-[#052E16] text-xs font-black shadow-sm">
                    Save {discountPct}%
                  </span>
                )}
              </motion.div>
            </TiltCard3D>
          </div>

          {/* Info & Order Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-[#006837] text-xs font-bold uppercase tracking-wider">
                {product.categoryName}
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-[#052E16] mt-3 leading-tight">
                {product.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <div className="inline-flex items-center gap-1 font-bold text-[#052E16]">
                  <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                  {product.rating}
                  <span className="text-emerald-900/50 font-medium">({product.reviews || 120} reviews)</span>
                </div>
                <span className="text-emerald-700 font-semibold">{product.unit}</span>
                <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> In Stock
                </span>
              </div>
            </div>

            {/* Price Card */}
            <div className="p-5 rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-900/55 uppercase tracking-wider">Price</p>
                <div className="flex items-baseline gap-3 mt-0.5">
                  <span className="font-display font-black text-3xl text-[#006837]">
                    {formatPKR(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-base text-emerald-900/40 line-through">
                      {formatPKR(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-900/10 rounded-full p-1.5">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full bg-white text-[#052E16] hover:bg-emerald-100 flex items-center justify-center shadow-sm"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-display font-extrabold text-base tabular-nums">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 rounded-full bg-[#006837] text-white flex items-center justify-center shadow-sm"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-emerald-900/80 leading-relaxed text-sm sm:text-base">
              {product.description}
            </p>

            {/* Highlights */}
            {product.highlights && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-emerald-50/70 border border-emerald-900/8 text-sm font-semibold text-[#052E16]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            )}

            {/* Add to Cart Button */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => addItem(product, qty)}
                className="btn-3d-emerald flex-1 h-14 px-8 rounded-full font-display font-extrabold text-base inline-flex items-center justify-center gap-2.5"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart — {formatPKR(product.price * qty)}
              </button>
              <Link
                to="/cart"
                onClick={() => addItem(product, qty)}
                className="btn-3d-yellow h-14 px-7 rounded-full font-display font-black text-base inline-flex items-center justify-center"
              >
                Buy Now
              </Link>
            </div>

            {/* Trust Micro Row */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-900/75">
                <Truck className="w-4 h-4 text-[#16A34A]" />
                Express 30–45 min Delivery
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-900/75">
                <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                100% Quality Guaranteed
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 sm:mt-20">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#052E16] mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
