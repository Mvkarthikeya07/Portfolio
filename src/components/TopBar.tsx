import React, { useState } from 'react';
import {
  ChevronDown,
  Cpu,
  Eye,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mic,
  Moon,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LightingMood, PROFILE } from '../data/portfolioData';
import { SimMode } from '../scene/textures';
import { voiceNarrator } from '../utils/voiceNarrator';

interface TopBarProps {
  mood: LightingMood;
  onMoodChange: (mood: LightingMood) => void;
  simMode: SimMode;
  onSimModeChange: (mode: SimMode) => void;
  voiceEnabled: boolean;
  isSpeaking: boolean;
  selectedVoiceURI: string | null;
  onSelectVoiceURI: (uri: string) => void;
  onToggleVoice: () => void;
  onReplayVoice: () => void;
  onOpenDossier: () => void;
  onResetOverview: () => void;
}

const SIM_OPTIONS: Array<{ id: SimMode; label: string; icon: React.ReactNode }> = [
  { id: 'vision', label: 'ADAS Vision', icon: <Eye className="w-3.5 h-3.5" /> },
  { id: 'biometric', label: 'AEGISAI', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  { id: 'agents', label: 'Agent OCC', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'voice', label: 'J.A.R.V.I.S', icon: <Mic className="w-3.5 h-3.5" /> },
];

const MOOD_OPTIONS: Array<{ id: LightingMood; label: string; icon: React.ReactNode }> = [
  { id: 'obsidian', label: 'Obsidian', icon: <Moon className="w-3.5 h-3.5" /> },
  { id: 'daylight', label: 'Studio', icon: <Sun className="w-3.5 h-3.5" /> },
  { id: 'telemetry', label: 'Neural', icon: <Sparkles className="w-3.5 h-3.5" /> },
];

export const TopBar: React.FC<TopBarProps> = ({
  mood,
  onMoodChange,
  simMode,
  onSimModeChange,
  voiceEnabled,
  isSpeaking,
  selectedVoiceURI,
  onSelectVoiceURI,
  onToggleVoice,
  onReplayVoice,
  onOpenDossier,
  onResetOverview,
}) => {
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const voices = voiceNarrator.getAvailableVoices();

  return (
    <header className="relative z-30 shrink-0 pointer-events-none">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Brand Identity */}
        <button
          onClick={onResetOverview}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-2xl bg-slate-950/78 backdrop-blur-xl border border-slate-700/50 px-3 py-1.5 shadow-2xl hover:border-cyan-400/50 transition-all"
          title="Return to 3D Lab Overview"
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/25 to-indigo-500/25 border border-cyan-400/40 text-cyan-300 font-mono-tech text-xs font-bold tracking-wider">
            {PROFILE.monogram}
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          </div>
          <div className="text-left">
            <div className="font-display text-xs sm:text-sm font-semibold text-slate-100 tracking-tight group-hover:text-cyan-300 transition-colors">
              {PROFILE.name}
            </div>
            <div className="font-mono-tech text-[9px] text-slate-400 hidden md:block">
              AI/ML ENGINEER · 4 PATENTS · 5 PAPERS · SRM IST
            </div>
          </div>
        </button>

        {/* Right Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          {/* Live 3D Monitor Mode (xl+ so it never wraps on medium laptops) */}
          <div className="hidden xl:flex items-center gap-1 rounded-xl bg-slate-950/78 backdrop-blur-xl border border-slate-700/50 p-1 shadow-xl">
            <span className="flex items-center gap-1 px-1.5 text-[10px] font-mono-tech text-slate-400 uppercase tracking-wider">
              <Cpu className="w-3 h-3 text-cyan-400" />
              Sim
            </span>
            {SIM_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onSimModeChange(opt.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  simMode === opt.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.18)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>

          {/* Voice Narrator Controls — fixed widths prevent any toolbar shift */}
          <div className="relative flex items-center gap-0.5 rounded-xl bg-slate-950/78 backdrop-blur-xl border border-slate-700/50 p-1 shadow-xl shrink-0">
            <button
              onClick={onToggleVoice}
              className={`flex items-center justify-center gap-1.5 w-7 md:w-[90px] py-1 rounded-lg text-[11px] font-medium whitespace-nowrap border transition-colors ${
                voiceEnabled
                  ? isSpeaking
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                    : 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
              title={voiceEnabled ? 'Mute Voice Tour' : 'Enable Voice Tour'}
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5 shrink-0" /> : <VolumeX className="w-3.5 h-3.5 shrink-0" />}
              <span className="hidden md:inline">{voiceEnabled ? (isSpeaking ? 'Speaking' : 'Voice On') : 'Muted'}</span>
            </button>
            <button
              onClick={onReplayVoice}
              className="w-6 h-6 flex items-center justify-center rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800/80 transition-colors shrink-0"
              title="Speak / Replay Current Station Voice-Over"
            >
              <RotateCw className="w-3 h-3" />
            </button>
            <button
              onClick={() => voices.length > 0 && setVoiceMenuOpen((v) => !v)}
              disabled={voices.length === 0}
              className="w-6 h-6 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 disabled:opacity-40 transition-colors shrink-0"
              title="Choose Narrator Voice"
            >
              <ChevronDown className="w-3 h-3" />
            </button>

            {voiceMenuOpen && voices.length > 0 && (
              <div className="absolute right-0 top-full mt-2 w-72 max-h-64 overflow-y-auto custom-scroll rounded-2xl bg-slate-950/95 backdrop-blur-2xl border border-slate-700/70 p-1.5 shadow-2xl z-50">
                <div className="px-2.5 py-1 text-[10px] font-mono-tech text-slate-400 uppercase tracking-wider">
                  Narrator Voice ({voices.length})
                </div>
                {voices.map((v) => {
                  const active = v.voiceURI === selectedVoiceURI;
                  return (
                    <button
                      key={v.voiceURI}
                      onClick={() => {
                        onSelectVoiceURI(v.voiceURI);
                        setVoiceMenuOpen(false);
                        onReplayVoice();
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-xl text-[11px] transition-colors truncate ${
                        active
                          ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                          : 'text-slate-300 hover:bg-slate-800/80'
                      }`}
                      title={v.name}
                    >
                      {v.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Lighting Mood Switcher */}
          <div className="flex items-center gap-1 rounded-xl bg-slate-950/78 backdrop-blur-xl border border-slate-700/50 p-1 shadow-xl">
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m.id}
                onClick={() => onMoodChange(m.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  mood === m.id
                    ? 'bg-indigo-500/25 text-indigo-200 border border-indigo-400/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
                title={`Switch lighting to ${m.label}`}
              >
                {m.icon}
                <span className="hidden sm:inline">{m.label}</span>
              </button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-950/78 backdrop-blur-xl border border-slate-700/50 p-1 shadow-xl">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
              title="GitHub Profile (Mvkarthikeya07)"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-slate-800/80 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Complete Dossier Button */}
          <button
            onClick={onOpenDossier}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 backdrop-blur-xl border border-cyan-400/40 px-3 py-1.5 text-xs font-medium text-cyan-200 shadow-xl transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-300" />
            <span>Full Dossier</span>
          </button>
        </div>
      </div>
    </header>
  );
};
