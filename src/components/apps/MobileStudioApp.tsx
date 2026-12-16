import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { ANDROID_REPO_NAME, ANDROID_REPO_URL, PROJECTS } from '../../data/osData';
import { ProjectItem } from '../../types/os';
import { ProjectVisual } from './ProjectVisual';

export const MobileStudioApp: React.FC = () => {
  const mobileProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.category === 'Android Applications' &&
          p.id !== 'trust-issue' &&
          p.verificationState !== 'pending-repo-details'
      ),
    []
  );

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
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

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#252830]">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            Mobile Development Studio
          </h1>
          <p className="text-sm text-[#918D84]">
            Android applications and 2D game projects built with Kotlin, Jetpack Compose, Room, and BLE.
          </p>
        </div>
        <a
          href={ANDROID_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] whitespace-nowrap shrink-0 transition-colors"
        >
          <span>{ANDROID_REPO_NAME} Repo</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mobileProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl bg-[#17191E] border border-[#262931] p-5 flex flex-col justify-between gap-4 hover:border-[#3A3E49] transition-colors"
          >
            <div className="space-y-4">
              <ProjectVisual project={project} compact />

              <div className="space-y-1.5">
                <h2 className="text-lg font-semibold text-[#F3EFE6]">{project.title}</h2>
                <p className="text-sm text-[#DDD7CB] leading-relaxed">{project.summary}</p>
              </div>

              <ul className="space-y-1 text-xs text-[#DDD7CB]">
                {project.features.slice(0, 3).map((feat) => (
                  <li key={feat}>• {feat}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#24272E] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={(e) => openModal(project, e.currentTarget)}
                className="px-3.5 py-1.5 rounded-lg bg-[#21242B] hover:bg-[#2B2E36] text-xs font-medium text-[#F3EFE6] transition-colors whitespace-nowrap"
              >
                {project.screenshots?.length
                  ? `Details & Screenshots (${project.screenshots.length})`
                  : 'Inspect Details'}
              </button>
              <a
                href={project.repoUrl || ANDROID_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C85A32] hover:text-[#D96B43] text-xs font-medium shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Mobile Project & Screenshot Dialog */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-project-dialog-title"
            className="w-full max-w-3xl bg-[#15171B] border border-[#2F333C] rounded-2xl p-6 space-y-5 max-h-[86vh] overflow-y-auto os-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="mobile-project-dialog-title"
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

            <p className="text-sm text-[#DDD7CB] leading-relaxed">
              {selectedProject.summary}
            </p>

            {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3EFE6]">
                  <ImageIcon className="w-3.5 h-3.5 text-[#C85A32]" />
                  <span>Screenshots</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedProject.screenshots.map((shot) =>
                    failedImages[shot.url] ? (
                      <div
                        key={shot.url}
                        className="h-36 rounded-xl bg-[#101215] border border-[#262931] flex flex-col items-center justify-center p-3 text-center"
                      >
                        <span className="text-xs font-medium text-[#DDD7CB]">{shot.label}</span>
                        <span className="text-[11px] text-[#918D84] mt-1">Preview on GitHub</span>
                      </div>
                    ) : (
                      <div
                        key={shot.url}
                        className="rounded-xl overflow-hidden border border-[#262931] bg-[#0E1013]"
                      >
                        <img
                          src={shot.url}
                          alt={`${selectedProject.title} — ${shot.label}`}
                          width={400}
                          height={260}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [shot.url]: true }))
                          }
                          className="w-full h-40 object-cover object-top"
                        />
                        <div className="px-2.5 py-1.5 text-[11px] font-mono text-[#918D84] border-t border-[#20232A] truncate">
                          {shot.label}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[#F3EFE6]">Features</h4>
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

            <div className="pt-3 border-t border-[#252830] flex items-center justify-end">
              <a
                href={selectedProject.repoUrl || ANDROID_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6]"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
