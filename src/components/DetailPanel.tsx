import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import {
  ATHLETICS_AND_SERVICE,
  CERTIFICATIONS,
  EXPERIENCES,
  HACKATHONS,
  PATENTS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILLS,
  STATIONS,
  StationId,
  VOLUNTEERING,
} from '../data/portfolioData';
import { SimMode } from '../scene/textures';

interface DetailPanelProps {
  station: StationId;
  simMode: SimMode;
  onSimModeChange: (mode: SimMode) => void;
  onClose: () => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({
  station,
  simMode,
  onSimModeChange,
  onClose,
}) => {
  const [expandedPatent, setExpandedPatent] = useState<string>(PATENTS[0].id);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [expTab, setExpTab] = useState<'internships' | 'hackathons' | 'certs'>('internships');
  const [sportsTab, setSportsTab] = useState<'overview' | 'state' | 'cbse_sgfi'>('overview');

  if (station === 'overview') return null;

  const meta = STATIONS.find((s) => s.id === station)!;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section className="pointer-events-auto ml-auto w-full sm:w-[450px] h-full max-h-full flex flex-col rounded-3xl bg-slate-950/84 backdrop-blur-2xl border border-slate-700/55 shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-800/90 bg-slate-900/45">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-cyan-400">
            3D Station Inspector
          </div>
          <h2 className="font-display text-lg font-bold text-white mt-0.5">{meta.label}</h2>
          <p className="text-xs text-slate-400">{meta.subtitle}</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-slate-900/80 border border-slate-700/60 text-slate-400 hover:text-white hover:border-cyan-400/50 transition-all"
          title="Close Panel & Return to Overview"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-4">
        {station === 'command' && (
          <>
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-cyan-300 uppercase tracking-wider mb-2">
                <Cpu className="w-3.5 h-3.5" />
                Live 3D Workstation Feed
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                Switch the real-time telemetry running on the curved 3D OLED screen in front of you:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['vision', 'MHPF + CDAF Vision'],
                    ['biometric', 'AEGISAI Liveness'],
                    ['agents', 'Multi-Agent OCC'],
                    ['voice', 'J.A.R.V.I.S Voice'],
                  ] as Array<[SimMode, string]>
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => onSimModeChange(id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      simMode === id
                        ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Play className="w-3 h-3" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-indigo-300 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                Education & Academic Standing
              </div>
              {PROFILE.education.map((edu) => (
                <div key={edu.institution + edu.degree} className="border-l-2 border-cyan-500/50 pl-3 py-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{edu.institution}</span>
                    <span className="font-mono-tech text-[11px] text-cyan-300 shrink-0">{edu.period}</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">{edu.degree}</div>
                  <div className="text-[11px] font-mono-tech text-emerald-300 mt-1">{edu.grade}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{edu.notes}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
              <div className="text-xs font-mono-tech text-emerald-300 uppercase tracking-wider">
                Technical Architecture Stack
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1.5">Programming Languages</div>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.languages.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-xs text-cyan-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1.5">AI / ML & Multi-Agent Systems</div>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.aiMl.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-400/25 text-xs text-indigo-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1.5">Engineering & Deployment</div>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.engineering.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1.5">Spoken Languages</div>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.spokenLanguages.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {station === 'patents' && (
          <div className="space-y-3">
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-3.5 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-300" />
              <span>
                All 4 Indian Patent Applications are officially <strong>Published</strong> by the Indian Patent Office.
              </span>
            </div>

            {PATENTS.map((patent, idx) => {
              const isOpen = expandedPatent === patent.id;
              return (
                <div
                  key={patent.id}
                  className="rounded-2xl bg-slate-900/75 border border-slate-800 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedPatent(isOpen ? '' : patent.id)}
                    className="w-full text-left p-4 flex items-start justify-between gap-3 hover:bg-slate-800/40 transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono-tech text-[11px] font-semibold text-cyan-300">
                          #{idx + 1} · {patent.applicationNo}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-medium ${
                            patent.status === 'Published'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                              : 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                          }`}
                        >
                          {patent.status}
                        </span>
                        {patent.role && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-tech bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
                            {patent.role}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {patent.title}
                      </h3>
                      <div className="mt-1.5 font-mono-tech text-[11px] text-slate-400">
                        {patent.filedDate}
                        {patent.publicationNo ? ` · Pub: ${patent.publicationNo}` : ''}
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-3">
                      <p className="text-xs leading-relaxed text-slate-300">{patent.summary}</p>
                      <div className="space-y-1.5">
                        {patent.highlights.map((h) => (
                          <div key={h} className="flex items-start gap-2 text-[11px] text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {station === 'publications' && (
          <div className="space-y-3">
            <div className="rounded-xl bg-indigo-500/10 border border-indigo-400/30 px-3.5 py-2.5 text-xs text-indigo-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0 text-indigo-300" />
              <span>5 Peer-Reviewed Journal Research Papers with verified direct links.</span>
            </div>

            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.id}
                className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2.5 hover:border-slate-700 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-md font-mono-tech text-[11px] font-semibold text-white"
                    style={{ backgroundColor: `${pub.spineColor}33`, border: `1px solid ${pub.spineColor}88` }}
                  >
                    {pub.journalShort}
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-400">{pub.date}</span>
                </div>

                <h3 className="text-sm font-semibold text-white leading-snug">{pub.title}</h3>
                <div className="text-[11px] text-slate-400">
                  {pub.journal}
                  {pub.volumeNote ? ` · ${pub.volumeNote}` : ''}
                </div>

                {pub.peerReviewScore && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-mono-tech text-emerald-300">
                    <Award className="w-3.5 h-3.5" />
                    {pub.peerReviewScore}
                  </div>
                )}

                <p className="text-xs leading-relaxed text-slate-300">{pub.summary}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {pub.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-xs font-medium text-cyan-200 transition-all"
                  >
                    <span>Read Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {station === 'projects' && (
          <div className="space-y-3">
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-3.5 py-2.5 text-xs text-emerald-200 flex items-center justify-between gap-2">
              <span>
                Top flagship repositories from <strong>40 end-to-end projects</strong> on GitHub.
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-medium text-emerald-100 shrink-0 transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono-tech text-[10px] text-cyan-400 uppercase tracking-wider">
                      {proj.category}
                    </div>
                    <h3 className="text-sm font-bold text-white mt-0.5">{proj.name}</h3>
                    <div className="text-xs text-slate-400">{proj.subtitle}</div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">{proj.period}</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-400/25 text-[10px] font-mono-tech text-emerald-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-slate-300">{proj.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-medium text-slate-100 transition-colors"
                      >
                        <span>Repo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {proj.simulationMode && (
                      <button
                        onClick={() => onSimModeChange(proj.simulationMode!)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                          simMode === proj.simulationMode
                            ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-cyan-400/40'
                        }`}
                      >
                        <Play className="w-3 h-3" />
                        3D Sim
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {station === 'experience' && (
          <div className="space-y-3">
            {/* Sub-tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                onClick={() => setExpTab('internships')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  expTab === 'internships'
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Internships (5)
              </button>
              <button
                onClick={() => setExpTab('hackathons')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  expTab === 'hackathons'
                    ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Hackathons (6)
              </button>
              <button
                onClick={() => setExpTab('certs')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  expTab === 'certs'
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Certs ({CERTIFICATIONS.length})
              </button>
            </div>

            {expTab === 'internships' &&
              EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        {exp.company}
                      </h3>
                      <div className="text-xs text-cyan-300 mt-0.5">
                        {exp.role} · {exp.mode} ({exp.location}) · {exp.duration}
                      </div>
                      {exp.subtitle && (
                        <div className="text-[11px] text-slate-400 mt-0.5">{exp.subtitle}</div>
                      )}
                    </div>
                    <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">{exp.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {exp.skills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-400/25 text-[10px] text-cyan-200"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

            {expTab === 'hackathons' &&
              HACKATHONS.map((hack) => (
                <div
                  key={hack.id}
                  className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-white">{hack.name}</h3>
                    <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">{hack.date}</span>
                  </div>
                  <div className="text-xs font-medium text-indigo-300">{hack.recognition}</div>
                  {hack.credentialId && (
                    <div className="font-mono-tech text-[10px] text-amber-300/90">
                      ID: {hack.credentialId}
                    </div>
                  )}
                  <p className="text-xs leading-relaxed text-slate-300">{hack.description}</p>
                  {hack.url && (
                    <a
                      href={hack.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:text-cyan-200 pt-1"
                    >
                      <span>View Showcase Post</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}

            {expTab === 'certs' && (
              <div className="space-y-2.5">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl bg-slate-900/75 border border-slate-800 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-white">{c.title}</span>
                          {c.highlight && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 font-mono-tech text-[10px] text-amber-300">
                              {c.highlight}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{c.issuer}</div>
                      </div>
                      {c.date && (
                        <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">
                          {c.date}
                        </span>
                      )}
                    </div>

                    {c.credentialId && (
                      <div className="font-mono-tech text-[10px] text-amber-300/90">
                        Credential ID: {c.credentialId}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <div className="flex flex-wrap gap-1">
                        {c.skills?.map((s) => (
                          <span
                            key={s}
                            className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      {c.url && (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-[10px] font-medium text-cyan-200 transition-colors"
                        >
                          <span>Verify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {station === 'volunteering' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 to-teal-500/10 border border-emerald-400/35 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-emerald-300 uppercase tracking-wider">
                  <HeartHandshake className="w-4 h-4" />
                  NGO Voluntary Service
                </div>
                <span className="font-mono-tech text-[10px] text-emerald-200">{VOLUNTEERING.period}</span>
              </div>
              <h3 className="text-sm font-bold text-white">{VOLUNTEERING.org}</h3>
              <div className="text-[11px] text-emerald-300">{VOLUNTEERING.role}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{VOLUNTEERING.summary}</p>
            </div>

            <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 px-1">
              2 Production Systems Donated &amp; Deployed Live
            </div>

            {VOLUNTEERING.donatedProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2.5"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">{proj.name}</h4>
                  <div className="text-xs text-emerald-300 mt-0.5">{proj.subtitle}</div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.domains.map((d) => (
                    <span
                      key={d}
                      className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-400/25 text-[10px] font-mono-tech text-emerald-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-slate-300">{proj.summary}</p>

                <div className="flex flex-wrap gap-1">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-xs font-semibold text-emerald-200 transition-colors"
                  >
                    <span>Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-medium text-slate-100 transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {proj.extraLinkUrl && proj.extraLinkLabel && (
                    <a
                      href={proj.extraLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-[11px] font-medium text-cyan-200 transition-colors"
                    >
                      <span>{proj.extraLinkLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {station === 'athletics' && (
          <div className="space-y-3">
            {/* Sports Sub-Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                onClick={() => setSportsTab('overview')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sportsTab === 'overview'
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setSportsTab('state')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sportsTab === 'state'
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                State (10)
              </button>
              <button
                onClick={() => setSportsTab('cbse_sgfi')}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sportsTab === 'cbse_sgfi'
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                CBSE & SGFI
              </button>
            </div>

            {sportsTab === 'overview' && (
              <>
                <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 to-orange-500/10 border border-amber-400/35 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-amber-300 uppercase tracking-wider">
                    <Trophy className="w-4 h-4" />
                    Table Tennis Athlete · 8+ Years
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{ATHLETICS_AND_SERVICE.bio}</p>

                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {ATHLETICS_AND_SERVICE.careerHighlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-xl bg-slate-950/70 border border-amber-400/20 px-2 py-1.5 text-center"
                      >
                        <div className="font-display text-sm font-bold text-amber-300">{h.value}</div>
                        <div className="text-[9px] text-slate-400">{h.label}</div>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {ATHLETICS_AND_SERVICE.tableTennis.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
                  <div className="text-xs font-mono-tech text-cyan-300 uppercase tracking-wider">
                    Competitive Athletic Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ATHLETICS_AND_SERVICE.athleticSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-400/25 text-[11px] text-amber-100"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-cyan-300 uppercase tracking-wider">
                    <Award className="w-4 h-4" />
                    Sports Quota & Scholarships
                  </div>
                  {ATHLETICS_AND_SERVICE.scholarships.map((sch) => (
                    <div key={sch.title} className="border-l-2 border-amber-400/60 pl-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white">{sch.title}</span>
                        <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">{sch.date}</span>
                      </div>
                      <div className="text-[11px] text-cyan-300">{sch.org}</div>
                      <p className="text-[11px] text-slate-300 mt-0.5">{sch.detail}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {sportsTab === 'state' && (
              <div className="space-y-2">
                <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/30 px-3.5 py-2 text-xs text-cyan-200">
                  Consistent podium performer across Cadet, Sub-Junior, Junior, Youth & Men&rsquo;s (Senior) categories (2016–2023).
                </div>
                {ATHLETICS_AND_SERVICE.stateAndNationals.map((rec) => (
                  <div
                    key={rec.category + rec.year}
                    className="rounded-xl bg-slate-900/75 border border-slate-800 px-3.5 py-2.5 flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {rec.category} <span className="text-amber-300">· {rec.result}</span>
                      </div>
                      {rec.note && <div className="text-[11px] text-slate-400 mt-0.5">{rec.note}</div>}
                    </div>
                    <span className="font-mono-tech text-[11px] text-cyan-300 shrink-0">{rec.year}</span>
                  </div>
                ))}
              </div>
            )}

            {sportsTab === 'cbse_sgfi' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
                  <div className="text-xs font-mono-tech text-amber-300 uppercase tracking-wider">
                    CBSE Cluster Championships (5× 1st Place)
                  </div>
                  {ATHLETICS_AND_SERVICE.cbseClusters.map((c) => (
                    <div
                      key={c.year}
                      className="flex items-center justify-between gap-2 border-b border-slate-800/70 pb-1.5 last:border-0 last:pb-0"
                    >
                      <div>
                        <span className="text-xs font-semibold text-white">{c.result}</span>
                        <span className="text-[11px] text-slate-400 ml-2">{c.note}</span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-amber-300 shrink-0">{c.year}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
                  <div className="text-xs font-mono-tech text-emerald-300 uppercase tracking-wider">
                    SGFI (School Games Federation of India)
                  </div>
                  {ATHLETICS_AND_SERVICE.sgfi.map((s) => (
                    <div
                      key={s.year}
                      className="flex items-center justify-between gap-2 border-b border-slate-800/70 pb-1.5 last:border-0 last:pb-0"
                    >
                      <div>
                        <span className="text-xs font-semibold text-white">{s.result}</span>
                        <span className="text-[11px] text-slate-400 ml-2">{s.note}</span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-emerald-300 shrink-0">{s.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {station === 'contact' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-3">
              <h3 className="text-sm font-bold text-white">Direct Contact Channels</h3>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <div className="text-[10px] font-mono-tech text-slate-400">EMAIL</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs font-medium text-white hover:text-cyan-300 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono-tech text-slate-400">PHONE</div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="text-xs font-medium text-white hover:text-emerald-300"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono-tech text-slate-400">LOCATION</div>
                  <div className="text-xs text-slate-200 mt-0.5">{PROFILE.location}</div>
                  <div className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    {PROFILE.fullAddress}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-400/30 p-4">
              <div className="text-xs font-semibold text-white mb-1">
                Open for AI/ML Research, Computer Vision & Systems Engineering
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Available for R&D internships, full-time 2027 AI engineering roles, patent collaborations,
                and edge-vision deployments.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=Portfolio%20Inquiry%20—%20Mannava%20Venkata%20Karthikeya`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Email
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-semibold transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-semibold transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
