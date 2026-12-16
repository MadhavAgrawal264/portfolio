import { useEffect, useRef } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useInView } from '../hooks/useInView';

interface InkCanvasProps {
  className?: string;
  variant?: 'hero' | 'footer';
  onInteract?: () => void;
}

interface InkFilament {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  width: number;
  alpha: number;
  life: number;
  maxLife: number;
  indigo: boolean;
}

interface GoldParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

/**
 * Interactive curl-flow ink-in-water & dark-mode stardust canvas.
 * Light mode renders curling, organic ink tendrils dispersing smoothly across #E9E9E6 paper.
 * Dark mode renders warm antique-gold stardust streams flowing along the curl field.
 */
export function InkCanvas({
  className = '',
  variant = 'hero',
  onInteract,
}: InkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { darkMode, motionEnabled } = usePreferences();
  const { ref: containerRef, inView } = useInView<HTMLDivElement>('160px');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let time = 0;
    let lastPointer: { x: number; y: number } | null = null;
    let interacted = false;

    const filaments: InkFilament[] = [];
    const particles: GoldParticle[] = [];

    // Persistent ink wash buffer that diffuses slowly via slight blur + fade
    const trail = document.createElement('canvas');
    const tctx = trail.getContext('2d');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      trail.width = Math.max(320, Math.floor(width * 0.75));
      trail.height = Math.max(240, Math.floor(height * 0.75));
      if (tctx) {
        tctx.setTransform(0.75, 0, 0, 0.75, 0, 0);
        tctx.clearRect(0, 0, width, height);
      }

      if (particles.length === 0) {
        const count = variant === 'hero' ? 540 : 280;
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: 0,
            vy: 0,
            size: 0.65 + Math.random() * 1.35,
            alpha: 0.16 + Math.random() * 0.68,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const spawnInkStream = (
      x: number,
      y: number,
      vx = 0,
      vy = 0,
      count = 10,
      spread = 22
    ) => {
      for (let i = 0; i < count; i++) {
        if (filaments.length > 260) filaments.shift();
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * spread;
        const sx = x + Math.cos(angle) * dist;
        const sy = y + Math.sin(angle) * dist;
        filaments.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: vx * 0.22 + Math.cos(angle) * (0.4 + Math.random() * 0.9),
          vy: vy * 0.22 + Math.sin(angle) * (0.4 + Math.random() * 0.9),
          width: 4 + Math.random() * 14,
          alpha: 0.04 + Math.random() * 0.05,
          life: 0,
          maxLife: 110 + Math.random() * 110,
          indigo: Math.random() > 0.45,
        });
      }
    };

    const seedInitial = () => {
      if (variant === 'hero') {
        spawnInkStream(width * 0.48, height * 0.48, 1.2, -0.5, 22, 36);
        spawnInkStream(width * 0.68, height * 0.36, -0.8, 0.4, 18, 30);
        spawnInkStream(width * 0.34, height * 0.6, 0.7, 0.6, 16, 28);
      } else {
        spawnInkStream(width * 0.4, height * 0.45, 0.8, -0.3, 18, 32);
        spawnInkStream(width * 0.68, height * 0.62, -0.7, -0.4, 16, 28);
      }
    };

    resize();
    seedInitial();

    const curlAngle = (x: number, y: number, t: number) => {
      const nx = x * 0.0024;
      const ny = y * 0.0024;
      return (
        Math.sin(nx * 2.2 + t * 0.28) * Math.cos(ny * 2.1 - t * 0.22) * Math.PI * 2.2 +
        Math.cos(nx * 4.1 - ny * 3.4 + t * 0.18) * 1.5
      );
    };

    const drawStaticFallback = () => {
      ctx.clearRect(0, 0, width, height);
      if (darkMode) {
        for (const p of particles) {
          ctx.fillStyle = `rgba(212, 175, 99, ${(p.alpha * 0.6).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }
      ctx.save();
      ctx.strokeStyle = 'rgba(43, 69, 112, 0.12)';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.filter = 'blur(14px)';
      ctx.beginPath();
      ctx.moveTo(width * 0.22, height * 0.66);
      ctx.bezierCurveTo(
        width * 0.4,
        height * 0.34,
        width * 0.62,
        height * 0.64,
        width * 0.8,
        height * 0.32
      );
      ctx.stroke();
      ctx.restore();
    };

    if (!motionEnabled) {
      drawStaticFallback();
      const onResizeStatic = () => {
        resize();
        drawStaticFallback();
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      const vx = lastPointer ? x - lastPointer.x : 0;
      const vy = lastPointer ? y - lastPointer.y : 0;
      lastPointer = { x, y };

      if (!interacted) {
        interacted = true;
        onInteract?.();
      }

      if (darkMode) {
        for (const p of particles) {
          const dx = p.x - x;
          const dy = p.y - y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 22000 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - distSq / 22000) * 0.6;
            p.vx += (vx * 0.05 + (dx / dist) * 0.42) * force;
            p.vy += (vy * 0.05 + (dy / dist) * 0.42) * force;
          }
        }
      } else if (Math.hypot(vx, vy) > 1.2) {
        spawnInkStream(x, y, vx, vy, 5, 10);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      if (!interacted) {
        interacted = true;
        onInteract?.();
      }

      if (darkMode) {
        for (let i = 0; i < 28; i++) {
          const p = particles[Math.floor(Math.random() * particles.length)];
          const angle = Math.random() * Math.PI * 2;
          const spd = 0.9 + Math.random() * 2.4;
          p.x = x + (Math.random() - 0.5) * 18;
          p.y = y + (Math.random() - 0.5) * 18;
          p.vx = Math.cos(angle) * spd;
          p.vy = Math.sin(angle) * spd;
        }
      } else {
        spawnInkStream(x, y, 0, 0, 22, 26);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('resize', resize);

    const step = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }

      time += 0.012;

      if (darkMode) {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          const angle = curlAngle(p.x, p.y, time);
          p.vx += Math.cos(angle) * 0.032;
          p.vy += Math.sin(angle) * 0.032;
          p.vx *= 0.958;
          p.vy *= 0.958;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          const shimmer = 0.72 + 0.28 * Math.sin(time * 2.4 + p.phase);
          ctx.fillStyle = `rgba(218, 184, 108, ${(p.alpha * shimmer).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tctx) {
        // Slowly dissolve trails into paper
        tctx.globalCompositeOperation = 'destination-out';
        tctx.fillStyle = 'rgba(0, 0, 0, 0.014)';
        tctx.fillRect(0, 0, width, height);
        tctx.globalCompositeOperation = 'source-over';

        if (filaments.length < 28 && Math.random() < 0.05) {
          spawnInkStream(
            width * (0.2 + Math.random() * 0.6),
            height * (0.25 + Math.random() * 0.5),
            Math.cos(time) * 0.7,
            Math.sin(time) * 0.7,
            7,
            18
          );
        }

        tctx.lineCap = 'round';
        tctx.lineJoin = 'round';

        for (let i = filaments.length - 1; i >= 0; i--) {
          const f = filaments[i];
          f.life += 1;
          if (f.life >= f.maxLife) {
            filaments.splice(i, 1);
            continue;
          }

          f.px = f.x;
          f.py = f.y;

          const angle = curlAngle(f.x, f.y, time);
          f.vx += Math.cos(angle) * 0.09;
          f.vy += Math.sin(angle) * 0.09;
          f.vx *= 0.94;
          f.vy *= 0.94;
          f.x += f.vx;
          f.y += f.vy;

          const progress = f.life / f.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const strokeAlpha = f.alpha * fade;
          const color = f.indigo ? '38, 54, 88' : '22, 22, 24';

          tctx.strokeStyle = `rgba(${color}, ${strokeAlpha.toFixed(3)})`;
          tctx.lineWidth = f.width * (0.65 + progress * 0.9);
          tctx.beginPath();
          tctx.moveTo(f.px, f.py);
          tctx.lineTo(f.x, f.y);
          tctx.stroke();
        }

        ctx.clearRect(0, 0, width, height);
        ctx.save();
        ctx.filter = 'blur(8px)';
        ctx.drawImage(trail, 0, 0, width, height);
        ctx.restore();
      }

      raf = window.requestAnimationFrame(step);
    };

    const onVisibility = () => {
      if (!document.hidden && inView && !raf) {
        raf = window.requestAnimationFrame(step);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    if (inView) {
      raf = window.requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [darkMode, motionEnabled, inView, variant, onInteract]);

  return (
    <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
