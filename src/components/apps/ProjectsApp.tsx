import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Search } from 'lucide-react';
import { PROJECTS } from '../../data/osData';
import { ProjectCategory, ProjectItem } from '../../types/os';
import { ProjectVisual } from './ProjectVisual';
import { WriteupPanel } from './WriteupPanel';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Cybersecurity',
  'Desktop Applications',
  'Android Applications',
  'Web Applications',
  'Experiments and Personal Projects',
];

export const ProjectsApp: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => p.verificationState !== 'pending-repo-details'),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleProjects.filter((p) => {
      const matchesCategory =
        category === 'All' ||
        p.category === category ||
        p.secondaryCategories?.includes(category);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category, visibleProjects]);

  const openModal = (project: ProjectItem, triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl;
    setActiveProject(project);
  };

  const closeModal = () => {
    setActiveProject(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!activeProject) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#252830]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            Project Manager
          </h1>
          <p className="text-sm text-[#918D84] mt-1">
            Centralized explorer across cybersecurity, desktop, Android, web, and lab initiatives.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-[#918D84]">
          {filtered.length} of {visibleProjects.length} entries
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#918D84] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by title, technology, or scope..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181A1F] border border-[#2A2D35] focus:border-[#C85A32] focus:outline-none text-sm text-[#F3EFE6] placeholder:text-[#918D84]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-[#C85A32] text-[#F3EFE6]'
                  : 'bg-[#181A1F] text-[#918D84] hover:text-[#F3EFE6] border border-[#262931]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#17191E] border border-[#262931] text-center space-y-2">
          <p className="text-sm font-medium text-[#F3EFE6]">No matching projects found</p>
          <p className="text-xs text-[#918D84]">
            Try clearing your search filter or switching to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-2 px-3.5 py-1.5 rounded-lg bg-[#22252C] text-xs text-[#F3EFE6]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-[#17191E] border border-[#262931] p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-[#3A3E48] transition-colors"
            >
              <div className="space-y-3">
                <ProjectVisual project={project} compact />

                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#918D84]">
                    <span>{project.category}</span>
                    {project.status === 'Coming Soon' && (
                      <span className="px-2 py-0.5 rounded bg-[#211814] border border-[#C85A32]/50 text-[#C85A32]">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h2 className="text-base sm:text-lg font-semibold text-[#F3EFE6] mt-1">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#DDD7CB] mt-1.5 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#24272E] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => openModal(project, e.currentTarget)}
                  className="px-3 py-1.5 rounded-lg bg-[#21242B] hover:bg-[#2A2D36] text-xs font-medium text-[#F3EFE6] transition-colors"
                >
                  Open Details
                </button>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#C85A32] hover:text-[#D96B43]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-[#918D84]">
                    {project.status}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Accessible Project Detail Dialog */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="w-full max-w-2xl bg-[#15171B] border border-[#2F333C] rounded-2xl p-6 space-y-5 max-h-[85vh] overflow-y-auto os-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#C85A32]">
                  {activeProject.category}
                </div>
                <h3
                  id="project-dialog-title"
                  className="font-display text-2xl font-semibold text-[#F3EFE6] mt-1"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="px-3 py-1.5 rounded-lg bg-[#22252C] hover:bg-[#2D313A] text-xs text-[#DDD7CB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
              >
                Close
              </button>
            </div>

            <ProjectVisual project={activeProject} />

            {activeProject.screenshots && activeProject.screenshots.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {activeProject.screenshots.slice(0, 6).map((shot) =>
                  failedImages[shot.url] ? (
                    <div
                      key={shot.url}
                      className="h-32 rounded-xl bg-[#101215] border border-[#262931] flex flex-col items-center justify-center p-2 text-center"
                    >
                      <span className="text-xs font-medium text-[#DDD7CB]">{shot.label}</span>
                      <span className="text-[10px] text-[#918D84] mt-0.5">Preview on GitHub</span>
                    </div>
                  ) : (
                    <div
                      key={shot.url}
                      className="rounded-xl overflow-hidden border border-[#262931] bg-[#0E1013]"
                    >
                      <img
                        src={shot.url}
                        alt={`${activeProject.title} — ${shot.label}`}
                        width={400}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [shot.url]: true }))
                        }
                        className="w-full h-32 object-cover object-top"
                      />
                      <div className="px-2 py-1 text-[10px] font-mono text-[#918D84] truncate border-t border-[#20232A]">
                        {shot.label}
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-sm text-[#DDD7CB] leading-relaxed">{activeProject.summary}</p>
              <p className="text-xs text-[#918D84] leading-relaxed">
                <span className="text-[#DDD7CB] font-medium">Purpose: </span>
                {activeProject.purpose}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[#F3EFE6]">Features</h4>
              <ul className="space-y-1.5">
                {activeProject.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-[#DDD7CB]">
                    <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProject.notes && (
              <div className="p-3 rounded-xl bg-[#1A1C21] border border-[#282B33] text-xs text-[#918D84]">
                {activeProject.notes}
              </div>
            )}

            {activeProject.writeupUrl && (
              <WriteupPanel writeupUrl={activeProject.writeupUrl} />
            )}

            {activeProject.repoUrl && (
              <div className="pt-3 border-t border-[#252830] flex items-center justify-end">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6]"
                >
                  <span>Open Repository</span>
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
