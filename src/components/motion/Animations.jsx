'use client';

// GSAP motion for the public pages:
//  - hero: headline words rise in, then the rest of the hero fades up in sequence
//  - sections: headings, cards and tables fade up as they scroll into view
//  - numbers marked data-count count up; cards tilt slightly toward the cursor
// Everything is visible in the HTML, so nothing stays hidden if JavaScript is slow or off.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const SCOPE = 'main section:not([data-hero])';
const REVEAL = ['h2', '.paper-card', '.course-card', '.rounded-xl.border', 'ul.grid > li', 'ol > li']
  .map((s) => `${SCOPE} ${s}`).join(', ');

export default function Animations() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/admin') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const splits = [];
    const cleanups = [];

    const ctx = gsap.context(() => {
      // Hero entrance
      document.querySelectorAll('[data-hero]').forEach((hero) => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        const h1 = hero.querySelector('h1');
        if (h1) {
          const split = new SplitText(h1, { type: 'words', mask: 'words' });
          splits.push(split);
          tl.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.045 }, 0.1);
        }
        const items = hero.querySelectorAll('[data-hero-item]');
        if (items.length) tl.from(items, { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.35);
        const pop = hero.querySelectorAll('[data-hero-pop]');
        if (pop.length) {
          tl.from(pop, { y: 40, scale: 0.96, autoAlpha: 0, duration: 0.9 }, 0.45);
          tl.from(hero.querySelectorAll('[data-hero-pop] li'), { x: 24, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 0.75);
        }
      });

      // Scroll reveals, batched so a row of cards staggers together. Items nested inside a
      // card that is itself revealed are skipped.
      const targets = gsap.utils.toArray(REVEAL).filter((el) => !el.parentElement.closest('.paper-card, .course-card'));
      gsap.set(targets, { y: 28, autoAlpha: 0 });
      ScrollTrigger.batch(targets, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.75, ease: 'power3.out', stagger: 0.07, overwrite: true }),
      });

      // Count-up numbers ("45+", "20+ yrs", "7")
      document.querySelectorAll('[data-count]').forEach((el) => {
        const m = el.textContent.match(/^(\D*)(\d[\d,]*)(.*)$/);
        if (!m) return;
        const end = Number(m[2].replace(/,/g, ''));
        const obj = { v: 0 };
        // The real number stays in place until the counter starts.
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = `${m[1]}${Math.round(obj.v).toLocaleString('en-IN')}${m[3]}`; },
          }),
        });
      });

      // Cards tilt slightly toward the cursor (mouse only)
      if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.course-card, a.paper-card').forEach((card) => {
          const move = (e) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(card, { rotateY: x * 6, rotateX: -y * 6, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
          };
          const leave = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
          card.addEventListener('pointermove', move);
          card.addEventListener('pointerleave', leave);
          cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
        });
      }
    });

    return () => {
      cleanups.forEach((f) => f());
      ctx.revert();
      splits.forEach((s) => s.revert());
    };
  }, [pathname]);

  return null;
}
