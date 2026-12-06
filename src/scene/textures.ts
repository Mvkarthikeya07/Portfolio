import * as THREE from 'three';
import { PatentItem, PublicationItem } from '../data/portfolioData';

export type SimMode = 'vision' | 'biometric' | 'agents' | 'voice';

export interface LiveScreenHandle {
  texture: THREE.CanvasTexture;
  update: (elapsed: number, mode: SimMode) => void;
}

export function createLiveMainScreen(): LiveScreenHandle {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  let lastDraw = -1;

  const update = (elapsed: number, mode: SimMode) => {
    // Cap screen redraw to ~24 fps for crisp efficiency
    if (elapsed - lastDraw < 0.042 && lastDraw >= 0) return;
    lastDraw = elapsed;

    const w = canvas.width;
    const h = canvas.height;

    // Deep slate OLED backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#040914');
    bg.addColorStop(0.5, '#071124');
    bg.addColorStop(1, '#030712');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle telemetry grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Header bar
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(0, 0, w, 46);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(w, 46);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText('MVK // NEURAL ARCHITECTURE TELEMETRY', 24, 29);

    const modeBadge: Record<SimMode, string> = {
      vision: 'MODE: MHPF + CDAF ADAS PERCEPTION [91% mAP@0.5 · 28 FPS]',
      biometric: 'MODE: AEGISAI OFFLINE LIVENESS & SESSION GATE [202641083844]',
      agents: 'MODE: DEPENDENCY-AWARE CONCURRENCY DAG [202641094119]',
      voice: 'MODE: J.A.R.V.I.S VOICE REASONING PIPELINE [OSC SHORTLISTED]',
    };
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText(modeBadge[mode], 470, 29);

    // Left column: Portfolio live metrics
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.fillRect(24, 68, 320, 420);
    ctx.strokeRect(24, 68, 320, 420);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px "Space Grotesk", sans-serif';
    ctx.fillText('MANNAVA V. KARTHIKEYA', 42, 106);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.fillText('B.Tech CSE (AI & ML) · CGPA 8.80', 42, 130);

    const kpis = [
      ['PATENT APPLICATIONS', '04', '#38bdf8'],
      ['JOURNAL PUBLICATIONS', '05', '#818cf8'],
      ['END-TO-END PROJECTS', '40', '#34d399'],
      ['INTERNSHIPS COMPLETED', '05', '#fbbf24'],
      ['MINOR PROJECT SCORE', '99/100', '#f472b6'],
      ['TT NATIONAL RANK', '#05 INDIA', '#fb923c'],
    ];

    kpis.forEach(([label, val, color], idx) => {
      const y = 170 + idx * 50;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
      ctx.fillRect(42, y, 284, 38);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(label, 54, y + 23);
      ctx.fillStyle = color;
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val, 314, y + 24);
      ctx.textAlign = 'left';
    });

    // Center & Right viewport: interactive live simulation
    const vx = 366;
    const vy = 68;
    const vw = 890;
    const vh = 420;
    ctx.fillStyle = 'rgba(6, 13, 28, 0.85)';
    ctx.fillRect(vx, vy, vw, vh);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.strokeRect(vx, vy, vw, vh);

    if (mode === 'vision') {
      // Simulated road perspective + lane splines + YOLOv8 bounding boxes
      const horizonY = vy + 145;
      const cx = vx + vw / 2;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, vy, 0, horizonY);
      sky.addColorStop(0, '#071429');
      sky.addColorStop(1, '#0e2948');
      ctx.fillStyle = sky;
      ctx.fillRect(vx + 2, vy + 2, vw - 4, horizonY - vy);

      // Perspective lanes
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3;
      const sway = Math.sin(elapsed * 1.1) * 28;
      ctx.beginPath();
      ctx.moveTo(cx - 260, vy + vh);
      ctx.quadraticCurveTo(cx - 80 + sway * 0.4, horizonY + 80, cx - 28 + sway, horizonY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + 260, vy + vh);
      ctx.quadraticCurveTo(cx + 80 + sway * 0.4, horizonY + 80, cx + 28 + sway, horizonY);
      ctx.stroke();

      // Lane confidence polygon fill
      ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
      ctx.beginPath();
      ctx.moveTo(cx - 260, vy + vh);
      ctx.quadraticCurveTo(cx - 80 + sway * 0.4, horizonY + 80, cx - 28 + sway, horizonY);
      ctx.lineTo(cx + 28 + sway, horizonY);
      ctx.quadraticCurveTo(cx + 80 + sway * 0.4, horizonY + 80, cx + 260, vy + vh);
      ctx.closePath();
      ctx.fill();

      // Animated bounding boxes
      const boxes = [
        { x: cx - 110 + sway * 0.6, y: horizonY + 35, bw: 110, bh: 78, label: 'VEHICLE 0.96', col: '#38bdf8' },
        { x: cx + 95 + sway * 0.3, y: horizonY + 55, bw: 90, bh: 68, label: 'ADAS_OBJ 0.92', col: '#34d399' },
        { x: cx - 290, y: horizonY - 25, bw: 76, bh: 115, label: 'SIGN_STOP 0.94', col: '#fbbf24' },
      ];
      boxes.forEach((b) => {
        ctx.strokeStyle = b.col;
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.bw, b.bh);
        ctx.fillStyle = b.col;
        ctx.fillRect(b.x, b.y - 20, 128, 20);
        ctx.fillStyle = '#040914';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(b.label, b.x + 6, b.y - 6);
      });

      // CDAF Confidence Fusion Graph at bottom-right
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.fillRect(vx + vw - 290, vy + 18, 270, 98);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.strokeRect(vx + vw - 290, vy + 18, 270, 98);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText('CDAF AUTHORITY WEIGHT', vx + vw - 276, vy + 38);
      const yoloW = 0.65 + 0.2 * Math.sin(elapsed * 1.4);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(vx + vw - 276, vy + 50, 240, 12);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(vx + vw - 276, vy + 50, 240 * yoloW, 12);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(`YOLOv8: ${(yoloW * 100).toFixed(0)}%   CV: ${((1 - yoloW) * 100).toFixed(0)}%`, vx + vw - 276, vy + 82);
      ctx.fillStyle = '#34d399';
      ctx.fillText('LATENCY: 31.4 ms | 28 FPS | NO LIDAR', vx + vw - 276, vy + 102);
    } else if (mode === 'biometric') {
      // AEGISAI Liveness Scan Grid & Face Mesh Nodes
      const cx = vx + vw * 0.42;
      const cy = vy + vh * 0.52;
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 1.5;

      // Concentric biometric reticle
      for (let r = 55; r <= 155; r += 34) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Face mesh landmarks
      const pts: [number, number][] = [];
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const rx = 68 * Math.cos(ang);
        const ry = 92 * Math.sin(ang);
        pts.push([cx + rx, cy + ry]);
      }
      pts.push([cx - 26, cy - 18], [cx + 26, cy - 18], [cx, cy + 8], [cx - 22, cy + 44], [cx + 22, cy + 44]);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      for (let i = 0; i < 16; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % 16];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      pts.forEach(([px, py]) => {
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Laser liveness sweep
      const sweepY = cy - 120 + ((elapsed * 90) % 240);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 150, sweepY);
      ctx.lineTo(cx + 150, sweepY);
      ctx.stroke();

      // Status readout
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.fillText('MULTI-STAGE LIVENESS VERIFIED', vx + 520, vy + 95);
      const checks = [
        'STAGE 1: TEXTURE & DEPTH CHECK .... PASS',
        'STAGE 2: EAR/MAR MICRO-BLINK ...... PASS',
        'STAGE 3: REPLAY SPOOF SHIELD ...... ARMED',
        'SESSION GATE: CRYPTOGRAPHIC TOKEN . VALID',
        'WHITELIST FILTER: INDOOR SEMANTIC . ACTIVE',
      ];
      ctx.font = '13px "JetBrains Mono", monospace';
      checks.forEach((line, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#34d399' : '#38bdf8';
        ctx.fillText(line, vx + 520, vy + 145 + i * 38);
      });
    } else if (mode === 'agents') {
      // Multi-Agent Field-Level Dependency Graph (Patent 202641094119)
      const nodes = [
        { x: vx + 140, y: vy + 210, label: 'PLANNER', col: '#818cf8' },
        { x: vx + 370, y: vy + 115, label: 'VISION_AG', col: '#38bdf8' },
        { x: vx + 370, y: vy + 305, label: 'POLICY_AG', col: '#34d399' },
        { x: vx + 620, y: vy + 155, label: 'CoW_STATE', col: '#fbbf24' },
        { x: vx + 770, y: vy + 240, label: 'COMMIT_OCC', col: '#f472b6' },
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [3, 4],
      ];

      edges.forEach(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();

        // Moving data packet along edge
        const t = (elapsed * 0.7 + i * 0.23) % 1;
        const px = na.x + (nb.x - na.x) * t;
        const py = na.y + (nb.y - na.y) * t;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      nodes.forEach((n) => {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = n.col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y + 4);
      });
      ctx.textAlign = 'left';
      ctx.fillStyle = '#a5b4fc';
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText('OPTIMISTIC CONCURRENCY · COPY-ON-WRITE ISOLATION · BOUNDED CASCADES', vx + 28, vy + 390);
    } else {
      // J.A.R.V.I.S Voice Waveform
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x < vw - 60; x += 6) {
        const env = Math.sin((x / (vw - 60)) * Math.PI);
        const y =
          vy +
          vh / 2 +
          env *
            (Math.sin(x * 0.03 + elapsed * 7) * 58 +
              Math.cos(x * 0.07 - elapsed * 11) * 28);
        if (x === 0) ctx.moveTo(vx + 30 + x, y);
        else ctx.lineTo(vx + 30 + x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.fillText('J.A.R.V.I.S WAKE-WORD & LLM TASK ORCHESTRATOR ONLINE', vx + 30, vy + 52);
      ctx.fillStyle = '#34d399';
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText('SHORTLISTED: OSC AI BUILD 1.0 (IDEA & BUILD PHASES)', vx + 30, vy + 382);
    }

    texture.needsUpdate = true;
  };

  update(0, 'vision');
  return { texture, update };
}

