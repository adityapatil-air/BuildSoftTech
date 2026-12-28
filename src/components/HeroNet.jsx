'use client';

// Slowly turning yellow net behind the navy hero bands; it leans towards the mouse. Drawn on a
// plain canvas, so it needs no 3D library. It starts once the page is idle, rests while off
// screen or in a background tab, and is skipped on phones and for reduced motion.
import { useEffect, useRef } from 'react';

const PRESETS = { home: { points: 13, reach: 23, spacing: 16 }, page: { points: 10, reach: 21, spacing: 18 } };
const FRAME = 1000 / 30;
const LEVELS = 6;
const ZOOM = 1 / Math.tan((12.5 * Math.PI) / 180); // 25° field of view

function makePoints({ points, spacing }) {
  const list = [];
  for (let i = 0; i <= points; i += 1) {
    for (let j = 0; j <= points; j += 1) {
      const x = (i - points / 2) * spacing;
      const z = (j - points / 2 + (i % 2) / 2) * spacing;
      list.push({ radius: Math.hypot(x, z), angle: Math.atan2(z, x), y: Math.random() * 6 - 3, speed: (Math.random() * 4 - 2) * 0.0006 });
    }
  }
  return list;
}

export default function HeroNet({ variant = 'page' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 640) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const { reach } = PRESETS[variant];
    const net = makePoints(PRESETS[variant]);
    const eye = { x: 50, y: 100, z: 150 };
    const goal = { x: 50, y: 100 };
    let width = 0; let height = 0; let raf = 0; let last = 0; let onScreen = false;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth; height = canvas.clientHeight;
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const draw = () => {
      eye.x += (goal.x - eye.x) * 0.04;
      eye.y += (goal.y - eye.y) * 0.04;
      // Camera at `eye` looking at the centre: forward f, right r, up u.
      const len = Math.hypot(eye.x, eye.y, eye.z);
      const f = [-eye.x / len, -eye.y / len, -eye.z / len];
      const flat = Math.hypot(f[0], f[2]);
      const r = [-f[2] / flat, 0, f[0] / flat];
      const u = [-r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1]];
      const size = (height / 2) * ZOOM;
      for (const p of net) {
        p.angle += p.speed;
        p.x = Math.cos(p.angle) * p.radius; p.z = Math.sin(p.angle) * p.radius;
        const dx = p.x - eye.x; const dy = p.y - eye.y; const dz = p.z - eye.z;
        p.depth = dx * f[0] + dy * f[1] + dz * f[2];
        p.sx = width / 2 + ((dx * r[0] + dz * r[2]) / p.depth) * size;
        p.sy = height / 2 - ((dx * u[0] + dy * u[1] + dz * u[2]) / p.depth) * size;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = '#e3942d'; ctx.fillStyle = '#e3942d'; ctx.lineWidth = 1;
      const lines = Array.from({ length: LEVELS }, () => []);
      for (let a = 0; a < net.length; a += 1) {
        const p = net[a];
        if (p.depth < 1) continue;
        for (let b = a + 1; b < net.length; b += 1) {
          const q = net[b];
          const d2 = (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2;
          if (d2 < reach * reach && q.depth >= 1) lines[Math.floor((1 - Math.sqrt(d2) / reach) * LEVELS * 0.999)].push(p, q);
        }
      }
      lines.forEach((ends, level) => {
        ctx.globalAlpha = (level + 1) / LEVELS;
        ctx.beginPath();
        for (let i = 0; i < ends.length; i += 2) { ctx.moveTo(ends[i].sx, ends[i].sy); ctx.lineTo(ends[i + 1].sx, ends[i + 1].sy); }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.beginPath();
      for (const p of net) {
        if (p.depth < 1) continue;
        const dot = (0.3 / p.depth) * size;
        ctx.moveTo(p.sx + dot, p.sy); ctx.arc(p.sx, p.sy, dot, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME - 2) return;
      last = now;
      draw();
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const onMouse = (e) => {
      goal.x = 50 + (e.clientX / window.innerWidth - 0.5) * 100;
      goal.y = 100 - (e.clientY / window.innerHeight - 0.5) * 50;
    };

    const sizes = new ResizeObserver(() => { resize(); draw(); });
    const views = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    const start = () => {
      sizes.observe(canvas); views.observe(canvas);
      document.addEventListener('visibilitychange', update);
      window.addEventListener('mousemove', onMouse, { passive: true });
      canvas.style.opacity = '1';
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 300);

    return () => {
      (window.cancelIdleCallback || window.clearTimeout)(idle);
      cancelAnimationFrame(raf);
      sizes.disconnect(); views.disconnect();
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('mousemove', onMouse);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />;
}
