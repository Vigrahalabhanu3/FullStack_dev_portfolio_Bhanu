import type { CSSProperties } from 'react';
import { Layers, GitBranch, ClipboardList, Code2, Bot, CheckCircle2, Monitor, Cloud, Database, GraduationCap, ShoppingCart, Wrench, ArrowRight, type LucideIcon } from 'lucide-react';
import { roadmapStages, roadmapProjects } from '../data/engineeringRoadmap';
const icons: Record<string, LucideIcon> = { foundation: Layers, cycle: GitBranch, plan: ClipboardList, code: Code2, ai: Bot, test: CheckCircle2, design: Monitor, cloud: Cloud, database: Database, education: GraduationCap, shop: ShoppingCart };
const toolAssets: Record<string, string> = {
  React: '/skills/react.svg', 'Node.js': '/skills/nodejs.svg', MongoDB: '/skills/mongodb.svg',
  'VS Code': '/skills/vscode.svg', Postman: '/skills/postman.svg',
  Figma: '/brands/figma.svg', 'Draw.io': '/brands/drawio.svg',
  'Cursor AI': '/brands/cursor.svg', Windsurf: '/brands/windsurf.svg', Ollama: '/brands/ollama.svg',
  'Claude Code': '/brands/claude-code.svg', Jest: '/brands/jest.svg',
  AWS: '/brands/amazonwebservices.svg', Vercel: '/brands/vercel.svg', Netlify: '/brands/netlify.svg',
  'GitHub Actions': '/brands/githubactions.svg', Lovable: '/brands/lovable.svg',
  Supabase: '/brands/supabase.svg', Anima: '/brands/anima.ico', PostgreSQL: '/brands/postgresql.svg',
};
function ToolIcon({ name }: { name: string }) {
  return toolAssets[name] ? <img src={toolAssets[name]} width="20" height="20" alt="" loading="lazy" /> : null;
}

export default function RoadmapContent({ page }: { page: number }) {
  if (page === 7) return <div className="roadmap-content"><h2>Featured Projects</h2><p className="roadmap-intro">Build real-world software solutions that showcase your engineering skills</p><div className="roadmap-projects">{roadmapProjects.map(project => { const Icon = icons[project.icon]; return <section key={project.title}><Icon size={25} className="text-blue-600" aria-hidden="true" /><h3>{project.title}</h3><p>{project.text}</p></section>; })}</div></div>;
  const stage = roadmapStages[page - 1];
  if (!stage) return null;
  return <div className="roadmap-content" style={{ '--roadmap-color': stage.color } as CSSProperties}>
    <div className="roadmap-stage-heading"><span>{page}</span><h2>{stage.title}</h2></div>
    <p className="roadmap-intro">{stage.subtitle}</p>
    {stage.topics.map(topic => { const Icon = icons[topic.icon]; return <section className="roadmap-topic" key={topic.title}><h3><Icon size={20} aria-hidden="true" />{topic.title}</h3><ul>{topic.items.map(item => <li key={item}>{item}</li>)}</ul></section>; })}
    <section className="roadmap-tools"><h3><Wrench size={17} aria-hidden="true" />Tools</h3><div>{stage.tools.map(tool => <span key={tool}><ToolIcon name={tool} />{tool}</span>)}</div></section>
    <div className="roadmap-flow" aria-label="Learning progression">{['Foundations', 'SDLC & Planning', 'AI-Powered Development', 'Testing & QA', 'Deployment & CI/CD'].map((step, i) => <span key={step}>{i > 0 && <ArrowRight size={13} aria-hidden="true" />}{step}</span>)}</div>
  </div>;
}
