import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface WriteupPanelProps {
  writeupUrl: string;
}

type MarkdownComponent = typeof import('react-markdown')['default'];
type RemarkGfmPlugin = typeof import('remark-gfm')['default'];
type MarkdownComponents = import('react-markdown').Components;

const MARKDOWN_COMPONENTS: MarkdownComponents = {
  h1: ({ children }) => (
    <h1 className="font-display text-base sm:text-lg font-semibold text-[#F3EFE6] tracking-tight pt-1">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-display text-sm sm:text-base font-semibold text-[#F3EFE6] pt-2 pb-1 border-b border-[#C85A32]/70">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xs sm:text-sm font-semibold text-[#F3EFE6] pt-1.5">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-xs font-semibold text-[#DDD7CB] pt-1">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-xs sm:text-[13px] text-[#DDD7CB] leading-relaxed">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[#F3EFE6]">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#C85A32] hover:text-[#D96B43] underline underline-offset-2"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-[#C85A32] pl-3.5 py-1.5 bg-[#161920]/70 rounded-r-md text-[#DDD7CB] italic space-y-1.5">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px] text-[#DDD7CB]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-[13px] text-[#DDD7CB]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  hr: () => <hr className="border-[#252830] my-3" />,
  pre: ({ children }) => (
    <pre className="p-3 rounded-lg bg-[#0A0C0F] border border-[#252830] overflow-x-auto os-scroll font-mono text-[11px] sm:text-xs text-[#DDD7CB] leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:border-0 [&_code]:text-inherit [&_code]:text-[11px] sm:[&_code]:text-xs">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="px-1.5 py-0.5 rounded bg-[#1A1D24] border border-[#2A2D36] font-mono text-[11px] text-[#F3EFE6]">
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto os-scroll rounded-lg border border-[#282B33]">
      <table className="w-full border-collapse text-left text-xs">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#181B22] text-[#F3EFE6] border-b border-[#282B33]">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-[#22252E]">{children}</tbody>
  ),
  tr: ({ children }) => <tr className="even:bg-[#15181E]">{children}</tr>,
  th: ({ children }) => (
    <th className="px-3 py-2 font-semibold text-[#F3EFE6] border-r last:border-r-0 border-[#282B33] whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 text-[#DDD7CB] border-r last:border-r-0 border-[#252830] align-top">
      {children}
    </td>
  ),
};

export const WriteupPanel: React.FC<WriteupPanelProps> = ({ writeupUrl }) => {
  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [renderer, setRenderer] = useState<{
    Markdown: MarkdownComponent;
    remarkGfm: RemarkGfmPlugin;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!expanded || (content !== null && renderer !== null)) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const loadMarkdown = async () => {
      try {
        const [text, mdMod, gfmMod] = await Promise.all([
          content !== null
            ? Promise.resolve(content)
            : fetch(writeupUrl, { signal: controller.signal }).then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
              }),
          renderer
            ? Promise.resolve({ default: renderer.Markdown })
            : import('react-markdown'),
          renderer
            ? Promise.resolve({ default: renderer.remarkGfm })
            : import('remark-gfm'),
        ]);

        if (controller.signal.aborted) return;
        setContent(text);
        setRenderer({ Markdown: mdMod.default, remarkGfm: gfmMod.default });
        setLoading(false);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load write-up.');
        setLoading(false);
      }
    };

    void loadMarkdown();

    return () => controller.abort();
  }, [expanded, content, renderer, writeupUrl]);

  const MarkdownRenderer = renderer?.Markdown;
  const remarkGfmPlugin = renderer?.remarkGfm;

  return (
    <div className="rounded-xl bg-[#111317] border border-[#282B33] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#F3EFE6]">
          <BookOpen className="w-3.5 h-3.5 text-[#C85A32]" />
          <span>Engineering Write-up (CVE Triage, Hardening & CTFd)</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1D2027] hover:bg-[#272B34] border border-[#2F333E] text-[11px] font-medium text-[#F3EFE6] transition-colors"
          >
            <span>{expanded ? 'Hide Write-up' : 'Read Write-up'}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          <a
            href={writeupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#C85A32] hover:text-[#D96B43]"
          >
            <span>Open .md</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {expanded && (
        <div className="pt-3 border-t border-[#22252C]">
          {loading && (
            <p className="text-xs font-mono text-[#918D84]">Loading write-up...</p>
          )}
          {error && (
            <p className="text-xs text-[#C85A32]">
              Could not load inline preview ({error}). Use Open .md above to view the file directly.
            </p>
          )}
          {content && MarkdownRenderer && remarkGfmPlugin && (
            <div className="max-h-80 overflow-y-auto os-scroll pr-1 space-y-3 select-text">
              <MarkdownRenderer
                remarkPlugins={[remarkGfmPlugin]}
                components={MARKDOWN_COMPONENTS}
              >
                {content}
              </MarkdownRenderer>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
