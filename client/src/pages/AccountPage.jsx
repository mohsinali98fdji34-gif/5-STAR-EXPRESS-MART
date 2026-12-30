import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Award, Package, LogOut, Star, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPKR } from '../data/products';

export default function AccountPage() {
  const { user, login, register, logout } = useAuth();
  const { orders } = useCart();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      await login(form.email, form.password);
    } else {
      await register(form);
    }
  };

  if (!user) {
    return (
      <div className="bg-store-glow min-h-[78vh] py-14 px-4 flex items-center justify-center">
        <div className="w-full max-w-md rounded-[2rem] bg-white border border-emerald-900/10 shadow-3d p-7 sm:p-9">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#064E3B] text-[#FACC15] flex items-center justify-center mx-auto mb-3 shadow-emerald-glow">
              <User className="w-8 h-8" />
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#052E16]">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-900/65 mt-1">
              Earn 5★ reward points on every grocery &amp; cafeteria order.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-emerald-50 p-1 rounded-full mb-6">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`h-10 rounded-full text-xs font-bold transition-all ${
                mode === 'login' ? 'bg-[#064E3B] text-white shadow-sm' : 'text-[#052E16]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`h-10 rounded-full text-xs font-bold transition-all ${
                mode === 'register' ? 'bg-[#064E3B] text-white shadow-sm' : 'text-[#052E16]'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number (+92 300 ...)"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                />
              </>
            )}
            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
            />
            <button type="submit" className="btn-3d-yellow w-full h-13 py-3.5 rounded-full font-display font-black text-sm">
              {mode === 'login' ? 'Sign In to 5 Stars' : 'Create My Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* Profile Header Card */}
        <div className="rounded-[2rem] bg-gradient-to-r from-[#042A1F] via-[#064E3B] to-[#16A34A] text-white p-7 sm:p-10 shadow-3d flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#FACC15] text-[#052E16] font-display font-black text-2xl flex items-center justify-center shadow-gold-glow shrink-0">
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                <Star className="w-3.5 h-3.5 fill-[#FACC15]" /> {user.tier || 'Emerald Member'}
              </span>
              <h1 className="font-display font-black text-2xl sm:text-3xl">{user.name}</h1>
              <p className="text-xs sm:text-sm text-emerald-100/85">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-5 py-3 rounded-2xl bg-white/12 border border-white/20 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">Earn Points</p>
              <p className="font-display font-black text-2xl text-[#FACC15] flex items-center gap-1">
                <Award className="w-5 h-5" /> {user.loyaltyPoints || 450}
              </p>
            </div>
            <button
              onClick={logout}
              className="h-12 px-5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Order History */}
        <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-black text-2xl text-[#052E16] flex items-center gap-2">
              <Package className="w-6 h-6 text-[#006837]" /> Order History
            </h2>
            <Link to="/products" className="text-xs font-bold text-[#006837] inline-flex items-center gap-1">
              Shop Again <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-emerald-900/65">You haven&apos;t placed any orders yet.</p>
              <Link to="/products" className="mt-4 btn-3d-emerald px-6 py-2.5 rounded-full text-sm font-bold inline-block">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F8FAF9] border border-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display font-extrabold text-sm text-[#052E16]">
                        {order.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#006837] text-[10px] font-bold uppercase">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-900/60 mt-1">
                      {new Date(order.createdAt).toLocaleString()} • {order.items?.length || 0} items
                    </p>
                  </div>
                  <span className="font-display font-black text-lg text-[#006837]">
                    {formatPKR(order.total)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
