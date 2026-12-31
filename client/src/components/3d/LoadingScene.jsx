import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function LoadingScene({ onComplete }) {
  const [leaving, setLeaving] = useState(false);

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => onComplete?.(), 420);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.04 : 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-end bg-[#021B12] overflow-hidden"
      >
        {/* Fullscreen 3D Loading Video — loops continuously until user taps Enter */}
        <video
          src="/videos/loading-3d.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover sm:object-contain bg-[#021B12]"
        />

        {/* Soft bottom gradient so the Enter button pops clearly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#021B12]/90 via-[#021B12]/45 to-transparent"
        />

        {/* Mandatory Tap-to-Enter Button */}
        <div className="relative z-20 mb-12 sm:mb-16 px-5 w-full flex flex-col items-center gap-3">
          <motion.button
            onClick={handleEnter}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(250, 204, 21, 0.55), 0 12px 30px rgba(0,0,0,0.45)',
                '0 0 0 14px rgba(250, 204, 21, 0), 0 16px 36px rgba(0,0,0,0.55)',
                '0 0 0 0 rgba(250, 204, 21, 0), 0 12px 30px rgba(0,0,0,0.45)',
              ],
            }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
            className="h-14 sm:h-15 px-8 sm:px-10 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white/80 text-[#052E16] font-display font-black text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#064E3B] shrink-0" />
            <span>Open Website</span>
            <span className="w-8 h-8 rounded-full bg-[#064E3B] text-[#FFE100] flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 stroke-[2.8]" />
            </span>
          </motion.button>

          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-emerald-100/85 drop-shadow">
            Tap button to enter 5 Stars Express Mart
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
