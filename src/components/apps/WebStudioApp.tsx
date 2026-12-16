import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_IDENTITY, PROJECTS } from '../../data/osData';
import { ProjectVisual } from './ProjectVisual';

export const WebStudioApp: React.FC = () => {
  const webProjects = PROJECTS.filter((p) => p.category === 'Web Applications');

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#252830]">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            Web Development Studio
          </h1>
          <p className="text-sm text-[#918D84]">
            Full-stack PHP, MySQL, and JavaScript web projects.
          </p>
        </div>
        <a
          href={`${PERSONAL_IDENTITY.profiles.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1E24] hover:bg-[#24272F] border border-[#2C3039] text-xs font-medium text-[#F3EFE6] whitespace-nowrap shrink-0"
        >
          <span>Repositories</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C85A32]" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {webProjects.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl bg-[#17191E] border border-[#262931] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              <ProjectVisual project={project} />

              <div className="space-y-1.5">
                <h2 className="text-xl font-semibold text-[#F3EFE6]">{project.title}</h2>
                <p className="text-sm text-[#DDD7CB] leading-relaxed">{project.summary}</p>
              </div>

              <ul className="space-y-1 text-xs text-[#DDD7CB]">
                {project.features.map((feat) => (
                  <li key={feat}>• {feat}</li>
                ))}
              </ul>
            </div>

            {project.repoUrl && (
              <div className="pt-3 border-t border-[#24272E] flex items-center justify-end">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] whitespace-nowrap"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
