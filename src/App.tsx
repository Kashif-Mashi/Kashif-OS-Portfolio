import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Shield, Terminal as TerminalIcon } from 'lucide-react';
import { APPS, OS_CONFIG, PERSONAL_IDENTITY } from './data/osData';
import { AppContentRouter } from './components/os/AppContentRouter';
import { AppIcon } from './components/os/AppIcon';
import { BootSequence } from './components/os/BootSequence';
import { DesktopWallpaper } from './components/os/DesktopWallpaper';
import { Dock } from './components/os/Dock';
import { MobileOSView } from './components/os/MobileOSView';
import { TopPanel } from './components/os/TopPanel';
import { WindowFrame } from './components/os/WindowFrame';
import { useMediaQuery } from './hooks/useMediaQuery';
import { soundService } from './services/soundService';
import { AppId, WindowState } from './types/os';

function createInitialWindows(): Record<1 | 2, WindowState[]> {
  const buildForWorkspace = (): WindowState[] =>
    APPS.filter((a) => a.category !== 'external').map((app, index) => ({
      id: app.id,
      title: app.title,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10 + index,
      x: Math.min(220 + (index % 5) * 34, Math.max(80, (typeof window !== 'undefined' ? window.innerWidth : 1280) - app.defaultWidth - 40)),
      y: Math.min(64 + (index % 5) * 28, Math.max(54, (typeof window !== 'undefined' ? window.innerHeight : 800) - app.defaultHeight - 90)),
      width: app.defaultWidth,
      height: app.defaultHeight,
    }));

  return {
    1: buildForWorkspace(),
    2: buildForWorkspace(),
  };
}

