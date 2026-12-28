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
 * Computes a clean background mask in dark mode by flood-filling from outer edges
 * into bright neutral studio wall pixels, then feathering and defringing boundaries.
 */
function buildDarkModePortrait(data: Uint8ClampedArray, w: number, h: number) {
  const total = w * h;
  const isBg = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isStudioWall = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    // Bright neutral off-white wall & light compression shadows
    return luma > 168 && chroma < 32;
  };

  const tryEnqueue = (x: number, y: number) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isStudioWall(idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed flood-fill from top border and left/right borders (upper 82% to avoid blazer edges)
  for (let x = 0; x < w; x++) {
    tryEnqueue(x, 0);
  }
  const sideLimit = Math.floor(h * 0.85);
  for (let y = 0; y < sideLimit; y++) {
    tryEnqueue(0, y);
    tryEnqueue(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) tryEnqueue(x - 1, y);
    if (x + 1 < w) tryEnqueue(x + 1, y);
    if (y > 0) tryEnqueue(x, y - 1);
    if (y + 1 < h) tryEnqueue(x, y + 1);
  }

  // Convert binary mask to float alpha and apply a 2-pass 3x3 feather blur
  let alphaA = new Float32Array(total);
  let alphaB = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    alphaA[i] = isBg[i] ? 0 : 1;
  }

  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - 1);
      const y1 = Math.min(h - 1, y + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - 1);
        const x1 = Math.min(w - 1, x + 1);
        let sum = 0;
        let cnt = 0;
        for (let yy = y0; yy <= y1; yy++) {
          for (let xx = x0; xx <= x1; xx++) {
            sum += alphaA[yy * w + xx];
            cnt++;
          }
        }
        alphaB[y * w + x] = sum / cnt;
      }
    }
    const tmp = alphaA;
    alphaA = alphaB;
    alphaB = tmp;
  }

  // Dark-theme low-key grading & edge matte decontamination
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    const bottomFade = 1 - smoothstep(0.68, 0.98, ny);

    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const i = y * w + x;
      const p = i * 4;

      const sideFade =
        smoothstep(0.02, 0.14, nx) * (1 - smoothstep(0.86, 0.98, nx));
      const topFade = smoothstep(0.01, 0.06, ny);

      // Suppress faint remaining bright edge halos around dark hair/shoulders
      let r = data[p];
      let g = data[p + 1];
      let b = data[p + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);

      let edgeAlpha = alphaA[i];
      if (edgeAlpha > 0 && edgeAlpha < 0.98) {
        // Defringe: unmix bright neutral studio wall (#ECECE8) from boundary pixels
        const fringe = smoothstep(130, 220, luma) * (1 - smoothstep(8, 28, chroma));
        edgeAlpha *= 1 - fringe * 0.72;
        const darkPull = 1 - edgeAlpha;
        r = r * (1 - darkPull * 0.55) + 15 * (darkPull * 0.55);
        g = g * (1 - darkPull * 0.55) + 15 * (darkPull * 0.55);
        b = b * (1 - darkPull * 0.55) + 17 * (darkPull * 0.55);
      }

      const finalAlpha = Math.max(
        0,
        Math.min(1, edgeAlpha * bottomFade * topFade * sideFade)
      );

      // Low-key charcoal (#0F0F11) + antique gold (#D4AF63) cinema grade for Dark Mode
      const normLuma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const satKeep = 0.52;
      const gray = normLuma * 255;
      let nr = gray + (r - gray) * satKeep;
      let ng = gray + (g - gray) * satKeep;
      let nb = gray + (b - gray) * satKeep;

      // Gentle midtone/exposure curve so subject sits naturally inside #0F0F11 lighting
      nr = Math.pow(Math.max(0, nr / 255), 1.15) * 238;
      ng = Math.pow(Math.max(0, ng / 255), 1.16) * 232;
      nb = Math.pow(Math.max(0, nb / 255), 1.2) * 218;

      // Warm antique-gold highlight glaze + #0F0F11 shadow integration
      const hiWeight = smoothstep(0.32, 0.92, normLuma) * 0.14;
      const loWeight = (1 - smoothstep(0.05, 0.45, normLuma)) * 0.22;

      nr = nr * (1 - hiWeight - loWeight) + 212 * hiWeight + 15 * loWeight;
      ng = ng * (1 - hiWeight - loWeight) + 175 * hiWeight + 15 * loWeight;
      nb = nb * (1 - hiWeight - loWeight) + 99 * hiWeight + 17 * loWeight;

      data[p] = Math.max(0, Math.min(255, Math.round(nr)));
      data[p + 1] = Math.max(0, Math.min(255, Math.round(ng)));
      data[p + 2] = Math.max(0, Math.min(255, Math.round(nb)));
      data[p + 3] = Math.round(data[p + 3] * finalAlpha);
    }
  }
}

