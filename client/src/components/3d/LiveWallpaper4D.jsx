import React, { useEffect, useRef } from 'react';

export default function LiveWallpaper4D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = 0;
    let height = 0;
    let t = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMove = (e) => {
      const x = e.touches ? e.touches[0]?.clientX : e.clientX;
      const y = e.touches ? e.touches[0]?.clientY : e.clientY;
      if (x != null && y != null) {
        pointerX = (x / window.innerWidth - 0.5) * 2;
        pointerY = (y / window.innerHeight - 0.5) * 2;
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });

    const handleOrientation = (e) => {
      if (e.gamma == null || e.beta == null) return;
      pointerX = Math.max(-1, Math.min(1, e.gamma / 30));
      pointerY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };
    window.addEventListener('deviceorientation', handleOrientation, true);

    // Motion 11: Depth-layered bouncing glowing bokeh orbs
    const orbs = Array.from({ length: 12 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 40 + Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.0024,
      vy: (Math.random() - 0.5) * 0.0024,
      depth: 0.4 + Math.random() * 1.2,
      hue:
        i % 4 === 0
          ? 'rgba(250, 204, 21, 0.24)'
          : i % 2 === 0
          ? 'rgba(34, 197, 94, 0.34)'
          : 'rgba(16, 185, 129, 0.30)',
      phase: Math.random() * Math.PI * 2,
    }));

    // Motion 12: Rising twinkling firefly particles
    const particles = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 1.3 + Math.random() * 2.6,
      speedY: 0.0012 + Math.random() * 0.0024,
      drift: Math.random() * Math.PI * 2,
      color: i % 4 === 0 ? '#FFE100' : i % 2 === 0 ? '#86EFAC' : '#4ADE80',
      alpha: 0.45 + Math.random() * 0.5,
    }));

    // Motion 9: Orbiting spiral vortex particles
    const vortex = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      radius: 30 + (i % 6) * 26,
      speed: 0.015 + (i % 4) * 0.008,
      size: 1.5 + (i % 3) * 0.9,
      color: i % 3 === 0 ? '#FFE100' : '#4ADE80',
    }));

    // Motion 10: Shooting comet / meteor streaks
    const comets = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random() * 1.4 - 0.2,
      y: Math.random() * 0.8,
      speed: 0.012 + i * 0.004,
      len: 70 + Math.random() * 60,
      color: i % 2 === 0 ? '#FEF08A' : '#86EFAC',
    }));

    // Motion 13: Rotating 3D geometric crystal diamonds
    const crystals = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      size: 12 + Math.random() * 18,
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.018 + Math.random() * 0.02),
      vy: 0.0007 + Math.random() * 0.0012,
      sides: i % 2 === 0 ? 4 : 6,
    }));

    const draw = () => {
      t += 0.032;

      // Motion 1: Rich shifting emerald green gradient background
      const gx = width * (0.5 + Math.sin(t * 0.35) * 0.45);
      const gy = height * (0.5 + Math.cos(t * 0.28) * 0.4);
      const bg = ctx.createLinearGradient(0, 0, gx, gy + height * 0.4);
      bg.addColorStop(0, '#022416');
      bg.addColorStop(0.32, '#065236');
      bg.addColorStop(0.65, '#0D7A4C');
      bg.addColorStop(1, '#043120');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Motion 8: Rotating perspective energy mesh lines
      ctx.save();
      ctx.strokeStyle = 'rgba(134, 239, 172, 0.08)';
      ctx.lineWidth = 1;
      const horizonY = height * (0.52 + Math.sin(t * 0.5) * 0.05) + pointerY * 14;
      const vanishX = width * 0.5 + Math.sin(t * 0.4) * 50 + pointerX * 28;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(width * 0.5 + i * 95 + Math.sin(t) * 18, height);
        ctx.stroke();
      }
      for (let r = 0; r < 6; r++) {
        const prog = ((r / 6 + t * 0.14) % 1);
        const y = horizonY + prog * prog * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Motion 2, 3, 4: Three multi-directional flowing aurora ribbons
      for (let w = 0; w < 3; w++) {
        ctx.save();
        ctx.beginPath();
        const dir = w % 2 === 0 ? 1 : -1;
        const baseY = height * (0.2 + w * 0.28);
        const amp = 36 + w * 14;
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 18) {
          const y =
            baseY +
            Math.sin(x * 0.011 + t * dir * (1.2 + w * 0.35) + w) * amp +
            Math.cos(x * 0.018 - t * dir * 0.9 + w * 2) * (amp * 0.48) +
            pointerY * 14 * (w + 1) * 0.4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        const waveGrad = ctx.createLinearGradient(0, baseY - amp, width, baseY + amp + 140);
        if (w === 0) {
          waveGrad.addColorStop(0, 'rgba(34, 197, 94, 0.28)');
          waveGrad.addColorStop(0.5, 'rgba(74, 222, 128, 0.18)');
          waveGrad.addColorStop(1, 'rgba(6, 78, 59, 0.06)');
        } else if (w === 1) {
          waveGrad.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
          waveGrad.addColorStop(0.5, 'rgba(250, 204, 21, 0.14)');
          waveGrad.addColorStop(1, 'rgba(4, 47, 34, 0.1)');
        } else {
          waveGrad.addColorStop(0, 'rgba(22, 163, 74, 0.28)');
          waveGrad.addColorStop(0.6, 'rgba(134, 239, 172, 0.16)');
          waveGrad.addColorStop(1, 'rgba(2, 36, 22, 0.38)');
        }
        ctx.fillStyle = waveGrad;
        ctx.fill();
        ctx.restore();
      }

      // Motion 7: Expanding concentric radar/sonar pulse rings
      const cx = width * (0.5 + Math.sin(t * 0.42) * 0.22) + pointerX * 18;
      const cy = height * (0.45 + Math.cos(t * 0.34) * 0.18) + pointerY * 16;
      for (let i = 0; i < 3; i++) {
        const p = (t * 0.28 + i * 0.33) % 1;
        const radius = p * Math.max(width, height) * 0.72;
        ctx.save();
        ctx.strokeStyle = i % 2 === 0 ? `rgba(134, 239, 172, ${(1 - p) * 0.32})` : `rgba(250, 204, 21, ${(1 - p) * 0.22})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Motion 5 & 6: Dual counter-sweeping diagonal light beams
      const beam1X = ((t * 88) % (width + 420)) - 210;
      const beam1 = ctx.createLinearGradient(beam1X, 0, beam1X + 160, height);
      beam1.addColorStop(0, 'rgba(255,255,255,0)');
      beam1.addColorStop(0.5, 'rgba(134, 239, 172, 0.16)');
      beam1.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = beam1;
      ctx.beginPath();
      ctx.moveTo(beam1X, 0);
      ctx.lineTo(beam1X + 130, 0);
      ctx.lineTo(beam1X + 10, height);
      ctx.lineTo(beam1X - 120, height);
      ctx.closePath();
      ctx.fill();

      const beam2X = width + 210 - ((t * 72) % (width + 420));
      const beam2 = ctx.createLinearGradient(beam2X, 0, beam2X - 140, height);
      beam2.addColorStop(0, 'rgba(255,255,255,0)');
      beam2.addColorStop(0.5, 'rgba(250, 204, 21, 0.11)');
      beam2.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = beam2;
      ctx.beginPath();
      ctx.moveTo(beam2X, 0);
      ctx.lineTo(beam2X + 110, 0);
      ctx.lineTo(beam2X + 240, height);
      ctx.lineTo(beam2X + 130, height);
      ctx.closePath();
      ctx.fill();

      // Motion 11: Depth-layered bouncing glowing bokeh orbs
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -0.15 || orb.x > 1.15) orb.vx *= -1;
        if (orb.y < -0.15 || orb.y > 1.15) orb.vy *= -1;

        const ox = orb.x * width + pointerX * 22 * orb.depth;
        const oy = orb.y * height + pointerY * 20 * orb.depth;
        const radius = orb.r * (0.88 + Math.sin(t * 1.9 + orb.phase) * 0.15);

        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        g.addColorStop(0, orb.hue);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Motion 9: Orbiting spiral vortex particles
      for (const v of vortex) {
        v.angle += v.speed;
        const vr = v.radius + Math.sin(t * 1.5 + v.angle) * 14;
        const vx = cx + Math.cos(v.angle) * vr;
        const vy = cy + Math.sin(v.angle) * vr * 0.65;
        ctx.save();
        ctx.fillStyle = v.color;
        ctx.globalAlpha = 0.65;
        ctx.shadowColor = v.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(vx, vy, v.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Motion 10: Shooting comet light streaks
      for (const c of comets) {
        c.x += c.speed;
        c.y += c.speed * 0.55;
        if (c.x > 1.35 || c.y > 1.25) {
          c.x = -0.25 - Math.random() * 0.4;
          c.y = Math.random() * 0.45;
        }
        const sx = c.x * width;
        const sy = c.y * height;
        ctx.save();
        const cg = ctx.createLinearGradient(sx, sy, sx - c.len, sy - c.len * 0.55);
        cg.addColorStop(0, c.color);
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = cg;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - c.len, sy - c.len * 0.55);
        ctx.stroke();
        ctx.restore();
      }

      // Motion 13: Rotating floating geometric crystal outlines
      for (const cr of crystals) {
        cr.y -= cr.vy;
        cr.rot += cr.rotSpeed;
        if (cr.y < -0.1) {
          cr.y = 1.1;
          cr.x = Math.random();
        }
        const rx = cr.x * width + Math.sin(t + cr.rot) * 10 + pointerX * 14;
        const ry = cr.y * height;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(cr.rot);
        ctx.strokeStyle = 'rgba(134, 239, 172, 0.32)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        for (let s = 0; s < cr.sides; s++) {
          const a = (s / cr.sides) * Math.PI * 2;
          const px = Math.cos(a) * cr.size;
          const py = Math.sin(a) * cr.size;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // Motion 12: Fast rising twinkling firefly particles
      for (const p of particles) {
        p.y -= p.speedY;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        const px = p.x * width + Math.sin(t * 2.2 + p.drift) * 16 + pointerX * 12;
        const py = p.y * height;
        const twinkle = 0.4 + 0.6 * Math.sin(t * 4.5 + p.drift);

        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
