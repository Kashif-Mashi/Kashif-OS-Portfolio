# KASHIF OS

Personal Career Operating Environment for **Kashif Mashi** — an interactive Linux-inspired desktop portfolio showcasing cybersecurity operations, system administration, Android applications, and full-stack web projects.

> **Live Demo:** _TODO: Add deployed live URL here_

## Features

- **Boot & Login Sequence:** Linux-style startup log transitioning into a display-manager login screen with a visible **Enter Workspace** button (`Enter` key also works), optional retro Web Audio effects, and repeat-visit persistence via `localStorage` (`kashif_os_skip_intro_v1`).
- **Interactive Desktop Window Manager:** Draggable, resizable, minimizable, and maximizable application windows (`Escape` closes the focused window) across two workspaces (`WS1` / `WS2`), with a top panel and bottom dock.
- **Desktop Applications:**
  - **About Me:** Introduction, career focus areas, philosophy, and profile links.
  - **Cybersecurity Workspace:** Eight operational domains plus Spark Expo CTF (with an inline engineering write-up panel that renders Markdown), Active Directory Lab (`kashiflab.local`), NaSCon '26 MalDec, Blue Team Handbook, Python Recon, and CyberShield.
  - **Mobile Development Studio:** GlucoSense, Serpentine, NUMI, and Five More Minutes linked to `Kashif-Mashi/Andriod-projects` with detail & screenshot modals.
  - **Web Development Studio:** CyberShield and Smart Learning Hub.
  - **Project Manager & Skills:** Searchable project explorer (including upcoming `Trust Issue` marked as `Coming Soon`) and skill cards with conservative proficiency badges (`Used in projects`, `Practicing`, `Learning`) and project links.
  - **Resume & Certificates:** Dynamic CV summary and embedded PDF viewer (`Kashif_Mashi_CV_723f2150.pdf`, phone number omitted for privacy) plus certificate previews distinguishing `Verified Credential` items (with verification link or ID) from `Completed` credentials.
  - **GitHub Explorer:** Live GitHub public repository sync with `sessionStorage` caching and verified snapshot fallback.
  - **File Manager & Terminal:** Interactive `/home/kashif/` directory explorer and portfolio shell (`help`, `whoami`, `neofetch`, `ls`, `cyber`, `mobile`, `web`, `resume`, `date`, `sudo`, etc.).
- **Adaptive Mobile OS View:** Dedicated touch-friendly mobile launcher with full-screen app views and browser history Back-button support.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide Icons

## Deployment Notes

- Replace `https://YOUR-DEPLOYED-URL/` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live domain.
- Add your `public/og-image.png` (`1200x630`) image so OpenGraph and Twitter link previews render a preview card.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Type-check:

```bash
npm run lint
```

## Screenshots

_TODO: Add desktop and mobile screenshots here._
