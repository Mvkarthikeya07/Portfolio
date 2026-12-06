import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import {
  ATHLETICS_AND_SERVICE,
  CERTIFICATIONS,
  EXPERIENCES,
  HACKATHONS,
  PATENTS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  VOLUNTEERING,
} from '../data/portfolioData';

interface DossierModalProps {
  open: boolean;
  onClose: () => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredPatents = useMemo(
    () =>
      PATENTS.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.applicationNo.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredPubs = useMemo(
    () =>
      PUBLICATIONS.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.journal.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      ),
    [q]
  );

  const filteredCerts = useMemo(
    () =>
      CERTIFICATIONS.filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.issuer.toLowerCase().includes(q) ||
          (c.credentialId?.toLowerCase().includes(q) ?? false) ||
          (c.skills?.some((s) => s.toLowerCase().includes(q)) ?? false)
      ),
    [q]
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl bg-slate-900/95 border border-slate-700/70 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div>
            <div className="font-mono-tech text-[10px] text-cyan-400 uppercase tracking-widest">
              Complete Research & Engineering Dossier
            </div>
            <h2 className="font-display text-xl font-bold text-white">{PROFILE.name}</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter patents, papers, tech..."
                className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 w-56 sm:w-64"
              />
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scroll p-6 space-y-8">
          {/* Patents */}
          <section>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 mb-3">
              Indian Patent Applications ({filteredPatents.length})
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {filteredPatents.map((p) => (
                <div key={p.id} className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-tech text-xs text-cyan-300 font-semibold">
                      App. {p.applicationNo}
                    </span>
                    <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300">
                      {p.status} · {p.filedDate}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white leading-snug mb-2">{p.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Publications */}
          <section>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-indigo-300 mb-3">
              Peer-Reviewed Journal Publications ({filteredPubs.length})
            </h3>
            <div className="space-y-2.5">
              {filteredPubs.map((pub) => (
                <div
                  key={pub.id}
                  className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-xs font-semibold text-indigo-300">
                        {pub.journalShort}
                      </span>
                      <span className="text-[11px] text-slate-400">{pub.date}</span>
                      {pub.peerReviewScore && (
                        <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                          {pub.peerReviewScore}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white">{pub.title}</h4>
                    <p className="text-xs text-slate-400">{pub.summary}</p>
                  </div>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/35 text-xs font-medium text-indigo-200 shrink-0 self-start sm:self-center"
                  >
                    <span>Open Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-emerald-300 mb-3">
              Featured Systems ({filteredProjects.length} of 40 End-to-End Projects)
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {filteredProjects.map((proj) => (
                <div key={proj.id} className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono-tech text-emerald-300 mb-1">
                      <span>{proj.category}</span>
                      <span className="text-slate-400">{proj.period}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{proj.name}</h4>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{proj.description}</p>
                  </div>
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-cyan-300 hover:text-cyan-200 self-start pt-1"
                    >
                      <span>GitHub Repository</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* NGO Volunteering & Donated Deployed Systems */}
          <section>
            <h3 className="font-mono-tech text-xs uppercase tracking-widest text-emerald-300 mb-3">
              NGO Volunteering — {VOLUNTEERING.org} ({VOLUNTEERING.period})
            </h3>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">{VOLUNTEERING.summary}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {VOLUNTEERING.donatedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">{proj.name}</h4>
                    <div className="text-[11px] text-emerald-300 mt-0.5">{proj.subtitle}</div>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{proj.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-medium text-emerald-200 hover:bg-emerald-500/30"
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-200 hover:bg-slate-700"
                    >
                      <span>GitHub Repo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience, Hackathons, Certs, Athletics */}
          <section className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
              <h3 className="font-mono-tech text-xs uppercase tracking-widest text-sky-300">
                Internships (5)
              </h3>
              {EXPERIENCES.map((e) => (
                <div key={e.id} className="border-l-2 border-sky-500/40 pl-3">
                  <div className="text-xs font-semibold text-white">
                    {e.company} — <span className="text-sky-300">{e.role}</span>
                  </div>
                  <div className="text-[10px] font-mono-tech text-slate-400">
                    {e.period} · {e.mode} ({e.location})
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
              <h3 className="font-mono-tech text-xs uppercase tracking-widest text-amber-300">
                Hackathons (6) & Honors
              </h3>
              {HACKATHONS.map((h) => (
                <div key={h.id} className="border-l-2 border-amber-500/40 pl-3">
                  <div className="text-xs font-semibold text-white">{h.name}</div>
                  <div className="text-[11px] text-amber-300">{h.recognition}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
              <h3 className="font-mono-tech text-xs uppercase tracking-widest text-purple-300 mb-2">
                Certifications ({filteredCerts.length})
              </h3>
              <div className="space-y-2 max-h-80 overflow-y-auto custom-scroll pr-1">
                {filteredCerts.map((c) => (
                  <div key={c.id} className="text-xs text-slate-300 border-b border-slate-800/70 pb-1.5 last:border-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <strong className="text-white">{c.title}</strong>
                        <div className="text-[11px] text-slate-400">
                          {c.issuer}
                          {c.date ? ` · ${c.date}` : ''}
                          {c.credentialId ? ` · ID: ${c.credentialId}` : ''}
                        </div>
                      </div>
                      {c.url && (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] font-mono-tech text-cyan-300 hover:text-cyan-200 shrink-0"
                        >
                          Verify ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
              <h3 className="font-mono-tech text-xs uppercase tracking-widest text-orange-300 mb-1">
                Table Tennis Career (8+ Years · 18+ Nationals · 5–6 Zonals)
              </h3>
              {ATHLETICS_AND_SERVICE.tableTennis.map((t) => (
                <div key={t} className="text-xs text-slate-300">
                  • {t}
                </div>
              ))}
              <div className="text-[11px] text-slate-400 pt-1">
                <strong className="text-slate-200">Athletic Skills:</strong>{' '}
                {ATHLETICS_AND_SERVICE.athleticSkills.join(' · ')}
              </div>
              <div className="text-xs text-amber-300 pt-1">
                Sports Quota / Full Sports Scholarship (B.Tech CSE – AIML, SRM IST Chennai) &amp; Happy Valley International School (2021–2023)
              </div>
              <div className="pt-3 flex flex-wrap gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200"
                >
                  <span>GitHub (40 Projects)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
