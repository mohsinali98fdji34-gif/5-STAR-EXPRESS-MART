import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

const sparks = [
  { left: '14%', top: '26%', size: 6, dur: 3.4, delay: 0.2 },
  { left: '28%', top: '18%', size: 5, dur: 4.1, delay: 0.8 },
  { left: '72%', top: '22%', size: 6, dur: 3.7, delay: 0.4 },
  { left: '84%', top: '36%', size: 5, dur: 3.9, delay: 1.0 },
  { left: '18%', top: '68%', size: 5, dur: 3.5, delay: 0.6 },
  { left: '78%', top: '66%', size: 6, dur: 4.2, delay: 0.9 },
  { left: '50%', top: '14%', size: 4, dur: 3.3, delay: 0.1 },
  { left: '62%', top: '76%', size: 5, dur: 3.8, delay: 1.2 },
];

export default function LoadingScene({ onComplete }) {
  const [stage, setStage] = useState(0); // 0 = Shop reveal, 1 = Logo reveal, 2 = Open Website button
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 1500);
    const t2 = setTimeout(() => setStage(2), 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => onComplete?.(), 450);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.05 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-between overflow-hidden bg-[#021C13] text-white"
      >
        {/* SCENE 1: Real 5 Stars Express Mart Shop Cinematic Camera Reveal */}
        <motion.div
          initial={{ scale: 1.18, opacity: 0.25 }}
          animate={{ scale: [1.14, 1.02, 1.06], opacity: 1 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeOut' },
            scale: { duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
          }}
          className="absolute inset-0"
        >
          <img
            src="/images/storefront-photo.jpg"
            alt="5 Stars Express Mart Real Storefront"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Cinematic Emerald Vignette & Bottom Contrast Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(4,47,34,0.12) 0%, rgba(2,28,19,0.58) 68%, rgba(2,20,14,0.92) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#021C13] via-[#021C13]/75 to-transparent"
        />

        {/* Sweeping Golden-Emerald Cinema Light Flare */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE100]/22 to-transparent skew-x-[-20deg] mix-blend-screen"
        />

        {/* Floating Golden & Emerald Particles */}
        {sparks.map((s, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.95, 0.3], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
            className={`pointer-events-none absolute rounded-full ${
              i % 2 === 0 ? 'bg-[#FFE100]' : 'bg-[#4ADE80]'
            } shadow-[0_0_12px_rgba(255,225,0,0.85)]`}
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          />
        ))}

        {/* Top Location Pill */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative z-20 mt-8 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-xs font-bold tracking-wider uppercase text-emerald-100 inline-flex items-center gap-1.5 shadow-lg"
        >
          <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
          Johar Town, Lahore • 5 Stars Express Mart
        </motion.div>

        {/* SCENE 2 & 3: Brand Logo + Delayed Golden Open Website Button */}
        <div className="relative z-20 w-full px-5 pb-12 sm:pb-16 flex flex-col items-center text-center gap-5">
          {/* Logo appears after the shop shines first */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.92 }}
            animate={stage >= 1 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.92 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="dark" size="lg" className="drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)]" />
            <p className="mt-2 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#FACC15] drop-shadow">
              Shop • Earn • Stay • Convenience Mart
            </p>
          </motion.div>

          {/* Progress indicator while shop scene plays */}
          {stage < 2 && (
            <div className="w-48 h-1.5 rounded-full bg-white/20 overflow-hidden backdrop-blur-sm">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.6, ease: 'easeInOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#FFE100]"
              />
            </div>
          )}

          {/* Open Website Button enters smoothly after the shop reveal */}
          <AnimatePresence>
            {stage >= 2 && (
              <motion.button
                initial={{ opacity: 0, y: 24, scale: 0.88 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  boxShadow: [
                    '0 0 0 0 rgba(250, 204, 21, 0.55), 0 12px 30px rgba(0,0,0,0.45)',
                    '0 0 0 14px rgba(250, 204, 21, 0), 0 16px 36px rgba(0,0,0,0.55)',
                    '0 0 0 0 rgba(250, 204, 21, 0), 0 12px 30px rgba(0,0,0,0.45)',
                  ],
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{
                  opacity: { duration: 0.45 },
                  y: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.45 },
                  boxShadow: { duration: 2.0, repeat: Infinity, ease: 'easeOut' },
                }}
                onClick={handleEnter}
                className="h-14 px-9 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white/85 text-[#052E16] font-display font-black text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#064E3B] shrink-0" />
                <span>Open Website</span>
                <span className="w-8 h-8 rounded-full bg-[#064E3B] text-[#FFE100] flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 stroke-[2.8]" />
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
