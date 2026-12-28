import { useEffect, useRef, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { useInView } from '../hooks/useInView';

interface WaterRippleImageProps {
  src: string;
  alt: string;
  className?: string;
  onStir?: () => void;
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D uTex;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uImgRes;
  uniform vec4 uWaves[6];
  uniform float uDissolve;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec2 coverUv(vec2 uv, vec2 boxRes, vec2 texRes) {
    float boxAspect = boxRes.x / max(1.0, boxRes.y);
    float texAspect = texRes.x / max(1.0, texRes.y);
    vec2 scale = vec2(1.0);
    if (texAspect > boxAspect) {
      scale.x = boxAspect / texAspect;
    } else {
      scale.y = texAspect / boxAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
    vec2 totalOffset = vec2(0.0);

    for (int i = 0; i < 6; i++) {
      vec4 w = uWaves[i];
      if (w.w > 0.001) {
        float age = uTime - w.z;
        if (age > 0.0 && age < 2.2) {
          vec2 delta = (uv - w.xy) * aspect;
          float dist = length(delta);
          float radius = age * 0.42;
          float band = exp(-pow((dist - radius) * 14.0, 2.0));
          float ring = sin((dist - radius) * 38.0) * band * exp(-age * 1.45) * w.w;
          vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);
          totalOffset += dir * ring * 0.018;
        }
      }
    }

    // Subtle organic ink-cloud dissolve during slide switches
    float n = noise(uv * 5.5 + vec2(uTime * 0.25)) * 0.65 + noise(uv * 11.0) * 0.35;
    vec2 baseUv = coverUv(uv, uRes, uImgRes);
    vec2 sampleUv = clamp(baseUv + totalOffset + vec2(uDissolve * (n - 0.5) * 0.05), 0.0, 1.0);
    vec4 color = texture2D(uTex, sampleUv);
    color.rgb *= 1.0 - uDissolve * 0.14;
    gl_FragColor = color;
  }
`;

export function WaterRippleImage({
  src,
  alt,
  className = '',
  onStir,
}: WaterRippleImageProps) {
  const { motionEnabled } = usePreferences();
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>('120px');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  // Store wave impulses & slide dissolve state in refs so shader reads 60fps without re-renders
  const wavesRef = useRef<Float32Array>(new Float32Array(6 * 4));
  const waveIndexRef = useRef(0);
  const timeRef = useRef(0);
  const dissolveRef = useRef(0);
  const lastMoveRef = useRef(0);
  const stirredRef = useRef(false);

  useEffect(() => {
    dissolveRef.current = 1.0;
  }, [src]);

  useEffect(() => {
    if (!motionEnabled) {
      setWebglReady(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let texLoaded = false;
    let imgW = 1600;
    let imgH = 900;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      imgW = img.naturalWidth || 1600;
      imgH = img.naturalHeight || 900;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texLoaded = true;
      setWebglReady(true);
    };
    img.src = src;

    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uImgRes = gl.getUniformLocation(prog, 'uImgRes');
    const uWaves = gl.getUniformLocation(prog, 'uWaves');
    const uDissolve = gl.getUniformLocation(prog, 'uDissolve');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(10, Math.floor(rect.width * dpr));
      const h = Math.max(10, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let prevTs = performance.now();

    const render = (now: number) => {
      if (disposed) return;
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }

      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;
      timeRef.current += dt;
      dissolveRef.current = Math.max(0, dissolveRef.current - dt * 2.1);

      if (texLoaded) {
        resize();
        gl.uniform1f(uTime, timeRef.current);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uImgRes, imgW, imgH);
        gl.uniform4fv(uWaves, wavesRef.current);
        gl.uniform1f(uDissolve, dissolveRef.current);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      raf = window.requestAnimationFrame(render);
    };

    if (inView) {
      raf = window.requestAnimationFrame(render);
    }

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src, motionEnabled, inView]);

  const addWave = (clientX: number, clientY: number, strength: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const u = (clientX - rect.left) / Math.max(1, rect.width);
    const v = (clientY - rect.top) / Math.max(1, rect.height);
    const idx = waveIndexRef.current % 6;
    waveIndexRef.current += 1;
    wavesRef.current[idx * 4 + 0] = u;
    wavesRef.current[idx * 4 + 1] = v;
    wavesRef.current[idx * 4 + 2] = timeRef.current;
    wavesRef.current[idx * 4 + 3] = strength;

    if (!stirredRef.current) {
      stirredRef.current = true;
      onStir?.();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled) return;
    const now = performance.now();
    if (now - lastMoveRef.current < 55) return;
    lastMoveRef.current = now;
    addWave(e.clientX, e.clientY, 0.85);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled) return;
    addWave(e.clientX, e.clientY, 1.35);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      data-cursor="expand"
      className={`relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-2)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
          motionEnabled && webglReady ? 'opacity-0' : 'opacity-100'
        }`}
        loading="lazy"
      />
      {motionEnabled && (
        <canvas
          ref={canvasRef}
          className={`pointer-events-none absolute inset-0 h-full w-full block transition-opacity duration-300 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
