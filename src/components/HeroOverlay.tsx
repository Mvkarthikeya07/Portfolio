import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cpu,
  FileCheck2,
  MousePointerClick,
  Shield,
} from 'lucide-react';
import { PROFILE, StationId } from '../data/portfolioData';

interface HeroOverlayProps {
  visible: boolean;
  onSelectStation: (id: StationId) => void;
  onOpenDossier: () => void;
}

export const HeroOverlay: React.FC<HeroOverlayProps> = ({
  visible,
  onSelectStation,
  onOpenDossier,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  if (!visible) return null;

  if (collapsed) {
    return (
      <div className="pointer-events-auto self-start">
        <button
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 rounded-2xl bg-slate-950/80 backdrop-blur-xl border border-cyan-400/40 px-3.5 py-2 text-xs font-medium text-cyan-200 shadow-xl hover:bg-slate-900 transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Show Profile Card</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <aside className="w-full sm:w-[360px] max-h-full pointer-events-none flex flex-col">
      <div className="pointer-events-auto max-h-full overflow-y-auto custom-scroll rounded-3xl bg-slate-950/78 backdrop-blur-2xl border border-slate-700/55 p-4 sm:p-5 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 px-2.5 py-0.5 text-[10px] font-mono-tech text-cyan-300 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Interactive 3D Research Lab
          </div>
          <button
            onClick={() => setCollapsed(true)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
            title="Minimize Profile Card"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        <h1 className="font-display text-xl sm:text-[23px] font-bold text-white leading-tight tracking-tight">
          {PROFILE.name}
        </h1>
        <p className="mt-1 text-[11px] font-mono-tech text-cyan-300/90">
          {PROFILE.tagline}
        </p>

        <p className="mt-2.5 text-xs leading-relaxed text-slate-300/90">
          From 4 published Indian patent applications and 5 peer-reviewed journals to real-time edge
          computer vision and multi-agent systems. Orbit the 3D lab or click any hardware station.
        </p>

        {/* KPI Grid */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {PROFILE.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl bg-slate-900/75 border border-slate-800/80 px-2.5 py-1.5"
            >
              <div className={`font-display text-base font-bold ${s.accent}`}>{s.value}</div>
              <div className="text-[10px] text-slate-400 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Station Actions */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <button
            onClick={() => onSelectStation('patents')}
            className="flex items-center justify-between rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-all"
          >
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyan-300" />
              4 Patents
            </span>
            <ArrowRight className="w-3.5 h-3.5 opacity-75" />
          </button>

          <button
            onClick={() => onSelectStation('publications')}
            className="flex items-center justify-between rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-all"
          >
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
              5 Papers
            </span>
            <ArrowRight className="w-3.5 h-3.5 opacity-75" />
          </button>

          <button
            onClick={() => onSelectStation('projects')}
            className="flex items-center justify-between rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all"
          >
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-300" />
              Edge Vision
            </span>
            <ArrowRight className="w-3.5 h-3.5 opacity-75" />
          </button>

          <button
            onClick={onOpenDossier}
            className="flex items-center justify-between rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all"
          >
            <span className="flex items-center gap-1.5">
              <FileCheck2 className="w-3.5 h-3.5 text-amber-300" />
              Full Index
            </span>
            <ArrowRight className="w-3.5 h-3.5 opacity-75" />
          </button>
        </div>

        {/* Navigation Hint */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
          <span className="flex items-center gap-1.5">
            <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
            Drag to orbit · Scroll to zoom · Click 3D objects
          </span>
        </div>
      </div>
    </aside>
  );
};
