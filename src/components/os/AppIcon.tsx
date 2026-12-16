import React from 'react';
import {
  Award,
  Briefcase,
  FileText,
  FolderGit2,
  FolderTree,
  Globe,
  Layers,
  Mail,
  Shield,
  Smartphone,
  Terminal as TerminalIcon,
  User,
} from 'lucide-react';
import { AppId } from '../../types/os';

interface AppIconProps {
  id: AppId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 rounded-lg', icon: 'w-4 h-4' },
  md: { box: 'w-11 h-11 rounded-xl', icon: 'w-5 h-5' },
  lg: { box: 'w-14 h-14 rounded-2xl', icon: 'w-6 h-6' },
};

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export const AppIcon: React.FC<AppIconProps> = ({ id, size = 'md', className = '' }) => {
  const s = SIZE_MAP[size];

  const getVisual = () => {
    switch (id) {
      case 'cybersecurity':
        return {
          bg: 'bg-[#261611] border-[#C85A32]/50 text-[#F3EFE6]',
          glyph: <Shield className={`${s.icon} text-[#D96B43]`} strokeWidth={1.9} />,
        };
      case 'about':
        return {
          bg: 'bg-[#1F2126] border-[#383B44] text-[#F3EFE6]',
          glyph: <User className={s.icon} strokeWidth={1.8} />,
        };
      case 'mobile':
        return {
          bg: 'bg-[#1B1D22] border-[#32353E] text-[#F3EFE6]',
          glyph: <Smartphone className={s.icon} strokeWidth={1.8} />,
        };
      case 'web':
        return {
          bg: 'bg-[#1B1D22] border-[#32353E] text-[#F3EFE6]',
          glyph: <Globe className={s.icon} strokeWidth={1.8} />,
        };
      case 'projects':
        return {
          bg: 'bg-[#221E1B] border-[#42362E] text-[#F3EFE6]',
          glyph: <FolderGit2 className={`${s.icon} text-[#E3B08E]`} strokeWidth={1.8} />,
        };
      case 'skills':
        return {
          bg: 'bg-[#1B1D22] border-[#32353E] text-[#F3EFE6]',
          glyph: <Layers className={s.icon} strokeWidth={1.8} />,
        };
      case 'certificates':
        return {
          bg: 'bg-[#211E19] border-[#453C2D] text-[#F3EFE6]',
          glyph: <Award className={`${s.icon} text-[#DFC48D]`} strokeWidth={1.8} />,
        };
      case 'experience':
        return {
          bg: 'bg-[#1B1D22] border-[#32353E] text-[#F3EFE6]',
          glyph: <Briefcase className={s.icon} strokeWidth={1.8} />,
        };
      case 'resume':
        return {
          bg: 'bg-[#211E19] border-[#453C2D] text-[#F3EFE6]',
          glyph: <FileText className={`${s.icon} text-[#E3B08E]`} strokeWidth={1.8} />,
        };
      case 'files':
        return {
          bg: 'bg-[#231B17] border-[#C85A32]/35 text-[#F3EFE6]',
          glyph: <FolderTree className={`${s.icon} text-[#D96B43]`} strokeWidth={1.8} />,
        };
      case 'terminal':
        return {
          bg: 'bg-[#101215] border-[#2D3038] text-[#F3EFE6]',
          glyph: <TerminalIcon className={s.icon} strokeWidth={1.8} />,
        };
      case 'github':
        return {
          bg: 'bg-[#181A1F] border-[#32353E] text-[#F3EFE6]',
          glyph: <GitHubGlyph className={s.icon} />,
        };
      case 'linkedin':
        return {
          bg: 'bg-[#181A1F] border-[#32353E] text-[#F3EFE6]',
          glyph: <LinkedInGlyph className={s.icon} />,
        };
      case 'instagram':
        return {
          bg: 'bg-[#181A1F] border-[#32353E] text-[#F3EFE6]',
          glyph: <InstagramGlyph className={s.icon} />,
        };
      case 'contact':
        return {
          bg: 'bg-[#241915] border-[#C85A32]/40 text-[#F3EFE6]',
          glyph: <Mail className={`${s.icon} text-[#D96B43]`} strokeWidth={1.8} />,
        };
    }
  };

  const { bg, glyph } = getVisual();

  return (
    <div
      className={`${s.box} ${bg} border flex items-center justify-center shrink-0 shadow-sm transition-transform duration-150 ${className}`}
    >
      {glyph}
    </div>
  );
};
