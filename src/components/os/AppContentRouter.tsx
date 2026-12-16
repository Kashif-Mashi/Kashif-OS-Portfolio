import React, { Suspense, lazy } from 'react';
import { AppId } from '../../types/os';

const AboutApp = lazy(() =>
  import('../apps/AboutApp').then((m) => ({ default: m.AboutApp }))
);
const CertificatesApp = lazy(() =>
  import('../apps/CertificatesApp').then((m) => ({ default: m.CertificatesApp }))
);
const ContactApp = lazy(() =>
  import('../apps/ContactApp').then((m) => ({ default: m.ContactApp }))
);
const CybersecurityApp = lazy(() =>
  import('../apps/CybersecurityApp').then((m) => ({ default: m.CybersecurityApp }))
);
const ExperienceApp = lazy(() =>
  import('../apps/ExperienceApp').then((m) => ({ default: m.ExperienceApp }))
);
const FileManagerApp = lazy(() =>
  import('../apps/FileManagerApp').then((m) => ({ default: m.FileManagerApp }))
);
const GitHubExplorerApp = lazy(() =>
  import('../apps/GitHubExplorerApp').then((m) => ({ default: m.GitHubExplorerApp }))
);
const MobileStudioApp = lazy(() =>
  import('../apps/MobileStudioApp').then((m) => ({ default: m.MobileStudioApp }))
);
const ProjectsApp = lazy(() =>
  import('../apps/ProjectsApp').then((m) => ({ default: m.ProjectsApp }))
);
const ResumeApp = lazy(() =>
  import('../apps/ResumeApp').then((m) => ({ default: m.ResumeApp }))
);
const SkillsApp = lazy(() =>
  import('../apps/SkillsApp').then((m) => ({ default: m.SkillsApp }))
);
const TerminalApp = lazy(() =>
  import('../apps/TerminalApp').then((m) => ({ default: m.TerminalApp }))
);
const WebStudioApp = lazy(() =>
  import('../apps/WebStudioApp').then((m) => ({ default: m.WebStudioApp }))
);

interface AppContentRouterProps {
  appId: AppId;
  onOpenApp: (id: AppId) => void;
}

const WindowFallback: React.FC = () => (
  <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-4 animate-pulse" aria-busy="true">
    <div className="h-6 w-44 rounded bg-[#1E2128]" />
    <div className="h-4 w-72 rounded bg-[#181A20]" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      <div className="h-32 rounded-xl bg-[#17191E] border border-[#252830]" />
      <div className="h-32 rounded-xl bg-[#17191E] border border-[#252830]" />
    </div>
  </div>
);

export const AppContentRouter: React.FC<AppContentRouterProps> = ({ appId, onOpenApp }) => {
  const renderApp = () => {
    switch (appId) {
      case 'about':
        return <AboutApp onOpenApp={onOpenApp} />;
      case 'cybersecurity':
        return <CybersecurityApp />;
      case 'mobile':
        return <MobileStudioApp />;
      case 'web':
        return <WebStudioApp />;
      case 'projects':
        return <ProjectsApp />;
      case 'skills':
        return <SkillsApp onOpenApp={onOpenApp} />;
      case 'certificates':
        return <CertificatesApp />;
      case 'experience':
        return <ExperienceApp onOpenApp={onOpenApp} />;
      case 'resume':
        return <ResumeApp onOpenApp={onOpenApp} />;
      case 'github':
        return <GitHubExplorerApp />;
      case 'contact':
        return <ContactApp />;
      case 'files':
        return <FileManagerApp onOpenApp={onOpenApp} />;
      case 'terminal':
        return <TerminalApp onOpenApp={onOpenApp} />;
      default:
        return null;
    }
  };

  return <Suspense fallback={<WindowFallback />}>{renderApp()}</Suspense>;
};
