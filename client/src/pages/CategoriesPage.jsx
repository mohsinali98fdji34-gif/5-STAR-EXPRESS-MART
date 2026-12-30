import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import TiltCard3D from '../components/ui/TiltCard3D';
import { categories } from '../data/categories';

export default function CategoriesPage() {
  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-[#006837] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> All Departments
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-[#052E16] mt-3">
            Explore Our <span className="text-gradient-emerald">Categories</span>
          </h1>
          <p className="text-emerald-900/70 mt-3 text-sm sm:text-base">
            Six curated departments under one roof — from farm-fresh groceries to hot gourmet meals prepared in our Cafeteria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
            >
              <Link
                to={cat.slug === 'cafeteria' ? '/cafeteria' : `/products?category=${cat.slug}`}
                className="block group h-full"
              >
                <TiltCard3D
                  maxTilt={8}
                  className="h-full flex flex-col rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft hover:shadow-3d-hover transition-shadow overflow-hidden"
                >
                  <div className="relative h-52 overflow-hidden bg-emerald-50/40">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#064E3B] text-white text-[11px] font-bold uppercase tracking-wider">
                      {cat.badge}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/92 text-[#052E16] text-xs font-bold shadow-sm">
                      {cat.itemCount} items
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-display font-black text-2xl text-[#052E16] group-hover:text-[#006837] transition-colors">
                      {cat.name}
                    </h2>
                    <p className="text-sm font-semibold text-[#16A34A] mt-0.5">{cat.tagline}</p>
                    <p className="text-sm text-emerald-900/70 mt-2.5 leading-relaxed flex-1">
                      {cat.description}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 font-display font-bold text-sm text-[#006837] group-hover:gap-3 transition-all">
                      Browse {cat.name}
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </TiltCard3D>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
