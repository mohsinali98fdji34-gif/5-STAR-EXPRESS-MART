import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';

export default function LoadingScene({ onComplete }) {
  const videoRef = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const [muted, setMuted] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Try autoplay WITH sound first; if browser blocks unmuted autoplay, fallback to muted + unmute prompt
    v.muted = false;
    v.volume = 1;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setMuted(false);
          setSoundBlocked(false);
        })
        .catch(() => {
          v.muted = true;
          setMuted(true);
          setSoundBlocked(true);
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
      setSoundBlocked(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  const handleEnter = () => {
    if (leaving) return;
    const v = videoRef.current;
    if (v) v.pause();
    setLeaving(true);
    setTimeout(() => onComplete?.(), 380);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.03 : 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          // Clicking anywhere on screen unlocks sound if browser blocked autoplay
          if (soundBlocked) {
            const v = videoRef.current;
            if (v) {
              v.muted = false;
              v.volume = 1;
              v.play().catch(() => {});
              setMuted(false);
              setSoundBlocked(false);
            }
          }
        }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-end overflow-hidden bg-black"
      >
        {/* Fullscreen Edge-to-Edge HD Video with Sound */}
        <video
          ref={videoRef}
          src="/videos/loading-hd.mp4"
          autoPlay
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle bottom contrast gradient only for button legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
        />

        {/* Top-Right Sound Control Button */}
        <button
          onClick={toggleSound}
          aria-label={muted ? 'Unmute video sound' : 'Mute video sound'}
          className={`absolute top-5 right-5 z-20 h-11 px-4 rounded-full backdrop-blur-md border text-xs font-bold inline-flex items-center gap-2 shadow-lg transition-all active:scale-95 ${
            muted
              ? 'bg-[#FACC15] border-white text-[#052E16] animate-pulse'
              : 'bg-black/50 border-white/30 text-white hover:bg-black/70'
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

        {/* Bottom Golden Open Website Button */}
        <div className="relative z-20 pb-10 sm:pb-14 px-5 flex flex-col items-center gap-2.5">
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              handleEnter();
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(250, 204, 21, 0.55), 0 12px 30px rgba(0,0,0,0.5)',
                '0 0 0 14px rgba(250, 204, 21, 0), 0 16px 36px rgba(0,0,0,0.6)',
                '0 0 0 0 rgba(250, 204, 21, 0), 0 12px 30px rgba(0,0,0,0.5)',
              ],
            }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
            className="h-14 px-9 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white text-[#052E16] font-display font-black text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#064E3B] shrink-0" />
            <span>Open Website</span>
            <span className="w-8 h-8 rounded-full bg-[#064E3B] text-[#FFE100] flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 stroke-[2.8]" />
            </span>
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
