import React from 'react';

interface ModalSwitchProps {
  mode: 'text-image' | 'image-video';
  setMode: (mode: 'text-image' | 'image-video') => void;
}

export const ModalSwitch: React.FC<ModalSwitchProps> = ({ mode, setMode }) => {
  const isVideo = mode === 'image-video';

  return (
    <div className="glass-panel relative flex w-full max-w-md flex-col items-center gap-8 rounded-xl p-1 transition-all duration-500 hover:border-white/30">
      
      {/* Header Label */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black px-2 text-[10px] font-bold uppercase tracking-widest text-white/50">
        Modal Switch
      </div>

      <div className="flex w-full flex-col items-center gap-6 p-6 md:p-8">
        
        {/* Toggle UI */}
        <div className="relative flex h-12 w-full items-center rounded-lg bg-white/5 p-1 ring-1 ring-white/10">
          <div 
            className={`absolute h-10 w-[calc(50%-4px)] rounded-md transition-all duration-300 ease-out ${
              isVideo ? 'translate-x-[calc(100%+4px)] bg-banana shadow-[0_0_15px_rgba(255,225,53,0.4)]' : 'translate-x-0 bg-white/10'
            }`} 
          />
          
          <button 
            onClick={() => setMode('text-image')}
            className={`relative z-10 h-full flex-1 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isVideo ? 'text-white/50' : 'text-white'}`}
          >
            Text → Image
          </button>
          
          <button 
            onClick={() => setMode('image-video')}
            className={`relative z-10 h-full flex-1 text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${isVideo ? 'text-black' : 'text-white/50'}`}
          >
            Image → Video
          </button>
        </div>

        {/* Dynamic Status Text */}
        <div className="flex flex-col items-center gap-2">
           <p className={`text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${isVideo ? 'text-banana drop-shadow-[0_0_8px_rgba(255,225,53,0.6)]' : 'text-white/20'}`}>
              {isVideo ? 'Powered by Nano Banana' : 'Standard Model Active'}
           </p>
        </div>

        {/* CTA Button */}
        <button className="group relative w-full overflow-hidden rounded bg-white px-8 py-4 text-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          <span className="relative z-10 text-sm font-extrabold uppercase tracking-widest">
            Start Deploying
          </span>
          <div className="absolute inset-0 -translate-x-full bg-banana transition-transform duration-300 group-hover:translate-x-0"></div>
        </button>

      </div>
    </div>
  );
};