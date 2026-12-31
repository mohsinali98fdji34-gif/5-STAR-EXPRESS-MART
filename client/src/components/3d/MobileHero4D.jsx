import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const sparks = [
  { left: '16%', top: '24%', size: 6, delay: 0, dur: 3.4, color: 'bg-[#FFE100]' },
  { left: '34%', top: '14%', size: 5, delay: 0.7, dur: 4.1, color: 'bg-[#4ADE80]' },
  { left: '62%', top: '18%', size: 6, delay: 0.3, dur: 3.8, color: 'bg-white' },
  { left: '78%', top: '32%', size: 5, delay: 1.1, dur: 3.6, color: 'bg-[#FFE100]' },
  { left: '48%', top: '62%', size: 5, delay: 0.5, dur: 4.2, color: 'bg-[#4ADE80]' },
  { left: '85%', top: '66%', size: 5, delay: 1.4, dur: 3.9, color: 'bg-[#FFE100]' },
  { left: '22%', top: '72%', size: 4, delay: 0.9, dur: 3.2, color: 'bg-white' },
];

export default function MobileHero4D() {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  // Real iPhone / Android gyroscope 4D motion
  useEffect(() => {
    const handleOrientation = (e) => {
      if (e.beta == null || e.gamma == null) return;
      const ry = Math.max(-7, Math.min(7, e.gamma * 0.28));
      const rx = Math.max(-5, Math.min(5, (e.beta - 45) * 0.2));
      const gx = 50 + (ry / 7) * 35;
      const gy = 50 + (rx / 5) * 35;
      setTilt({ rx: -rx, ry, gx, gy });
    };
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, []);

  const updateFromPoint = (clientX, clientY) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 10;
    const rx = (0.5 - py) * 8;
    setTilt({
      rx,
      ry,
      gx: Math.max(0, Math.min(100, px * 100)),
      gy: Math.max(0, Math.min(100, py * 100)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <div className="px-1.5 pt-1.5">
      <div className="glow-orbit-card rounded-[20px] p-[3px] shadow-[0_0_20px_rgba(34,197,94,0.34),0_12px_28px_-10px_rgba(6,78,59,0.4)]">
        <section
          ref={containerRef}
          onMouseMove={(e) => updateFromPoint(e.clientX, e.clientY)}
          onMouseLeave={resetTilt}
          onTouchMove={(e) => {
            if (e.touches?.[0]) updateFromPoint(e.touches[0].clientX, e.touches[0].clientY);
          }}
          onTouchEnd={resetTilt}
          className="relative z-[1] w-full overflow-hidden rounded-[17px] bg-[#064E3B] perspective-1000"
          style={{ aspectRatio: '553 / 316' }}
        >
      {/* 4D Tilting & Breathing Layer — fits full width without clipping */}
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.5 }}
        className="relative w-full h-full preserve-3d will-change-transform"
      >
        <motion.img
          src="/images/mobile-hero-4d.jpg"
          alt="5 Stars Express Mart Storefront"
          fetchPriority="high"
          decoding="async"
          animate={{ scale: [1, 1.022, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-fill select-none pointer-events-none block"
          draggable={false}
        />

        {/* Animated Diagonal Light-Beam Sweep (4D Gloss) */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-120%', '180%'] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-22deg] mix-blend-overlay"
        />

        {/* Dynamic Specular Glare following Touch / Mouse / Gyroscope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.32), transparent 52%)`,
            mixBlendMode: 'soft-light',
          }}
        />

        {/* Floating 4D Golden & Emerald Energy Particles */}
        {sparks.map((s, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            animate={{
              y: [0, -10, 0],
              opacity: [0.3, 0.9, 0.3],
              scale: [0.85, 1.25, 0.85],
            }}
            transition={{
              duration: s.dur,
              delay: s.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`pointer-events-none absolute rounded-full ${s.color} blur-[0.5px] shadow-[0_0_8px_rgba(255,225,0,0.75)]`}
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          />
        ))}
      </motion.div>
        </section>
      </div>
    </div>
  );
}
