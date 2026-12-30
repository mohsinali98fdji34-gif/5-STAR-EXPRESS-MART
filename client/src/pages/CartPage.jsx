import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../data/products';

export default function CartPage() {
  const { items, subtotal, deliveryFee, discount, total, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[#052E16]">
              Shopping <span className="text-gradient-emerald">Cart</span>
            </h1>
            <p className="text-sm text-emerald-900/65 mt-1">
              Review your fresh picks before express checkout.
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs font-bold text-red-600 hover:text-red-700 underline underline-offset-4"
            >
              Clear All Items
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded-[2rem] bg-white border border-emerald-900/10 shadow-card-soft p-14 text-center max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-10 h-10 text-[#006837]" />
            </div>
            <h2 className="font-display font-black text-2xl text-[#052E16]">Your cart is empty</h2>
            <p className="text-sm text-emerald-900/65 mt-2">
              Browse groceries, snacks, household goods, bakery treats, or hot cafeteria combos.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="btn-3d-emerald px-7 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2">
                Shop Groceries <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/cafeteria" className="btn-3d-yellow px-7 py-3 rounded-full text-sm font-bold">
                Cafeteria Menu
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-28 h-36 sm:h-24 rounded-2xl object-cover bg-emerald-50 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                      {item.categoryName}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#052E16] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-emerald-900/60 mt-0.5">{item.unit}</p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
                    <span className="font-display font-black text-lg text-[#006837]">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-900/10 rounded-full p-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-extrabold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-full bg-[#006837] text-white flex items-center justify-center shadow-sm"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-9 h-9 rounded-full bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 rounded-3xl bg-white border border-emerald-900/10 shadow-3d p-6 space-y-5 sticky top-32">
              <h2 className="font-display font-black text-xl text-[#052E16]">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-emerald-900/75">
                  <span>Subtotal</span>
                  <span className="font-bold">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-emerald-900/75">
                  <span>Express Delivery</span>
                  <span className="font-bold text-[#006837]">
                    {deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#16A34A] font-semibold">
                    <span>5% Bulk Discount</span>
                    <span>− {formatPKR(discount)}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-emerald-900/10 flex justify-between font-display font-black text-xl text-[#052E16]">
                  <span>Total</span>
                  <span className="text-[#006837]">{formatPKR(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="btn-3d-yellow w-full h-14 rounded-full font-display font-black text-base flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </Link>

              <div className="space-y-2 pt-2 text-xs text-emerald-900/70">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#16A34A]" /> Free delivery on orders above Rs. 2,500
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A]" /> Safe cash on delivery &amp; card options
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
