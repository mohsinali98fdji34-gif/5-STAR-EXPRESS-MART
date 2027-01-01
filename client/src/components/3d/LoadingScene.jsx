import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

function playCelebrationPop() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Soft celebratory pop burst
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);

    // Sparkling chime chord
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, now + 0.05 + i * 0.05);
      g.gain.setValueAtTime(0.11, now + 0.05 + i * 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65 + i * 0.08);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + 0.05 + i * 0.05);
      o.stop(now + 0.8 + i * 0.08);
    });
  } catch {
    // ignore if audio unavailable
  }
}

function ConfettiCanvas({ burst }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burst) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#FACC15', '#FFE100', '#22C55E', '#16A34A', '#FFFFFF', '#F59E0B', '#EF4444', '#38BDF8'];
    const cx = w * 0.5;
    const cy = h * 0.58;

    const pieces = Array.from({ length: 110 }, (_, i) => {
      const angle = (Math.random() - 0.5) * Math.PI * 1.45 - Math.PI / 2;
      const speed = 7 + Math.random() * 14;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * (0.4 + Math.random() * 0.85),
        vy: Math.sin(angle) * speed - 4,
        gravity: 0.28 + Math.random() * 0.16,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.26,
        size: 6 + Math.random() * 8,
        color: colors[i % colors.length],
        shape: i % 3,
        alpha: 1,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rot += p.rotSpeed;
        if (p.y > h + 40) p.alpha -= 0.05;
        if (p.alpha > 0) alive = true;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.55);
          ctx.lineTo(p.size * 0.45, 0);
          ctx.lineTo(0, p.size * 0.55);
          ctx.lineTo(-p.size * 0.45, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive) rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [burst]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[220] w-full h-full"
    />
  );
}

export default function LoadingScene({ onComplete }) {
  // 'curtain' -> waiting for tap | 'opening' -> confetti pop + curtain lifts up | 'done' -> fade into app
  const [phase, setPhase] = useState('curtain');

  const handleOpen = () => {
    if (phase !== 'curtain') return;
    playCelebrationPop();
    setPhase('opening');
    // Let the curtain lift & reveal the 4K shop under falling confetti before entering site
    setTimeout(() => setPhase('done'), 1850);
    setTimeout(() => onComplete?.(), 2300);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'done' ? 0 : 1, scale: phase === 'done' ? 1.04 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] w-screen h-[100dvh] overflow-hidden bg-[#021C13] select-none"
      >
        {/* LAYER 1: Crystal-Clear 4K Real 5 Stars Express Mart Shop (revealed underneath curtain!) */}
        <img
          src="/images/storefront-1080p.jpg"
          alt=""
          aria-hidden="true"
          className="sm:hidden absolute inset-0 w-full h-full object-cover object-[70%_30%] scale-110 blur-xl opacity-55"
        />
        <motion.img
          src="/images/storefront-1080p.jpg"
          alt="5 Stars Express Mart 4K Storefront"
          fetchPriority="high"
          initial={{ scale: 1.06 }}
          animate={phase === 'opening' ? { scale: 1 } : { scale: 1.06 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-contain sm:object-cover object-center"
        />

        {/* Soft celebration banner visible when curtain lifts */}
        <AnimatePresence>
          {phase === 'opening' && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{ bottom: 'max(2.2rem, env(safe-area-inset-bottom))' }}
              className="absolute inset-x-0 flex justify-center z-10 px-4"
            >
              <div className="px-6 py-2.5 rounded-full bg-black/60 backdrop-blur-md border border-[#FACC15]/70 text-white font-display font-bold text-sm sm:text-base shadow-2xl">
                🎉 Welcome to <span className="text-[#FFE100]">5 Stars Express Mart!</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 2: Royal Emerald Velvet Curtain (lifts UP smoothly on tap!) */}
        <motion.div
          initial={{ y: '0%' }}
          animate={phase === 'curtain' ? { y: '0%' } : { y: '-105%' }}
          transition={{ duration: 1.15, ease: [0.7, 0, 0.22, 1] }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center text-white overflow-hidden"
          style={{
            background:
              'repeating-linear-gradient(90deg, #032216 0px, #074A31 32px, #0A6340 58px, #042E1E 86px, #06422C 118px)',
            boxShadow: 'inset 0 -30px 60px rgba(0,0,0,0.45)',
          }}
        >
          {/* Ambient golden spotlight glow on the velvet folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(250,204,21,0.22) 0%, rgba(16,185,129,0.12) 40%, rgba(0,0,0,0.58) 100%)',
            }}
          />

          {/* Sweeping shimmer light across curtain */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-130%', '220%'] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE100]/18 to-transparent skew-x-[-18deg]"
          />

          {/* Golden Luxury Tassel Hem at Bottom of Curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-gradient-to-r from-[#B48905] via-[#FFE100] to-[#B48905] shadow-[0_-4px_20px_rgba(250,204,21,0.7)]"
          />

          {/* Curtain Foreground Content */}
          <div className="relative z-10 flex flex-col items-center gap-6 max-w-md">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="px-4 py-1.5 rounded-full bg-black/35 border border-[#FACC15]/55 text-[#FFE100] text-[11px] font-black tracking-[0.2em] uppercase inline-flex items-center gap-1.5 backdrop-blur-sm"
            >
              <MapPin className="w-3.5 h-3.5" />
              Grand Opening • Johar Town, Lahore
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <BrandLogo variant="dark" size="xl" className="drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]" />
              <p className="mt-3 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-emerald-100/90">
                Shop • Earn • Stay • Convenience Mart
              </p>
            </motion.div>

            {/* THE OPEN WEBSITE BUTTON (Triggers Party Popper + Curtain Lift!) */}
            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(250, 204, 21, 0.65), 0 14px 32px rgba(0,0,0,0.5)',
                  '0 0 0 16px rgba(250, 204, 21, 0), 0 18px 38px rgba(0,0,0,0.6)',
                  '0 0 0 0 rgba(250, 204, 21, 0), 0 14px 32px rgba(0,0,0,0.5)',
                ],
              }}
              transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
              className="mt-2 h-15 py-4 px-9 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white text-[#052E16] font-display font-black text-base sm:text-lg tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[#064E3B] shrink-0" />
              <span>Open Website</span>
              <span className="w-8 h-8 rounded-full bg-[#064E3B] text-[#FFE100] flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </span>
            </motion.button>

            <p className="text-[11px] font-medium text-emerald-100/75">
              Tap button to pop confetti &amp; reveal our store!
            </p>
          </div>
        </motion.div>

        {/* LAYER 3: Fullscreen Confetti / Party Popper Explosion Canvas */}
        <ConfettiCanvas burst={phase !== 'curtain'} />
      </motion.div>
    </AnimatePresence>
  );
}
