import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

export default function LoadingScene({ onComplete }) {
  const [stage, setStage] = useState(0); // 0 = Shop HD reveal, 1 = Logo, 2 = Open Website button
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 1300);
    const t2 = setTimeout(() => setStage(2), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => onComplete?.(), 420);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.03 : 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-between overflow-hidden bg-[#031F14] text-white"
      >
        {/* Soft matched ambient blurred background so portrait phones have zero black bars */}
        <img
          src="/images/storefront-hd.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
        />

        {/* MAIN FULL-HD SHOP IMAGE — 100% crisp, bright, completely visible edge-to-edge */}
        <motion.div
          initial={{ opacity: 0.3, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/images/storefront-hd.jpg"
            alt="5 Stars Express Mart Full HD Storefront"
            fetchPriority="high"
            className="w-full h-full object-contain sm:object-cover object-center drop-shadow-2xl"
          />
        </motion.div>

        {/* Subtle Light Bottom Fade ONLY behind button (shop stays bright & clear) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#021C13]/90 via-[#021C13]/40 to-transparent"
        />

        {/* Top Location Badge */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative z-20 mt-7 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/25 text-xs font-bold tracking-wider uppercase text-white inline-flex items-center gap-1.5 shadow-lg"
        >
          <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
          5 Stars Express Mart • Johar Town, Lahore
        </motion.div>

        {/* Bottom Logo + Delayed Golden Open Website Button */}
        <div className="relative z-20 w-full px-5 pb-10 sm:pb-14 flex flex-col items-center text-center gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={stage >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="dark" size="lg" className="drop-shadow-[0_6px_20px_rgba(0,0,0,0.75)]" />
          </motion.div>

          {stage < 2 && (
            <div className="w-48 h-1.5 rounded-full bg-white/25 overflow-hidden backdrop-blur-sm">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.3, ease: 'easeInOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#FFE100]"
              />
            </div>
          )}

          <AnimatePresence>
            {stage >= 2 && (
              <motion.button
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  boxShadow: [
                    '0 0 0 0 rgba(250, 204, 21, 0.6), 0 12px 28px rgba(0,0,0,0.45)',
                    '0 0 0 14px rgba(250, 204, 21, 0), 0 16px 34px rgba(0,0,0,0.55)',
                    '0 0 0 0 rgba(250, 204, 21, 0), 0 12px 28px rgba(0,0,0,0.45)',
                  ],
                }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.4 },
                  boxShadow: { duration: 2.0, repeat: Infinity, ease: 'easeOut' },
                }}
                onClick={handleEnter}
                className="h-14 px-9 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white text-[#052E16] font-display font-black text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer"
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
