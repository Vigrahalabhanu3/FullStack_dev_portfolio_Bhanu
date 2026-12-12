import { Fragment, useEffect, useState, useRef, type CSSProperties } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, ArrowUpRight, PanelLeftClose, PanelLeftOpen, Maximize2, Minimize2, X, Lightbulb, Check, AlertTriangle, Code2, Star, Info } from 'lucide-react';
import Layout from '../components/Layout';
import RoadmapContent from '../components/RoadmapContent';
import { roadmapPages } from '../data/engineeringRoadmap';
import { readingMaterial as fullStackMaterial, type ReadingBlock } from '../data/readingMaterial';

const sections = [
  { name: 'HTML', color: '#6d28d9', tint: '#f1ebfc', icons: ['html5'] },
  { name: 'CSS', color: '#2562eb', tint: '#eef3fe', icons: ['css'] },
  { name: 'JavaScript fundamentals', color: '#0890b1', tint: '#edf9fc', icons: ['javascript'] },
  { name: 'JavaScript strings, arrays and JSON', color: '#049569', tint: '#eaf8f3', icons: ['javascript'] },
  { name: 'React', color: '#4d7c0e', tint: '#f2f7e9', icons: ['react'] },
  { name: 'Node.js, npm and Express', color: '#b45309', tint: '#fcf2e9', icons: ['nodejs', 'npm', 'express'] },
  { name: 'Deployment with Git and Heroku', color: '#e9580c', tint: '#fff2e9', icons: ['git'] },
  { name: 'MongoDB with Mongoose', color: '#db2525', tint: '#fceeee', icons: ['mongodb'] },
  { name: 'Password hashing with bcrypt', color: '#da2677', tint: '#fceef5', icons: [] },
];
const continuationSections = [0, 0, 0, 1, 2, 2, 3, 3, 4, 5, 5, 6, 7, 8];
const logos: Record<string, string> = { HTML5: 'html5', CSS: 'css', JavaScript: 'javascript', Bootstrap: 'bootstrap', React: 'react', 'Node.js': 'nodejs', npm: 'npm', Express: 'express', MongoDB: 'mongodb', Git: 'git' };
function InlineText({ text }: { text: string }) {
  return <>{text.split(/(<\/?[a-zA-Z][^>]*>|\b(?:[A-Za-z_$][\w.$]*\([^)]*\)|var|let|const|undefined|NaN|true|false|null|className|dependencies|devDependencies|peerDependencies)\b)/g).map((part, i) => i % 2 === 1 ? <code className="lesson-inline-code" key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>)}</>;
}
function SyntaxCode({ text }: { text: string }) {
  const tokens = text.split(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b(?:const|let|var|function|return|if|else|for|import|from|await|new)\b|\b\d+\b)/g);
  return <>{tokens.map((token, i) => <span key={i} className={/^\/\//.test(token) || /^\/\*/.test(token) ? 'syntax-comment' : /^["'`]/.test(token) ? 'syntax-string' : /^\d+$/.test(token) ? 'syntax-number' : /^(const|let|var|function|return|if|else|for|import|from|await|new)$/.test(token) ? 'syntax-keyword' : undefined}>{token}</span>)}</>;
}
function ContentBlock({ block }: { block: ReadingBlock }) {
  const sectionIndex = sections.findIndex(section => section.name === block.text);
  if (block.type === 'heading' && sectionIndex >= 0) {
    const section = sections[sectionIndex];
    return <h2 className="pdf-section-heading"><span>{sectionIndex + 1}</span><strong>{block.text}</strong><div>{section.icons.map(icon => <img key={icon} src={`/resources/icons/${icon}.png`} alt="" />)}{sectionIndex === 6 && <b className="heroku-mark">H</b>}</div></h2>;
  }
  if (block.type === 'heading') return <h3>{block.text}</h3>;
  if (block.type === 'code') return <div className="lesson-code"><pre><code><SyntaxCode text={block.text || ''} /></code></pre></div>;
  if (block.type === 'table' && block.rows) {
    if (block.rows[0][0] === 'Block-level') return <div className="pdf-comparison">{block.rows[0].map((heading, column) => <div key={heading}><strong>{heading}</strong><ul>{block.rows?.slice(1).map((row, i) => <li key={i}><InlineText text={row[column]} /></li>)}</ul></div>)}</div>;
    return <div className="lesson-table-wrap" tabIndex={0} role="region" aria-label="Reference table"><table><thead><tr>{block.rows[0].map((cell, i) => <th key={i} scope="col">{cell}</th>)}</tr></thead><tbody>{block.rows.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} data-label={block.rows?.[0][j] || "Details"}>{block.rows?.[0][0] === 'Tag' && j === 1 ? cell === 'italic' ? <em>{cell}</em> : cell === 'bold' ? <strong>{cell}</strong> : cell === 'deleted' ? <del>{cell}</del> : cell === 'inserted' ? <ins>{cell}</ins> : cell === 'marked' ? <mark>{cell}</mark> : cell === 'CO2' ? <>CO<sub>2</sub></> : <>{cell}</> : <InlineText text={cell} />}</td>)}</tr>)}</tbody></table></div>;
  }
  if (block.type === 'paragraph' && block.text?.startsWith('Output: an h2-size')) return <p>Output: an <strong>h2-size heading</strong> &quot;Html Tags&quot;, then CO<sub>2</sub>, then &quot;Hello <del>people</del> <ins>world</ins>&quot;, then x<sup>2</sup>. Headings run from <code className="lesson-inline-code">&lt;h1&gt;</code> (largest) to <code className="lesson-inline-code">&lt;h6&gt;</code> (smallest).</p>;
  if (block.type === 'tags') return <div className="lesson-tags">{block.text?.split('|').map(tag => <span key={tag}>{logos[tag] && <img src={`/resources/icons/${logos[tag]}.png`} alt="" />}{tag}</span>)}</div>;
  if (block.type === 'list') return <ol>{block.items?.map(item => <li key={item}><InlineText text={item} /></li>)}</ol>;
  return <p><InlineText text={block.text || ''} /></p>;
}
function LessonContent({ blocks, page }: { blocks: ReadingBlock[]; page: number }) {
  let active = continuationSections[page - 1];
  const groups: { section: number; blocks: ReadingBlock[] }[] = [];
  blocks.forEach(block => {
    const found = block.type === 'heading' ? sections.findIndex(section => section.name === block.text) : -1;
    if (found >= 0) active = found;
    if (!groups.length || (found >= 0 && groups[groups.length - 1].blocks.length)) groups.push({ section: active, blocks: [] });
    groups[groups.length - 1].blocks.push(block);
  });
  return <>{groups.map((group, index) => {
    const content = [];
    for (let i = 0; i < group.blocks.length; i++) {
      const block = group.blocks[i];
      if (block.type === 'note') {
        const title = block.text || '';
        const kind = /Watch|mistakes|plain variable/.test(title) ? 'warning' : title === 'Remember' ? 'remember' : title === 'Pro tip' ? 'tip' : title === 'Did you know?' ? 'info' : title === 'How this renders' ? 'example' : 'idea';
        const Icon = { warning: AlertTriangle, remember: Check, tip: Star, info: Info, example: Code2, idea: Lightbulb }[kind];
        const children = [];
        while (i + 1 < group.blocks.length && !['heading', 'note'].includes(group.blocks[i + 1].type)) children.push(group.blocks[++i]);
        content.push(<aside key={i} className={`pdf-note pdf-note-${kind}`}><strong><Icon size={15} />{title}</strong>{children.map((child, j) => <ContentBlock key={j} block={child} />)}</aside>);
      } else content.push(<ContentBlock key={i} block={block} />);
    }
    return <div key={index} className="pdf-native-section" style={{ '--section-color': sections[group.section].color, '--section-tint': sections[group.section].tint } as CSSProperties}>{content}</div>;
  })}<footer className="pdf-page-footer"><span>Full Stack Web Development · Reading Material</span><span>{page === 1 ? '' : page - 1}</span></footer></>;
}

