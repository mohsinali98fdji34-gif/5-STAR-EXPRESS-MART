import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Plus, Minus } from 'lucide-react';
import TiltCard3D from './TiltCard3D';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../data/products';

const nichePalettes = [
  {
    bg: 'from-[#E8E6E1] via-[#F5F3EE] to-[#D6D3CB]',
    glow: 'bg-amber-200/45',
    pedestalTop: 'from-[#F7E7B6] via-[#FFF9E6] to-[#E5C97B]',
    pedestalSide: 'from-[#BFA154] via-[#E2C87B] to-[#9E8138]',
  },
  {
    bg: 'from-[#EBE5D2] via-[#FAF6E8] to-[#DDD5BC]',
    glow: 'bg-yellow-200/50',
    pedestalTop: 'from-[#F9EDBE] via-[#FFFDF2] to-[#E7CE83]',
    pedestalSide: 'from-[#C2A354] via-[#EAD28A] to-[#9A7E35]',
  },
  {
    bg: 'from-[#E8D9D5] via-[#F6ECE9] to-[#D8C5BF]',
    glow: 'bg-rose-200/35',
    pedestalTop: 'from-[#F5E0B5] via-[#FFF8EA] to-[#DEC289]',
    pedestalSide: 'from-[#B5945A] via-[#DDC088] to-[#8F703E]',
  },
  {
    bg: 'from-[#DFE8E3] via-[#F1F7F4] to-[#CFE0D7]',
    glow: 'bg-emerald-200/45',
    pedestalTop: 'from-[#D7EFE3] via-[#F5FCF8] to-[#B7DFC9]',
    pedestalSide: 'from-[#6EA88A] via-[#A9D5BE] to-[#4F8569]',
  },
  {
    bg: 'from-[#E5E0D7] via-[#F4F1EA] to-[#D4CEC2]',
    glow: 'bg-amber-100/55',
    pedestalTop: 'from-[#F6E6B8] via-[#FFFAEC] to-[#DFC47D]',
    pedestalSide: 'from-[#B89B53] via-[#E0C782] to-[#8F7534]',
  },
];

