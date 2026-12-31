import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, Coffee, Clock, MapPin, ArrowRight } from 'lucide-react';
import TiltCard3D from '../components/ui/TiltCard3D';

export default function AboutPage() {
  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 space-y-16">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-[#006837] text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-[#006837]" /> Our Story
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-[#052E16] leading-tight">
              Johar Town&apos;s Trusted{' '}
              <span className="text-gradient-emerald">5-Star</span> Convenience Destination
            </h1>
            <p className="text-emerald-900/75 leading-relaxed text-sm sm:text-base">
              Built around the promise of <strong>Shop • Earn • Stay</strong>, 5 Stars Express Mart combines a spotless, fully stocked modern grocery supermarket with a vibrant in-store Cafeteria — serving Lahori families every day from 8:00 AM to 11:00 PM.
            </p>
            <p className="text-emerald-900/75 leading-relaxed text-sm sm:text-base">
              From farm-fresh morning eggs and golden bakery croissants to international snacks, household care, and sizzling double smash burgers, every shelf is curated for genuine quality and fair pricing.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/products" className="btn-3d-emerald h-12 px-7 rounded-full font-display font-bold text-sm inline-flex items-center gap-2">
                Explore Store <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="h-12 px-7 rounded-full border-2 border-[#064E3B] text-[#064E3B] font-display font-bold text-sm inline-flex items-center gap-2 hover:bg-emerald-50">
                Get Directions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TiltCard3D maxTilt={6} className="rounded-[2rem] bg-white p-3 shadow-3d border border-emerald-900/10">
              <img
                src="/images/storefront-photo.jpg"
                alt="Real 5 Stars Express Mart and Cafeteria storefront in Johar Town, Lahore"
                loading="lazy"
                className="w-full h-72 sm:h-96 object-cover rounded-[1.5rem]"
              />
              <div className="mt-3 px-4 py-3 rounded-2xl bg-[#064E3B] text-white flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FACC15]" /> Johar Town, Lahore
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#FACC15]" /> Open 8 AM – 11 PM
                </span>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { value: '2,500+', label: 'Curated Products' },
            { value: '30 min', label: 'Avg Express Delivery' },
            { value: '4.9 ★', label: 'Customer Rating' },
            { value: '15 hrs', label: 'Open Every Single Day' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft text-center">
              <p className="font-display font-black text-3xl sm:text-4xl text-[#006837]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-emerald-900/65 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Authenticity Guaranteed',
              desc: 'Every grocery, beverage, and personal care item is sourced strictly from verified distributors and chilled properly.',
            },
            {
              icon: Coffee,
              title: 'Fresh In-Store Cafeteria',
              desc: 'Our live kitchen serves freshly smashed burgers, crispy masala fries, wraps, and barista espresso drinks while you shop.',
            },
            {
              icon: Truck,
              title: 'Fast Local Delivery',
              desc: 'Order online anytime and our riders deliver straight from our Johar Town shelves to your kitchen in 30–45 minutes.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-7 rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#006837] flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#052E16]">{title}</h3>
              <p className="text-sm text-emerald-900/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