/**
 * Seamless editorial portrait integration:
 * - Light mode: preserves exact warm #E9E9E6 paper blending.
 * - Dark mode: uses edge flood-fill segmentation, boundary matte defringing,
 *   and low-key #0F0F11 / #D4AF63 color grading for zero halo seams.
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

      if (darkMode) {
        buildDarkModePortrait(data, w, h);
      } else {
        // Bright (Paper) theme: preserved untouched
        const satKeep = 0.62;
        const tintR = 233;
        const tintG = 233;
        const tintB = 228;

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

            const dxFace = (nx - 0.5) / 0.24;
            const dyFace = (ny - 0.43) / 0.27;
            const faceDist = Math.hypot(dxFace, dyFace);

            const dxTorso = (nx - 0.5) / 0.36;
            const dyTorso = (ny - 0.8) / 0.24;
            const torsoDist = Math.hypot(dxTorso, dyTorso);

            const subjectGuard = Math.min(faceDist, torsoDist);
            const outsideCore = smoothstep(0.88, 1.25, subjectGuard);

            const brightMask = smoothstep(194, 232, luma);
            const neutralMask = 1 - smoothstep(10, 26, chroma);
            const bgAlpha = 1 - outsideCore * brightMask * neutralMask;

            const sideFade =
              smoothstep(0.02, 0.16, nx) * (1 - smoothstep(0.84, 0.98, nx));

            const finalAlpha = Math.max(
              0,
              Math.min(1, bgAlpha * bottomFade * topFade * sideFade)
            );

            const nr = luma + (r - luma) * satKeep;
            const ng = luma + (g - luma) * satKeep;
            const nb = luma + (b - luma) * satKeep;

            const gradeMix = 0.07;
            data[idx] = Math.min(255, nr * (1 - gradeMix) + tintR * gradeMix);
            data[idx + 1] = Math.min(255, ng * (1 - gradeMix) + tintG * gradeMix);
            data[idx + 2] = Math.min(255, nb * (1 - gradeMix) + tintB * gradeMix);
            data[idx + 3] = Math.round(data[idx + 3] * finalAlpha);
          }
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

        // Subtle atmospheric depth aura (kept ultra-low & warm gold-charcoal in Dark Mode)
        const aura = ctx.createRadialGradient(
          w * 0.5,
          h * 0.44,
          w * 0.06,
          w * 0.5,
          h * 0.5,
          w * 0.5
        );
        if (darkMode) {
          aura.addColorStop(0, 'rgba(212, 175, 99, 0.07)');
          aura.addColorStop(0.55, 'rgba(28, 28, 32, 0.16)');
          aura.addColorStop(1, 'rgba(15, 15, 17, 0)');
        } else {
          aura.addColorStop(0, 'rgba(43, 69, 112, 0.07)');
          aura.addColorStop(0.65, 'rgba(17, 17, 17, 0.03)');
          aura.addColorStop(1, 'rgba(233, 233, 230, 0)');
        }
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        if (agitateRef.current > 0.01) {
          const contrastBoost = 100 + agitateRef.current * 10;
          ctx.filter = `contrast(${contrastBoost.toFixed(0)}%)`;
        }
        ctx.drawImage(processed, 0, 0, w, h);
        ctx.restore();

        if (motionEnabled && agitateRef.current > 0.015) {
          const px = pointerRef.current.x * w;
          const py = pointerRef.current.y * h;
          const waveR = (1 - agitateRef.current) * w * 0.68 + w * 0.08;
          const sheenColor = darkMode ? '212, 175, 99' : '233, 233, 230';
          const sheen = ctx.createRadialGradient(px, py, waveR * 0.35, px, py, waveR);
          sheen.addColorStop(0, `rgba(${sheenColor}, 0)`);
          sheen.addColorStop(
            0.55,
            `rgba(${sheenColor}, ${(agitateRef.current * 0.24).toFixed(3)})`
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
