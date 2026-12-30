import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Banknote, Smartphone, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPKR } from '../data/products';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, discount, total, placeOrder } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.address || '',
    city: 'Lahore',
    area: 'Johar Town',
    notes: '',
    paymentMethod: 'cod',
  });
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="font-display font-black text-3xl text-[#052E16]">No items to checkout</h2>
        <p className="text-sm text-emerald-900/65 mt-2">Add products to your cart first.</p>
        <Link to="/products" className="mt-6 btn-3d-emerald px-7 py-3 rounded-full text-sm font-bold">
          Browse Products
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items,
          subtotal,
          deliveryFee,
          discount,
          total,
          paymentMethod: form.paymentMethod,
        }),
      }).catch(() => {});
    } finally {
      const order = placeOrder({ customer: form, paymentMethod: form.paymentMethod });
      setSubmitting(false);
      navigate('/order-confirmation', { state: { order } });
    }
  };

  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-bold text-[#006837] mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-[#052E16] mb-8">
          Express <span className="text-gradient-emerald">Checkout</span>
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Delivery Details */}
            <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-xl text-[#052E16]">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Muhammad Ali"
                    className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    Area / Block *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="Johar Town, Block H"
                    className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                  Complete Street Address *
                </label>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House / Flat #, Street #, Near Landmark"
                  className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                  Delivery / Kitchen Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Extra spicy sauce, ring bell twice..."
                  className="w-full p-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-xl text-[#052E16]">Payment Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay at doorstep' },
                  { id: 'card', label: 'Card Payment', icon: CreditCard, desc: 'Visa / Mastercard' },
                  { id: 'wallet', label: 'JazzCash / EasyPaisa', icon: Smartphone, desc: 'Instant mobile pay' },
                ].map(({ id, label, icon: Icon, desc }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: id })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      form.paymentMethod === id
                        ? 'border-[#006837] bg-emerald-50 shadow-sm'
                        : 'border-emerald-900/10 bg-[#F8FAF9] hover:border-emerald-400'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${form.paymentMethod === id ? 'text-[#006837]' : 'text-emerald-900/50'}`} />
                    <p className="font-display font-bold text-sm text-[#052E16]">{label}</p>
                    <p className="text-[11px] text-emerald-900/60 mt-0.5">{desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 rounded-3xl bg-white border border-emerald-900/10 shadow-3d p-6 space-y-5 sticky top-32">
            <h2 className="font-display font-bold text-xl text-[#052E16]">
              Order Items ({items.length})
            </h2>
            <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover bg-emerald-50 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#052E16] truncate">{item.name}</p>
                    <p className="text-xs text-emerald-900/60">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-display font-bold text-sm text-[#006837]">
                    {formatPKR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-emerald-900/10 text-sm">
              <div className="flex justify-between text-emerald-900/75">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-emerald-900/75">
                <span>Delivery</span>
                <span className="font-semibold text-[#006837]">
                  {deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#16A34A] font-semibold">
                  <span>5% Savings</span>
                  <span>− {formatPKR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-emerald-900/10 font-display font-black text-xl text-[#052E16]">
                <span>Total Due</span>
                <span className="text-[#006837]">{formatPKR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-3d-yellow w-full h-14 rounded-full font-display font-black text-base flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {submitting ? 'Confirming Order...' : `Place Order — ${formatPKR(total)}`}
              {!submitting && <ArrowRight className="w-5 h-5" />}
            </button>

            <p className="text-[11px] text-emerald-900/60 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#16A34A]" /> Encrypted &amp; protected checkout
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
