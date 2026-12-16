import React, { useState } from 'react';
import { Download, ExternalLink, FileText, Mail } from 'lucide-react';
import {
  CERTIFICATES,
  EXPERIENCE_TIMELINE,
  PERSONAL_IDENTITY,
  PROJECTS,
  SKILL_GROUPS,
} from '../../data/osData';
import { AppId } from '../../types/os';

interface ResumeAppProps {
  onOpenApp: (id: AppId) => void;
}

export const ResumeApp: React.FC<ResumeAppProps> = ({ onOpenApp }) => {
  const [viewMode, setViewMode] = useState<'summary' | 'pdf'>('summary');
  const cvPdfUrl = PERSONAL_IDENTITY.contact.cvUrl;
  const visibleProjects = PROJECTS.filter(
    (p) => p.verificationState !== 'pending-repo-details' && p.id !== 'trust-issue'
  );

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      {/* Header & CV Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#252830]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C85A32]">
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            {PERSONAL_IDENTITY.fullName}
          </h1>
          <p className="text-xs sm:text-sm text-[#918D84]">
            {PERSONAL_IDENTITY.roles.join(' · ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={cvPdfUrl}
            download="Kashif_Mashi_CV.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV (PDF)</span>
          </a>
          <a
            href={cvPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D1F25] hover:bg-[#262930] border border-[#2E3139] text-xs font-medium text-[#F3EFE6] transition-colors whitespace-nowrap"
          >
            <span>Open PDF</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#918D84]" />
          </a>
          <button
            type="button"
            onClick={() => onOpenApp('contact')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D1F25] hover:bg-[#262930] border border-[#2E3139] text-xs font-medium text-[#F3EFE6] transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#918D84]" />
            <span>Contact</span>
          </button>
        </div>
      </div>

      {/* View Mode Switcher */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#16181D] border border-[#262931]">
          <button
            type="button"
            onClick={() => setViewMode('summary')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              viewMode === 'summary'
                ? 'bg-[#C85A32] text-[#F3EFE6]'
                : 'text-[#918D84] hover:text-[#F3EFE6]'
            }`}
          >
            CV Summary
          </button>
          <button
            type="button"
            onClick={() => setViewMode('pdf')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              viewMode === 'pdf'
                ? 'bg-[#C85A32] text-[#F3EFE6]'
                : 'text-[#918D84] hover:text-[#F3EFE6]'
            }`}
          >
            PDF Document
          </button>
        </div>
        <span className="text-[11px] font-mono text-[#918D84]">
          Last updated: December 2026
        </span>
      </div>

      {viewMode === 'pdf' ? (
        <div className="rounded-xl overflow-hidden border border-[#262931] bg-[#101215]">
          <iframe
            src={cvPdfUrl}
            title="Kashif Mashi CV PDF"
            className="w-full h-[640px] border-0"
          />
        </div>
      ) : (
        <div className="space-y-7">
          {/* Professional Summary & Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-8 p-5 rounded-xl bg-[#17191E] border border-[#262931] space-y-2">
              <h2 className="text-xs font-mono text-[#C85A32]">Professional Summary</h2>
              <p className="text-xs sm:text-sm text-[#DDD7CB] leading-relaxed">
                {PERSONAL_IDENTITY.cvSummary}
              </p>
            </div>
            <div className="md:col-span-4 p-5 rounded-xl bg-[#17191E] border border-[#262931] space-y-2 text-xs">
              <h2 className="text-xs font-mono text-[#C85A32]">Contact Details</h2>
              <div className="text-[#DDD7CB]">{PERSONAL_IDENTITY.contact.location}</div>
              <a
                href={`mailto:${PERSONAL_IDENTITY.contact.email}`}
                className="block text-[#F3EFE6] hover:text-[#C85A32] break-all"
              >
                {PERSONAL_IDENTITY.contact.email}
              </a>
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={PERSONAL_IDENTITY.profiles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#918D84] hover:text-[#F3EFE6]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={PERSONAL_IDENTITY.profiles.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#918D84] hover:text-[#F3EFE6]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={PERSONAL_IDENTITY.profiles.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#918D84] hover:text-[#F3EFE6]"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Experience & Competitions */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F3EFE6]">
              Experience, Leadership & Competitions
            </h2>
            <div className="space-y-3">
              {EXPERIENCE_TIMELINE.filter(
                (item) => item.id !== 'security-labs' && item.id !== 'independent-dev'
              ).map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#17191E] border border-[#262931] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-semibold text-[#F3EFE6]">
                        {item.role} — {item.title}
                      </span>
                      <span className="block text-xs text-[#918D84]">{item.context}</span>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#C85A32]">
                      {item.period}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#DDD7CB]">
                    {item.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F3EFE6]">Technical Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="p-4 rounded-xl bg-[#17191E] border border-[#262931] space-y-1.5"
                >
                  <div className="text-xs font-semibold text-[#F3EFE6]">{group.title}</div>
                  <p className="text-xs text-[#918D84] leading-relaxed">
                    {group.items.map((i) => i.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Projects from CV */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#F3EFE6]">
                Security, Web & Android Projects
              </h2>
              <button
                type="button"
                onClick={() => onOpenApp('projects')}
                className="text-xs text-[#C85A32] hover:text-[#D96B43] font-medium"
              >
                Open Project Manager →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-xl bg-[#17191E] border border-[#262931] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-[#F3EFE6]">{project.title}</div>
                    <span className="text-[11px] font-mono text-[#918D84] shrink-0">
                      {project.category === 'Android Applications' ? 'Android' : project.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#918D84] leading-relaxed">{project.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[#F3EFE6]">Education</h2>
            <div className="p-4 rounded-xl bg-[#17191E] border border-[#262931]">
              <div className="text-xs sm:text-sm font-semibold text-[#F3EFE6]">
                {PERSONAL_IDENTITY.education.degree}
              </div>
              <div className="text-xs text-[#918D84]">
                {PERSONAL_IDENTITY.education.institution}
              </div>
            </div>
          </section>

          {/* Certifications & Awards */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#F3EFE6]">
                Certifications & Awards
              </h2>
              <button
                type="button"
                onClick={() => onOpenApp('certificates')}
                className="text-xs text-[#C85A32] hover:text-[#D96B43] font-medium"
              >
                Open Certificates →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATES.map((cert) => {
                const status =
                  cert.verificationUrl || cert.credentialId ? 'Verified Credential' : 'Completed';
                return (
                  <div
                    key={cert.id}
                    className="p-4 rounded-xl bg-[#17191E] border border-[#262931] space-y-1"
                  >
                    <div className="text-xs font-semibold text-[#F3EFE6]">{cert.title}</div>
                    <div className="text-xs text-[#918D84]">
                      {cert.issuer} · {status}
                      {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                      {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
