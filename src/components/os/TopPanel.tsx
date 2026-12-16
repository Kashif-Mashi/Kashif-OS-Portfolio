import React, { useEffect, useRef, useState } from 'react';
import {
  Grid,
  Monitor,
  Power,
  RotateCcw,
  Shield,
  Terminal as TerminalIcon,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { APPS, OS_CONFIG, PERSONAL_IDENTITY } from '../../data/osData';
import { soundService, useSoundEnabled } from '../../services/soundService';
import { AppId, WindowState } from '../../types/os';
import { AppIcon } from './AppIcon';

interface TopPanelProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  workspaceIndex: 1 | 2;
  onSwitchWorkspace: (index: 1 | 2) => void;
  onLaunchApp: (id: AppId) => void;
  onReplayBoot: () => void;
  onMinimizeAll: () => void;
}

export const TopPanel: React.FC<TopPanelProps> = ({
  windows,
  activeWindowId,
  workspaceIndex,
  onSwitchWorkspace,
  onLaunchApp,
  onReplayBoot,
  onMinimizeAll,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const [systemMenuOpen, setSystemMenuOpen] = useState(false);
  const [soundEnabled, toggleSound] = useSoundEnabled();
  const menuRef = useRef<HTMLDivElement>(null);
  const sysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setAppsMenuOpen(false);
      }
      if (sysRef.current && !sysRef.current.contains(e.target as Node)) {
        setSystemMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (appsMenuOpen || systemMenuOpen)) {
        e.preventDefault();
        setAppsMenuOpen(false);
        setSystemMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [appsMenuOpen, systemMenuOpen]);

  const formattedDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const activeApp = APPS.find((a) => a.id === activeWindowId);
  const openCount = windows.filter((w) => w.isOpen && !w.isMinimized).length;

  return (
    <header className="relative z-40 h-10 bg-[#0E0F12]/95 backdrop-blur-md border-b border-[#252830] px-3 sm:px-4 flex items-center justify-between select-none text-xs">
      {/* Left Zone: Brand + Applications Menu + Focused App */}
      <div className="flex items-center gap-2 min-w-0" ref={menuRef}>
        <button
          type="button"
          onClick={() => {
            setAppsMenuOpen((prev) => !prev);
            setSystemMenuOpen(false);
          }}
          className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 ${
            appsMenuOpen
              ? 'bg-[#C85A32] text-[#F3EFE6]'
              : 'text-[#F3EFE6] hover:bg-[#1E2026]'
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span className="font-display font-semibold tracking-tight">{OS_CONFIG.name}</span>
        </button>

        <div className="hidden md:flex items-center gap-1.5 text-[#918D84] pl-1 truncate">
          <span aria-hidden="true">/</span>
          <span className="text-[#DDD7CB] font-medium truncate">
            {activeApp ? activeApp.title : 'Desktop Workspace'}
          </span>
        </div>

        {/* Applications Launcher Dropdown */}
        {appsMenuOpen && (
          <div className="absolute top-11 left-3 w-80 sm:w-96 bg-[#15171B] border border-[#2B2E35] rounded-xl shadow-2xl p-3 z-50">
            <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[#24272E]">
              <span className="text-xs font-semibold text-[#F3EFE6]">Applications</span>
              <span className="text-[11px] font-mono text-[#918D84]">
                {APPS.length} installed
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 max-h-[340px] overflow-y-auto os-scroll pr-0.5">
              {APPS.map((app) => {
                if (app.category === 'external' && app.externalUrl) {
                  return (
                    <a
                      key={app.id}
                      href={app.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setAppsMenuOpen(false)}
                      className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#1F2228] transition-colors text-left"
                    >
                      <AppIcon id={app.id} size="sm" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#F3EFE6] truncate">
                          {app.shortTitle}
                        </div>
                        <div className="text-[11px] text-[#918D84] truncate">
                          External profile
                        </div>
                      </div>
                    </a>
                  );
                }
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      onLaunchApp(app.id);
                      setAppsMenuOpen(false);
                    }}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#1F2228] transition-colors text-left"
                  >
                    <AppIcon id={app.id} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#F3EFE6] truncate">
                        {app.shortTitle}
                      </div>
                      <div className="text-[11px] text-[#918D84] truncate">
                        {app.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-[#24272E] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  onLaunchApp('terminal');
                  setAppsMenuOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1D2025] hover:bg-[#262930] text-xs text-[#DDD7CB] transition-colors"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Open Terminal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onMinimizeAll();
                  setAppsMenuOpen(false);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#1D2025] transition-colors"
              >
                Show Desktop
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Center Zone: Date & Time */}
      <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#F3EFE6] whitespace-nowrap shrink-0">
        <span className="text-[#DDD7CB]">{formattedDate}</span>
        <span className="text-[#918D84]" aria-hidden="true">·</span>
        <span className="font-semibold">{formattedTime}</span>
      </div>

      {/* Right Zone: Workspaces + Audio Toggle + System Controls */}
      <div className="flex items-center gap-2 shrink-0" ref={sysRef}>
        <div
          className="hidden sm:flex items-center bg-[#16181C] border border-[#26282E] rounded-lg p-0.5"
          role="group"
          aria-label="Workspaces"
        >
          {([1, 2] as const).map((idx) => (
            <button
              key={idx}
              type="button"
              data-no-click-sound="true"
              onClick={() => {
                if (workspaceIndex !== idx) {
                  soundService.playWorkspaceSwitch();
                }
                onSwitchWorkspace(idx);
              }}
              className={`px-2 py-0.5 rounded-md text-[11px] font-mono tabular-nums transition-colors ${
                workspaceIndex === idx
                  ? 'bg-[#C85A32] text-[#F3EFE6]'
                  : 'text-[#918D84] hover:text-[#F3EFE6]'
              }`}
              title={`Workspace ${idx}`}
            >
              WS{idx}
            </button>
          ))}
        </div>

        <button
          type="button"
          data-no-click-sound="true"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute retro sound effects' : 'Enable retro sound effects'}
          title={soundEnabled ? 'Sound effects: On (click to mute)' : 'Sound effects: Off (click to enable)'}
          className={`inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border transition-colors ${
            soundEnabled
              ? 'bg-[#1D1614] border-[#C85A32]/50 text-[#F3EFE6]'
              : 'bg-transparent border-transparent text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#1B1D22]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#C85A32]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          <span className="hidden md:inline font-mono text-[11px]">
            {soundEnabled ? 'SFX' : 'Mute'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSystemMenuOpen((prev) => !prev);
            setAppsMenuOpen(false);
          }}
          className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
            systemMenuOpen
              ? 'bg-[#22252A] text-[#F3EFE6]'
              : 'text-[#DDD7CB] hover:bg-[#1B1D22]'
          }`}
          aria-label="System menu"
        >
          <Wifi className="w-3.5 h-3.5 text-[#DDD7CB]" />
          <Shield className="w-3.5 h-3.5 text-[#C85A32]" />
          <span className="hidden lg:inline font-mono text-[11px] text-[#918D84]">
            {OS_CONFIG.username}@{OS_CONFIG.hostname}
          </span>
        </button>

        {systemMenuOpen && (
          <div className="absolute top-11 right-3 w-72 bg-[#15171B] border border-[#2B2E35] rounded-xl shadow-2xl p-3.5 z-50 space-y-3">
            <div className="flex items-center gap-3 pb-3 border-b border-[#24272E]">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#343842] shrink-0">
                <img
                  src={PERSONAL_IDENTITY.images.bootIdentity}
                  alt={PERSONAL_IDENTITY.fullName}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top grayscale"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#F3EFE6] truncate">
                  {PERSONAL_IDENTITY.fullName}
                </div>
                <div className="text-[11px] text-[#918D84] truncate">
                  {PERSONAL_IDENTITY.primaryFocus} · {OS_CONFIG.name} v{OS_CONFIG.version}
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#918D84]">
              <div className="flex items-center justify-between">
                <span>Active Workspace</span>
                <span className="font-mono text-[#DDD7CB]">Workspace {workspaceIndex}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Visible Windows</span>
                <span className="font-mono tabular-nums text-[#DDD7CB]">{openCount}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#24272E] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onMinimizeAll();
                  setSystemMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1F2228] transition-colors text-left"
              >
                <Monitor className="w-3.5 h-3.5 text-[#918D84]" />
                <span>Minimize All Windows</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSystemMenuOpen(false);
                  onReplayBoot();
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1F2228] transition-colors text-left"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Restart Boot Sequence</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSystemMenuOpen(false);
                  onLaunchApp('contact');
                }}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1F2228] transition-colors text-left"
              >
                <Power className="w-3.5 h-3.5 text-[#918D84]" />
                <span>Open Contact Channels</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
