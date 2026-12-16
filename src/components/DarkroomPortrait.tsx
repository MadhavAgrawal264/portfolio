import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useInView } from '../hooks/useInView';

interface DarkroomPortraitProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Monochrome darkroom-tray reveal: stirring with pointer or tapping agitates a liquid
 * chemical wash over the portrait before it settles back into crisp silver-gelatin contrast.
 */
export function DarkroomPortrait({ src, alt, className = '' }: DarkroomPortraitProps) {
  const { motionEnabled } = usePreferences();
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>('120px');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  const agitateRef = useRef(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!motionEnabled) {
      setCanvasReady(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let raf = 0;
    let time = 0;
    const img = new Image();
    img.src = src;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(100, Math.floor(rect.width * dpr));
      canvas.height = Math.max(120, Math.floor(rect.height * dpr));
    };

    img.onload = () => {
      if (disposed) return;
      resize();
      setCanvasReady(true);
    };

    window.addEventListener('resize', resize);

    const draw = () => {
      if (disposed) return;
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }

      time += 0.02;
      agitateRef.current = Math.max(0, agitateRef.current - 0.012);

      const w = canvas.width;
      const h = canvas.height;
      if (img.complete && img.naturalWidth > 0 && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.filter = `grayscale(100%) contrast(${106 + agitateRef.current * 14}%)`;
        ctx.drawImage(img, 0, 0, w, h);
        ctx.restore();

        // Organic rectangular-soft darkroom print edge vignette (no hard circle cut)
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        const px = pointerRef.current.x * w;
        const py = pointerRef.current.y * h;
        const shiftX = (px - w * 0.5) * 0.06;
        const shiftY = (py - h * 0.5) * 0.06;
        const pulse = Math.sin(time * 2.1) * 0.02 + agitateRef.current * 0.07;

        const gradH = ctx.createLinearGradient(0, 0, w, 0);
        gradH.addColorStop(0, 'rgba(0,0,0,0)');
        gradH.addColorStop(0.14 + pulse * 0.25, 'rgba(0,0,0,1)');
        gradH.addColorStop(0.86 - pulse * 0.25, 'rgba(0,0,0,1)');
        gradH.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradH;
        ctx.fillRect(0, 0, w, h);

        const gradV = ctx.createLinearGradient(0, 0, 0, h);
        gradV.addColorStop(0, 'rgba(0,0,0,0)');
        gradV.addColorStop(0.12, 'rgba(0,0,0,1)');
        gradV.addColorStop(0.82, 'rgba(0,0,0,1)');
        gradV.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradV;
        ctx.fillRect(shiftX * 0.2, shiftY * 0.2, w, h);
        ctx.restore();

        // Developer tray ripple sheen on stir/tap
        if (agitateRef.current > 0.02) {
          const waveR = (1 - agitateRef.current) * w * 0.72 + w * 0.1;
          const sheen = ctx.createRadialGradient(px, py, waveR * 0.35, px, py, waveR);
          sheen.addColorStop(0, 'rgba(233, 233, 230, 0)');
          sheen.addColorStop(
            0.55,
            `rgba(233, 233, 230, ${(agitateRef.current * 0.34).toFixed(3)})`
          );
          sheen.addColorStop(1, 'rgba(233, 233, 230, 0)');
          ctx.fillStyle = sheen;
          ctx.fillRect(0, 0, w, h);
        }
      }

      raf = window.requestAnimationFrame(draw);
    };

    if (inView) {
      raf = window.requestAnimationFrame(draw);
    }

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [src, motionEnabled, inView]);

  const stir = (clientX: number, clientY: number, amount: number) => {
    if (!wrapRef.current || !motionEnabled) return;
    const rect = wrapRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: (clientX - rect.left) / Math.max(1, rect.width),
      y: (clientY - rect.top) / Math.max(1, rect.height),
    };
    agitateRef.current = Math.min(1, Math.max(agitateRef.current, amount));
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => stir(e.clientX, e.clientY, 0.55)}
      onPointerDown={(e) => stir(e.clientX, e.clientY, 0.95)}
      data-cursor="expand"
      className={`relative overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover grayscale transition-opacity duration-300 ${
          motionEnabled && canvasReady ? 'opacity-0' : 'opacity-100'
        }`}
        loading="lazy"
      />
      {motionEnabled && (
        <canvas
          ref={canvasRef}
          className={`pointer-events-none absolute inset-0 h-full w-full block transition-opacity duration-300 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
