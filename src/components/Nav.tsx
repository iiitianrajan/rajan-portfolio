'use client';
import { site } from '@/data/site';
import { useEffect, useRef, useState } from 'react';

const links = [['about', 'About'], ['education', 'Education'], ['experience', 'Experience'], ['skills', 'Skills'], ['projects', 'Projects'], ['achievements', 'Achievements']] as const;
const Roll = ({ t }: { t: string }) => <span className="roll"><span>{t}</span><span aria-hidden="true">{t}</span></span>;

export default function Nav() {
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...links.map((l) => l[0]), 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const place = () => {
      const b = box.current; const a = b?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      b?.style.setProperty('--x', (a?.offsetLeft ?? 0) + 'px');
      b?.style.setProperty('--w', (a?.offsetWidth ?? 0) + 'px');
    };
    place(); addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); document.documentElement.classList.remove('menu-open'); };
  }, [open]);

  return (
    <>
      <nav className="nav" aria-label="Primary" data-nav>
        <a className="brand" href="#top">{site.name}</a>
        <div className="links" ref={box}>
          <span className="ind" aria-hidden="true" />
          {links.map(([id, t]) => (
            <a key={id} className="l" data-id={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}><Roll t={t} /><span className="arr" aria-hidden="true">↗</span></a>
          ))}
        </div>
        <a className="l talk" href="#contact" aria-current={active === 'contact' ? 'true' : undefined}><Roll t="Let's talk" /></a>
        <button className="menu mono" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </nav>
      <div id="sheet" className={`sheet${open ? ' open' : ''}`} inert={!open} data-lenis-prevent>
        {[...links, ['contact', "Let's talk"] as const].map(([id, t], i) => (
          <a key={id} href={`#${id}`} style={{ '--i': i } as React.CSSProperties} onClick={() => setOpen(false)}>{t}</a>
        ))}
      </div>
    </>
  );
}
