import { useEffect, useRef } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useInView } from '../hooks/useInView';

interface SketchCanvasProps {
  id: string;
  className?: string;
}

export function SketchCanvas({ id, className = '' }: SketchCanvasProps) {
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>('120px');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { darkMode, motionEnabled } = usePreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let time = 0;
    let clickCount = 0;

    const pointer = { x: 0.5, y: 0.5, vx: 0, vy: 0, active: false };
    const ripples: { x: number; y: number; r: number; a: number }[] = [];
    const inkDrops: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];
    const stars = Array.from({ length: 160 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.08 + Math.random() * 0.42,
      speed: 0.004 + Math.random() * 0.01,
      size: 0.8 + Math.random() * 2,
      depth: 0.4 + Math.random() * 0.6,
    }));

    const tiles = Array.from({ length: 24 }, (_, idx) => ({
      phase: (idx % 4) * (Math.PI / 2),
      target: (idx % 4) * (Math.PI / 2),
    }));

    const phrases = [
      ['ABU ROAD', 'JAIPUR  '],
      ['ARTISAN ', 'SIH26044'],
      ['STIR THE', 'INK DROP'],
      ['RAJASTHA', 'N INDIA '],
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(200, rect.width);
      height = Math.max(160, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, width);
      const ny = (e.clientY - rect.top) / Math.max(1, height);
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      if (id === 'ink-fluid' && motionEnabled && inkDrops.length < 70) {
        inkDrops.push({
          x: nx * width,
          y: ny * height,
          r: 12,
          vx: pointer.vx * 180,
          vy: pointer.vy * 180,
          a: 0.34,
        });
      }
    };

    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      clickCount += 1;

      if (id === 'monsoon-ripples') {
        ripples.push({ x: px, y: py, r: 4, a: 0.9 });
      } else if (id === 'ink-fluid') {
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI * 2 * i) / 6;
          inkDrops.push({
            x: px,
            y: py,
            r: 20,
            vx: Math.cos(ang) * 1.6,
            vy: Math.sin(ang) * 1.6,
            a: 0.45,
          });
        }
      } else if (id === 'block-loom') {
        const cols = 6;
        const rows = 4;
        const c = Math.min(cols - 1, Math.floor((px / width) * cols));
        const r = Math.min(rows - 1, Math.floor((py / height) * rows));
        const tile = tiles[r * cols + c];
        if (tile) tile.target += Math.PI / 2;
      }
    };

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown);

    const drawFrame = () => {
      const bg = darkMode ? '#141417' : '#EFECE6';
      const ink = darkMode ? '#E9E9E6' : '#111111';
      const accent = darkMode ? '#D4AF63' : '#2B4570';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      if (id === 'ink-fluid') {
        if (inkDrops.length < 14 && motionEnabled && Math.random() < 0.08) {
          inkDrops.push({
            x: width * (0.2 + Math.random() * 0.6),
            y: height * (0.25 + Math.random() * 0.5),
            r: 18,
            vx: Math.cos(time) * 0.6,
            vy: Math.sin(time * 0.8) * 0.6,
            a: 0.25,
          });
        }
        for (let i = inkDrops.length - 1; i >= 0; i--) {
          const d = inkDrops[i];
          d.x += d.vx + Math.sin(d.y * 0.015 + time) * 0.6;
          d.y += d.vy + Math.cos(d.x * 0.015 - time) * 0.6;
          d.vx *= 0.96;
          d.vy *= 0.96;
          d.r += 0.95;
          d.a *= 0.982;
          if (d.a < 0.015) {
            inkDrops.splice(i, 1);
            continue;
          }
          const g = ctx.createRadialGradient(d.x, d.y, 1, d.x, d.y, d.r);
          g.addColorStop(
            0,
            darkMode
              ? `rgba(212, 175, 99, ${d.a.toFixed(3)})`
              : `rgba(43, 69, 112, ${d.a.toFixed(3)})`
          );
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (inkDrops.length === 0) {
          const g = ctx.createRadialGradient(
            width * 0.5,
            height * 0.5,
            10,
            width * 0.5,
            height * 0.5,
            width * 0.32
          );
          g.addColorStop(0, darkMode ? 'rgba(212,175,99,0.22)' : 'rgba(43,69,112,0.18)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, width, height);
        }
      } else if (id === 'sliced-type') {
        const lines = ['STIR', 'THE', 'INK'];
        const slices = 14;
        const fontSize = Math.min(width * 0.22, height * 0.24);
        ctx.font = `600 ${fontSize}px "Uncut Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const sliceH = height / slices;
        for (let s = 0; s < slices; s++) {
          const sy = s * sliceH;
          const distY = Math.abs(sy / height - pointer.y);
          const wave = motionEnabled
            ? Math.sin(time * 2.2 + s * 0.55) * 8 +
              (pointer.active ? Math.exp(-distY * 6) * pointer.vx * 360 : 0)
            : 0;

          ctx.save();
          ctx.beginPath();
          ctx.rect(0, sy, width, sliceH + 0.5);
          ctx.clip();

          // Accent stripe between bands
          if (s % 4 === 1) {
            ctx.fillStyle = accent;
            ctx.fillRect(width * 0.16 + wave, sy + sliceH * 0.35, width * 0.68, 3);
          }

          ctx.fillStyle = ink;
          lines.forEach((word, idx) => {
            ctx.fillText(word, width / 2 + wave, height * (0.24 + idx * 0.26));
          });
          ctx.restore();
        }
      } else if (id === 'monsoon-ripples') {
        if (motionEnabled && ripples.length < 4 && Math.random() < 0.025) {
          ripples.push({
            x: width * (0.15 + Math.random() * 0.7),
            y: height * (0.15 + Math.random() * 0.7),
            r: 4,
            a: 0.75,
          });
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 1.65;
          rp.a *= 0.985;
          if (rp.a < 0.02 || rp.r > Math.max(width, height)) {
            ripples.splice(i, 1);
            continue;
          }
          for (let ring = 0; ring < 3; ring++) {
            const rr = rp.r - ring * 18;
            if (rr <= 0) continue;
            ctx.strokeStyle = darkMode
              ? `rgba(212, 175, 99, ${(rp.a * (1 - ring * 0.25)).toFixed(3)})`
              : `rgba(43, 69, 112, ${(rp.a * (1 - ring * 0.25)).toFixed(3)})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rr, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      } else if (id === 'orbital-flock') {
        const cx = width * (0.5 + (pointer.x - 0.5) * 0.28);
        const cy = height * (0.5 + (pointer.y - 0.5) * 0.28);
        for (const st of stars) {
          if (motionEnabled) st.angle += st.speed;
          const x = cx + Math.cos(st.angle) * width * st.dist;
          const y = cy + Math.sin(st.angle * 1.05) * height * st.dist * 0.72;
          ctx.fillStyle = st.depth > 0.75 ? accent : ink;
          ctx.globalAlpha = 0.28 + st.depth * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, st.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (id === 'block-loom') {
        const cols = 6;
        const rows = 4;
        const cellW = width / cols;
        const cellH = height / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const tile = tiles[r * cols + c];
            if (motionEnabled) {
              tile.phase += (tile.target - tile.phase) * 0.12;
              if (Math.floor(time * 0.7) % 8 === (r + c) % 8 && Math.random() < 0.008) {
                tile.target += Math.PI / 2;
              }
            }
            const x = c * cellW + cellW / 2;
            const y = r * cellH + cellH / 2;
            const rad = Math.min(cellW, cellH) * 0.42;

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(tile.phase);
            ctx.fillStyle = (r + c) % 3 === 0 ? accent : ink;
            ctx.globalAlpha = (r + c) % 2 === 0 ? 0.88 : 0.22;
            ctx.beginPath();
            ctx.moveTo(-rad, -rad);
            ctx.arc(-rad, -rad, rad * 2, 0, Math.PI / 2);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }
        ctx.globalAlpha = 1;
      } else if (id === 'split-flap') {
        const pair =
          phrases[(clickCount + (motionEnabled ? Math.floor(time / 3.2) : 0)) % phrases.length];
        const cols = 8;
        const padX = width * 0.08;
        const padY = height * 0.22;
        const tileW = (width - padX * 2) / cols - 6;
        const tileH = (height - padY * 2) / 2 - 8;

        ctx.font = `600 ${Math.min(tileW * 0.65, tileH * 0.56)}px "Uncut Sans", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        pair.forEach((rowStr, rIdx) => {
          for (let c = 0; c < cols; c++) {
            const ch = rowStr[c] || ' ';
            const tx = padX + c * (tileW + 6);
            const ty = padY + rIdx * (tileH + 14);
            ctx.fillStyle = darkMode ? '#222226' : '#181817';
            ctx.fillRect(tx, ty, tileW, tileH);
            ctx.fillStyle = ch === ' ' ? 'transparent' : rIdx === 1 ? '#D4AF63' : '#E9E9E6';
            ctx.fillText(ch, tx + tileW / 2, ty + tileH / 2 + 1);
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(tx, ty + tileH / 2 - 0.5, tileW, 1);
          }
        });
      }
    };

    const tick = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      time += 0.016;
      drawFrame();
      if (motionEnabled) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    drawFrame();
    if (motionEnabled && inView) {
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [id, darkMode, motionEnabled, inView]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
