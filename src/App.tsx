import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { LightingMood, STATIONS, StationId } from './data/portfolioData';
import { PortfolioScene, ProjectedPin } from './scene/PortfolioScene';
import { SimMode } from './scene/textures';
import { voiceNarrator } from './utils/voiceNarrator';
import { TopBar } from './components/TopBar';
import { HeroOverlay } from './components/HeroOverlay';
import { StationDock } from './components/StationDock';
import { DetailPanel } from './components/DetailPanel';
import { DossierModal } from './components/DossierModal';
import { LoadingScreen } from './components/LoadingScreen';

export function App() {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<PortfolioScene | null>(null);
  const pinElsRef = useRef<Map<StationId, HTMLButtonElement>>(new Map());

  const [ready, setReady] = useState(false);
  const [activeStation, setActiveStation] = useState<StationId>('overview');
  const activeStationRef = useRef<StationId>('overview');
  const [hoveredStation, setHoveredStation] = useState<StationId | null>(null);
  const [mood, setMood] = useState<LightingMood>('obsidian');
  const [simMode, setSimMode] = useState<SimMode>('vision');
  const [dossierOpen, setDossierOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(voiceNarrator.isEnabled());
  const [isSpeaking, setIsSpeaking] = useState(voiceNarrator.isSpeaking());
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string | null>(
    voiceNarrator.getSelectedVoiceURI()
  );
  const [caption, setCaption] = useState(voiceNarrator.getCurrentCaption());

  const selectStation = useCallback((id: StationId) => {
    activeStationRef.current = id;
    setActiveStation(id);
    sceneRef.current?.flyToStation(id);
    if (id === 'overview') {
      voiceNarrator.stop();
    } else {
      voiceNarrator.speakStation(id);
    }
  }, []);

  const handleMoodChange = useCallback((nextMood: LightingMood) => {
    setMood(nextMood);
    sceneRef.current?.setLightingMood(nextMood);
  }, []);

  const handleSimModeChange = useCallback((nextSim: SimMode) => {
    setSimMode(nextSim);
    sceneRef.current?.setSimMode(nextSim);
  }, []);

  // Initialize Three.js realistic 3D scene after letting initial paint & welcome speech start cleanly
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let engine: PortfolioScene | null = null;
    const initTimer = setTimeout(() => {
      engine = new PortfolioScene(host, {
        onSelectStation: (id) => {
          activeStationRef.current = id;
          setActiveStation(id);
          engine?.flyToStation(id);
          if (id === 'overview') {
            voiceNarrator.stop();
          } else {
            voiceNarrator.speakStation(id, false, true);
          }
        },
        onHoverStation: (id) => {
          setHoveredStation(id);
        },
        onPinsUpdate: (pins: ProjectedPin[]) => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const st = activeStationRef.current;
          for (const p of pins) {
            const el = pinElsRef.current.get(p.id);
            if (!el) continue;
            const blockedByLeftCard = st === 'overview' && vw >= 640 && p.x < 410 && p.y < vh - 90;
            const blockedByRightPanel = st !== 'overview' && vw >= 640 && p.x > vw - 495;
            const insideSafeBand =
              p.visible &&
              p.y > 108 &&
              p.y < vh - 84 &&
              p.x > 40 &&
              p.x < vw - 40 &&
              !blockedByLeftCard &&
              !blockedByRightPanel;
            if (!insideSafeBand) {
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
            } else {
              el.style.opacity = '1';
              el.style.pointerEvents = 'auto';
              el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
            }
          }
        },
        onReady: () => setReady(true),
      });

      sceneRef.current = engine;
    }, 60);

    return () => {
      clearTimeout(initTimer);
      engine?.dispose();
      sceneRef.current = null;
      voiceNarrator.stop();
    };
  }, []);

  // Subscribe to voice narrator state + autoplay welcome greeting with first-gesture fallback
  useEffect(() => {
    const unsub = voiceNarrator.subscribe(() => {
      setVoiceEnabled(voiceNarrator.isEnabled());
      setIsSpeaking(voiceNarrator.isSpeaking());
      setSelectedVoiceURI(voiceNarrator.getSelectedVoiceURI());
      setCaption(voiceNarrator.getCurrentCaption());
    });
    return unsub;
  }, []);

  // Auto-play welcome greeting immediately on page entry (with synchronous gesture fallback if browser blocks autoplay)
  useEffect(() => {
    voiceNarrator.speakStation('overview');

    const handleFirstGesture = () => {
      if (voiceNarrator.getHasPlayedWelcome()) {
        cleanup();
        return;
      }
      if (
        voiceNarrator.isEnabled() &&
        !voiceNarrator.isSpeaking() &&
        activeStationRef.current === 'overview'
      ) {
        voiceNarrator.speakStation('overview', false, true);
      }
    };

    const cleanup = () => {
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('pointerup', handleFirstGesture);
      window.removeEventListener('touchend', handleFirstGesture);
      window.removeEventListener('wheel', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('click', handleFirstGesture);
    window.addEventListener('pointerup', handleFirstGesture);
    window.addEventListener('touchend', handleFirstGesture);
    window.addEventListener('wheel', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture);

    const unsub = voiceNarrator.subscribe(() => {
      if (voiceNarrator.getHasPlayedWelcome()) cleanup();
    });

    return () => {
      cleanup();
      unsub();
    };
  }, []);

  useEffect(() => {
    if (ready && voiceNarrator.isEnabled() && !voiceNarrator.getHasPlayedWelcome() && !voiceNarrator.isSpeaking()) {
      voiceNarrator.speakStation('overview');
    }
  }, [ready]);

  // Keyboard shortcuts (Esc to return to overview / close dossier, 1-8 for stations)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dossierOpen) setDossierOpen(false);
        else selectStation('overview');
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDossierOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dossierOpen, selectStation]);

  const pinStations = STATIONS.filter((s) => Boolean(s.pinPos));

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#050811] select-none">
      <LoadingScreen ready={ready} />

      {/* Fullscreen WebGL 3D Studio Canvas */}
      <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />

      {/* Projected 3D Diegetic Hotspot Pins */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {pinStations.map((st) => {
          const isSelected = activeStation === st.id;
          const isHovered = hoveredStation === st.id;
          return (
            <button
              key={st.id}
              ref={(node) => {
                if (node) pinElsRef.current.set(st.id, node);
                else pinElsRef.current.delete(st.id);
              }}
              onClick={() => selectStation(st.id)}
              style={{ opacity: 0 }}
              className={`absolute top-0 left-0 flex items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur-xl border transition-colors duration-200 shadow-lg ${
                isSelected
                  ? 'bg-cyan-500/30 border-cyan-300 text-white shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                  : isHovered
                  ? 'bg-slate-900/90 border-cyan-400/70 text-cyan-200'
                  : 'bg-slate-950/70 border-slate-700/70 text-slate-200 hover:border-cyan-400/60'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="font-mono-tech text-[10px] font-semibold tracking-wide whitespace-nowrap">
                {st.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flex Column HUD Shell — mathematically guarantees zero overlap between TopBar, Cards, and StationDock */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-3 sm:p-4 gap-3">
        <TopBar
          mood={mood}
          onMoodChange={handleMoodChange}
          simMode={simMode}
          onSimModeChange={handleSimModeChange}
          voiceEnabled={voiceEnabled}
          isSpeaking={isSpeaking}
          selectedVoiceURI={selectedVoiceURI}
          onSelectVoiceURI={(uri) => voiceNarrator.setSelectedVoiceURI(uri)}
          onToggleVoice={() => voiceNarrator.setEnabled(!voiceEnabled)}
          onReplayVoice={() => {
            voiceNarrator.setEnabled(true);
            voiceNarrator.speakStation(activeStation, true);
          }}
          onOpenDossier={() => setDossierOpen(true)}
          onResetOverview={() => selectStation('overview')}
        />

        <div className="flex-1 min-h-0 flex items-start justify-between gap-4">
          <HeroOverlay
            visible={activeStation === 'overview'}
            onSelectStation={selectStation}
            onOpenDossier={() => setDossierOpen(true)}
          />

          <DetailPanel
            station={activeStation}
            simMode={simMode}
            onSimModeChange={handleSimModeChange}
            onClose={() => selectStation('overview')}
          />
        </div>

        <StationDock activeStation={activeStation} onSelectStation={selectStation} />
      </div>

      {/* Independent Floating Live Voice Caption (only shown while actively speaking, never asks to click) */}
      {isSpeaking && caption && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-25 pointer-events-none px-4 w-full max-w-2xl flex justify-center">
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-slate-950/88 backdrop-blur-xl border border-emerald-400/40 px-3.5 py-2 shadow-2xl">
            <Volume2 className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
            <p className="text-[11px] text-slate-200 leading-snug line-clamp-2">{caption}</p>
            <button
              onClick={() => voiceNarrator.stop()}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
              title="Stop Voice-Over"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Full Searchable Dossier Modal */}
      <DossierModal open={dossierOpen} onClose={() => setDossierOpen(false)} />
    </main>
  );
}

export default App;
