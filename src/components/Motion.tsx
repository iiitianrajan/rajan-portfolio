'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | undefined; let tick: ((t: number) => void) | undefined;
    const off: Array<() => void> = [];
    let tl: gsap.core.Timeline | undefined;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ start: 80, end: 'max', toggleClass: { targets: '[data-nav]', className: 'scrolled' } });
      if (reduce) return;
      gsap.set('.veil', { display: 'block', transformOrigin: 'top' });
      tl = gsap.timeline({ delay: document.documentElement.classList.contains('intro') ? 2.6 : 0.05, defaults: { ease: 'power3.out' } });
      tl.addLabel('image')
        .to('.veil', { scaleY: 0, duration: 1.3, ease: 'power4.inOut' }, 'image')
        .fromTo('.heroImg .zoom', { scale: 1.3 }, { scale: 1.12, duration: 2 }, 'image')
        .addLabel('type', 'image+=0.5')
        .from('[data-word]', { yPercent: 115, duration: 1.2, stagger: 0.12 }, 'type')
        .from('[data-hero]', { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 'type+=0.3')
        .from('[data-nav]', { y: -30, opacity: 0, duration: 0.9 }, 'type+=0.4');
      if (document.documentElement.classList.contains('intro')) {
        const skip = () => { const l = document.querySelector<HTMLElement>('.loader'); if (l) l.style.display = 'none'; tl?.delay(0.05); };
        addEventListener('pointerdown', skip, { once: true }); addEventListener('keydown', skip, { once: true });
        off.push(() => { removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); });
      }
      if (matchMedia('(min-width: 900px)').matches) gsap.fromTo('.heroImg .zoom', { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
        gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.utils.toArray<HTMLElement>('[data-rule]').forEach((r) =>
        gsap.from(r, { scaleX: 0, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: r, start: 'top 90%', once: true } }));
      const stage = document.querySelector('.stage');
      if (stage && matchMedia('(hover: hover)').matches) {
        const qx = gsap.quickTo('.heroImg .zoom', 'x', { duration: 0.8, ease: 'power3' });
        const qy = gsap.quickTo('.heroImg .zoom', 'y', { duration: 0.8, ease: 'power3' });
        const mv = (e: Event) => { const r = stage.getBoundingClientRect(); const p = e as PointerEvent; qx(((p.clientX - r.left) / r.width - 0.5) * 20); qy(((p.clientY - r.top) / r.height - 0.5) * 14); };
        const lv = () => { qx(0); qy(0); };
        stage.addEventListener('pointermove', mv); stage.addEventListener('pointerleave', lv);
        off.push(() => { stage.removeEventListener('pointermove', mv); stage.removeEventListener('pointerleave', lv); });
      }
    });
    if (!reduce) {
      lenis = new Lenis({ anchors: { duration: 1.4 } });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }
    return () => { off.forEach((f) => f()); ctx.revert(); if (tick) gsap.ticker.remove(tick); lenis?.destroy(); };
  }, []);
  return null;
}
