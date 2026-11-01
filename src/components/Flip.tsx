'use client';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const BANDS = 10;

/**
 * Image that turns into text on hover (mouse), tap (touch) or Enter/Space (keyboard).
 * With `morph`, the portrait splits into horizontal bands that compress into lines while the text rises.
 * The band layer is mounted after page load so it never competes with the LCP image.
 */
export default function Flip({ className = '', label, panel, children, morph }: { className?: string; label: string; panel: React.ReactNode; children: React.ReactNode; morph?: string }) {
  const [on, setOn] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!morph) return;
    let t: number;
    const go = () => { t = window.setTimeout(() => setArmed(true), 800); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    return () => { clearTimeout(t); removeEventListener('load', go); };
  }, [morph]);
  const body = morph ? (
    <div className="zoom">
      {children}
      {armed && (
        <>
          <span className="cover" aria-hidden="true" />
          <span className="strips" aria-hidden="true" style={{ '--simg': `url(${morph})` } as CSSProperties}>
            {Array.from({ length: BANDS }, (_, k) => <i key={k} className="s" style={{ '--k': k } as CSSProperties} />)}
          </span>
        </>
      )}
    </div>
  ) : children;
  return (
    <div className={`flip ${className}${morph ? ' morph' : ''}${armed ? ' armed' : ''}${on ? ' on' : ''}`} role="button" tabIndex={0} aria-pressed={on} aria-label={label}
      onClick={(e) => { if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') setOn(!on); }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(!on); } else if (e.key === 'Escape') setOn(false); }}
      onBlur={() => setOn(false)}>
      <div className="ph">{body}{morph && <span className="veil" aria-hidden="true" />}</div>
      <div className="panel">{panel}</div>
    </div>
  );
}
