import React from 'react';

export const BackgroundBeam: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      {/* The main sharp diagonal beam */}
      <div 
        className="absolute left-1/2 top-1/2 h-[200vh] w-[1px] -translate-x-1/2 -translate-y-1/2 rotate-[25deg] bg-gradient-to-b from-transparent via-white/20 to-transparent blur-[1px]"
      ></div>
      
      {/* Secondary faint ambient glow for depth */}
      <div 
        className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-900/5 blur-[120px]"
      ></div>
      
      {/* Grid texture overlay (very subtle) */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] opacity-20"
      ></div>
    </div>
  );
};