export default function ProductCard({ product, index = 0 }) {
  const { items, addItem, updateQuantity } = useCart();
  const navigate = useNavigate();
  const inCart = items.find((i) => i.id === product.id);
  const palette = nichePalettes[index % nichePalettes.length];

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleBuyNow = (e) => {
    e.preventDefault();
    if (!inCart) addItem(product, 1);
    navigate('/checkout');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: (index % 5) * 0.04, duration: 0.42 }}
      className="h-full"
    >
      <TiltCard3D
        maxTilt={6}
        className="h-full flex flex-col rounded-[22px] bg-white border border-emerald-900/10 shadow-[0_10px_28px_-10px_rgba(6,78,59,0.14)] hover:shadow-[0_22px_40px_-12px_rgba(6,78,59,0.24)] transition-shadow duration-300 p-2.5 group"
      >
        {/* 3D Illuminated Recessed Studio Shadow-Box Niche */}
        <Link
          to={`/product/${product.slug}`}
          className={`relative block aspect-square rounded-[16px] overflow-hidden bg-gradient-to-b ${palette.bg} border border-white/80 shadow-[inset_0_12px_24px_rgba(0,0,0,0.08),inset_0_-10px_18px_rgba(255,255,255,0.65)]`}
        >
          {/* Back Wall Subtle Architectural Frame */}
          <div className="pointer-events-none absolute inset-x-3 top-2.5 bottom-7 rounded-xl border border-white/40 bg-white/10" />

          {/* Studio Ceiling Glow */}
          <div
            className={`pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-36 h-20 rounded-full blur-2xl ${palette.glow}`}
          />

          {/* Discount Badge (-XX% OFF) */}
          {discountPct > 0 ? (
            <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-full bg-gradient-to-b from-[#C6923A] to-[#9B6B1E] text-white text-[10px] font-extrabold tracking-wide shadow-md">
              -{discountPct}% OFF
            </span>
          ) : product.badge ? (
            <span className="absolute top-2.5 left-2.5 z-20 px-2.5 py-1 rounded-full bg-[#064E3B] text-white text-[10px] font-bold tracking-wide shadow-md">
              {product.badge}
            </span>
          ) : null}

          {/* Floating Product Image above 3D Pedestal */}
          <div className="relative z-10 w-full h-full flex items-center justify-center px-3 pt-5 pb-9">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover rounded-xl shadow-[0_14px_22px_rgba(0,0,0,0.2)] ring-1 ring-white/70 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.05]"
            />
          </div>

          {/* 3D Illuminated Studio Pedestal */}
          <div className="pointer-events-none absolute inset-x-4 bottom-2.5 z-0 flex flex-col items-center">
            {/* Top Plate */}
            <div
              className={`w-[88%] h-3 rounded-t-[6px] bg-gradient-to-r ${palette.pedestalTop} shadow-[0_-2px_10px_rgba(255,255,255,0.85),inset_0_1px_1px_rgba(255,255,255,0.9)] border-t border-white/80`}
            />
            {/* Front Beveled Skirt */}
            <div
              className={`w-[94%] h-4 rounded-b-[6px] bg-gradient-to-r ${palette.pedestalSide} shadow-[0_8px_14px_rgba(0,0,0,0.22)] relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/15" />
            </div>
          </div>
        </Link>

        {/* Product Details */}
        <div className="pt-3 px-1 pb-0.5 flex flex-col flex-1">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-display font-bold text-[13.5px] text-[#052E16] leading-snug line-clamp-1 group-hover:text-[#006837] transition-colors">
              {product.name}
            </h3>
          </Link>

          <div className="mt-1 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-display font-black text-[15px] text-[#0A0A0A] whitespace-nowrap">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-[11px] text-neutral-400 line-through truncate">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#052E16] shrink-0">
              <span>{product.rating}</span>
              <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="text-neutral-400 font-medium">({product.reviews || 120})</span>
            </div>
          </div>

          <p className="text-[11px] text-neutral-500 mt-0.5 truncate">
            {product.unit} • {product.categoryName}
          </p>

          {/* Dual 3D Action Buttons: Green Add to Cart + Gold Buy Now */}
          <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
            {inCart ? (
              <div className="h-9 inline-flex items-center justify-between bg-emerald-50 border border-[#16A34A]/35 rounded-lg px-1.5">
                <button
                  onClick={() => updateQuantity(product.id, -1)}
                  className="w-6 h-6 rounded-md bg-white text-[#052E16] hover:bg-emerald-100 flex items-center justify-center shadow-sm"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-xs font-extrabold text-[#052E16] tabular-nums">
                  {inCart.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(product.id, 1)}
                  className="w-6 h-6 rounded-md bg-[#16A34A] text-white flex items-center justify-center shadow-sm"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => addItem(product, 1)}
                className="h-9 px-2 rounded-lg bg-gradient-to-b from-[#2E9E5B] to-[#1D7841] hover:from-[#268B4F] hover:to-[#176435] text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1 shadow-[0_3px_0_#134E2B,0_6px_12px_rgba(29,120,65,0.28)] active:translate-y-[2px] active:shadow-[0_1px_0_#134E2B] transition-all whitespace-nowrap"
              >
                <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                Add to Cart
              </button>
            )}

            <button
              onClick={handleBuyNow}
              className="h-9 px-2 rounded-lg bg-gradient-to-b from-[#D4A64A] to-[#A67824] hover:from-[#C7973B] hover:to-[#91661C] text-white text-[11.5px] font-bold inline-flex items-center justify-center shadow-[0_3px_0_#765214,0_6px_12px_rgba(166,120,36,0.28)] active:translate-y-[2px] active:shadow-[0_1px_0_#765214] transition-all whitespace-nowrap"
            >
              Buy Now
            </button>
          </div>
        </div>
      </TiltCard3D>
    </motion.div>
  );
}
