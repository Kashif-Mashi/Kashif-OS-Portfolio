import React, { useState } from 'react';
import pythonReconArt from '../../assets/images/python_recon_waves_1797061221772.jpg';
import serpentineArt from '../../assets/images/serpentine_arcade_art_1797061222293.jpg';
import maldecArt from '../../assets/images/maldec_forensics_art_1797061222252.jpg';
import { ANDROID_RAW_BASE_URL } from '../../data/osData';
import { ProjectItem } from '../../types/os';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

interface ProjectImageEntry {
  src: string;
  fit: 'contain' | 'cover';
  fallbackSrc?: string;
  fallbackFit?: 'contain' | 'cover';
}

// Real README banners from GitHub where available; custom text-free Gemini visuals otherwise.
const PROJECT_VISUAL_MAP: Record<string, ProjectImageEntry> = {
  'spark-expo-ctf': {
    src: 'https://raw.githubusercontent.com/Kashif-Mashi/spark-expo-ctf-hardening/main/assets/banner.png',
    fit: 'contain',
  },
  'blue-team-handbook': {
    src: 'https://raw.githubusercontent.com/Kashif-Mashi/Blue-Team-Handbook/main/assets/banner.png',
    fit: 'contain',
  },
  cybershield: {
    src: 'https://raw.githubusercontent.com/Kashif-Mashi/CyberShield/main/assets/images/banner.jpg',
    fit: 'contain',
  },
  'smart-learning-hub': {
    src: 'https://raw.githubusercontent.com/Kashif-Mashi/Smart-Learning-Hub/main/banner.svg',
    fit: 'contain',
  },
  glucosense: {
    src: `${ANDROID_RAW_BASE_URL}/Glucosense/assets/banner.svg`,
    fit: 'contain',
  },
  'five-more-minutes': {
    src: `${ANDROID_RAW_BASE_URL}/Five-More-Minutes/assets/banner.png`,
    fit: 'contain',
  },
  numi: {
    src: `${ANDROID_RAW_BASE_URL}/Numi/assets/1.jpeg`,
    fit: 'contain',
  },
  'ad-lab': {
    src: 'https://raw.githubusercontent.com/Kashif-Mashi/Active-Directory-Lab/main/assets/banner.png',
    fit: 'contain',
  },
  'python-recon-scraping': {
    src: pythonReconArt,
    fit: 'cover',
  },
  serpentine: {
    // Serpentine README references art/banner.png; fall back gracefully if not yet pushed to GitHub.
    src: `${ANDROID_RAW_BASE_URL}/Serpentine/art/banner.png`,
    fit: 'contain',
    fallbackSrc: serpentineArt,
    fallbackFit: 'cover',
  },
  'maldec-event': {
    src: maldecArt,
    fit: 'cover',
  },
};

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [useFallbackImg, setUseFallbackImg] = useState(false);
  const heightClass = compact ? 'h-44' : 'h-56';

  const entry = PROJECT_VISUAL_MAP[project.id];
  const fallbackScreenshot = project.screenshots?.[0]?.url;

  const activeSrc = useFallbackImg
    ? entry?.fallbackSrc
    : entry?.src || fallbackScreenshot;
  const activeFit = useFallbackImg
    ? entry?.fallbackFit || 'cover'
    : entry?.fit || 'cover';

  const fitClass = activeFit === 'contain' ? 'object-contain' : 'object-cover object-center';

  const handleImgError = () => {
    if (!useFallbackImg && entry?.fallbackSrc) {
      setUseFallbackImg(true);
    } else {
      setImgFailed(true);
    }
  };

  if (activeSrc && !imgFailed) {
    return (
      <div className={`${heightClass} w-full rounded-xl overflow-hidden border border-[#262931] bg-[#0B0D10]`}>
        <img
          src={activeSrc}
          alt={project.title}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className={`w-full h-full ${fitClass}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${heightClass} w-full rounded-xl overflow-hidden border border-[#262931] bg-gradient-to-br from-[#161920] via-[#101216] to-[#1C1412] flex flex-col items-center justify-center gap-1 p-4 text-center`}
    >
      <span className="font-display text-sm font-medium text-[#DDD7CB]">{project.title}</span>
      {project.status === 'Coming Soon' && (
        <span className="text-[11px] font-mono text-[#C85A32]">Coming Soon</span>
      )}
    </div>
  );
};
