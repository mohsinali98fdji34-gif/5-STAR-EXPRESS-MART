import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../data/products';

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    discount,
    total,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  const freeDeliveryThreshold = 2500;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-[#052E16]/55 backdrop-blur-sm z-[100]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#064E3B] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FACC15] text-[#052E16] flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base leading-tight">Your Cart</h2>
                  <p className="text-xs text-emerald-200">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && (
              <div className="px-5 py-3 bg-emerald-50 border-b border-emerald-900/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#052E16] mb-1.5">
                  <Truck className="w-4 h-4 text-[#16A34A]" />
                  {remainingForFree > 0 ? (
                    <span>Add <strong>{formatPKR(remainingForFree)}</strong> more for FREE delivery</span>
                  ) : (
                    <span className="text-[#006837]">You unlocked FREE Express Delivery!</span>
                  )}
                </div>
                <div className="h-1.5 w-full rounded-full bg-emerald-200/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#16A34A] to-[#FACC15] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-9 h-9 text-[#006837]" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#052E16]">Your cart is empty</h3>
                  <p className="text-sm text-emerald-900/60 mt-1 max-w-xs">
                    Explore fresh groceries, snacks, bakery favorites, and hot cafeteria meals.
                  </p>
                  <Link
                    to="/products"
                    onClick={() => setIsDrawerOpen(false)}
                    className="mt-6 btn-3d-emerald px-6 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2"
                  >
                    Start Shopping <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-2xl bg-[#F8FAF9] border border-emerald-900/8 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover bg-white border border-emerald-900/5 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm text-[#052E16] line-clamp-1">{item.name}</h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-emerald-900/40 hover:text-red-600 transition-colors p-0.5"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-emerald-700/80 mt-0.5">{item.unit || item.categoryName}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-display font-bold text-sm text-[#006837]">
                          {formatPKR(item.price * item.quantity)}
                        </span>
                        <div className="inline-flex items-center gap-1 bg-white rounded-full border border-emerald-900/10 p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-6 h-6 rounded-full hover:bg-emerald-50 flex items-center justify-center text-[#052E16]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-6 h-6 rounded-full bg-[#006837] text-white flex items-center justify-center"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-emerald-900/10 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-emerald-900/75">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-900/75">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-[#006837]">
                      {deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#16A34A] font-medium">
                      <span>5% Bulk Savings</span>
                      <span>− {formatPKR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-emerald-900/10 font-display font-extrabold text-base text-[#052E16]">
                    <span>Total</span>
                    <span>{formatPKR(total)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    to="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="h-12 rounded-2xl border-2 border-[#064E3B] text-[#064E3B] font-bold text-sm flex items-center justify-center hover:bg-emerald-50 transition-colors"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="btn-3d-yellow h-12 rounded-2xl font-bold text-sm flex items-center justify-center gap-1.5"
                  >
                    Checkout <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