export default function App() {
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const [booted, setBooted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OS_CONFIG.bootStorageKey) === 'true';
    } catch {
      return false;
    }
  });

  const [workspaceIndex, setWorkspaceIndex] = useState<1 | 2>(1);
  const [workspaceWindows, setWorkspaceWindows] = useState<Record<1 | 2, WindowState[]>>(
    () => createInitialWindows()
  );
  const [topZ, setTopZ] = useState<number>(30);
  const [activeWindowIds, setActiveWindowIds] = useState<Record<1 | 2, AppId | null>>({
    1: null,
    2: null,
  });

  const [mobileActiveAppId, setMobileActiveAppId] = useState<AppId | null>(null);

  const handleEnterWorkspace = useCallback(() => {
    try {
      localStorage.setItem(OS_CONFIG.bootStorageKey, 'true');
    } catch {
      // Ignore storage errors
    }
    setBooted(true);
  }, []);

  const handleReplayBoot = useCallback(() => {
    try {
      localStorage.removeItem(OS_CONFIG.bootStorageKey);
    } catch {
      // Ignore storage errors
    }
    setBooted(false);
  }, []);

  const currentWindows = workspaceWindows[workspaceIndex];
  const activeWindowId = activeWindowIds[workspaceIndex];

  const launchApp = useCallback(
    (id: AppId) => {
      const targetWin = workspaceWindows[workspaceIndex].find((w) => w.id === id);
      if (targetWin && (!targetWin.isOpen || targetWin.isMinimized)) {
        soundService.playWindowOpen();
      }
      const nextZ = topZ + 1;
      setTopZ(nextZ);

      setWorkspaceWindows((prev) => {
        const list = prev[workspaceIndex];
        const openCount = list.filter((w) => w.isOpen && !w.isMinimized).length;
        return {
          ...prev,
          [workspaceIndex]: list.map((w) => {
            if (w.id !== id) return w;
            if (!w.isOpen) {
              const offset = (openCount % 5) * 24;
              const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
              const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
              const safeW = Math.min(w.width, vw - 48);
              const safeH = Math.min(w.height, vh - 130);
              const x = Math.max(40, Math.min(Math.round((vw - safeW) / 2) + offset, vw - safeW - 24));
              const y = Math.max(48, Math.min(54 + offset, vh - safeH - 86));
              return {
                ...w,
                isOpen: true,
                isMinimized: false,
                zIndex: nextZ,
                x,
                y,
                width: safeW,
                height: safeH,
              };
            }
            return {
              ...w,
              isMinimized: false,
              zIndex: nextZ,
            };
          }),
        };
      });

      setActiveWindowIds((prev) => ({
        ...prev,
        [workspaceIndex]: id,
      }));
    },
    [topZ, workspaceIndex, workspaceWindows]
  );

  const focusWindow = useCallback(
    (id: AppId) => {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w
        ),
      }));
      setActiveWindowIds((prev) => ({
        ...prev,
        [workspaceIndex]: id,
      }));
    },
    [topZ, workspaceIndex]
  );

  const closeWindow = useCallback(
    (id: AppId) => {
      soundService.playWindowClose();
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, isOpen: false, isMinimized: false, isMaximized: false } : w
        ),
      }));
      setActiveWindowIds((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex] === id ? null : prev[workspaceIndex],
      }));
    },
    [workspaceIndex]
  );

  const minimizeWindow = useCallback(
    (id: AppId) => {
      soundService.playWindowMinimize();
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, isMinimized: true } : w
        ),
      }));
      setActiveWindowIds((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex] === id ? null : prev[workspaceIndex],
      }));
    },
    [workspaceIndex]
  );

  const toggleMaximizeWindow = useCallback(
    (id: AppId) => {
      const targetWin = workspaceWindows[workspaceIndex].find((w) => w.id === id);
      soundService.playWindowMaximize(!(targetWin?.isMaximized ?? false));
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: nextZ } : w
        ),
      }));
      setActiveWindowIds((prev) => ({
        ...prev,
        [workspaceIndex]: id,
      }));
    },
    [topZ, workspaceIndex, workspaceWindows]
  );

  const moveWindow = useCallback(
    (id: AppId, x: number, y: number) => {
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, x, y } : w
        ),
      }));
    },
    [workspaceIndex]
  );

  const resizeWindow = useCallback(
    (id: AppId, width: number, height: number) => {
      setWorkspaceWindows((prev) => ({
        ...prev,
        [workspaceIndex]: prev[workspaceIndex].map((w) =>
          w.id === id ? { ...w, width, height } : w
        ),
      }));
    },
    [workspaceIndex]
  );

  const minimizeAll = useCallback(() => {
    const hasOpen = workspaceWindows[workspaceIndex].some((w) => w.isOpen && !w.isMinimized);
    if (hasOpen) {
      soundService.playWindowMinimize();
    }
    setWorkspaceWindows((prev) => ({
      ...prev,
      [workspaceIndex]: prev[workspaceIndex].map((w) =>
        w.isOpen ? { ...w, isMinimized: true } : w
      ),
    }));
    setActiveWindowIds((prev) => ({
      ...prev,
      [workspaceIndex]: null,
    }));
  }, [workspaceIndex, workspaceWindows]);

  // Delegated retro click feedback for interactive OS buttons, links, and selectors
  useEffect(() => {
    if (!booted) return;
    const handlePointerClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('button, a, select');
      if (!target || target.hasAttribute('data-no-click-sound')) return;
      soundService.playClick();
    };
    document.addEventListener('click', handlePointerClick);
    return () => document.removeEventListener('click', handlePointerClick);
  }, [booted]);

  // Keyboard shortcuts: Alt+T opens Terminal; Escape closes the focused window (unless handled by an inner modal/menu)
  useEffect(() => {
    if (!booted) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        if (isDesktop) {
          launchApp('terminal');
        } else {
          soundService.playWindowOpen();
          setMobileActiveAppId('terminal');
        }
        return;
      }

      if (e.key === 'Escape' && !e.defaultPrevented && isDesktop && activeWindowId) {
        const focusedWin = currentWindows.find((w) => w.id === activeWindowId);
        if (focusedWin && focusedWin.isOpen && !focusedWin.isMinimized) {
          e.preventDefault();
          closeWindow(activeWindowId);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [booted, isDesktop, launchApp, activeWindowId, currentWindows, closeWindow]);

  if (!booted) {
    return <BootSequence onEnter={handleEnterWorkspace} />;
  }

  if (!isDesktop) {
    return (
      <MobileOSView
        activeAppId={mobileActiveAppId}
        onSelectApp={setMobileActiveAppId}
        onReplayBoot={handleReplayBoot}
      />
    );
  }

  const desktopShortcuts = APPS.filter((a) => a.showOnDesktop);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden relative">
      <DesktopWallpaper />

      <TopPanel
        windows={currentWindows}
        activeWindowId={activeWindowId}
        workspaceIndex={workspaceIndex}
        onSwitchWorkspace={setWorkspaceIndex}
        onLaunchApp={launchApp}
        onReplayBoot={handleReplayBoot}
        onMinimizeAll={minimizeAll}
      />

      {/* Desktop Workspace Canvas */}
      <main className="relative flex-1 overflow-hidden">
        {/* Desktop Shortcut Grid (Left Column) */}
        <div className="relative z-10 p-5 grid grid-flow-col grid-rows-5 gap-3 w-fit select-none">
          {desktopShortcuts.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => launchApp(app.id)}
              className="group w-24 p-2.5 rounded-xl hover:bg-[#F3EFE6]/[0.06] focus-visible:bg-[#F3EFE6]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0B0C0E] flex flex-col items-center gap-2 text-center transition-colors"
            >
              <AppIcon
                id={app.id}
                size="lg"
                className="group-hover:scale-105"
              />
              <span className="text-[11px] font-medium text-[#F3EFE6] drop-shadow-sm leading-tight line-clamp-2">
                {app.shortTitle}
              </span>
            </button>
          ))}
        </div>

        {/* Desktop Identity & Quick-Launch Focal Panel */}
        <div className="pointer-events-none absolute inset-y-0 right-8 flex items-center justify-end z-10">
          <aside className="pointer-events-auto w-full max-w-sm rounded-2xl bg-[#131519]/88 backdrop-blur-md border border-[#272A32] p-6 space-y-5 shadow-2xl">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-[#C85A32]">
                {OS_CONFIG.name} v{OS_CONFIG.version} · {OS_CONFIG.subtitle}
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F3EFE6]">
                {PERSONAL_IDENTITY.fullName}
              </h1>
              <p className="text-xs text-[#918D84] leading-relaxed">
                {PERSONAL_IDENTITY.roles.join(' · ')}
              </p>
            </div>

            <p className="text-xs sm:text-[13px] text-[#DDD7CB] leading-relaxed">
              “{PERSONAL_IDENTITY.philosophy}”
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => launchApp('cybersecurity')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Cybersecurity</span>
              </button>
              <button
                type="button"
                onClick={() => launchApp('about')}
                className="px-3.5 py-2 rounded-lg bg-[#1D2026] hover:bg-[#262A32] border border-[#2D313B] text-xs font-medium text-[#F3EFE6] transition-colors"
              >
                About Me
              </button>
              <button
                type="button"
                onClick={() => launchApp('terminal')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#181A1F] hover:bg-[#22252C] border border-[#2A2D35] text-xs font-mono text-[#DDD7CB] transition-colors"
                title="Shortcut: Alt + T"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Terminal</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#24272F] flex items-center justify-between text-[11px] text-[#918D84]">
              <span className="font-mono">Alt+T for shell</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_IDENTITY.profiles.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#DDD7CB] hover:text-[#C85A32]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PERSONAL_IDENTITY.profiles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[#DDD7CB] hover:text-[#C85A32]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Open Desktop Application Windows */}
        {currentWindows.map((win) => (
          <WindowFrame
            key={`${workspaceIndex}-${win.id}`}
            win={win}
            isFocused={activeWindowId === win.id}
            onFocus={focusWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximizeWindow}
            onMove={moveWindow}
            onResize={resizeWindow}
          >
            <AppContentRouter appId={win.id} onOpenApp={launchApp} />
          </WindowFrame>
        ))}
      </main>

      <Dock
        windows={currentWindows}
        activeWindowId={activeWindowId}
        onLaunchApp={launchApp}
      />
    </div>
  );
}
