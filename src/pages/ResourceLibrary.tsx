import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, Code2, Map } from 'lucide-react';
import Layout from '../components/Layout';
export default function ResourceLibrary() {
  useEffect(() => { window.scrollTo(0, 0); document.title = 'Free Resources | Bhanu Prasad'; }, []);
  return <Layout><div className="resources-page">
    <Link to="/" className="mb-8 flex w-fit items-center gap-2 text-sm text-slate-500"><ArrowLeft size={16} />Back to portfolio</Link>
    <p className="section-label mb-3"><BookOpen size={16} />Free Resources</p>
    <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Choose your next chapter.</h1>
    <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">Free guides to help you learn, build and ship. Choose a book and explore its pages at your own pace.</p>
    <div className="resource-books">
      <Link to="/resources/full-stack/1" className="resource-book resource-book-blue"><div className="resource-book-cover"><Code2 size={36} /><span>01 / DEVELOPMENT</span><h2>Full Stack<br />Web Development</h2><div className="flex gap-2">{['html5','javascript','react','nodejs'].map(icon => <img key={icon} src={`/skills/${icon}.svg`} alt="" width="23" height="23" />)}</div></div><div className="resource-book-description"><span>14 pages · Reading guide</span><p>HTML, CSS, JavaScript, React, Node.js, databases and more.</p><strong>Open guide<ArrowUpRight size={17} /></strong></div></Link>
      <Link to="/resources/software-engineering/1" className="resource-book resource-book-purple"><div className="resource-book-cover"><Map size={36} /><span>02 / ENGINEERING</span><h2>Practical Software<br />Engineering Roadmap</h2><p>From curious coder to confident software engineer</p></div><div className="resource-book-description"><span>6 stages · 4 project ideas</span><p>SDLC, AI-assisted coding, testing, deployment and full-stack AI tools.</p><strong>Explore roadmap<ArrowUpRight size={17} /></strong></div></Link>
    </div>
  </div></Layout>;
}
