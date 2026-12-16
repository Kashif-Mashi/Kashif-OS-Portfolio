export type AppId =
  | 'about'
  | 'cybersecurity'
  | 'mobile'
  | 'web'
  | 'projects'
  | 'skills'
  | 'certificates'
  | 'experience'
  | 'resume'
  | 'github'
  | 'linkedin'
  | 'instagram'
  | 'contact'
  | 'files'
  | 'terminal';

export interface AppDefinition {
  id: AppId;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: 'core' | 'workspace' | 'utility' | 'external';
  externalUrl?: string;
  defaultWidth: number;
  defaultHeight: number;
  accentTone?: 'primary' | 'neutral';
  showOnDesktop?: boolean;
  showInDock?: boolean;
}

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type ProjectCategory =
  | 'Cybersecurity'
  | 'Desktop Applications'
  | 'Android Applications'
  | 'Web Applications'
  | 'Experiments and Personal Projects';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  summary: string;
  purpose: string;
  technologies: string[];
  features: string[];
  status: string;
  repoUrl?: string;
  demoUrl?: string;
  screenshots?: { label: string; url: string }[];
  notes?: string;
  writeupUrl?: string;
  verificationState: 'verified-public' | 'verified-description' | 'pending-repo-details';
  architectureMeta?: string[];
  visualType:
    | 'ctf'
    | 'ad-lab'
    | 'desktop-sec'
    | 'handbook'
    | 'python-sec'
    | 'web-sec'
    | 'edtech'
    | 'snake'
    | 'ble-health'
    | 'calculator'
    | 'game-pending'
    | 'malware';
}

export interface CyberCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  toolsAndConcepts: string[];
  relatedProjectIds: string[];
}

export type SkillLevel = 'Learning' | 'Practicing' | 'Used in projects';

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
    level?: SkillLevel;
    proofProjectIds?: string[];
  }[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string | null;
  verificationUrl: string | null;
  credentialId: string | null;
  focusAreas: string[];
  status: 'Verified Credential' | 'Completed';
  editableNote?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  role: string;
  context: string;
  highlights: string[];
  relatedProjectId?: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GitHubUserSummary {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}
