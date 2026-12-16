import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../../data/osData';
import { AppId } from '../../types/os';

interface ExperienceAppProps {
  onOpenApp: (id: AppId) => void;
}

export const ExperienceApp: React.FC<ExperienceAppProps> = ({ onOpenApp }) => {
  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-8">
      <div className="pb-5 border-b border-[#252830] space-y-1.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C85A32]">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Leadership & Activities</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
          Experience & Achievements
        </h1>
        <p className="text-sm text-[#918D84]">
          Event leadership, practical security labs, and independent software builds.
        </p>
      </div>

      {/* Clean Editorial Timeline */}
      <div className="space-y-4">
        {EXPERIENCE_TIMELINE.map((item, idx) => (
          <article
            key={item.id}
            className="rounded-2xl bg-[#17191E] border border-[#262931] p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-[#C85A32] font-semibold">
                  0{idx + 1}.
                </span>
                <h2 className="text-base sm:text-lg font-semibold text-[#F3EFE6]">
                  {item.title}
                </h2>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#918D84]">
                {item.period}
              </span>
            </div>

            <div className="text-xs text-[#DDD7CB]">
              <span className="font-medium text-[#F3EFE6]">{item.role}</span>
              <span className="mx-2 text-[#918D84]" aria-hidden="true">·</span>
              <span className="text-[#918D84]">{item.context}</span>
            </div>

            <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#DDD7CB] leading-relaxed">
              {item.highlights.map((hl) => (
                <li key={hl}>• {hl}</li>
              ))}
            </ul>

            {item.relatedProjectId && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenApp('projects')}
                  className="text-xs font-medium text-[#C85A32] hover:text-[#D96B43] transition-colors"
                >
                  Inspect related work in Project Manager →
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
