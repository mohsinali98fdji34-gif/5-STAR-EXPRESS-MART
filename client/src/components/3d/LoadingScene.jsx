import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScene({ onComplete }) {
  const videoRef = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => onComplete?.(), 480);
  };

  useEffect(() => {
    // Safety fallback in case a browser blocks autoplay
    const fallback = setTimeout(() => {
      if (progress === 0) finish();
    }, 9000);
    return () => clearTimeout(fallback);
  }, []);

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (v && v.duration > 0) {
      setProgress(Math.min(100, Math.round((v.currentTime / v.duration) * 100)));
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.03 : 1 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#021B12] overflow-hidden"
      >
        {/* User's 1080p 3D Loading Screen Video */}
        <video
          ref={videoRef}
          src="/videos/loading-3d.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={finish}
          className="w-full h-full object-cover sm:object-contain bg-[#021B12]"
        />

        {/* Top-Right Skip Button */}
        <button
          onClick={finish}
          className="absolute top-5 right-5 z-20 px-4 py-2 rounded-full text-xs font-bold text-white bg-black/45 hover:bg-black/65 border border-white/25 backdrop-blur-md shadow-lg transition-all active:scale-95"
        >
          Skip Intro →
        </button>

        {/* Subtle Bottom Video Progress Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[72%] max-w-xs">
          <div className="h-1.5 w-full rounded-full bg-white/20 backdrop-blur-sm overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#FFE100] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
