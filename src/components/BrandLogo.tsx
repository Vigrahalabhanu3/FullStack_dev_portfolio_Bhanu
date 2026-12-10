export default function BrandLogo() {
  return <span className="inline-flex items-center gap-2.5">
    <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#0f172a" />
      <path d="M13 12v24h9c9 0 9-12 0-12h-9m0-12h8c8 0 8 12 0 12m8 12V12h5c9 0 9 13 0 13h-5" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="39" cy="37" r="3" fill="#34d399" />
    </svg>
    <span className="leading-tight"><span className="block text-base font-bold tracking-tight text-slate-900">Bhanu<span className="text-blue-600">.</span></span><span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">Prasad Vigrahala</span></span>
  </span>;
}
