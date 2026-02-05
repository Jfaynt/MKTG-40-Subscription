import React from 'react';

export const Nav: React.FC = () => {
  return (
    <nav className="flex w-full items-center justify-between">
      {/* Logo Area */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-md border border-white/20 bg-white/5 transition-all duration-300 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          {/* Abstract Gemini Star */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white transition-transform group-hover:scale-110">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor"/>
          </svg>
        </div>
        <span className="text-sm font-bold tracking-widest text-white/90">GEMINI</span>
      </div>

      {/* System Status Pill */}
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
          System Status: Optimized
        </span>
      </div>
    </nav>
  );
};