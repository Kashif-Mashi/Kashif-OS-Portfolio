import React from 'react';
import { APPS } from '../../data/osData';
import { AppId, WindowState } from '../../types/os';
import { AppIcon } from './AppIcon';

interface DockProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  onLaunchApp: (id: AppId) => void;
}

const DOCK_PRIMARY_IDS: AppId[] = [
  'about',
  'cybersecurity',
  'mobile',
  'web',
  'projects',
  'skills',
  'certificates',
  'experience',
  'resume',
  'github',
  'linkedin',
  'instagram',
  'contact',
];

const DOCK_UTILITY_IDS: AppId[] = ['files', 'terminal'];

export const Dock: React.FC<DockProps> = ({ windows, activeWindowId, onLaunchApp }) => {
  const renderItem = (id: AppId) => {
    const app = APPS.find((a) => a.id === id);
    if (!app) return null;

    const win = windows.find((w) => w.id === id);
    const isRunning = Boolean(win?.isOpen);
    const isFocused = activeWindowId === id && win?.isOpen && !win?.isMinimized;

    if (app.category === 'external' && app.externalUrl) {
      return (
        <a
          key={app.id}
          href={app.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`${app.title} (Opens in new tab)`}
          aria-label={`${app.title} (Opens in new tab)`}
          className="group relative flex flex-col items-center p-1 rounded-xl hover:-translate-y-1 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
        >
          <span className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-md bg-[#111215] border border-[#2B2E35] text-[11px] font-medium text-[#F3EFE6] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            {app.shortTitle}
          </span>
          <AppIcon id={app.id} size="md" />
          <span className="mt-1 w-1 h-1 rounded-full bg-transparent" />
        </a>
      );
    }

    return (
      <button
        key={app.id}
        type="button"
        onClick={() => onLaunchApp(app.id)}
        title={app.title}
        aria-label={app.title}
        className="group relative flex flex-col items-center p-1 rounded-xl hover:-translate-y-1 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
      >
        <span className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-md bg-[#111215] border border-[#2B2E35] text-[11px] font-medium text-[#F3EFE6] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          {app.shortTitle}
        </span>
        <AppIcon
          id={app.id}
          size="md"
          className={isFocused ? 'ring-1 ring-[#C85A32]' : ''}
        />
        <span
          className={`mt-1 h-1 rounded-full transition-all duration-150 ${
            isFocused
              ? 'w-4 bg-[#C85A32]'
              : isRunning
                ? 'w-1.5 bg-[#DDD7CB]'
                : 'w-1 bg-transparent'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-30 flex justify-center px-4">
      <nav
        aria-label="Application Dock"
        className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 rounded-2xl bg-[#131518]/92 backdrop-blur-md border border-[#2B2E35] shadow-2xl max-w-full overflow-x-auto os-scroll"
      >
        {DOCK_PRIMARY_IDS.map(renderItem)}
        <div className="w-px h-8 bg-[#2B2E35] mx-1 shrink-0" aria-hidden="true" />
        {DOCK_UTILITY_IDS.map(renderItem)}
      </nav>
    </div>
  );
};
