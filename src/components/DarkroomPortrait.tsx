import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useInView } from '../hooks/useInView';

interface DarkroomPortraitProps {
  src: string;
  alt: string;
  className?: string;
  parallaxOffset?: { x: number; y: number };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Seamless editorial portrait integration:
 * 1. Keys out neutral light studio backdrop outside the protected face/torso core so the
 *    subject melts cleanly into both #E9E9E6 paper and #0F0F11 dark charcoal.
 * 2. Applies muted cinema/silver-gelatin color harmony & soft bottom/edge feathering.
 * 3. Adds subtle depth parallax and interactive darkroom-tray developer ripples on hover/tap.
 */
export function DarkroomPortrait({
  src,
  alt,
  className = '',
  parallaxOffset = { x: 0, y: 0 },
}: DarkroomPortraitProps) {
  const { motionEnabled, darkMode } = usePreferences();
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>('140px');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  const agitateRef = useRef(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const processedRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const startLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let raf = 0;

    const buildProcessedPortrait = (img: HTMLImageElement, w: number, h: number) => {
      if (w < 10 || h < 10 || !img.naturalWidth) return;
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      if (!octx) return;

      // Cover crop centered slightly higher to preserve hair volume cleanly
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = w / h;
      let drawW = w;
      let drawH = h;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > boxAspect) {
        drawH = h;
        drawW = h * imgAspect;
        offsetX = (w - drawW) * 0.5;
      } else {
        drawW = w;
        drawH = w / imgAspect;
        offsetY = (h - drawH) * 0.25;
      }

      octx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;

      // Editorial palette harmony: subtly shift highlights/shadows toward paper or charcoal
      const satKeep = darkMode ? 0.58 : 0.62;
      const tintR = darkMode ? 218 : 233;
      const tintG = darkMode ? 196 : 233;
      const tintB = darkMode ? 156 : 228;

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        const bottomFade = 1 - smoothstep(0.72, 0.99, ny);
        const topFade = smoothstep(0.01, 0.08, ny);

        for (let x = 0; x < w; x++) {
          const nx = x / w;
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);

          // Protect inner face, hair core, and chest area from backdrop keying
          const dxFace = (nx - 0.5) / 0.24;
          const dyFace = (ny - 0.43) / 0.27;
          const faceDist = Math.hypot(dxFace, dyFace);

          const dxTorso = (nx - 0.5) / 0.36;
          const dyTorso = (ny - 0.8) / 0.24;
          const torsoDist = Math.hypot(dxTorso, dyTorso);

          const subjectGuard = Math.min(faceDist, torsoDist);
          const outsideCore = smoothstep(0.88, 1.25, subjectGuard);

          // Smoothly remove neutral bright studio backdrop (#ECECE8)
          const brightMask = smoothstep(194, 232, luma);
          const neutralMask = 1 - smoothstep(10, 26, chroma);
          const bgAlpha = 1 - outsideCore * brightMask * neutralMask;

          // Soft perimeter vignette so shoulders blend into paper/dark background
          const sideFade =
            smoothstep(0.02, 0.16, nx) * (1 - smoothstep(0.84, 0.98, nx));

          const finalAlpha = Math.max(
            0,
            Math.min(1, bgAlpha * bottomFade * topFade * sideFade)
          );

          // Subtle tonal grading for unified art-direction across light & dark modes
          const nr = luma + (r - luma) * satKeep;
          const ng = luma + (g - luma) * satKeep;
          const nb = luma + (b - luma) * satKeep;

          const gradeMix = darkMode ? 0.08 : 0.07;
          data[idx] = Math.min(255, nr * (1 - gradeMix) + tintR * gradeMix);
          data[idx + 1] = Math.min(255, ng * (1 - gradeMix) + tintG * gradeMix);
          data[idx + 2] = Math.min(255, nb * (1 - gradeMix) + tintB * gradeMix);
          data[idx + 3] = Math.round(data[idx + 3] * finalAlpha);
        }
      }

