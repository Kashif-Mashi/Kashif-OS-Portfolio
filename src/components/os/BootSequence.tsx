import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Lock, RotateCcw, Terminal, Volume2, VolumeX } from 'lucide-react';
import { BOOT_SEQUENCE_LINES, OS_CONFIG, PERSONAL_IDENTITY } from '../../data/osData';
import { soundService, useSoundEnabled } from '../../services/soundService';

interface BootSequenceProps {
  onEnter: () => void;
}

const LOG_UNITS = [
  { ts: '0.0184', unit: 'systemd[1]', detail: 'Booting KASHIF OS v1.0 kernel environment' },
  { ts: '0.4120', unit: 'identity.service', detail: 'Loading profile: Kashif Mashi (uid=1000)' },
  { ts: '1.1045', unit: 'cyber-sec.target', detail: 'Mounting SIEM, CTFd & Active Directory labs' },
  { ts: '1.8932', unit: 'android-sdk.service', detail: 'Initializing Kotlin & Jetpack Compose studio' },
  { ts: '2.6410', unit: 'web-stack.service', detail: 'Starting PHP 8.1, PDO MySQL & Docker units' },
  { ts: '3.3891', unit: 'projects-db.service', detail: 'Indexing verified repositories & CV entries' },
  { ts: '4.1204', unit: 'credentials.service', detail: 'Verifying Google, PKCERT & NetAcad records' },
  { ts: '4.8850', unit: 'display-manager', detail: 'Reaching graphical desktop target' },
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onEnter }) => {
  const [stage, setStage] = useState<'booting' | 'login'>('booting');
  const [visibleLines, setVisibleLines] = useState<number>(1);
  const [now, setNow] = useState<Date>(() => new Date());
  const [audioEnabled, toggleAudio] = useSoundEnabled();

  const logContainerRef = useRef<HTMLDivElement>(null);

  const handleUnlockWorkspace = useCallback(() => {
    soundService.playBootReady();
    onEnter();
  }, [onEnter]);

  // Stage 1: ~5.6s Linux boot sequence -> Stage 2: Display Manager Login
  useEffect(() => {
    if (stage !== 'booting') return;

    if (visibleLines < BOOT_SEQUENCE_LINES.length) {
      const timer = window.setTimeout(() => {
        setVisibleLines((prev) => {
          const next = prev + 1;
          soundService.playBootTick(next);
          return next;
        });
      }, 580);
      return () => window.clearTimeout(timer);
    }

    const transitionTimer = window.setTimeout(() => {
      soundService.playBootReady();
      setStage('login');
    }, 1150);
    return () => window.clearTimeout(transitionTimer);
  }, [stage, visibleLines]);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [visibleLines]);

  useEffect(() => {
    const clock = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (stage === 'booting') {
          setStage('login');
        } else {
          handleUnlockWorkspace();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, handleUnlockWorkspace]);

  const timeFormatted = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const dateFormatted = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const progressPct = Math.round((visibleLines / BOOT_SEQUENCE_LINES.length) * 100);

  // STAGE 1: Terminal Boot Sequence (5-7s)
  if (stage === 'booting') {
    return (
      <div className="fixed inset-0 z-50 bg-[#07080A] text-[#DDD7CB] font-mono flex flex-col justify-between p-5 sm:p-10 select-none">
        <div className="flex items-center justify-between gap-3 text-xs text-[#918D84]">
          <div className="inline-flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#C85A32]" />
            <span className="text-[#F3EFE6] font-semibold">
              {OS_CONFIG.name} v{OS_CONFIG.version}
            </span>
            <span className="hidden sm:inline text-[#6E6A63]">· tty1</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-no-click-sound="true"
              onClick={toggleAudio}
              aria-pressed={audioEnabled}
              title={audioEnabled ? 'Mute OS sound effects' : 'Enable OS sound effects'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111317] border border-[#23262E] text-[#DDD7CB] hover:text-[#F3EFE6] hover:border-[#353945] font-sans text-xs transition-colors"
            >
              {audioEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#C85A32]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#918D84]" />
              )}
              <span>{audioEnabled ? 'Audio: On' : 'Audio: Off'}</span>
            </button>

            <button
              type="button"
              data-no-click-sound="true"
              onClick={handleUnlockWorkspace}
              className="px-3 py-1 rounded-md text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#14161A] font-sans text-xs transition-colors"
            >
              Skip
            </button>
          </div>
        </div>

        {/* Terminal Console Window */}
        <div className="max-w-3xl w-full mx-auto rounded-xl border border-[#23262E] bg-[#0B0C0F] shadow-2xl overflow-hidden">
          <div className="px-4 py-2.5 bg-[#121419] border-b border-[#1E2129] flex items-center justify-between text-[11px] text-[#918D84]">
            <span>
              {OS_CONFIG.username}@{OS_CONFIG.hostname}:~# journalctl --boot
            </span>
            <span className="tabular-nums text-[#C85A32]">{progressPct}%</span>
          </div>

          <div
            ref={logContainerRef}
            className="p-4 sm:p-6 space-y-2 text-[11px] sm:text-xs max-h-[60vh] overflow-y-auto os-scroll"
          >
            <div className="text-[#918D84] pb-2 mb-2 border-b border-[#191C22]">
              [ 0.0000 ] Linux version 6.8.0-kashif-sec ({OS_CONFIG.hostname}) · x86_64
            </div>

            {BOOT_SEQUENCE_LINES.slice(0, visibleLines).map((line, index) => {
              const meta = LOG_UNITS[index];
              return (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-wrap sm:flex-nowrap items-start gap-x-2.5 gap-y-0.5 leading-relaxed"
                >
                  <span className="text-[#6E6A63] tabular-nums shrink-0">
                    [{meta?.ts ?? '0.0000'}]
                  </span>
                  <span className="text-[#C85A32] font-semibold shrink-0">[ OK ]</span>
                  <span className="text-[#918D84] shrink-0">
                    {meta?.unit ?? 'init'}:
                  </span>
                  <span className="text-[#DDD7CB]">
                    {line}
                    {meta?.detail ? ` — ${meta.detail}` : ''}
                  </span>
                </motion.div>
              );
            })}

            {visibleLines >= BOOT_SEQUENCE_LINES.length ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-3 text-[#F3EFE6] font-semibold flex items-center gap-2"
              >
                <span className="text-[#C85A32]">[READY]</span>
                <span>All services active. Launching display manager...</span>
              </motion.div>
            ) : (
              <div className="pt-1 flex items-center gap-1.5 text-[#918D84]">
                <span className="inline-block w-2 h-3.5 bg-[#C85A32] animate-pulse" />
                <span>Waiting for systemd units...</span>
              </div>
            )}
          </div>

          <div className="h-1 bg-[#14161B] overflow-hidden">
            <motion.div
              className="h-full bg-[#C85A32]"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="text-center text-[11px] text-[#918D84]">
          Initializing workspace... Press Enter to jump to login
        </div>
      </div>
    );
  }

  // STAGE 2: Clean Kali-Inspired Login Screen
  return (
    <div className="fixed inset-0 z-50 bg-[#0B0C0E] text-[#F3EFE6] flex flex-col justify-between overflow-y-auto select-none">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(200, 90, 50, 0.12) 0%, rgba(19, 21, 25, 0.4) 45%, #090A0C 100%)',
        }}
      />
      <svg
        className="pointer-events-none fixed inset-0 w-full h-full opacity-[0.12]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="720" cy="420" r="260" fill="none" stroke="rgba(243,239,230,0.22)" strokeWidth="0.7" />
        <circle cx="720" cy="420" r="380" fill="none" stroke="rgba(200,90,50,0.28)" strokeWidth="0.7" />
        <line x1="0" y1="420" x2="1440" y2="420" stroke="rgba(243,239,230,0.08)" strokeWidth="0.6" />
      </svg>

      {/* Top Display Manager Bar */}
      <header className="relative z-10 h-10 px-4 sm:px-6 bg-[#0E0F12]/90 border-b border-[#23262D] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 font-mono text-[#DDD7CB]">
          <span className="font-semibold text-[#F3EFE6]">{OS_CONFIG.name}</span>
        </div>

        <div className="font-mono tabular-nums text-[#F3EFE6]">
          {dateFormatted} · {timeFormatted}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-no-click-sound="true"
            onClick={toggleAudio}
            aria-pressed={audioEnabled}
            title={audioEnabled ? 'Mute OS sound effects' : 'Enable OS sound effects'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#1B1D23] transition-colors"
          >
            {audioEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C85A32]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{audioEnabled ? 'Audio On' : 'Audio Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setVisibleLines(1);
              setStage('booting');
            }}
            title="Replay boot sequence"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#1B1D23] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reboot</span>
          </button>
        </div>
      </header>

      {/* Center Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm rounded-2xl bg-[#131519]/92 backdrop-blur-md border border-[#2B2E35] p-8 shadow-2xl flex flex-col items-center text-center space-y-6">
          {/* Clear Portrait */}
          <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-[#C85A32]/70 shadow-xl bg-[#181A1F]">
            <img
              src={PERSONAL_IDENTITY.images.bootIdentity}
              alt="Kashif Mashi"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Clean Name Only */}
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F3EFE6]">
            {PERSONAL_IDENTITY.fullName}
          </h1>

          {/* Password Area */}
          <div className="w-full space-y-3">
            <div className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E1013] border border-[#2A2D35] flex items-center gap-2.5">
              <Lock className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
              <span className="font-mono text-xs text-[#DDD7CB]">
                Press Enter or click below to unlock
              </span>
            </div>

            <button
              type="button"
              data-no-click-sound="true"
              onClick={handleUnlockWorkspace}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#C85A32] hover:bg-[#D96B43] text-sm font-semibold text-[#F3EFE6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFE6]"
            >
              <span>Enter Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 px-6 py-4 text-center text-xs text-[#918D84]">
        {OS_CONFIG.tagline}
      </footer>
    </div>
  );
};
