import React, { useEffect, useRef, useState } from 'react';
import { OS_CONFIG, PERSONAL_IDENTITY, PROJECTS, SKILL_GROUPS } from '../../data/osData';
import { soundService } from '../../services/soundService';
import { AppId } from '../../types/os';

interface TerminalAppProps {
  onOpenApp: (id: AppId) => void;
}

interface HistoryEntry {
  id: number;
  command?: string;
  lines: {
    text: string;
    tone?: 'default' | 'accent' | 'muted';
    href?: string;
  }[];
}

const COMMAND_LIST = [
  'help',
  'about',
  'whoami',
  'neofetch',
  'skills',
  'cyber',
  'mobile',
  'web',
  'projects',
  'certificates',
  'experience',
  'resume',
  'files',
  'ls',
  'github',
  'linkedin',
  'instagram',
  'contact',
  'date',
  'sudo',
  'clear',
];

export const TerminalApp: React.FC<TerminalAppProps> = ({ onOpenApp }) => {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>([
    {
      id: 1,
      lines: [
        { text: `${OS_CONFIG.name} v${OS_CONFIG.version} — Interactive Portfolio Shell`, tone: 'accent' },
        { text: 'Type "help" to inspect available portfolio navigation commands.', tone: 'muted' },
      ],
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const verifiedProjectCount = PROJECTS.filter(
    (p) => p.verificationState !== 'pending-repo-details'
  ).length;
  const totalSkillCount = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }

    const push = (lines: HistoryEntry['lines']) => {
      setEntries((prev) => [...prev, { id: Date.now() + Math.random(), command: trimmed, lines }]);
    };

    if (cmd === 'sudo' || cmd.startsWith('sudo ')) {
      push([
        {
          text: `${OS_CONFIG.username} is not in the sudoers file. Nice try — this portfolio runs strictly in read-only visitor mode.`,
          tone: 'muted',
        },
      ]);
      return;
    }

    switch (cmd) {
      case 'help':
        push([
          { text: 'Available KASHIF OS commands:', tone: 'accent' },
          { text: '  whoami        Display professional identity' },
          { text: '  neofetch      System & portfolio summary' },
          { text: '  about         Open About Me application' },
          { text: '  cyber         Open Cybersecurity Workspace' },
          { text: '  mobile        Open Mobile Development Studio' },
          { text: '  web           Open Web Development Studio' },
          { text: '  projects      Open Project Manager' },
          { text: '  skills        List verified skills & open Skills app' },
          { text: '  certificates  Open Certificates viewer' },
          { text: '  experience    Open Experience & Achievements' },
          { text: '  resume        Open Resume summary & CV download' },
          { text: '  files / ls    Open File Manager (/home/kashif/)' },
          { text: '  github        Open GitHub Explorer & profile link' },
          { text: '  linkedin      Show LinkedIn profile link' },
          { text: '  instagram     Show Instagram profile link' },
          { text: '  contact       Open Contact application' },
          { text: '  date          Show current local date and time' },
          { text: '  sudo          Check root privileges' },
          { text: '  clear         Clear terminal output' },
        ]);
        break;

      case 'whoami':
        push([
          { text: PERSONAL_IDENTITY.fullName, tone: 'accent' },
          { text: 'Cybersecurity Student · Junior System Administrator' },
          { text: 'Python & Android Developer · Web Developer', tone: 'muted' },
        ]);
        break;

      case 'neofetch':
        push([
          { text: `${OS_CONFIG.username}@${OS_CONFIG.hostname}`, tone: 'accent' },
          { text: `OS:        ${OS_CONFIG.name} v${OS_CONFIG.version}` },
          { text: `User:      ${PERSONAL_IDENTITY.fullName}` },
          { text: `Roles:     ${PERSONAL_IDENTITY.roles.join(' · ')}` },
          { text: 'Location:  Sargodha, Pakistan' },
          { text: `Projects:  ${verifiedProjectCount} documented` },
          { text: `Skills:    ${totalSkillCount} across ${SKILL_GROUPS.length} domains` },
        ]);
        break;

      case 'about':
        onOpenApp('about');
        push([{ text: 'Opening About Me...', tone: 'accent' }]);
        break;

      case 'cyber':
        onOpenApp('cybersecurity');
        push([{ text: 'Opening Cybersecurity Workspace...', tone: 'accent' }]);
        break;

      case 'mobile':
        onOpenApp('mobile');
        push([{ text: 'Opening Mobile Development Studio...', tone: 'accent' }]);
        break;

      case 'web':
        onOpenApp('web');
        push([{ text: 'Opening Web Development Studio...', tone: 'accent' }]);
        break;

      case 'projects':
        onOpenApp('projects');
        push([
          { text: 'Opening Project Manager...', tone: 'accent' },
          { text: `Indexed ${verifiedProjectCount} documented projects and labs.`, tone: 'muted' },
        ]);
        break;

      case 'skills':
        onOpenApp('skills');
        push([
          { text: 'Opening Skills & Technologies...', tone: 'accent' },
          ...SKILL_GROUPS.map((g) => ({
            text: `  ${g.title}: ${g.items.map((i) => i.name).join(', ')}`,
          })),
        ]);
        break;

      case 'certificates':
        onOpenApp('certificates');
        push([{ text: 'Opening Certificates viewer...', tone: 'accent' }]);
        break;

      case 'experience':
        onOpenApp('experience');
        push([{ text: 'Opening Experience & Achievements...', tone: 'accent' }]);
        break;

      case 'resume':
        onOpenApp('resume');
        push([{ text: 'Opening Resume...', tone: 'accent' }]);
        break;

      case 'files':
      case 'ls':
        onOpenApp('files');
        push([
          { text: 'Listing /home/kashif/ and opening File Manager...', tone: 'accent' },
          {
            text: 'About/  Cybersecurity/  Mobile-Development/  Web-Development/  Projects/  Skills/  Certificates/  Experience/  Resume/  Social-Profiles/  Contact/',
            tone: 'muted',
          },
        ]);
        break;

      case 'github':
        onOpenApp('github');
        push([
          { text: 'Opening GitHub Repository Explorer...', tone: 'accent' },
          {
            text: `Profile URL: ${PERSONAL_IDENTITY.profiles.github}`,
            href: PERSONAL_IDENTITY.profiles.github,
          },
        ]);
        break;

      case 'linkedin':
        push([
          { text: 'LinkedIn Profile (click link to open in new tab):', tone: 'accent' },
          {
            text: PERSONAL_IDENTITY.profiles.linkedin,
            href: PERSONAL_IDENTITY.profiles.linkedin,
          },
        ]);
        break;

      case 'instagram':
        push([
          { text: 'Instagram Profile (click link to open in new tab):', tone: 'accent' },
          {
            text: PERSONAL_IDENTITY.profiles.instagram,
            href: PERSONAL_IDENTITY.profiles.instagram,
          },
        ]);
        break;

      case 'contact':
        onOpenApp('contact');
        push([
          { text: 'Opening Contact application...', tone: 'accent' },
          { text: `Email: ${PERSONAL_IDENTITY.contact.email}` },
        ]);
        break;

      case 'date':
        push([{ text: new Date().toString(), tone: 'default' }]);
        break;

      default:
        push([
          { text: `kashif-sh: command not found: ${cmd}`, tone: 'muted' },
          { text: 'Type "help" to view supported portfolio navigation commands.' },
        ]);
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      soundService.playKeystroke('enter');
    }
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      soundService.playKeystroke('char');
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      soundService.playKeystroke('char');
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      soundService.playKeystroke('char');
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      soundService.playKeystroke('backspace');
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      soundService.playKeystroke('char');
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="min-h-full bg-[#0E1013] p-4 sm:p-5 font-mono text-xs sm:text-[13px] text-[#DDD7CB] flex flex-col justify-between cursor-text"
    >
      <div className="space-y-4">
        {/* Quick command buttons */}
        <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[#22252C]">
          {['help', 'whoami', 'neofetch', 'cyber', 'mobile', 'resume', 'github'].map((quickCmd) => (
            <button
              key={quickCmd}
              type="button"
              data-no-click-sound="true"
              onClick={(e) => {
                e.stopPropagation();
                soundService.playKeystroke('enter');
                runCommand(quickCmd);
              }}
              className="px-2.5 py-1 rounded-md bg-[#181A1F] hover:bg-[#22252C] border border-[#282B33] text-[11px] text-[#DDD7CB] transition-colors"
            >
              {quickCmd}
            </button>
          ))}
        </div>

        {/* Output Log */}
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="flex items-center gap-2">
                  <span className="text-[#C85A32] font-semibold">
                    {OS_CONFIG.username}@{OS_CONFIG.hostname}:~$
                  </span>
                  <span className="text-[#F3EFE6]">{entry.command}</span>
                </div>
              )}
              <div className="space-y-0.5 pl-0">
                {entry.lines.map((line, i) =>
                  line.href ? (
                    <div key={i}>
                      <a
                        href={line.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C85A32] underline hover:text-[#D96B43]"
                      >
                        {line.text}
                      </a>
                    </div>
                  ) : (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap leading-relaxed ${
                        line.tone === 'accent'
                          ? 'text-[#F3EFE6] font-semibold'
                          : line.tone === 'muted'
                            ? 'text-[#918D84]'
                            : 'text-[#DDD7CB]'
                      }`}
                    >
                      {line.text}
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prompt Input */}
      <form onSubmit={handleSubmit} className="mt-4 pt-3 border-t border-[#22252C] flex items-center gap-2">
        <span className="text-[#C85A32] font-semibold shrink-0">
          {OS_CONFIG.username}@{OS_CONFIG.hostname}:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (e.g. help, neofetch, cyber)..."
          aria-label="Terminal command input"
          className="flex-1 bg-transparent text-[#F3EFE6] placeholder:text-[#5E5D59] focus:outline-none"
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
};
