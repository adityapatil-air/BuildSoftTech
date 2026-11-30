'use client';

// Interactive Vanta.js NET background (three.js) for the navy hero bands; it follows the mouse.
// Loaded only in the browser, and skipped on small screens and for reduced motion, where the
// navy grid underneath stays as the background.
import { useEffect, useRef } from 'react';

const PRESETS = {
  home: { points: 13, maxDistance: 23, spacing: 16, showDots: true },
  page: { points: 10, maxDistance: 21, spacing: 18, showDots: true },
};

export default function VantaBg({ variant = 'page' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 640) return undefined;
    let effect = null;
    let cancelled = false;
    (async () => {
      const [THREE, { default: NET }] = await Promise.all([import('three'), import('vanta/dist/vanta.net.min')]);
      if (cancelled || !ref.current) return;
      effect = NET({
        el: ref.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        scale: 1,
        scaleMobile: 1,
        color: 0xe3942d,
        backgroundColor: 0x163056,
        ...PRESETS[variant],
      });
      ref.current.style.opacity = '1';
    })().catch(() => {});
    return () => { cancelled = true; effect?.destroy(); };
  }, [variant]);

  return <div ref={ref} aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-1000" />;
}
