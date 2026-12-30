import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, MapPin, ArrowRight, ShoppingBag } from 'lucide-react';
import { formatPKR } from '../data/products';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="bg-store-glow min-h-[78vh] py-14 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl rounded-[2rem] bg-white border border-emerald-900/10 shadow-3d overflow-hidden"
      >
        <div className="bg-gradient-to-br from-[#042A1F] via-[#064E3B] to-[#16A34A] text-white p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#FACC15]/25 blur-[80px]" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.15 }}
            className="w-20 h-20 rounded-full bg-[#FACC15] text-[#052E16] flex items-center justify-center mx-auto shadow-gold-glow mb-4"
          >
            <CheckCircle2 className="w-11 h-11" />
          </motion.div>
          <h1 className="font-display font-black text-3xl sm:text-4xl">Order Confirmed!</h1>
          <p className="text-emerald-100 mt-2 text-sm sm:text-base">
            Thank you for shopping with 5 Stars Express Mart. Our team is packing your order right now.
          </p>
          {order && (
            <span className="mt-4 inline-block px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold tracking-widest uppercase">
              Order ID: {order.id}
            </span>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {order ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-900/8 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#006837] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Estimated Delivery
                    </p>
                    <p className="font-display font-bold text-sm text-[#052E16]">
                      {order.estimatedDelivery}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-900/8 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#006837] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Delivering To
                    </p>
                    <p className="font-display font-bold text-sm text-[#052E16]">
                      {order.customer?.area || 'Johar Town, Lahore'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-emerald-900/10 rounded-2xl p-4 space-y-2.5">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[#052E16] font-medium">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-bold text-[#006837]">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-3 border-t border-emerald-900/10 flex justify-between font-display font-black text-lg text-[#052E16]">
                  <span>Total Paid / Due</span>
                  <span className="text-[#006837]">{formatPKR(order.total)}</span>
                </div>
              </div>
            </>
          ) : (
            <p className="text-center text-sm text-emerald-900/70">
              Your recent order is saved in your account history.
            </p>
          )}

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <Link to="/products" className="btn-3d-emerald h-12 px-7 rounded-full font-display font-bold text-sm inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" /> Continue Shopping
            </Link>
            <Link to="/account" className="h-12 px-7 rounded-full border-2 border-[#064E3B] text-[#064E3B] font-display font-bold text-sm inline-flex items-center gap-2 hover:bg-emerald-50">
              Track in Account <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
