import { site } from '@/data/site';

const lines: [string, string][] = [
  ['$ portfolio --user rajan kumar', ''],
  ['✓ frontend   react · next.js · typescript', 'ok'],
  ['✓ backend    node · express · mongodb', 'ok'],
  ['✓ ai         rag · agents · llms', 'ok'],
  ['→ system ready', 'go'],
];

// Server component, pure CSS timeline (~3.4s): terminal boot → name reveal → exit. Ends by itself even if JS fails.
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="term">
        {lines.map(([t, c], i) => <p key={t} className={c} style={{ '--d': `${0.15 + i * 0.25}s` } as React.CSSProperties}>{t}</p>)}
      </div>
      <div className="ident">
        <p className="nm"><span>{site.name}</span></p>
        <span className="ln" />
        <p className="rl">Full-Stack Developer · AI Engineer</p>
      </div>
    </div>
  );
}