export function createSideScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#050b18';
  ctx.fillRect(0, 0, 512, 768);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.strokeRect(16, 16, 480, 736);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText('IP & RESEARCH KERNEL', 36, 56);

  const lines = [
    ['[PAT-01]', '202641094118 · Indoor CV Whitelist', '#38bdf8'],
    ['[PAT-02]', '202641094119 · Multi-Agent OCC', '#818cf8'],
    ['[PAT-03]', '202641083844 · AEGISAI Biometric', '#34d399'],
    ['[PAT-04]', 'IN202641039229 A1 · ADAS System', '#fbbf24'],
    ['', '────────────────────────────────────', '#334155'],
    ['[PUB-01]', 'IJERT · Student Retention (93/100)', '#e2e8f0'],
    ['[PUB-02]', 'INDJCST · Preventive Health XAI', '#e2e8f0'],
    ['[PUB-03]', 'IJRAR · Auto Price Prediction ML', '#e2e8f0'],
    ['[PUB-04]', 'IJIRT · Wine Quality Vol.12 Is.6', '#e2e8f0'],
    ['[PUB-05]', 'IJIREEICE · MovieLens CF Study', '#e2e8f0'],
    ['', '────────────────────────────────────', '#334155'],
    ['[LAB]', 'SRM IST · B.Tech CSE (AI & ML)', '#94a3b8'],
    ['[SCORE]', 'CGPA 8.80 · Minor Project 99/100', '#34d399'],
    ['[SPORT]', 'India Rank #5 Table Tennis', '#fb923c'],
  ];

  ctx.font = '14px "JetBrains Mono", monospace';
  lines.forEach(([tag, text, col], i) => {
    const y = 110 + i * 42;
    ctx.fillStyle = col;
    ctx.fillText(tag, 36, y);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(text, 128, y);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createPatentPlaqueTexture(patent: PatentItem, index: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#0b1220');
  grad.addColorStop(1, '#131d33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Metallic border
  ctx.strokeStyle = patent.accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 644);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 28, 456, 624);

  // Header Seal
  ctx.fillStyle = patent.accentColor;
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText(`INDIAN PATENT APPLICATION #0${index + 1}`, 44, 68);

  ctx.fillStyle = patent.status === 'Published' ? 'rgba(52, 211, 153, 0.2)' : 'rgba(56, 189, 248, 0.2)';
  ctx.fillRect(44, 88, 195, 32);
  ctx.fillStyle = patent.status === 'Published' ? '#34d399' : '#38bdf8';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText(patent.status === 'Published' ? '● PUBLISHED IPO' : '● FILED AUG 2026', 56, 109);

  // Application Number
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px "JetBrains Mono", monospace';
  ctx.fillText(patent.applicationNo, 44, 174);
  if (patent.publicationNo) {
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(`PUB NO: ${patent.publicationNo}`, 44, 204);
  }

  // Title wrapped
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  wrapText(ctx, patent.shortTitle, 44, 260, 424, 32);

  // Domain & Date
  ctx.fillStyle = '#94a3b8';
  ctx.font = '16px "Inter", sans-serif';
  wrapText(ctx, patent.domain, 44, 360, 424, 24);

  // Schematic watermark lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(380, 530, 75, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(380, 530, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '15px "JetBrains Mono", monospace';
  ctx.fillText(patent.filedDate.toUpperCase(), 44, 608);
  ctx.fillStyle = patent.accentColor;
  ctx.fillText('INVENTOR: M. V. KARTHIKEYA', 44, 634);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createJournalCoverTexture(pub: PublicationItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 580;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 420, 580);

  // Accent spine band
  ctx.fillStyle = pub.spineColor;
  ctx.fillRect(0, 0, 44, 580);
  ctx.fillRect(44, 0, 376, 12);

  ctx.fillStyle = pub.spineColor;
  ctx.font = 'bold 28px "JetBrains Mono", monospace';
  ctx.fillText(pub.journalShort, 72, 74);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px "JetBrains Mono", monospace';
  ctx.fillText(pub.date.toUpperCase(), 72, 106);

  if (pub.peerReviewScore) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.fillRect(72, 126, 230, 30);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px "JetBrains Mono", monospace';
    ctx.fillText(pub.peerReviewScore.toUpperCase(), 84, 146);
  }

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 22px "Space Grotesk", sans-serif';
  wrapText(ctx, pub.shortTitle, 72, 210, 316, 30);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '14px "Inter", sans-serif';
  wrapText(ctx, pub.journal, 72, 340, 316, 22);

  ctx.fillStyle = '#64748b';
  ctx.font = '13px "JetBrains Mono", monospace';
  ctx.fillText('PEER-REVIEWED RESEARCH', 72, 532);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createExperienceBoardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070d1a';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 996, 484);

  ctx.fillStyle = '#818cf8';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText('ENGINEERING EXPERIENCE · 5 INTERNSHIPS · 6 HACKATHONS', 40, 56);

  const roles = [
    ['InTakeoff', 'ML Intern · Remote', 'Apr – Jun 2026'],
    ['Embsys Intelligence', 'Computer Vision Intern · Chennai', 'Feb – Apr 2026'],
    ['Skillfied Mentor', 'ML Engineer Intern · Remote', 'Dec 2025 – Jan 2026'],
    ['InternPe', 'AI/ML Intern · Remote', 'Nov – Dec 2025'],
    ['RINL Steel Plant', 'DBMS Intern · Visakhapatnam', 'Dec 2024 – Jan 2025'],
  ];

  roles.forEach(([comp, role, date], i) => {
    const y = 100 + i * 74;
    ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
    ctx.fillRect(40, y, 470, 58);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(40, y, 5, 58);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 17px "Space Grotesk", sans-serif';
    ctx.fillText(comp, 58, y + 24);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '13px "Inter", sans-serif';
    ctx.fillText(role, 58, y + 45);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(date, 496, y + 25);
    ctx.textAlign = 'left';
  });

  // Right column: Hackathons & Certs
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('NATIONAL & INTERNATIONAL HACKATHONS', 544, 108);

  const hacks = [
    '★ Tata Technologies InnoVent-27 (20,000+ Innovators)',
    '★ OSC AI Build 1.0 — Shortlisted (Idea & Build)',
    "★ HACKELITE'2026 — Certificate of Merit (SRM IST)",
    '★ SBI Hackathon 2026 — FINSAGE AI (Fintech Fest)',
    "★ AXIOML 2026 & INNOCLASH'26 International SDG",
  ];
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '14px "Inter", sans-serif';
  hacks.forEach((h, idx) => {
    ctx.fillText(h, 544, 146 + idx * 36);
  });

  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('21 CERTIFICATIONS (NPTEL 98% · K8S · MSFT · IBM)', 544, 344);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '13px "Inter", sans-serif';
  ctx.fillText('• NPTEL Java Elite (98%) & IIT KGP Intro to ML', 544, 376);
  ctx.fillText('• Udemy: Deep Learning & Docker/Kubernetes (33h)', 544, 402);
  ctx.fillText('• Microsoft SOAR AI · Cisco AI · Vodafone Idea ML', 544, 428);
  ctx.fillText('• AWS/DeepLearning.AI · JHU · IBM · Oracle · IoT 201', 544, 454);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createVolunteeringBoardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#061116';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.38)';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 996, 484);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText('NGO VOLUNTEERING · SRI ARAVINDA EDUCATIONAL SOCIETY', 40, 56);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px "Inter", sans-serif';
  ctx.fillText('6-Month Community & Academic Coordination Engagement · 2 Donated & Deployed Full-Stack Systems', 40, 86);

  // Card 1: NGOConnect
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(40, 118, 456, 344);
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 118, 456, 344);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('DONATED SYSTEM #01 · LIVE ON VERCEL', 62, 152);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  ctx.fillText('NGOConnect', 62, 188);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '14px "Inter", sans-serif';
  wrapText(
    ctx,
    'Integrated Digital Information System for Education, Welfare & Donation Management.',
    62,
    220,
    412,
    22
  );
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px "JetBrains Mono", monospace';
  ctx.fillText('• Beneficiary & Volunteer Registries', 62, 294);
  ctx.fillText('• Donation Logs + SQL SUM() Metrics', 62, 322);
  ctx.fillText('• Python · Flask · SQLite · Jinja2', 62, 350);
  ctx.fillStyle = '#34d399';
  ctx.fillText('sri-aravinda-educational-soc-ngo.vercel.app', 62, 426);

  // Card 2: Student Info System
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(528, 118, 456, 344);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(528, 118, 456, 344);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('DONATED SYSTEM #02 · LIVE ON VERCEL', 550, 152);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 21px "Space Grotesk", sans-serif';
  ctx.fillText('Role-Based Student Info System', 550, 188);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '14px "Inter", sans-serif';
  wrapText(
    ctx,
    'Enterprise-style DBMS web app with Teacher & Student RBAC, search & CSV export.',
    550,
    220,
    412,
    22
  );
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px "JetBrains Mono", monospace';
  ctx.fillText('• Teacher CRUD + Read-Only Student UI', 550, 294);
  ctx.fillText('• Multi-Step Recovery & Pandas CSV', 550, 322);
  ctx.fillText('• Python · Flask · SQLite · Bootstrap', 550, 350);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('sri-aravinda-student-management-system.vercel.app', 550, 426);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createFloorGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090e1a';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural tile seams
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.045)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = 8;
  return tex;
}

