import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS } from '../../data/osData';
import { AppId, SkillLevel } from '../../types/os';

interface SkillsAppProps {
  onOpenApp: (id: AppId) => void;
}

const SHORT_PROJECT_LABELS: Record<string, string> = {
  'spark-expo-ctf': 'Spark Expo CTF',
  'blue-team-handbook': 'Blue Team Handbook',
  'ad-lab': 'AD Home Lab',
  'python-recon-scraping': 'Python Recon',
  cybershield: 'CyberShield',
  'smart-learning-hub': 'Smart Learning Hub',
  glucosense: 'GlucoSense',
  serpentine: 'Serpentine',
  numi: 'NUMI',
};

const LEVEL_STYLES: Record<SkillLevel, string> = {
  'Used in projects': 'bg-[#211814] border-[#C85A32]/50 text-[#F3EFE6]',
  Practicing: 'bg-[#1D2027] border-[#2E333E] text-[#DDD7CB]',
  Learning: 'bg-[#14161B] border-[#252831] text-[#918D84]',
};

export const SkillsApp: React.FC<SkillsAppProps> = ({ onOpenApp }) => {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');

  const visibleGroups =
    activeGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroupId);

  const resolveProjectLabel = (projectId: string): string => {
    if (SHORT_PROJECT_LABELS[projectId]) return SHORT_PROJECT_LABELS[projectId];
    return PROJECTS.find((p) => p.id === projectId)?.title ?? projectId;
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#252830]">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C85A32]">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Stack</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
            Skills & Technologies
          </h1>
          <p className="text-sm text-[#918D84] max-w-2xl">
            Core technologies, tools, and operational domains across security, mobile, and web builds.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setActiveGroupId('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
            activeGroupId === 'all'
              ? 'bg-[#C85A32] text-[#F3EFE6]'
              : 'bg-[#181A1F] text-[#918D84] hover:text-[#F3EFE6] border border-[#262931]'
          }`}
        >
          All Disciplines
        </button>
        {SKILL_GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setActiveGroupId(group.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeGroupId === group.id
                ? 'bg-[#C85A32] text-[#F3EFE6]'
                : 'bg-[#181A1F] text-[#918D84] hover:text-[#F3EFE6] border border-[#262931]'
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>

      {/* Skill Groups */}
      <div className="space-y-8">
        {visibleGroups.map((group) => (
          <section key={group.id} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-base font-semibold text-[#F3EFE6]">{group.title}</h2>
              <p className="text-xs text-[#918D84]">{group.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-xl bg-[#17191E] border border-[#262931] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="text-sm font-semibold text-[#F3EFE6]">{item.name}</div>
                      {item.level && (
                        <span
                          className={`px-2 py-0.5 rounded border text-[10px] font-mono whitespace-nowrap shrink-0 ${LEVEL_STYLES[item.level]}`}
                        >
                          {item.level}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#918D84] leading-relaxed">{item.context}</p>
                  </div>

                  {item.proofProjectIds && item.proofProjectIds.length > 0 && (
                    <div className="pt-2 border-t border-[#22252C] flex flex-wrap items-center gap-1.5">
                      {item.proofProjectIds.map((pid) => (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onOpenApp('projects')}
                          title={`Open ${resolveProjectLabel(pid)} in Project Manager`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#121418] hover:bg-[#1F222A] border border-[#2A2D36] hover:border-[#C85A32]/60 text-[11px] font-mono text-[#DDD7CB] hover:text-[#F3EFE6] transition-colors"
                        >
                          <span>{resolveProjectLabel(pid)}</span>
                          <ArrowUpRight className="w-2.5 h-2.5 text-[#C85A32]" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
