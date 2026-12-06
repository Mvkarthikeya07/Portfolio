import { StationId } from '../data/portfolioData';

export const VOICE_SCRIPTS: Record<StationId, string> = {
  overview: 'Welcome to my portfolio... My name is M. V. Karthikeya.',
  command:
    'This is the Command Core, my central neural workstation. Switch live simulations on the curved display, or inspect my education at SRM Institute of Science and Technology and my full AI engineering stack.',
  patents:
    'Welcome to the Patent Vault. Here are my four published Indian patent applications: Session-Gated Indoor Object Detection, Dependency-Aware Multi-Agent Concurrency Control, AEGISAI Biometric Authentication, and Autonomous Driving and ADAS Systems.',
  publications:
    'This is the Research Library, featuring five peer-reviewed journal papers — including my student retention framework in IJERT with a 93 out of 100 peer-review score, and explainable preventive healthcare in INDJCST.',
  projects:
    'Welcome to the Edge Vision and Systems Rig. Explore top repositories from my forty GitHub projects, including MHPF at 28 FPS without LiDAR, NEXUS-DMS, CityVerse, FINSAGE AI, J.A.R.V.I.S, and SmartAttend.',
  experience:
    'Here is my Career and Credentials Wall — covering five internships, six national and international hackathons including Tata InnoVent-27, and twenty-one verified certifications including NPTEL Java Elite at 98 percent.',
  volunteering:
    'This is my NGO Volunteering and Community Impact Wall for Sri Aravinda Educational Society, where I completed a six-month service engagement and donated two live deployed systems: NGOConnect and the Role-Based Student Information Management System.',
  athletics:
    'This is the Athletics and Honors corner. With over eight years of competitive Table Tennis across eighteen plus National Championships and five to six Zonal tournaments, I am a multiple-time State Champion, five-time consecutive CBSE Cluster champion, India rank 5, SGFI Champion, and a Sports Quota scholar at SRM IST.',
  contact:
    'Thank you for exploring my portfolio. You can reach me at mvkarthikeya2005@gmail.com, connect via GitHub and LinkedIn, or open the Complete Dossier.',
};

function scoreVoice(v: SpeechSynthesisVoice): number {
  const n = v.name.toLowerCase();
  const l = v.lang.toLowerCase();
  if (!l.startsWith('en')) return -1000;

  // Always prefer Google UK English Male as the primary default voice
  if (n.includes('google uk english male')) return 1000;

  let score = 0;
  if (n.includes('natural') || n.includes('online') || n.includes('neural')) score += 220;
  if (n.includes('google')) score += 150;
  if (n.includes('google us english')) score += 20;

  const pleasantNames = [
    'andrew',
    'brian',
    'ryan',
    'guy',
    'prabhat',
    'neerja',
    'emma',
    'aria',
    'jenny',
    'sonia',
    'daniel',
    'samantha',
    'oliver',
    'libby',
  ];
  if (pleasantNames.some((p) => n.includes(p))) score += 65;

  if (l === 'en-in' || l === 'en-gb' || l === 'en-us') score += 20;

  // Penalize robotic legacy desktop voices
  if (n.includes('david') || n.includes('zira') || n.includes('mark') || n.includes('espeak')) {
    score -= 120;
  }
  return score;
}

class VoiceNarrator {
  private supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  private enabled = true;
  private speaking = false;
  private hasPlayedWelcome = false;
  private listeners = new Set<() => void>();
  private currentCaption = '';
  private preferredVoiceURI: string | null = null;
  private userPickedVoice = false;
  private availableEnglishVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (this.supported) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  private refreshVoices() {
    if (!this.supported) return;
    const all = window.speechSynthesis.getVoices();
    const en = all.filter((v) => v.lang.toLowerCase().startsWith('en'));
    en.sort((a, b) => scoreVoice(b) - scoreVoice(a));
    this.availableEnglishVoices = en;
    if (!this.userPickedVoice && en.length > 0) {
      this.preferredVoiceURI = en[0].voiceURI;
    }
    this.notify();
  }

