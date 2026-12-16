import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Shield } from 'lucide-react';
import { CYBER_CATEGORIES, PROJECTS } from '../../data/osData';
import { ProjectItem } from '../../types/os';
import { ProjectVisual } from './ProjectVisual';
import { WriteupPanel } from './WriteupPanel';

export const CybersecurityApp: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (project: ProjectItem, triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const cyberProjects = PROJECTS.filter(
    (p) =>
      p.verificationState !== 'pending-repo-details' &&
      (p.category === 'Cybersecurity' ||
        p.secondaryCategories?.includes('Cybersecurity'))
  );

  const activeCategory = CYBER_CATEGORIES.find((c) => c.id === selectedCategoryId);
  const filteredProjects = activeCategory
    ? cyberProjects.filter((p) => activeCategory.relatedProjectIds.includes(p.id))
    : cyberProjects;

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-8">
      {/* Primary Discipline Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#252830]">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C85A32]">
            <Shield className="w-3.5 h-3.5" />
            <span>Primary Career Focus</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            Cybersecurity Workspace
          </h1>
          <p className="text-sm text-[#DDD7CB] leading-relaxed">
            System administration, network analysis, defensive SOC concepts, Active Directory labs,
            and live Capture The Flag infrastructure built through hands-on practice.
          </p>
        </div>
        <div className="text-xs font-mono text-[#918D84] shrink-0">
          8 Core Domains · {cyberProjects.length} Active Initiatives
        </div>
      </div>

      {/* 8 Cybersecurity Domain Categories */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#F3EFE6]">
            Operational Domains
          </h2>
          {selectedCategoryId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              className="text-xs text-[#C85A32] hover:text-[#D96B43] font-medium"
            >
              Show all domains
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CYBER_CATEGORIES.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCategoryId(isSelected ? 'all' : cat.id)
                }
                className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#201815] border-[#C85A32]'
                    : 'bg-[#17191E] border-[#262931] hover:border-[#393D48]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-[#C85A32]">
                    {cat.index}.
                  </div>
                  <h3 className="text-xs sm:text-[13px] font-semibold text-[#F3EFE6] leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#918D84] leading-relaxed">
                    {cat.summary}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-[#DDD7CB] pt-2 border-t border-[#24272F]">
                  {cat.toolsAndConcepts.slice(0, 3).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects & Practical Activities */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#F3EFE6]">
              {activeCategory
                ? `Projects in ${activeCategory.title}`
                : 'Cybersecurity Projects & Labs'}
            </h2>
            <p className="text-xs text-[#918D84] mt-0.5">
              Click any initiative to inspect architecture, features, and verification notes.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#181A1F] border border-[#262931] rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedCategoryId === 'all'
                  ? 'bg-[#C85A32] text-[#F3EFE6]'
                  : 'text-[#918D84] hover:text-[#F3EFE6]'
              }`}
            >
              All ({cyberProjects.length})
            </button>
            {activeCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategoryId(activeCategory.id)}
                className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#24272E] text-[#F3EFE6] whitespace-nowrap"
              >
                {activeCategory.index} · Filtered ({filteredProjects.length})
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-[#17191E] border border-[#262931] p-5 flex flex-col justify-between gap-4 hover:border-[#3A3E49] transition-colors"
            >
              <div className="space-y-4">
                <ProjectVisual project={project} compact />

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-[#F3EFE6]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#DDD7CB] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="text-xs text-[#918D84] leading-relaxed">
                  <span className="text-[#DDD7CB] font-medium">Purpose: </span>
                  {project.purpose}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={(e) => openModal(project, e.currentTarget)}
                  className="px-3.5 py-2 rounded-lg bg-[#21242B] hover:bg-[#2B2E36] text-xs font-medium text-[#F3EFE6] transition-colors whitespace-nowrap"
                >
                  Inspect Features ({project.features.length})
                </button>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C85A32] hover:text-[#D96B43] whitespace-nowrap"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[#918D84]">Local / Event Lab</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Detailed Feature Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cyber-project-dialog-title"
            className="w-full max-w-2xl bg-[#15171B] border border-[#2F333C] rounded-2xl p-6 space-y-5 max-h-[85vh] overflow-y-auto os-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="cyber-project-dialog-title"
                className="font-display text-2xl font-semibold text-[#F3EFE6]"
              >
                {selectedProject.title}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="px-3 py-1.5 rounded-lg bg-[#22252C] hover:bg-[#2D313A] text-xs text-[#DDD7CB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
              >
                Close
              </button>
            </div>

            <ProjectVisual project={selectedProject} />

            <p className="text-sm text-[#DDD7CB] leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[#F3EFE6]">
                Verified Capabilities & Scope
              </h4>
              <ul className="space-y-1.5">
                {selectedProject.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#DDD7CB]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.notes && (
              <div className="p-3.5 rounded-xl bg-[#1B1D22] border border-[#2B2E35] text-xs text-[#918D84] leading-relaxed">
                {selectedProject.notes}
              </div>
            )}

            {selectedProject.writeupUrl && (
              <WriteupPanel writeupUrl={selectedProject.writeupUrl} />
            )}

            {selectedProject.repoUrl && (
              <div className="pt-3 border-t border-[#252830] flex items-center justify-end">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6]"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
