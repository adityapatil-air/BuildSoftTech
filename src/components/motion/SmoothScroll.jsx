'use client';

// Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger animations stay in sync.
// Off for people who ask for reduced motion, and on admin screens (long forms and tables).
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export default function SmoothScroll() {
  const pathname = usePathname();
  const off = pathname.startsWith('/admin');

  useEffect(() => {
    if (off || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: { offset: -80 },
      // Let textareas, dropdowns, wide tables and the mobile menu scroll on their own.
      prevent: (node) => Boolean(node.closest?.('textarea, select, [data-lenis-prevent], .overflow-x-auto, .table-wrap, #mobile-nav')),
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, [off]);

  // New page: start at the top (or at the #anchor) and re-measure scroll triggers.
  useEffect(() => {
    const { hash } = window.location;
    if (lenis) {
      let target = null;
      try { target = hash ? document.querySelector(hash) : null; } catch { target = null; }
      lenis.scrollTo(target || 0, { immediate: true, offset: target ? -80 : 0, force: true });
    }
    const id = setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}