  public getAvailableVoices() {
    if (this.availableEnglishVoices.length === 0) this.refreshVoices();
    return this.availableEnglishVoices;
  }

  public getSelectedVoiceURI() {
    return this.preferredVoiceURI;
  }

  public setSelectedVoiceURI(uri: string) {
    this.userPickedVoice = true;
    this.preferredVoiceURI = uri;
    this.notify();
  }

  public isEnabled() {
    return this.enabled;
  }

  public isSpeaking() {
    return this.speaking;
  }

  public getHasPlayedWelcome() {
    return this.hasPlayedWelcome;
  }

  public getCurrentCaption() {
    return this.currentCaption;
  }

  public subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  private pickVoice(): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    if (!voices.length) return null;
    if (this.preferredVoiceURI) {
      const chosen = voices.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (chosen) return chosen;
    }
    return voices[0];
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (!next) {
      this.stop();
    }
    this.notify();
  }

  public stop() {
    if (!this.supported) return;
    if (this.pendingTimer) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }
    window.speechSynthesis.cancel();
    this.speaking = false;
    this.currentCaption = '';
    this.notify();
  }

  private pendingTimer: ReturnType<typeof setTimeout> | null = null;

  public speakStation(station: StationId, force = false, immediate = false) {
    if (!this.supported) return;
    if (!this.enabled && !force) return;
    if (station === 'overview' && this.hasPlayedWelcome && !force) return;

    const text = VOICE_SCRIPTS[station];
    if (!text) return;

    if (this.pendingTimer) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }

    // Never defer with setTimeout when invoked inside a user gesture (click/keydown),
    // otherwise browser user-activation expires before speak() fires.
    const voices = this.getAvailableVoices();
    const hasGoogleUK = voices.some((v) => v.name.toLowerCase().includes('google uk english male'));
    if (!immediate && !force && voices.length === 0 && !hasGoogleUK && !this.userPickedVoice) {
      let fired = false;
      const runOnce = () => {
        if (fired) return;
        fired = true;
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
        if (this.pendingTimer) {
          clearTimeout(this.pendingTimer);
          this.pendingTimer = null;
        }
        this.executeSpeech(station, text);
      };
      const onVoices = () => {
        this.refreshVoices();
        if (this.getAvailableVoices().length > 0) runOnce();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
      this.pendingTimer = setTimeout(runOnce, 100);
      return;
    }

    this.executeSpeech(station, text);
  }

  private executeSpeech(station: StationId, text: string) {
    try {
      const startSpeak = () => {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = this.pickVoice();
        if (voice) utterance.voice = voice;

        // Calm, warm, conversational pacing
        utterance.rate = 0.94;
        utterance.pitch = 0.98;
        utterance.volume = 0.95;

        utterance.onstart = () => {
          if (station === 'overview') this.hasPlayedWelcome = true;
          this.speaking = true;
          this.currentCaption = text;
          this.notify();
        };
        utterance.onend = () => {
          this.speaking = false;
          this.currentCaption = '';
          this.notify();
        };
        utterance.onerror = () => {
          this.speaking = false;
          this.currentCaption = '';
          this.notify();
        };

        window.speechSynthesis.speak(utterance);
        if (station === 'overview') {
          setTimeout(() => {
            if (window.speechSynthesis.speaking) {
              this.hasPlayedWelcome = true;
              this.notify();
            }
          }, 120);
        }
      };

      // Only cancel when actually speaking/pending; calling cancel() unnecessarily drops speak() in Chrome
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        setTimeout(startSpeak, 20);
      } else {
        startSpeak();
      }
    } catch {
      this.speaking = false;
      this.currentCaption = '';
      this.notify();
    }
  }
}

export const voiceNarrator = new VoiceNarrator();
