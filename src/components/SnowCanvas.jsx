import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

export default function SnowCanvas({ enabled = true, intensified = false }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const intensifiedRef = useRef(intensified);
  intensifiedRef.current = intensified;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = width < 768;
    const baseCount = reducedMotion ? 28 : isMobile ? 65 : 140;

    // Gentle snowdrift heights along the bottom edge
    const DRIFT_SEGMENTS = isMobile ? 36 : 72;
    let driftHeights = new Float32Array(DRIFT_SEGMENTS + 1);

    const initDrifts = () => {
      for (let i = 0; i <= DRIFT_SEGMENTS; i += 1) {
        const t = i / DRIFT_SEGMENTS;
        // Slightly higher drifts near left and right edges, gentle valley in center
        const edgeBias = Math.pow(Math.abs(t - 0.5) * 2, 1.8) * 14;
        driftHeights[i] = 5 + edgeBias + Math.sin(t * Math.PI * 5) * 2.2;
      }
    };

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
    initDrifts();

    const createFlake = (randomY = true) => {
      const layerRoll = Math.random();
      // 0 = background small, 1 = midground crystal, 2 = foreground soft bokeh
      const layer = layerRoll < 0.48 ? 0 : layerRoll < 0.86 ? 1 : 2;
      const isGlitter = Math.random() < 0.11;

      const radius =
        layer === 0
          ? 0.9 + Math.random() * 1.4
          : layer === 1
            ? 2.0 + Math.random() * 2.4
            : 4.2 + Math.random() * 3.6;

      const speedY =
        layer === 0
          ? 0.32 + Math.random() * 0.45
          : layer === 1
            ? 0.65 + Math.random() * 0.75
            : 1.05 + Math.random() * 0.95;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        radius,
        speedY,
        driftSpeed: 0.008 + Math.random() * 0.016,
        driftAmp: 0.3 + Math.random() * (layer === 2 ? 1.1 : 0.65),
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        opacity:
          layer === 0
            ? 0.35 + Math.random() * 0.3
            : layer === 1
              ? 0.62 + Math.random() * 0.32
              : 0.22 + Math.random() * 0.22,
        layer,
        isGlitter,
        glitterPhase: Math.random() * Math.PI * 2,
        isCrystal: layer === 1 && Math.random() < 0.42,
        vx: 0,
      };
    };

    const maxCount = Math.round(baseCount * 1.45);
    const flakes = Array.from({ length: maxCount }, () => createFlake(true));

    const pointer = { x: -9999, y: -9999, vx: 0, lastX: -9999, active: false };
    const onPointerMove = (e) => {
      if (pointer.lastX !== -9999) {
        pointer.vx = Math.max(-18, Math.min(18, e.clientX - pointer.lastX));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastX = e.clientX;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resize);

    let time = 0;
    let paused = document.hidden;

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !animationId) {
        animationId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const drawCrystal = (x, y, r, angle, alpha, tint) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = tint;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(0.7, r * 0.24);
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    };

    const drawSnowAccumulation = () => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height);
      const stepX = width / DRIFT_SEGMENTS;
      ctx.lineTo(0, height - driftHeights[0]);

      for (let i = 0; i < DRIFT_SEGMENTS; i += 1) {
        const x0 = i * stepX;
        const x1 = (i + 1) * stepX;
        const midX = (x0 + x1) * 0.5;
        const y0 = height - driftHeights[i];
        const y1 = height - driftHeights[i + 1];
        ctx.quadraticCurveTo(x0, y0, midX, (y0 + y1) * 0.5);
      }
      ctx.lineTo(width, height - driftHeights[DRIFT_SEGMENTS]);
      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, height - 34, 0, height);
      grad.addColorStop(0, 'rgba(248, 250, 252, 0.72)');
      grad.addColorStop(0.45, 'rgba(189, 231, 255, 0.45)');
      grad.addColorStop(1, 'rgba(16, 29, 66, 0.15)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle frosty top rim highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      if (paused) {
        animationId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 0.016;
      pointer.vx *= 0.92;

      const globalWind = Math.sin(time * 0.35) * 0.35 + Math.cos(time * 0.17) * 0.2;
      const activeCount = intensifiedRef.current ? maxCount : baseCount;
      const speedMultiplier = reducedMotion ? 0.25 : intensifiedRef.current ? 1.25 : 1;

      for (let i = 0; i < activeCount; i += 1) {
        const f = flakes[i];
        f.phase += f.driftSpeed;
        f.angle += f.spin;
        f.glitterPhase += 0.06;

        // Gentle pointer wind swirl
        if (pointer.active && !reducedMotion) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000 && distSq > 4) {
            const force = (1 - distSq / 18000) * 0.22;
            f.vx += (dx / Math.sqrt(distSq)) * force + pointer.vx * 0.015;
          }
        }
        f.vx *= 0.95;

        f.x +=
          (Math.sin(f.phase) * f.driftAmp + globalWind * (f.layer + 0.6) + f.vx) *
          (reducedMotion ? 0.3 : 1);
        f.y += f.speedY * speedMultiplier;

        if (f.x > width + 20) f.x = -20;
        if (f.x < -20) f.x = width + 20;

        if (f.y > height - 4) {
          // Gently accumulate snowdrift along the bottom
          const idx = Math.max(
            0,
            Math.min(DRIFT_SEGMENTS, Math.round((f.x / width) * DRIFT_SEGMENTS))
          );
          const maxCap = idx < 5 || idx > DRIFT_SEGMENTS - 5 ? 34 : 22;
          if (driftHeights[idx] < maxCap) {
            driftHeights[idx] += 0.14;
            if (idx > 0) driftHeights[idx - 1] += 0.06;
            if (idx < DRIFT_SEGMENTS) driftHeights[idx + 1] += 0.06;
          }
          // Reset flake to top
          f.y = -12 - Math.random() * 25;
          f.x = Math.random() * width;
          f.vx = 0;
        }

        const glitterBoost = f.isGlitter
          ? 0.35 + 0.65 * Math.abs(Math.sin(f.glitterPhase))
          : 1;
        const alpha = Math.min(1, f.opacity * glitterBoost);

        if (f.layer === 2) {
          // Soft depth-of-field foreground bokeh snowflake
          const radGrad = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            f.radius * 1.45
          );
          radGrad.addColorStop(0, `rgba(248, 250, 252, ${alpha})`);
          radGrad.addColorStop(0.55, `rgba(189, 231, 255, ${alpha * 0.45})`);
          radGrad.addColorStop(1, 'rgba(189, 231, 255, 0)');
          ctx.fillStyle = radGrad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (f.isCrystal) {
          drawCrystal(
            f.x,
            f.y,
            f.radius * 1.3,
            f.angle,
            alpha,
            f.isGlitter ? '#FFF3B0' : '#EBF7FF'
          );
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = f.isGlitter
            ? `rgba(255, 240, 179, ${alpha})`
            : `rgba(248, 250, 252, ${alpha})`;
          ctx.fill();
        }
      }

      drawSnowAccumulation();
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled, reducedMotion]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}