      octx.putImageData(imgData, 0, 0);
      processedRef.current = off;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(120, Math.floor(rect.width * dpr));
      const h = Math.max(140, Math.floor(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;
      if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
        buildProcessedPortrait(imgRef.current, w, h);
      }
    };

    const draw = () => {
      if (disposed) return;
      const w = canvas.width;
      const h = canvas.height;
      const processed = processedRef.current;

      if (processed && w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        // Soft atmospheric depth aura behind subject
        const aura = ctx.createRadialGradient(
          w * 0.5,
          h * 0.48,
          w * 0.08,
          w * 0.5,
          h * 0.52,
          w * 0.48
        );
        if (darkMode) {
          aura.addColorStop(0, 'rgba(212, 175, 99, 0.14)');
          aura.addColorStop(0.6, 'rgba(43, 69, 112, 0.08)');
          aura.addColorStop(1, 'rgba(15, 15, 17, 0)');
        } else {
          aura.addColorStop(0, 'rgba(43, 69, 112, 0.07)');
          aura.addColorStop(0.65, 'rgba(17, 17, 17, 0.03)');
          aura.addColorStop(1, 'rgba(233, 233, 230, 0)');
        }
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);

        // Draw processed subject
        ctx.save();
        if (agitateRef.current > 0.01) {
          const contrastBoost = 100 + agitateRef.current * 10;
          ctx.filter = `contrast(${contrastBoost.toFixed(0)}%)`;
        }
        ctx.drawImage(processed, 0, 0, w, h);
        ctx.restore();

        // Darkroom liquid wave ripple on pointer stir or tap
        if (motionEnabled && agitateRef.current > 0.015) {
          const px = pointerRef.current.x * w;
          const py = pointerRef.current.y * h;
          const waveR = (1 - agitateRef.current) * w * 0.68 + w * 0.08;
          const sheenColor = darkMode ? '212, 175, 99' : '233, 233, 230';
          const sheen = ctx.createRadialGradient(px, py, waveR * 0.35, px, py, waveR);
          sheen.addColorStop(0, `rgba(${sheenColor}, 0)`);
          sheen.addColorStop(
            0.55,
            `rgba(${sheenColor}, ${(agitateRef.current * 0.28).toFixed(3)})`
          );
          sheen.addColorStop(1, `rgba(${sheenColor}, 0)`);
          ctx.fillStyle = sheen;
          ctx.fillRect(0, 0, w, h);
        }
      }

      if (!motionEnabled || !inView || document.hidden || agitateRef.current <= 0.01) {
        raf = 0;
        return;
      }

      agitateRef.current = Math.max(0, agitateRef.current - 0.014);
      raf = window.requestAnimationFrame(draw);
    };

    startLoopRef.current = () => {
      if (!raf && !disposed) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    imgRef.current = img;
    img.onload = () => {
      if (disposed) return;
      resize();
      setCanvasReady(true);
      draw();
    };
    img.src = src;

    window.addEventListener('resize', resize);

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [src, darkMode, motionEnabled, inView]);

  const stir = (clientX: number, clientY: number, amount: number) => {
    if (!wrapRef.current || !motionEnabled) return;
    const rect = wrapRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: (clientX - rect.left) / Math.max(1, rect.width),
      y: (clientY - rect.top) / Math.max(1, rect.height),
    };
    agitateRef.current = Math.min(1, Math.max(agitateRef.current, amount));
    startLoopRef.current?.();
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => stir(e.clientX, e.clientY, 0.52)}
      onPointerDown={(e) => stir(e.clientX, e.clientY, 0.95)}
      data-cursor="expand"
      className={`relative overflow-visible transition-transform duration-300 ease-out ${className}`}
      style={{
        transform: motionEnabled
          ? `translate3d(${parallaxOffset.x.toFixed(1)}px, ${parallaxOffset.y.toFixed(1)}px, 0)`
          : undefined,
      }}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
          canvasReady ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          maskImage:
            'radial-gradient(ellipse 84% 88% at 50% 45%, #000 58%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 84% 88% at 50% 45%, #000 58%, transparent 100%)',
        }}
        loading="lazy"
      />
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 h-full w-full block transition-opacity duration-500 ${
          canvasReady ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
