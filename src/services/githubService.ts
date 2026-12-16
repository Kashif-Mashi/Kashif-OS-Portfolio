import { ANDROID_REPO_NAME, ANDROID_REPO_URL } from '../data/osData';
import { GitHubRepoSummary, GitHubUserSummary } from '../types/os';

const GITHUB_USERNAME = 'Kashif-Mashi';
const SESSION_CACHE_KEY = 'kashif_os_github_cache_v1';
const SNAPSHOT_DATE = '2026-12-09';
const FETCH_TIMEOUT_MS = 8000;

export interface GitHubLiveResult {
  user: GitHubUserSummary | null;
  repos: GitHubRepoSummary[];
  source: 'live' | 'cache' | 'snapshot';
  timestamp: string | null;
  fromFallback: boolean;
  error: string | null;
}

interface CachedPayload {
  user: GitHubUserSummary;
  repos: GitHubRepoSummary[];
  cachedAt: string;
}

const VERIFIED_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: 'Blue-Team-Handbook',
    description:
      'Blue-Team-Handbook is a structured, community-driven learning resource built for individuals who want to enter the cybersecurity field as SOC Analysts, Incident Responders, Threat Hunters, or Detection Engineers.',
    html_url: 'https://github.com/Kashif-Mashi/Blue-Team-Handbook',
    homepage: null,
    language: 'Python',
    topics: ['blue-team', 'cybersecurity', 'linux', 'siem', 'soc', 'wazuh'],
    stargazers_count: 4,
    forks_count: 0,
    updated_at: '2026-11-23T06:22:54Z',
  },
  {
    id: 2,
    name: 'spark-expo-ctf-hardening',
    description:
      'Hardened & customized a VulnHub Boot2Root VM for a university CTF — CVE remediation, custom privesc design, and CTFd infrastructure',
    html_url: 'https://github.com/Kashif-Mashi/spark-expo-ctf-hardening',
    homepage: null,
    language: 'Shell',
    topics: ['boot2root', 'ctf', 'cybersecurity', 'linux-hardening', 'vulnhub'],
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-10-01T21:12:27Z',
  },
  {
    id: 3,
    name: 'Smart-Learning-Hub',
    description:
      'Smart Learning Hub is an interactive ecosystem designed to accelerate study habits and build lasting knowledge through courses, quizzes, flashcards, and live notes.',
    html_url: 'https://github.com/Kashif-Mashi/Smart-Learning-Hub',
    homepage: null,
    language: 'PHP',
    topics: ['education', 'php', 'web-development'],
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-10-01T13:27:20Z',
  },
  {
    id: 4,
    name: 'CyberShield',
    description:
      'CyberShield is an advanced, gamified cybersecurity operations and training platform. It equips security engineers, analysts, and students with hands-on environments to simulate cyber attacks',
    html_url: 'https://github.com/Kashif-Mashi/CyberShield',
    homepage: null,
    language: 'PHP',
    topics: ['cybersecurity', 'php', 'soc-dashboard'],
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-10-01T13:26:56Z',
  },
  {
    id: 5,
    name: ANDROID_REPO_NAME,
    description:
      'Android & Mobile Development Portfolio — GlucoSense, Serpentine, NUMI, and Five More Minutes.',
    html_url: ANDROID_REPO_URL,
    homepage: null,
    language: 'Kotlin',
    topics: ['android', 'jetpack-compose', 'kotlin', 'mobile-development'],
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-09T09:00:00Z',
  },
];

function readSessionCache(): CachedPayload | null {
  try {
    const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!parsed?.user || !Array.isArray(parsed?.repos) || !parsed?.cachedAt) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeSessionCache(payload: CachedPayload): void {
  try {
    sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore sessionStorage quota or availability errors
  }
}

export async function fetchGitHubProfileData(externalSignal?: AbortSignal): Promise<GitHubLiveResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(new Error('GitHub request timed out')), FETCH_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort(externalSignal?.reason);
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=30&sort=updated`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned status ${userRes.status}/${reposRes.status}`);
    }

    const userData = (await userRes.json()) as GitHubUserSummary;
    const reposData = (await reposRes.json()) as GitHubRepoSummary[];
    const filteredRepos = reposData.filter((r) => r.name !== GITHUB_USERNAME);
    const nowIso = new Date().toISOString();

    writeSessionCache({
      user: userData,
      repos: filteredRepos,
      cachedAt: nowIso,
    });

    return {
      user: userData,
      repos: filteredRepos,
      source: 'live',
      timestamp: nowIso,
      fromFallback: false,
      error: null,
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach live GitHub API';

    const cached = readSessionCache();
    if (cached) {
      return {
        user: cached.user,
        repos: cached.repos,
        source: 'cache',
        timestamp: cached.cachedAt,
        fromFallback: true,
        error: message,
      };
    }

    return {
      user: {
        login: GITHUB_USERNAME,
        name: 'Kashif Mashi',
        bio: 'Pentester + Blue Team/SOC + Developer | Linux, Networking, Kotlin, PHP | Build it, break it, secure it | Spark Expo CTF organizer',
        location: 'Sargodha, Pakistan',
        public_repos: 6,
        followers: 3,
        following: 3,
        html_url: 'https://github.com/Kashif-Mashi',
        avatar_url: '',
      },
      repos: VERIFIED_FALLBACK_REPOS,
      source: 'snapshot',
      timestamp: SNAPSHOT_DATE,
      fromFallback: true,
      error: message,
    };
  } finally {
    window.clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}
