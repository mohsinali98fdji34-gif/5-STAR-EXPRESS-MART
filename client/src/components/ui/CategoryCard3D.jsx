import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TiltCard3D from './TiltCard3D';

export default function CategoryCard3D({ category, index = 0 }) {
  const targetUrl =
    category.slug === 'cafeteria'
      ? '/cafeteria'
      : `/products?category=${category.slug}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={targetUrl} className="block group focus:outline-none">
        <TiltCard3D
          maxTilt={11}
          className="rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft hover:shadow-3d-hover transition-shadow duration-300 overflow-hidden p-2.5"
        >
          {/* Floating Image Stage */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-b from-emerald-50/40 to-white flex items-center justify-center">
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            {category.badge && (
              <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#064E3B] shadow-sm">
                {category.badge}
              </span>
            )}
          </div>

          {/* Grounded Emerald Pill Name Matching Storefront */}
          <div className="mt-2.5 rounded-2xl bg-gradient-to-r from-[#064E3B] via-[#006837] to-[#16A34A] px-3.5 py-2.5 text-white flex items-center justify-between gap-2 shadow-sm group-hover:from-[#052E16] group-hover:to-[#006837] transition-all">
            <div className="min-w-0">
              <h3 className="font-display font-bold text-sm truncate leading-tight">
                {category.name}
              </h3>
              <p className="text-[10px] text-emerald-100/80 truncate">
                {category.itemCount} items
              </p>
            </div>
            <span className="w-7 h-7 rounded-full bg-[#FACC15] text-[#052E16] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </TiltCard3D>
      </Link>
    </motion.div>
  );
}
