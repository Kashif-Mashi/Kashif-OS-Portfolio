import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/osData';
import { fetchGitHubProfileData, GitHubLiveResult } from '../../services/githubService';

function formatTimestamp(ts: string | null): string {
  if (!ts) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(ts)) return ts;
  const parsed = new Date(ts);
  if (Number.isNaN(parsed.getTime())) return ts;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const GitHubExplorerApp: React.FC = () => {
  const [data, setData] = useState<GitHubLiveResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const mountedRef = useRef<boolean>(true);
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    const result = await fetchGitHubProfileData(controller.signal);
    if (!mountedRef.current || controller.signal.aborted) return;

    setData(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void load();
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, [load]);

  const statusLabel = (() => {
    if (!data) return 'Syncing public repositories...';
    if (data.source === 'live') return 'Synced live from GitHub API.';
    if (data.source === 'cache') {
      return `Session Cache · ${formatTimestamp(data.timestamp)}`;
    }
    return `Snapshot · ${formatTimestamp(data.timestamp)}`;
  })();

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#252830]">
        <div>
          <div className="text-xs font-mono text-[#C85A32]">github.com/Kashif-Mashi</div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6] mt-1">
            GitHub Public Repositories
          </h1>
          <p className="text-xs sm:text-sm text-[#918D84] mt-1">{statusLabel}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1D1F25] hover:bg-[#252830] border border-[#2C3039] text-xs font-medium text-[#DDD7CB] disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <a
            href={PERSONAL_IDENTITY.profiles.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] whitespace-nowrap"
          >
            <span>Open Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {data?.fromFallback && data.error && (
        <div
          role="status"
          className="p-3.5 rounded-xl bg-[#1A1816] border border-[#C85A32]/40 text-xs text-[#DDD7CB] flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            Live sync fallback ({data.source === 'cache' ? 'Cached' : 'Snapshot'} ·{' '}
            {formatTimestamp(data.timestamp)}): {data.error}
          </span>
        </div>
      )}

      {data?.user && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#17191E] border border-[#262931] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-base font-semibold text-[#F3EFE6]">
              {data.user.name || data.user.login}
            </div>
            {data.user.bio && (
              <p className="text-xs sm:text-sm text-[#DDD7CB]">{data.user.bio}</p>
            )}
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#918D84] shrink-0">
            <span>{data.user.public_repos} public repos</span>
            <span aria-hidden="true">·</span>
            <span>{data.user.followers} followers</span>
          </div>
        </div>
      )}

      {loading && !data ? (
        <div className="p-8 text-center text-sm text-[#918D84] font-mono">
          Fetching public repositories from GitHub...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data?.repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#17191E] hover:bg-[#1B1D23] border border-[#262931] hover:border-[#C85A32]/60 p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-[#F3EFE6] group-hover:text-[#D96B43] transition-colors truncate">
                    {repo.name}
                  </h2>
                  <ArrowUpRight className="w-4 h-4 text-[#918D84] group-hover:text-[#C85A32] shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-[#DDD7CB] leading-relaxed">
                  {repo.description || 'Public repository on GitHub.'}
                </p>
              </div>

              <div className="pt-3 border-t border-[#24272E] flex items-center justify-between gap-2 text-xs font-mono text-[#918D84]">
                <span>{repo.language || 'Documentation'}</span>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