export function createPaddleRubberBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#b4b4b4';
  for (let y = 4; y < 256; y += 8) {
    for (let x = 4; x < 256; x += 8) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createWalnutWoodTexture(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const cMap = document.createElement('canvas');
  cMap.width = w;
  cMap.height = h;
  const ctx = cMap.getContext('2d')!;

  const cRough = document.createElement('canvas');
  cRough.width = w;
  cRough.height = h;
  const rCtx = cRough.getContext('2d')!;

  ctx.fillStyle = '#1b1410';
  ctx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#686868';
  rCtx.fillRect(0, 0, w, h);

  // Fine organic wood grain streaks
  for (let i = 0; i < 240; i++) {
    const y = (i / 240) * h;
    const tone = i % 3 === 0 ? 'rgba(56, 38, 28, 0.42)' : 'rgba(12, 8, 6, 0.48)';
    ctx.strokeStyle = tone;
    ctx.lineWidth = 1 + (i % 4) * 0.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) {
      const wave = Math.sin(x * 0.014 + i * 0.25) * 4.5 + Math.cos(x * 0.03 - i * 0.1) * 2;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();

    rCtx.strokeStyle = i % 2 === 0 ? 'rgba(95,95,95,0.35)' : 'rgba(48,48,48,0.35)';
    rCtx.lineWidth = 1.4;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) {
      const wave = Math.sin(x * 0.014 + i * 0.25) * 4.5;
      rCtx.lineTo(x, y + wave);
    }
    rCtx.stroke();
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 1);
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 1);

  return { map, roughnessMap };
}

export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const v = 112 + Math.floor((Math.sin(y * 1.9) * 0.5 + 0.5) * 36);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createPCBTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#062c22';
  ctx.fillRect(0, 0, 512, 512);

  // Gold copper trace bus lines
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const y = 24 + i * 20;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(180 + (i % 5) * 28, y);
    ctx.lineTo(220 + (i % 5) * 28, y + 14);
    ctx.lineTo(485, y + 14);
    ctx.stroke();
  }

  // SMD pads & IC footprints
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(180, 175, 150, 150);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 3;
  ctx.strokeRect(180, 175, 150, 150);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillText('ORIN-NX', 216, 256);

  // Gold pin header array
  ctx.fillStyle = '#fbbf24';
  for (let i = 0; i < 20; i++) {
    ctx.fillRect(36 + i * 22, 28, 10, 10);
    ctx.fillRect(36 + i * 22, 46, 10, 10);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createTTNetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 64);

  // White top tape
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 8);

  // Fine mesh grid
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 256; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x, 64);
    ctx.stroke();
  }
  for (let y = 8; y <= 64; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, currY);
      line = words[n] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currY);
}
