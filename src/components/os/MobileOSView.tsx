import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { APPS, OS_CONFIG, PERSONAL_IDENTITY } from '../../data/osData';
import { soundService, useSoundEnabled } from '../../services/soundService';
import { AppId } from '../../types/os';
import { AppContentRouter } from './AppContentRouter';
import { AppIcon } from './AppIcon';
import { DesktopWallpaper } from './DesktopWallpaper';

interface MobileOSViewProps {
  activeAppId: AppId | null;
  onSelectApp: (id: AppId | null) => void;
  onReplayBoot: () => void;
}

export const MobileOSView: React.FC<MobileOSViewProps> = ({
  activeAppId,
  onSelectApp,
  onReplayBoot,
}) => {
  const [soundEnabled, toggleSound] = useSoundEnabled();
  const [timeStr, setTimeStr] = React.useState(() =>
    new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  );
  const pushedHistoryRef = useRef(false);

  useEffect(() => {
    const t = window.setInterval(() => {
      setTimeStr(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    }, 15000);
    return () => window.clearInterval(t);
  }, []);

  // Push browser history state when opening an app so hardware/browser Back returns to launcher
  useEffect(() => {
    const handlePopState = () => {
      pushedHistoryRef.current = false;
      onSelectApp(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [onSelectApp]);

  const handleOpenMobileApp = (id: AppId) => {
    soundService.playWindowOpen();
    if (!pushedHistoryRef.current) {
      window.history.pushState({ mobileApp: id }, '');
      pushedHistoryRef.current = true;
    } else {
      window.history.replaceState({ mobileApp: id }, '');
    }
    onSelectApp(id);
  };

  const handleBackToHome = () => {
    soundService.playWindowClose();
    if (pushedHistoryRef.current) {
      window.history.back();
    } else {
      onSelectApp(null);
    }
  };

  const activeApp = APPS.find((a) => a.id === activeAppId);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0B0C0E] text-[#F3EFE6]">
      <DesktopWallpaper />

      {/* Compact Mobile Top Status Bar */}
      <header className="sticky top-0 z-30 h-12 px-4 bg-[#0E0F12]/95 backdrop-blur-md border-b border-[#252830] flex items-center justify-between">
        {activeApp ? (
          <button
            type="button"
            data-no-click-sound="true"
            onClick={handleBackToHome}
            className="inline-flex items-center gap-2 min-h-[40px] pr-3 text-xs font-medium text-[#F3EFE6]"
          >
            <ArrowLeft className="w-4 h-4 text-[#C85A32]" />
            <span>Home</span>
          </button>
        ) : (
          <span className="font-display text-sm font-semibold tracking-tight text-[#F3EFE6]">
            {OS_CONFIG.name}
          </span>
        )}

        <span className="text-xs font-medium text-[#DDD7CB] truncate max-w-[140px]">
          {activeApp ? activeApp.shortTitle : PERSONAL_IDENTITY.primaryFocus}
        </span>

        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs tabular-nums text-[#918D84]">{timeStr}</span>
          <button
            type="button"
            data-no-click-sound="true"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="p-2 rounded-lg text-[#918D84] hover:text-[#F3EFE6]"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C85A32]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>
          {!activeApp && (
            <button
              type="button"
              onClick={onReplayBoot}
              aria-label="Replay boot sequence"
              className="p-2 rounded-lg text-[#918D84] hover:text-[#F3EFE6]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Full-Screen Active App OR Mobile Launcher Grid */}
      {activeApp ? (
        <main className="relative z-10 flex-1 bg-[#131518] overflow-y-auto os-scroll">
          <AppContentRouter
            appId={activeApp.id}
            onOpenApp={(id) => handleOpenMobileApp(id)}
          />
        </main>
      ) : (
        <main className="relative z-10 flex-1 px-4 py-6 space-y-6">
          {/* Compact Career Identity Summary */}
          <section className="p-4 rounded-2xl bg-[#14161A]/90 border border-[#262931] space-y-2">
            <div className="text-[11px] font-mono text-[#C85A32]">
              {OS_CONFIG.name} v{OS_CONFIG.version} · {OS_CONFIG.subtitle}
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#F3EFE6]">
              {PERSONAL_IDENTITY.fullName}
            </h1>
            <p className="text-xs text-[#DDD7CB] leading-relaxed">
              {PERSONAL_IDENTITY.roles.join(' · ')}
            </p>
          </section>

          {/* Touch-Friendly App Grid */}
          <section aria-label="Applications" className="grid grid-cols-3 gap-3">
            {APPS.map((app) => {
              if (app.category === 'external' && app.externalUrl) {
                return (
                  <a
                    key={app.id}
                    href={app.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[96px] p-3 rounded-2xl bg-[#15171C]/90 active:scale-[0.97] border border-[#262931] flex flex-col items-center justify-center gap-2 text-center transition-transform"
                  >
                    <AppIcon id={app.id} size="md" />
                    <span className="text-[11px] font-medium text-[#F3EFE6] inline-flex items-center gap-0.5 leading-tight">
                      <span>{app.shortTitle}</span>
                      <ArrowUpRight className="w-2.5 h-2.5 text-[#918D84]" />
                    </span>
                  </a>
                );
              }
              return (
                <button
                  key={app.id}
                  type="button"
                  data-no-click-sound="true"
                  onClick={() => handleOpenMobileApp(app.id)}
                  className="min-h-[96px] p-3 rounded-2xl bg-[#15171C]/90 active:scale-[0.97] border border-[#262931] flex flex-col items-center justify-center gap-2 text-center transition-transform"
                >
                  <AppIcon id={app.id} size="md" />
                  <span className="text-[11px] font-medium text-[#F3EFE6] leading-tight">
                    {app.shortTitle}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Quick Cyber Action */}
          <button
            type="button"
            onClick={() => handleOpenMobileApp('cybersecurity')}
            className="w-full py-3.5 px-4 rounded-xl bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors"
          >
            Enter Cybersecurity Workspace
          </button>
        </main>
      )}
    </div>
  );
};
