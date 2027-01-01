import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function playCelebrationPop() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, now + 0.05 + i * 0.05);
      g.gain.setValueAtTime(0.1, now + 0.05 + i * 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.6 + i * 0.08);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + 0.05 + i * 0.05);
      o.stop(now + 0.75 + i * 0.08);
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

    const colors = ['#FACC15', '#FFE100', '#22C55E', '#16A34A', '#FFFFFF', '#F59E0B', '#EF4444'];
    const cx = w * 0.5;
    const cy = h * 0.55;

    const pieces = Array.from({ length: 100 }, (_, i) => {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const speed = 7 + Math.random() * 14;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * (0.4 + Math.random() * 0.85),
        vy: Math.sin(angle) * speed - 4,
        gravity: 0.28 + Math.random() * 0.16,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        size: 6 + Math.random() * 8,
        color: colors[i % colors.length],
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
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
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
  const [phase, setPhase] = useState('idle'); // 'idle' | 'opening'

  const handleOpen = () => {
    if (phase !== 'idle') return;
    playCelebrationPop();
    setPhase('opening');
    setTimeout(() => onComplete?.(), 950);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={phase === 'opening' ? { y: '-100%', opacity: 0.95 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.68, 0, 0.22, 1] }}
        onClick={handleOpen}
        style={{ top: 0, left: 0, right: 0, bottom: 0, height: '100dvh', minHeight: '100lvh' }}
        className="fixed inset-0 z-[200] w-screen overflow-hidden bg-black cursor-pointer select-none"
      >
        {/* Full-HD 9:16 Poster — oversized slightly at bottom to eliminate any bottom strip */}
        <img
          src="/images/loading-poster-hd.jpg"
          alt="5 Stars Express Mart Full HD Poster"
          fetchPriority="high"
          className="absolute inset-x-0 top-0 -bottom-6 w-full h-[calc(100%+24px)] object-cover object-bottom scale-[1.03] sm:object-contain sm:inset-0 sm:h-full sm:scale-100 sm:bg-[#042F22]"
        />

        {/* Sleek Open Website Button tucked cleanly between cart wheels and bottom icons */}
        <div
          className="absolute inset-x-0 z-20 flex justify-center px-5"
          style={{ bottom: 'max(5.1rem, calc(env(safe-area-inset-bottom) + 4.8rem))' }}
        >
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(250, 204, 21, 0.65), 0 10px 26px rgba(0,0,0,0.45)',
                '0 0 0 12px rgba(250, 204, 21, 0), 0 14px 32px rgba(0,0,0,0.55)',
                '0 0 0 0 rgba(250, 204, 21, 0), 0 10px 26px rgba(0,0,0,0.45)',
              ],
            }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
            className="h-11 px-6 rounded-full bg-gradient-to-r from-[#FACC15] via-[#FFE100] to-[#EAB308] border-2 border-white text-[#052E16] font-display font-black text-sm tracking-wide inline-flex items-center gap-2 shadow-2xl"
          >
            <span>Open Website</span>
            <span className="w-6 h-6 rounded-full bg-[#064E3B] text-[#FFE100] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.8]" />
            </span>
          </motion.button>
        </div>

        {/* Party Popper Confetti Explosion */}
        <ConfettiCanvas burst={phase === 'opening'} />
      </motion.div>
    </AnimatePresence>
  );
}
