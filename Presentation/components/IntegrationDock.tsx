import React from 'react';

export const IntegrationDock: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="glass-panel flex items-center gap-8 rounded-2xl px-8 py-4 transition-all hover:bg-white/10">
        
        {/* Excel Icon */}
        <div className="group relative flex cursor-pointer flex-col items-center gap-2">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#107c41]/10 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_20px_rgba(16,124,65,0.6)]">
             <svg className="h-6 w-6 text-[#107c41]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM13.2 17L10.75 12.75L8.3 17H6.1L9.7 11.2L6.2 5.5H8.5L10.9 9.8L13.2 5.5H15.5L12 11.2L15.6 17H13.2Z"/>
             </svg>
          </div>
          <div className="absolute -bottom-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
             <span className="text-[9px] font-bold uppercase tracking-wider text-[#107c41]">Excel</span>
          </div>
        </div>

        {/* Docs Icon */}
        <div className="group relative flex cursor-pointer flex-col items-center gap-2">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#4285F4]/10 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_20px_rgba(66,133,244,0.6)]">
             <svg className="h-6 w-6 text-[#4285F4]" viewBox="0 0 24 24" fill="currentColor">
               <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z"/>
             </svg>
          </div>
          <div className="absolute -bottom-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
             <span className="text-[9px] font-bold uppercase tracking-wider text-[#4285F4]">Docs</span>
          </div>
        </div>

        {/* Slides Icon */}
        <div className="group relative flex cursor-pointer flex-col items-center gap-2">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4B400]/10 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_20px_rgba(244,180,0,0.6)]">
             <svg className="h-6 w-6 text-[#F4B400]" viewBox="0 0 24 24" fill="currentColor">
               <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM9.5 13.5C9.5 14.33 8.83 15 8 15H7V16H11V15H10C9.17 15 8.5 14.33 8.5 13.5V12H9.5V13.5ZM16.6 13.15C16.6 13.6 16.2 14 15.75 14H14.5V12H15.75C16.2 12 16.6 12.35 16.6 12.8V13.15ZM14.5 9H16V10.5H14.5V9ZM15.75 7.5H13V15.5H15.75C16.85 15.5 17.75 14.6 17.75 13.5V12.8C17.75 12.05 17.3 11.4 16.65 11.15C17.2 10.9 17.5 10.35 17.5 9.75V9C17.5 8.15 16.75 7.5 15.75 7.5ZM7.5 9H10V10.5H7.5V9ZM8 7.5H6.5V12H6.25L5.5 10.15L6.6 7.5H8V7.5Z"/>
             </svg>
          </div>
          <div className="absolute -bottom-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
             <span className="text-[9px] font-bold uppercase tracking-wider text-[#F4B400]">Slides</span>
          </div>
        </div>
      </div>
      
      <p className="text-[10px] font-semibold uppercase tracking-widest text-white/30">
        Native Export. Directly to your workflow.
      </p>
    </div>
  );
};