export default function Resources() {
  const { page: pageParam } = useParams();
  const { pathname } = useLocation();
  const isRoadmap = pathname.startsWith('/resources/software-engineering');
  const readingMaterial = isRoadmap ? roadmapPages : fullStackMaterial;
  const guidePath = isRoadmap ? '/resources/software-engineering' : '/resources/full-stack';
  const guideTitle = isRoadmap ? 'Practical Software Engineering Roadmap' : 'Full Stack Web Development';
  const [guideOpen, setGuideOpen] = useState(() => window.matchMedia('(min-width: 901px)').matches);
  const [focused, setFocused] = useState(false);
  const readerRef = useRef<HTMLElement>(null);
  const focusButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!focused) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    readerRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFocused(false);
      if (event.key !== 'Tab') return;
      const nodes = readerRef.current?.querySelectorAll<HTMLElement>('a[href], button, [tabindex="0"]');
      if (!nodes?.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', handleKey); focusButtonRef.current?.focus(); };
  }, [focused]);
  const page = pageParam === undefined ? 1 : Number(pageParam);
  const valid = Number.isInteger(page) && page >= 1 && page <= readingMaterial.length;
  const lesson = valid ? readingMaterial[page - 1] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${lesson?.title || 'Free Resources'} | Bhanu Prasad`;
  }, [page, lesson]);

  return <Layout>
    <div className="resources-page">
      <Link to="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"><ArrowLeft size={16} />All free resources</Link>
      <header className="resource-header">
        <div>
          <p className="section-label mb-3"><BookOpen size={15} />Free Resources</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{guideTitle}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">{isRoadmap ? 'Go from curious coder to confident software engineer. Six practical stages, relevant tools and four real-world project ideas.' : 'From browser fundamentals to backend development. Clear explanations, practical examples and quick references, one page at a time.'}</p>
        </div>
      </header>
      <div className="reading-view-toolbar">
        <button onClick={() => setGuideOpen(value => !value)} aria-expanded={guideOpen} aria-controls="learning-guide">{guideOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}{guideOpen ? 'Hide guide' : 'Show guide'}</button>
        <button ref={focusButtonRef} onClick={() => setFocused(true)}><Maximize2 size={16} />Read full screen</button>
      </div>
      <div className={`resource-library native-resource-library ${guideOpen ? '' : 'guide-is-closed'}`}>
        <aside id="learning-guide" className="resource-topics native-resource-topics" hidden={!guideOpen}>
          <div className="border-b border-slate-100 p-5"><span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">Your learning guide</span><button className="guide-close-button" onClick={() => setGuideOpen(false)} aria-label="Close learning guide"><X size={17} /></button><h2 className="mt-2 font-semibold text-slate-900">Inside this guide</h2><p className="mt-1 text-xs text-slate-500">{readingMaterial.length} pages · Read at your own pace</p></div>
          <nav aria-label="Reading material pages" className="resource-chapter-list">
            {readingMaterial.map((item, index) => <Link key={item.title} to={`${guidePath}/${index + 1}`} onClick={() => { if (window.matchMedia('(max-width: 900px)').matches) { setGuideOpen(false); setFocused(true); } }} aria-current={page === index + 1 ? 'page' : undefined} className={`resource-topic ${page === index + 1 ? 'resource-topic-active' : ''}`}>
              <span className="resource-topic-number">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1 text-xs font-medium leading-relaxed">{item.title}</span><ArrowUpRight size={12} className="shrink-0" />
            </Link>)}
          </nav>
        </aside>
        <section ref={readerRef} className={`native-lesson-shell ${focused ? 'lesson-focus-mode' : ''}`} role={focused ? 'dialog' : 'region'} aria-modal={focused || undefined} aria-label="Reading material">
          {lesson ? <>
            <div className="native-lesson-header">{focused && <button className="exit-reading-button" onClick={() => setFocused(false)}><Minimize2 size={16} />Exit full screen</button>}<p>{guideTitle}<span>Page {page} of {readingMaterial.length}</span></p><h2>{lesson.title}</h2></div>
            <article className={`native-lesson ${page === 1 && !isRoadmap ? 'native-lesson-cover' : ''}`} key={page} aria-label={lesson.title}>{isRoadmap ? <RoadmapContent page={page} /> : <LessonContent blocks={fullStackMaterial[page - 1].blocks} page={page} />}</article>
            <nav className="lesson-pagination" aria-label="Lesson navigation">
              {page > 1 ? <Link to={`${guidePath}/${page - 1}`}><ChevronLeft size={16} /><span><small>Previous page</small><span className="lesson-pagination-title">{readingMaterial[page - 2].title}</span></span></Link> : <span />}
              {page < readingMaterial.length ? <Link to={`${guidePath}/${page + 1}`} className="text-right"><span><small>Next page</small><span className="lesson-pagination-title">{readingMaterial[page].title}</span></span><ChevronRight size={16} /></Link> : <Link to="/resources">Back to overview<ChevronRight size={16} /></Link>}
            </nav>
          </> : <div className="p-8"><h2 className="text-xl font-bold">Page not found</h2><Link to="/resources" className="mt-4 inline-block text-blue-600">Return to the guide</Link></div>}
        </section>
      </div>
    </div>
  </Layout>;
}
