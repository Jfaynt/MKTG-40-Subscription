import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-9xl">
        Uncompromising
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
          Accuracy.
        </span>
      </h1>
      <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-white/40 md:text-base">
        The new benchmark for precision. Built to execute, not to guess.
      </p>
    </div>
  );
};