import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/osData';

const INQUIRY_TOPICS = [
  'Cybersecurity / SysAdmin',
  'CTF / Security Event Collaboration',
  'Android Application Project',
  'Web Development Project',
] as const;

export const ContactApp: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TOPICS[0]);
  const [topicOpen, setTopicOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [clipboardError, setClipboardError] = useState<string | null>(null);
  const [composedPreview, setComposedPreview] = useState<string | null>(null);

  const topicRef = useRef<HTMLDivElement>(null);
  const primaryEmail = PERSONAL_IDENTITY.contact.email;

  useEffect(() => {
    if (!topicOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (topicRef.current && !topicRef.current.contains(e.target as Node)) {
        setTopicOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setTopicOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [topicOpen]);

  const handleCopyEmail = async () => {
    setClipboardError(null);
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
      setClipboardError('Clipboard access unavailable — please copy the address manually.');
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    setClipboardError(null);
    const formatted = `To: ${PERSONAL_IDENTITY.fullName} <${primaryEmail}>\nTopic: ${inquiryType}\nFrom: ${senderName || 'Visitor'}\n\n${message.trim() || 'Hello Kashif, I would like to connect regarding a project or opportunity.'}`;
    setComposedPreview(formatted);
  };

  const handleCopyDraft = async () => {
    if (!composedPreview) return;
    setClipboardError(null);
    try {
      await navigator.clipboard.writeText(composedPreview);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
      setClipboardError('Clipboard access unavailable — select and copy the message text below.');
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
      <div className="pb-5 border-b border-[#252830] space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
          Contact
        </h1>
        <p className="text-sm text-[#DDD7CB] leading-relaxed max-w-2xl">
          {PERSONAL_IDENTITY.contact.availabilityNote}
        </p>
      </div>

      {clipboardError && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-[#241612] border border-[#C85A32]/50 text-xs text-[#F3EFE6]"
        >
          {clipboardError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Primary Email & Social Profiles */}
        <div className="md:col-span-5 space-y-3.5">
          <div className="p-4 rounded-xl bg-[#17191E] border border-[#262931]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono text-[#918D84]">Email</div>
                <a
                  href={`mailto:${primaryEmail}`}
                  className="text-xs sm:text-sm font-semibold text-[#C85A32] hover:text-[#D96B43] break-all"
                >
                  {primaryEmail}
                </a>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-[#20232A] hover:bg-[#2A2E37] text-[#DDD7CB] shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#C85A32]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <a
              href={PERSONAL_IDENTITY.profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] transition-colors"
            >
              <div>
                <div className="text-sm font-semibold text-[#F3EFE6]">LinkedIn</div>
                <div className="text-xs font-mono text-[#918D84]">/in/kashif-masih-security</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </a>

            <a
              href={PERSONAL_IDENTITY.profiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] transition-colors"
            >
              <div>
                <div className="text-sm font-semibold text-[#F3EFE6]">GitHub</div>
                <div className="text-xs font-mono text-[#918D84]">@Kashif-Mashi</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </a>

            <a
              href={PERSONAL_IDENTITY.profiles.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1D2027] border border-[#262931] transition-colors"
            >
              <div>
                <div className="text-sm font-semibold text-[#F3EFE6]">Instagram</div>
                <div className="text-xs font-mono text-[#918D84]">@kashifmashi.sec</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
            </a>
          </div>
        </div>

        {/* Direct Inquiry Composer */}
        <div className="md:col-span-7 rounded-2xl bg-[#17191E] border border-[#262931] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#C85A32]" />
            <h2 className="text-base font-semibold text-[#F3EFE6]">Send an Inquiry</h2>
          </div>

          <form onSubmit={handleCompose} className="space-y-3.5">
            <div>
              <label htmlFor="contact-sender-name" className="block text-xs text-[#918D84] mb-1.5">
                Your Name
              </label>
              <input
                id="contact-sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Name or organization"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#121418] border border-[#2A2D35] focus:border-[#C85A32] focus:outline-none text-xs sm:text-sm text-[#F3EFE6] placeholder:text-[#5E5D59]"
              />
            </div>

            <div ref={topicRef} className="relative">
              <span id="contact-topic-label" className="block text-xs text-[#918D84] mb-1.5">
                Topic
              </span>
              <button
                type="button"
                aria-labelledby="contact-topic-label"
                aria-haspopup="listbox"
                aria-expanded={topicOpen}
                onClick={() => setTopicOpen((prev) => !prev)}
                className={`w-full px-3.5 py-2.5 rounded-lg bg-[#121418] border text-left flex items-center justify-between gap-2 text-xs sm:text-sm text-[#F3EFE6] transition-colors ${
                  topicOpen
                    ? 'border-[#C85A32]'
                    : 'border-[#2A2D35] hover:border-[#3A3E49]'
                }`}
              >
                <span className="truncate">{inquiryType}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#918D84] shrink-0 transition-transform ${
                    topicOpen ? 'rotate-180 text-[#C85A32]' : ''
                  }`}
                />
              </button>

              {topicOpen && (
                <ul
                  role="listbox"
                  aria-labelledby="contact-topic-label"
                  className="absolute left-0 right-0 mt-1.5 z-20 rounded-xl bg-[#121418] border border-[#2E323B] shadow-2xl p-1 space-y-0.5"
                >
                  {INQUIRY_TOPICS.map((topic) => {
                    const isSelected = inquiryType === topic;
                    return (
                      <li key={topic} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setInquiryType(topic);
                            setTopicOpen(false);
                          }}
                          className={`w-full px-3 py-2 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${
                            isSelected
                              ? 'bg-[#221815] text-[#F3EFE6] font-medium'
                              : 'text-[#DDD7CB] hover:bg-[#1A1D24]'
                          }`}
                        >
                          <span>{topic}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs text-[#918D84] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share project details, collaboration scope, or opportunity..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#121418] border border-[#2A2D35] focus:border-[#C85A32] focus:outline-none text-xs sm:text-sm text-[#F3EFE6] placeholder:text-[#5E5D59] resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <a
                href={`mailto:${primaryEmail}?subject=${encodeURIComponent(
                  `[KASHIF OS - ${PERSONAL_IDENTITY.fullName}] ${inquiryType}`
                )}&body=${encodeURIComponent(`From: ${senderName || 'Visitor'}\n\n${message}`)}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send via Email</span>
              </a>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#22252C] hover:bg-[#2B2E36] text-xs font-medium text-[#F3EFE6] transition-colors"
              >
                Preview & Copy
              </button>
            </div>
          </form>

          {composedPreview && (
            <div className="p-3.5 rounded-xl bg-[#111317] border border-[#2A2D35] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#918D84]">Message Preview</span>
                <button
                  type="button"
                  onClick={() => void handleCopyDraft()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#20232A] hover:bg-[#292D36] text-xs text-[#F3EFE6]"
                >
                  {copiedDraft ? (
                    <Check className="w-3 h-3 text-[#C85A32]" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedDraft ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="text-xs font-mono text-[#DDD7CB] whitespace-pre-wrap leading-relaxed select-text">
                {composedPreview}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
