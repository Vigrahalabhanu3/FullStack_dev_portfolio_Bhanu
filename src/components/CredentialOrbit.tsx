import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BadgeCheck, ExternalLink, X } from 'lucide-react';
import { certifications } from '../data/certifications';

const orbitBadges = [
  { label: 'FutureSkills Prime · nasscom', skill: 'Full Stack Dev', title: 'Full Stack Web Development Hybrid Training Program' },
  { label: 'HackerRank', skill: 'SDE Intern', title: 'Software Engineer Intern' },
  { label: 'NxtWave', skill: 'Node.js', title: 'Node.js Certification' },
  { label: 'NxtWave', skill: 'Python', title: 'Python Certification' },
  { label: 'NxtWave', skill: 'SQL', title: 'SQL Certification' },
].map(badge => ({ ...badge, index: certifications.findIndex(cert => cert.title === badge.title) }));

export default function CredentialOrbit({ variant }: { variant: 'trigger' | 'portrait' }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const open = (index: number | null = null) => {
    setSelected(index);
    dialog.current?.showModal();
  };

  return <>
    {variant === 'trigger' ? (
      <button onClick={() => open()} className="ml-3 inline-flex align-middle text-blue-600 transition-transform hover:scale-110" aria-label="View verified credentials" title="View verified credentials">
        <BadgeCheck className="h-7 w-7 fill-blue-600 text-white sm:h-9 sm:w-9" aria-hidden="true" />
      </button>
    ) : (
      <div className="credential-universe">
        <div className="credential-orbit-ring" aria-hidden="true" />
        <div className="credential-orbit-ring credential-orbit-ring-inner" aria-hidden="true" />
        <div className="credential-portrait">
          <img src="https://res.cloudinary.com/dzu7g2yts/image/upload/v1769582764/53c68e46-6eae-45e6-bf9e-ea7a673a5dbb_tyulyb.jpg" alt="Bhanu Prasad — MERN Stack Developer" className="h-full w-full object-cover" />
        </div>
        {orbitBadges.map((badge, index) => (
          <div key={badge.skill} className="credential-satellite" style={{ animationDelay: `${index * -48 / orbitBadges.length}s` }}>
            <button onClick={() => open(badge.index)} className="credential-badge" title={`${badge.skill} · ${badge.label} · Verified`} style={{ animationDelay: `${index * -48 / orbitBadges.length}s` }} aria-label={`View verified ${badge.skill} credential from ${badge.label}`}>
              <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-600" />
              <span><strong>{badge.skill}</strong><small>{badge.label} · Verified</small></span>
            </button>
          </div>
        ))}
        <div className="credential-availability"><span />Available for work</div>
      </div>
    )}
    {createPortal(<dialog ref={dialog} aria-label="Verified credentials" className="credential-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-widest text-emerald-700">Skills backed by credentials</p><h2 className="text-2xl font-bold text-slate-950">Verified credentials</h2><p className="mt-2 text-sm text-slate-500">FutureSkills Prime, HackerRank & NxtWave · {certifications.length} certificates</p></div>
          <button onClick={() => dialog.current?.close()} aria-label="Close credentials" className="rounded-full bg-slate-100 p-2 text-slate-600"><X className="h-5 w-5" /></button>
        </div>
        {selected !== null && <div className="mb-5 rounded-xl bg-slate-50 p-4">
          <img src={certifications[selected].image} alt={certifications[selected].title} className="mx-auto max-h-64 object-contain" />
          <a href={certifications[selected].link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">{certifications[selected].provider === 'HackerRank' ? 'Verify on HackerRank' : 'Open certificate'}<ExternalLink className="h-4 w-4" /></a>
          {certifications[selected].provider === 'HackerRank' && <p className="mt-2 text-xs text-slate-500">Credential ID: 40b10b126698</p>}
          {certifications[selected].credentialId && <p className="mt-2 text-xs text-slate-500">Credential ID: {certifications[selected].credentialId}</p>}
          {certifications[selected].issuedOn && <p className="mt-1 text-xs text-slate-500">Issued {certifications[selected].issuedOn} · {certifications[selected].distinction} category</p>}
        </div>}
        <div className="grid gap-2 sm:grid-cols-2">
          {certifications.map((cert, index) => <button key={cert.title} onClick={() => setSelected(index)} aria-pressed={selected === index} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:border-blue-300 hover:bg-blue-50 ${selected === index ? 'border-blue-300 bg-blue-50' : 'border-slate-200'}`}>
            <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-600" /><span><span className="block text-sm font-semibold text-slate-800">{cert.title}</span><span className="mt-1 block text-xs text-slate-500">{cert.provider} · Verified</span></span>
          </button>)}
        </div>
      </div>
    </dialog>, document.body)}
  </>;
}
