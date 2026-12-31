import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScene({ onComplete }) {
  const videoRef = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    try {
      sessionStorage.setItem('5sm_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    setTimeout(() => onComplete?.(), 360);
  };

  useEffect(() => {
    // Fast safety timeout so slow connections never stay stuck loading
    const fallback = setTimeout(() => {
      if (!ready) finish();
    }, 3200);
    return () => clearTimeout(fallback);
  }, [ready]);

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
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-[#021B12] overflow-hidden"
      >
        <video
          ref={videoRef}
          src="/videos/loading-3d.mp4"
          autoPlay
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setReady(true)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finish}
          className="w-full h-full object-cover sm:object-contain bg-[#021B12]"
        />

        <button
          onClick={finish}
          className="absolute top-5 right-5 z-20 px-4 py-2 rounded-full text-xs font-bold text-white bg-black/50 hover:bg-black/70 border border-white/25 backdrop-blur-md shadow-lg transition-all active:scale-95"
        >
          Skip Intro →
        </button>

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
