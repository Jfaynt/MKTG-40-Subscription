import React, { useState, useEffect } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { ModalSwitch } from './components/ModalSwitch';
import { IntegrationDock } from './components/IntegrationDock';
import { BackgroundBeam } from './components/BackgroundBeam';

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<'text-image' | 'image-video'>('text-image');

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black text-white font-sans selection:bg-banana selection:text-black">
      {/* Ambient Background */}
      <BackgroundBeam />

      {/* Content Container */}
      <div className={`relative z-10 flex h-full flex-col justify-between px-6 py-6 md:px-12 md:py-8 transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Top Navigation */}
        <div className="animate-slide-up [animation-delay:100ms]">
          <Nav />
        </div>

        {/* Center Hero Section */}
        <div className="flex flex-1 flex-col items-center justify-center space-y-12">
          
          {/* Main Headline */}
          <div className="w-full max-w-5xl animate-slide-up [animation-delay:200ms]">
            <Hero />
          </div>

          {/* Interactive Switcher */}
          <div className="animate-slide-up [animation-delay:300ms]">
            <ModalSwitch mode={mode} setMode={setMode} />
          </div>

        </div>

        {/* Bottom Dock */}
        <div className="flex w-full justify-center pb-8 animate-slide-up [animation-delay:400ms]">
          <IntegrationDock />
        </div>
      </div>
    </main>
  );
}