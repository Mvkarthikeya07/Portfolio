import React from 'react';

interface LoadingScreenProps {
  ready: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ ready }) => {
  return (
    <div
      className={`fixed inset-0 z-50 bg-[#050811] flex flex-col items-center justify-center transition-opacity duration-700 ${
        ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-20 h-20 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20" />
        <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
        <span className="font-mono-tech text-sm font-bold text-cyan-300 tracking-widest">MVK</span>
      </div>
      <div className="mt-5 font-display text-lg font-semibold text-white tracking-tight">
        Initializing 3D Neural Research Lab
      </div>
      <div className="mt-1 font-mono-tech text-xs text-slate-400">
        Loading PBR Materials · Studio Reflections · Interactive Stations
      </div>
    </div>
  );
};
