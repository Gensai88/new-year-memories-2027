import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

const PALETTE = ['#FFD700', '#FFF6CC', '#F8FAFC', '#C41E3A', '#BDE7FF', '#FFB347'];

export function triggerFireworks(mode = 'burst') {
  window.dispatchEvent(new CustomEvent('launch-fireworks', { detail: { mode } }));
}

export default function FireworksCanvas({ ambient = false }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rockets = [];
    const sparks = [];
    const confetti = [];
    let rafId = null;
    let ambientTimer = null;
    const scheduledTimers = [];

    const isMobile = () => window.innerWidth < 768;

    const explode = (x, y, scale = 1, customColor = null) => {
      const baseColor =
        customColor || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const secondaryColor =
        PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = Math.round((isMobile() ? 38 : 68) * scale);

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (1.6 + Math.random() * 4.4) * scale;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.014,
          size: 1.5 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          gravity: 0.045,
          drag: 0.972,
          twinkle: Math.random() < 0.45,
          trail: [],
        });
      }
    };

    const launchRocket = (targetX, targetY, scale = 1) => {
      const startX = targetX + (Math.random() - 0.5) * 140;
      const startY = height + 10;
      const dx = targetX - startX;
      const dy = targetY - startY;
      const steps = 28 + Math.random() * 14;
      rockets.push({
        x: startX,
        y: startY,
        vx: dx / steps,
        vy: dy / steps,
        targetY,
        scale,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        trail: [],
      });
    };

    const spawnConfetti = (count = 70, originX = null, originY = null) => {
      const total = isMobile() ? Math.round(count * 0.55) : count;
      for (let i = 0; i < total; i += 1) {
        const isBurstOrigin = originX !== null && originY !== null;
        const angle = Math.random() * Math.PI * 2;
        const speed = isBurstOrigin ? 2.5 + Math.random() * 7.5 : 0;
        confetti.push({
          x: isBurstOrigin ? originX : Math.random() * width,
          y: isBurstOrigin ? originY : -15 - Math.random() * 120,
          vx: isBurstOrigin
            ? Math.cos(angle) * speed
            : (Math.random() - 0.5) * 2.2,
          vy: isBurstOrigin
            ? Math.sin(angle) * speed - 3.2
            : 1.4 + Math.random() * 2.4,
          w: 6 + Math.random() * 5,
          h: 3.5 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.18,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.08 + Math.random() * 0.1,
          color:
            i % 2 === 0
              ? '#FFD700'
              : PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 1,
          life: 0,
          maxLife: 180 + Math.random() * 100,
        });
      }
    };

    const ensureLoop = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const triggerSequence = (mode) => {
      if (reducedMotion && mode === 'ambient') return;

      if (mode === 'gift') {
        explode(width * 0.5, height * 0.48, 1.25, '#FFD700');
        spawnConfetti(95, width * 0.5, height * 0.48);
        const t1 = window.setTimeout(() => {
          explode(width * 0.34, height * 0.38, 0.9, '#FFF6CC');
          explode(width * 0.66, height * 0.38, 0.9, '#BDE7FF');
          ensureLoop();
        }, 280);
        scheduledTimers.push(t1);
        ensureLoop();
        return;
      }

      if (mode === 'grand') {
        spawnConfetti(110);
        const bursts = isMobile() ? 6 : 10;
        for (let i = 0; i < bursts; i += 1) {
          const timer = window.setTimeout(() => {
            const tx = width * (0.14 + Math.random() * 0.72);
            const ty = height * (0.14 + Math.random() * 0.38);
            launchRocket(tx, ty, 0.95 + Math.random() * 0.45);
            if (i === Math.floor(bursts / 2)) {
              spawnConfetti(70);
            }
            ensureLoop();
          }, i * 320);
          scheduledTimers.push(timer);
        }
        ensureLoop();
        return;
      }

      if (mode === 'ambient') {
        const tx = width * (0.15 + Math.random() * 0.7);
        const ty = height * (0.14 + Math.random() * 0.32);
        launchRocket(tx, ty, 0.68);
        ensureLoop();
        return;
      }

      // Default 'burst' (3 festive rockets + light golden confetti)
      spawnConfetti(42);
      for (let i = 0; i < 3; i += 1) {
        const timer = window.setTimeout(() => {
          const tx = width * (0.2 + i * 0.3 + (Math.random() - 0.5) * 0.08);
          const ty = height * (0.18 + Math.random() * 0.24);
          launchRocket(tx, ty, 0.95);
          ensureLoop();
        }, i * 240);
        scheduledTimers.push(timer);
      }
      ensureLoop();
    };

    const onLaunchEvent = (e) => {
      triggerSequence(e.detail?.mode || 'burst');
    };

    window.addEventListener('launch-fireworks', onLaunchEvent);
    window.addEventListener('resize', resize);

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rockets.length || sparks.length || confetti.length) {
        ensureLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    if (ambient && !reducedMotion) {
      ambientTimer = window.setInterval(() => {
        if (!document.hidden && window.scrollY < height * 1.15) {
          triggerSequence('ambient');
        }
      }, 4200);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;

        // Draw rocket tail
        for (let t = 0; t < r.trail.length; t += 1) {
          const pt = r.trail[t];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8 * (t / r.trail.length), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 130, ${(t / r.trail.length) * 0.7})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF8DC';
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.scale, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update sparks
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();

        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle ? 0.55 + Math.random() * 0.45 : 1;

        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t += 1) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = s.alpha * 0.45 * flicker;
          ctx.lineWidth = s.size * 0.7;
          ctx.stroke();
        }

        ctx.globalAlpha = s.alpha * flicker;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update golden confetti
      for (let i = confetti.length - 1; i >= 0; i -= 1) {
        const c = confetti[i];
        c.life += 1;
        c.vx *= 0.985;
        c.vy = Math.min(c.vy + 0.06, 3.6);
        c.x += c.vx + Math.sin(c.tilt) * 0.65;
        c.y += c.vy;
        c.rot += c.rotSpeed;
        c.tilt += c.tiltSpeed;

        if (c.life > c.maxLife * 0.75) {
          c.alpha = Math.max(0, 1 - (c.life - c.maxLife * 0.75) / (c.maxLife * 0.25));
        }

        if (c.life >= c.maxLife || c.y > height + 30) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.cos(c.tilt));
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
        ctx.restore();
      }

      ctx.globalAlpha = 1;

      if (rockets.length || sparks.length || confetti.length) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ambientTimer) window.clearInterval(ambientTimer);
      scheduledTimers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('launch-fireworks', onLaunchEvent);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ambient, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
}
