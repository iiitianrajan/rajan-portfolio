import { site, about, experience, education, projects, skills, achievements } from '@/data/site';
export const dynamic = 'force-static';
export function GET() {
  const t = [
    `# ${site.name}`, `> ${site.description}`, '',
    `Website: ${site.url}`, `GitHub: ${site.github}`, `LinkedIn: ${site.linkedin}`, `Email: ${site.email}`, '',
    '## About', ...about, '',
    '## Education', ...education.map((e) => `- ${e.name}: ${e.degree}, ${e.period}, ${e.note}`), '',
    '## Experience', ...experience.map((x) => `- ${x.role}, ${x.org} (${x.dates}): ${x.points.join(' ')}`), '',
    '## Projects', ...projects.map((p) => `- ${p.name} (${p.cat}): ${p.desc} Stack: ${p.stack.join(', ') || 'n/a'}. Repo: ${p.href}`), '',
    '## Skills', ...skills.map((s) => `- ${s.group}: ${s.items.join(', ')}`), '',
    '## Achievements', ...achievements.map((a) => `- ${a.title}: ${a.text}`),
  ].join('\n');
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
