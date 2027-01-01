import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function LoadingScene({ onComplete }) {
  const videoRef = useRef(null);
  const [lifting, setLifting] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setMuted(false))
        .catch(() => {
          v.muted = true;
          setMuted(true);
          v.play().catch(() => {});
        });
    }
  }, []);

  const toggleSound = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {});
      setMuted(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  const triggerCurtainLift = () => {
    if (lifting) return;
    const v = videoRef.current;
    if (v && v.muted) {
      v.muted = false;
      v.volume = 1;
    }
    setLifting(true);
    setTimeout(() => {
      if (v) v.pause();
      onComplete?.();
    }, 850);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={lifting ? { y: '-100%', opacity: 0.94 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.65, 0, 0.25, 1] }}
        onClick={triggerCurtainLift}
        className="fixed inset-0 z-[200] w-screen h-[100dvh] flex items-center justify-center overflow-hidden bg-black cursor-pointer select-none"
      >
        {/* Crisp Fullscreen HD-Enhanced Video (contrast + vibrancy boost, edge-to-edge on mobile) */}
        <video
          ref={videoRef}
          src="/videos/loading-hd.mp4"
          autoPlay
          playsInline
          preload="auto"
          onEnded={triggerCurtainLift}
          className="absolute inset-0 w-full h-full object-cover sm:object-contain object-center"
          style={{
            filter: 'contrast(1.09) saturate(1.14) brightness(1.03)',
            transform: 'translateZ(0)',
          }}
        />

        {/* Minimal Top-Right Sound Control Button */}
        <button
          onClick={toggleSound}
          aria-label={muted ? 'Unmute video sound' : 'Mute video sound'}
          style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
          className={`absolute right-4 z-20 h-10 px-3.5 rounded-full backdrop-blur-md border text-xs font-bold inline-flex items-center gap-1.5 shadow-lg transition-all active:scale-95 ${
            muted
              ? 'bg-[#FACC15] border-white text-[#052E16]'
              : 'bg-black/45 border-white/30 text-white hover:bg-black/65'
          }`}
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 stroke-[2.5]" />
              <span>Tap for Sound</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#FACC15] stroke-[2.5]" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
