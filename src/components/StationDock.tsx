import React from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { STATIONS, StationId } from '../data/portfolioData';

interface StationDockProps {
  activeStation: StationId;
  onSelectStation: (id: StationId) => void;
}

export const StationDock: React.FC<StationDockProps> = ({
  activeStation,
  onSelectStation,
}) => {
  const currentIdx = STATIONS.findIndex((s) => s.id === activeStation);
  const handlePrev = () => {
    const nextIdx = (currentIdx - 1 + STATIONS.length) % STATIONS.length;
    onSelectStation(STATIONS[nextIdx].id);
  };
  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % STATIONS.length;
    onSelectStation(STATIONS[nextIdx].id);
  };

  return (
    <nav className="relative z-30 shrink-0 self-center max-w-[96vw] pointer-events-auto">
      <div className="flex items-center gap-1 rounded-2xl bg-slate-950/84 backdrop-blur-2xl border border-slate-700/55 p-1 shadow-[0_18px_50px_rgba(0,0,0,0.75)]">
        <button
          onClick={handlePrev}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          title="Previous 3D Station"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1 overflow-x-auto custom-scroll px-0.5">
          {STATIONS.map((station) => {
            const isActive = station.id === activeStation;
            return (
              <button
                key={station.id}
                onClick={() => onSelectStation(station.id)}
                className={`whitespace-nowrap px-2.5 py-1.5 rounded-xl text-[11px] font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 text-cyan-200 border border-cyan-400/50 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                {station.shortLabel}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          title="Next 3D Station"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-slate-800 mx-0.5 hidden sm:block" />

        <button
          onClick={() => onSelectStation('overview')}
          className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-mono-tech text-slate-400 hover:text-cyan-300 hover:bg-slate-800/70 transition-colors"
          title="Reset Camera Overview"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
};
