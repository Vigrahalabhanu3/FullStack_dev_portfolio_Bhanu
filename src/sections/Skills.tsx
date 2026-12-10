import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../components/SectionTitle';

interface Skill {
  name: string;
  level: 'Expert' | 'Proficient' | 'Learning';
  category: 'frontend' | 'backend' | 'tools' | 'ai';
  percentage: number;
  logos: string[];
  detail: string;
  accent: string;
}

const skills: Skill[] = [
  // Frontend
  { name: 'React.js', level: 'Expert', category: 'frontend', percentage: 92, logos: ["react"], detail: "Reusable components & interactive interfaces", accent: "#0891b2" },
  { name: 'JavaScript (ES6+)', level: 'Expert', category: 'frontend', percentage: 90, logos: ["javascript"], detail: "Modern JavaScript & application logic", accent: "#a16207" },
  { name: 'HTML & CSS', level: 'Expert', category: 'frontend', percentage: 95, logos: ["html5", "css3"], detail: "Semantic structure & responsive styling", accent: "#ea580c" },
  { name: 'Tailwind CSS', level: 'Expert', category: 'frontend', percentage: 90, logos: ["tailwindcss"], detail: "Utility-first styling & design systems", accent: "#0891b2" },
  // Backend
  { name: 'Node.js', level: 'Proficient', category: 'backend', percentage: 85, logos: ["nodejs"], detail: "Server-side applications & services", accent: "#15803d" },
  { name: 'Express.js', level: 'Proficient', category: 'backend', percentage: 85, logos: ["express"], detail: "Routing, middleware & backend APIs", accent: "#334155" },
  { name: 'MongoDB', level: 'Proficient', category: 'backend', percentage: 82, logos: ["mongodb"], detail: "Document models & database queries", accent: "#15803d" },
  { name: 'REST APIs', level: 'Proficient', category: 'backend', percentage: 88, logos: [], detail: "Resource design & client-server integration", accent: "#2563eb" },
  { name: 'JWT Auth', level: 'Proficient', category: 'backend', percentage: 82, logos: ["jwt"], detail: "Token-based authentication & authorization", accent: "#9333ea" },
  // Tools
  { name: 'Git & GitHub', level: 'Proficient', category: 'tools', percentage: 88, logos: ["git", "github"], detail: "Version control & collaborative workflows", accent: "#ea580c" },
  { name: 'VS Code', level: 'Expert', category: 'tools', percentage: 95, logos: ["vscode"], detail: "Everyday development & debugging", accent: "#0284c7" },
  { name: 'Postman', level: 'Proficient', category: 'tools', percentage: 82, logos: ["postman"], detail: "API requests, collections & validation", accent: "#ea580c" },
  // AI & APIs
  { name: 'OpenAI API', level: 'Proficient', category: 'ai', percentage: 80, logos: ["openai"], detail: "AI-powered features & model integration", accent: "#0f766e" },
  { name: 'Cloudinary', level: 'Proficient', category: 'ai', percentage: 78, logos: ["cloudinary"], detail: "Image uploads & media delivery", accent: "#2563eb" },
];

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tools', label: 'Tools' },
  { id: 'ai', label: 'AI & APIs' },
];

const levelColor: Record<Skill['level'], string> = {
  Expert: 'bg-emerald-50 text-emerald-700',
  Proficient: 'bg-blue-50 text-blue-700',
  Learning: 'bg-amber-50 text-amber-700',
};

const Skills: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('all');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = activeTab === 'all' ? skills : skills.filter(s => s.category === activeTab);

  return (
    <div className="section-container bg-slate-50/60" ref={ref}>
      <SectionTitle
        title="Skills & Technologies"
        highlight="Skills"
        subtitle="The tools and technologies I use to build full-stack web applications"
      />

      {/* Tab filter */}
      <motion.div
        className="mb-10 flex justify-center"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          {tabs.map(tab => (
            <button
              key={tab.id}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-lg bg-blue-600"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="smart-skills-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, index) => (
            <motion.article
              key={skill.name}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : index * 0.025 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="smart-skill-card"
              style={{ '--skill-accent': skill.accent } as React.CSSProperties}
            >
              <div className="flex shrink-0 gap-1.5" aria-hidden="true">
                {skill.logos.length ? skill.logos.map(logo => (
                  <img key={logo} src={`/skills/${logo}.svg`} alt="" width="25" height="25" className="h-6 w-6 object-contain" loading="lazy" />
                )) : <span className="text-[10px] font-bold text-blue-600">REST</span>}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold leading-snug text-slate-900">{skill.name}</h3>
                <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${levelColor[skill.level]}`}>{skill.level}</span>
              </div>
              <div className="skill-circle" role="meter" aria-label={`${skill.name} proficiency`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.percentage}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                  <motion.circle cx="20" cy="20" r="16" fill="none" stroke={skill.accent} strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="100" initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: inView ? 100 - skill.percentage : 100 }} transition={{ duration: reduceMotion ? 0 : 0.7 }} transform="rotate(-90 20 20)" />
                </svg>
                <span>{skill.percentage}<small>%</small></span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Skills;
