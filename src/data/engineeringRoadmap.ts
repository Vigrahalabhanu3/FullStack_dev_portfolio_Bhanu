export const roadmapStages = [
  {
    title: 'Software Engineering Foundations',
    subtitle: 'Understand what real-world software development looks like',
    color: '#6d28d9',
    topics: [
      { title: 'What is Software Engineering?', icon: 'foundation', items: ['Why Software Engineering matters in the real world', 'Real-world Software Applications vs Curriculum Projects', 'How AI is reshaping the software engineering landscape'] },
      { title: 'SDLC Overview', icon: 'cycle', items: ['Software Development Life Cycle (SDLC) phases', 'How AI is transforming each SDLC phase', 'Agentic IDEs, Figma AI Plugins in the Development phase'] },
      { title: 'SDLC Models', icon: 'plan', items: ['Introduction to SDLC Models', 'Waterfall Model', 'Agile Model', 'V Model'] },
    ],
    tools: ['Figma', 'AI Plugins', 'Draw.io'],
  },
  {
    title: 'Building a Real-World Project — College Help Desk Agent',
    subtitle: 'Apply SDLC from requirements to a working AI-powered application',
    color: '#2562eb',
    topics: [
      { title: 'Project Planning & Requirements', icon: 'plan', items: ['Software as a problem-solving tool', 'AI in Education — solving confusing college website problems', 'Understanding the Project Brief: Agentic RAG Chatbot', 'Requirement Analysis and Planning using SDLC'] },
      { title: 'Design & Development', icon: 'code', items: ['Full-Stack AI Application Flow', 'Frontend and Backend Integration', 'End-to-End Chatbot Workflow', 'Traditional Development approach for the Help Desk Agent'] },
    ],
    tools: ['React', 'Node.js', 'MongoDB', 'REST API'],
  },
  {
    title: 'AI-Powered Development with Cursor',
    subtitle: 'Build faster and smarter using AI-assisted coding tools',
    color: '#0890b1',
    topics: [
      { title: 'AI Coding Tools & Cursor', icon: 'ai', items: ['Challenges of Manual Development', 'Introduction to AI-Powered Code Editors', 'Popular AI Coding Tools — Cursor, Windsurf, GitHub Copilot', 'Cursor Modes and AI support across SDLC phases'] },
      { title: 'Clean Code & Local AI', icon: 'code', items: ['Building the Help Desk Agent end-to-end using Cursor', 'Clean Code Guidelines — naming, reusability, comments, folder structure', 'Integrating Ollama local LLM models with any IDE', 'Introduction to Claude Code with Ollama workflow'] },
    ],
    tools: ['Cursor AI', 'Windsurf', 'Ollama', 'Claude Code', 'VS Code'],
  },
  {
    title: 'Testing a Real-World Project',
    subtitle: 'Validate your application with manual and AI-enhanced testing',
    color: '#049569',
    topics: [
      { title: 'Testing Fundamentals', icon: 'test', items: ['Testing Fundamentals — why testing matters', 'Traditional approach vs AI-enhanced testing approach', 'Types of testing in the SDLC lifecycle'] },
      { title: 'Design & Functionality Testing', icon: 'design', items: ['Design Testing — visual consistency, alignment, responsiveness across screen sizes', 'Functionality Testing — user interactions, error handling, input validation', 'Smooth UX verification and edge case testing'] },
    ],
    tools: ['Jest', 'Postman', 'Browser DevTools', 'AI Testing Tools'],
  },
  {
    title: 'Deployment & CI/CD',
    subtitle: 'Ship your application to the world with confidence',
    color: '#b45309',
    topics: [
      { title: 'Frontend & Backend Deployment', icon: 'cloud', items: ['Introduction to deployment — making applications publicly accessible', 'Deployment options — AWS, Vercel, Netlify', 'Deploying a React app on AWS step-by-step', 'Deploying a Node.js + MongoDB backend'] },
      { title: 'CI/CD Pipeline', icon: 'cycle', items: ['Setting up CI/CD using AWS', 'Automating build, test, and deploy cycles', 'Verifying deployed applications end-to-end'] },
    ],
    tools: ['AWS', 'Vercel', 'Netlify', 'GitHub Actions'],
  },
  {
    title: 'Full-Stack App Development with Lovable AI',
    subtitle: 'Build and ship complete applications with AI-first tools and no-config backends',
    color: '#da2677',
    topics: [
      { title: 'Lovable AI & Supabase', icon: 'database', items: ['Introduction to Lovable AI — simplifying full-stack development', 'Setting up Supabase — Authentication, Database, File Storage', 'Connecting Lovable to Supabase for seamless backend integration', 'Figma AI Plugins — Dora AI, Anima with Lovable'] },
      { title: 'Structured AI Prompting & Deployment', icon: 'ai', items: ['Structured Prompting — Context, Task, Guidelines, Constraints', 'The Lovable Prompting Bible', 'Building Auth (Signup/Login), Dashboard, Product Cards, Search', 'Lovable features — Knowledge Base, Version Control, Deployment'] },
    ],
    tools: ['Lovable', 'Supabase', 'Figma', 'Dora AI', 'Anima', 'PostgreSQL'],
  },
];

export const roadmapProjects = [
  { title: 'College Help Desk Agent', icon: 'education', text: 'An Agentic RAG Chatbot that answers student queries from college website data — built across all SDLC phases from requirements to deployment.' },
  { title: 'Full-Stack Application', icon: 'shop', text: 'A complete marketplace application with authentication, product listings, search, and responsive UI — built using Lovable AI and Supabase backend.' },
  { title: 'Cloud-Deployed React App', icon: 'cloud', text: 'Deploy a production-ready React frontend on AWS with a Node.js + MongoDB backend, complete with a CI/CD pipeline for automated builds and releases.' },
  { title: 'AI-Assisted Code Editor Project', icon: 'ai', text: 'Re-build the Help Desk Agent using Cursor AI — comparing traditional vs AI-powered development workflows, applying clean code principles throughout.' },
];
export const roadmapPages = [...roadmapStages.map(stage => ({ title: stage.title })), { title: 'Featured Projects' }];
