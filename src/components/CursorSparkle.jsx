import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

export default function CursorSparkle() {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return undefined;
    }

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

    const particles = [];
    let rafId = null;
    let lastSpawn = 0;

    const ensureLoop = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < 32) return;
      lastSpawn = now;

      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.65,
        vy: 0.25 + Math.random() * 0.6,
        size: 2.2 + Math.random() * 2.8,
        alpha: 0.85,
        color: Math.random() < 0.72 ? '#FFD700' : '#BDE7FF',
      });

      if (particles.length > 36) particles.shift();
      ensureLoop();
    };

    const drawFourPointStar = (x, y, r, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.032;
        p.size *= 0.985;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        drawFourPointStar(p.x, p.y, p.size, p.color, p.alpha);
      }

      if (particles.length > 0 && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none"
    />
  );
}
