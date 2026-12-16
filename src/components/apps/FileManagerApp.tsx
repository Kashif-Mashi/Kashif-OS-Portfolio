import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Folder, Home } from 'lucide-react';
import { PERSONAL_IDENTITY, PROJECTS } from '../../data/osData';
import { AppId } from '../../types/os';

interface FileManagerAppProps {
  onOpenApp: (id: AppId) => void;
}

interface VirtualFolder {
  name: string;
  description: string;
  targetApp?: AppId;
  isSocialDir?: boolean;
}

const verifiedProjectCount = PROJECTS.filter(
  (p) => p.verificationState !== 'pending-repo-details'
).length;

const HOME_FOLDERS: VirtualFolder[] = [
  { name: 'About/', description: 'Identity & philosophy', targetApp: 'about' },
  { name: 'Cybersecurity/', description: 'Labs, CTF & Security Ops', targetApp: 'cybersecurity' },
  { name: 'Mobile-Development/', description: 'Android Kotlin & Compose studio', targetApp: 'mobile' },
  { name: 'Web-Development/', description: 'PHP & MySQL repositories', targetApp: 'web' },
  { name: 'Projects/', description: `${verifiedProjectCount} documented projects`, targetApp: 'projects' },
  { name: 'Skills/', description: 'Technical stack & lab tools', targetApp: 'skills' },
  { name: 'Certificates/', description: '6 credentials & awards', targetApp: 'certificates' },
  { name: 'Experience/', description: 'JFD Tech, Spark Expo & NaSCon', targetApp: 'experience' },
  { name: 'Resume/', description: 'Kashif_Mashi_CV.pdf & summary', targetApp: 'resume' },
  { name: 'Social-Profiles/', description: 'GitHub, LinkedIn & Instagram', isSocialDir: true },
  { name: 'Contact/', description: 'Email & inquiry builder', targetApp: 'contact' },
];

export const FileManagerApp: React.FC<FileManagerAppProps> = ({ onOpenApp }) => {
  const [currentPath, setCurrentPath] = useState<'/home/kashif/' | '/home/kashif/Social-Profiles/'>(
    '/home/kashif/'
  );

  const handleFolderClick = (folder: VirtualFolder) => {
    if (folder.isSocialDir) {
      setCurrentPath('/home/kashif/Social-Profiles/');
      return;
    }
    if (folder.targetApp) {
      onOpenApp(folder.targetApp);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row min-h-full">
      {/* Sidebar */}
      <aside className="sm:w-52 shrink-0 bg-[#111317] border-b sm:border-b-0 sm:border-r border-[#252830] p-3 space-y-1">
        <div className="px-2.5 py-1.5 text-[11px] font-mono text-[#918D84]">Places</div>
        <button
          type="button"
          onClick={() => setCurrentPath('/home/kashif/')}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
            currentPath === '/home/kashif/'
              ? 'bg-[#221915] text-[#F3EFE6] border border-[#C85A32]/40'
              : 'text-[#DDD7CB] hover:bg-[#1B1D23]'
          }`}
        >
          <Home className="w-4 h-4 text-[#C85A32]" />
          <span>/home/kashif</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('cybersecurity')}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1B1D23] transition-colors text-left"
        >
          <Folder className="w-4 h-4 text-[#918D84]" />
          <span>Cybersecurity</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('projects')}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1B1D23] transition-colors text-left"
        >
          <Folder className="w-4 h-4 text-[#918D84]" />
          <span>Projects</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenApp('resume')}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs text-[#DDD7CB] hover:bg-[#1B1D23] transition-colors text-left"
        >
          <Folder className="w-4 h-4 text-[#918D84]" />
          <span>Resume</span>
        </button>
        <button
          type="button"
          onClick={() => setCurrentPath('/home/kashif/Social-Profiles/')}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
            currentPath === '/home/kashif/Social-Profiles/'
              ? 'bg-[#221915] text-[#F3EFE6] border border-[#C85A32]/40'
              : 'text-[#DDD7CB] hover:bg-[#1B1D23]'
          }`}
        >
          <Folder className="w-4 h-4 text-[#918D84]" />
          <span>Social Profiles</span>
        </button>
      </aside>

      {/* Main Directory View */}
      <div className="flex-1 p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#252830]">
          <div className="flex items-center gap-2">
            {currentPath !== '/home/kashif/' && (
              <button
                type="button"
                onClick={() => setCurrentPath('/home/kashif/')}
                aria-label="Back to /home/kashif/"
                className="p-1.5 rounded-lg bg-[#1C1E24] hover:bg-[#252830] text-[#DDD7CB]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="font-mono text-xs sm:text-sm text-[#F3EFE6]">
              {currentPath}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#918D84]">
            Click folder to open
          </span>
        </div>

        {currentPath === '/home/kashif/' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {HOME_FOLDERS.map((folder) => (
              <button
                key={folder.name}
                type="button"
                onClick={() => handleFolderClick(folder)}
                className="group p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] hover:border-[#C85A32]/60 text-left flex items-start gap-3 transition-colors"
              >
                <Folder className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-mono text-xs sm:text-sm font-medium text-[#F3EFE6] truncate">
                    {folder.name}
                  </div>
                  <div className="text-[11px] text-[#918D84] mt-0.5 leading-snug">
                    {folder.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => onOpenApp('github')}
              className="p-4 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] hover:border-[#C85A32]/60 flex items-center justify-between gap-2 transition-colors text-left"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#F3EFE6]">github.desktop</div>
                <div className="text-[11px] text-[#918D84] mt-0.5">@Kashif-Mashi</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </button>
            <a
              href={PERSONAL_IDENTITY.profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] hover:border-[#C85A32]/60 flex items-center justify-between gap-2 transition-colors"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#F3EFE6]">linkedin.desktop</div>
                <div className="text-[11px] text-[#918D84] mt-0.5">kashif-masih-security</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </a>
            <a
              href={PERSONAL_IDENTITY.profiles.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] hover:border-[#C85A32]/60 flex items-center justify-between gap-2 transition-colors"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#F3EFE6]">instagram.desktop</div>
                <div className="text-[11px] text-[#918D84] mt-0.5">@kashifmashi.sec</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
