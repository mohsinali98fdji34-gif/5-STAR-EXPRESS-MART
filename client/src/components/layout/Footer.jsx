import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, ArrowRight, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  return (
    <footer className="relative bg-[#042A1F] text-emerald-50 mt-20 pb-24 md:pb-0 overflow-hidden">
      {/* Subtle Top Emerald Highlight Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#16A34A]" />

      {/* Glow backdrop */}
      <div className="pointer-events-none absolute -top-32 right-0 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#FACC15]/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-14 pb-10">
        {/* Top Trust Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-12 mb-12 border-b border-white/10">
          {[
            { icon: Sparkles, title: 'Best Quality Products', sub: 'Hand-picked groceries & oven-fresh bakery daily.' },
            { icon: ShieldCheck, title: 'Safe & Secure Payments', sub: 'Cash on delivery, cards & instant bank transfer.' },
            { icon: Truck, title: 'Fast Express Delivery', sub: 'Delivered across Johar Town in 30–45 minutes.' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-[#FACC15] text-[#052E16] flex items-center justify-center shrink-0 shadow-gold-glow">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm">{title}</h4>
                <p className="text-xs text-emerald-100/75 mt-1 leading-relaxed">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <BrandLogo variant="dark" size="md" />
            <p className="mt-4 text-sm text-emerald-100/75 leading-relaxed">
              Your one-stop premium convenience mart & gourmet cafeteria in Johar Town, Lahore. Fresh groceries, everyday essentials, and freshly brewed coffee — delivered fast.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
              <span>SHOP</span>
              <span>•</span>
              <span>EARN</span>
              <span>•</span>
              <span>STAY</span>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              {[
                { to: '/', label: 'Home' },
                { to: '/products', label: 'All Products' },
                { to: '/categories', label: 'Shop by Category' },
                { to: '/cafeteria', label: '5 Stars Cafeteria' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact & Support' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex items-center gap-1.5 hover:text-[#FACC15] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              {[
                ['groceries', 'Groceries'],
                ['snacks-beverages', 'Snacks & Beverages'],
                ['household', 'Household'],
                ['personal-care', 'Personal Care'],
                ['bakery', 'Fresh Bakery'],
                ['cafeteria', 'Cafeteria Menu'],
              ].map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    to={slug === 'cafeteria' ? '/cafeteria' : `/products?category=${slug}`}
                    className="hover:text-[#FACC15] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Visit Our Store</h4>
            <ul className="space-y-3 text-sm text-emerald-100/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>Main Boulevard, Johar Town, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                <a href="tel:+923001234567" className="hover:text-[#FACC15] transition-colors">
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FACC15] shrink-0" />
                <a href="mailto:hello@5starsexpressmart.pk" className="hover:text-[#FACC15] transition-colors">
                  hello@5starsexpressmart.pk
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Open Daily: 8:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/60">
          <p>© {new Date().getFullYear()} 5 Stars Express Mart. All rights reserved.</p>
          <p>Crafted with precision for Johar Town, Lahore</p>
        </div>
      </div>
    </footer>
  );
}
