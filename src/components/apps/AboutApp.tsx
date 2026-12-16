import React from 'react';
import { ArrowUpRight, Mail, MapPin, Shield } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/osData';
import { AppId } from '../../types/os';

interface AboutAppProps {
  onOpenApp: (id: AppId) => void;
}

export const AboutApp: React.FC<AboutAppProps> = ({ onOpenApp }) => {
  return (
    <div className="p-5 sm:p-7 max-w-4xl mx-auto space-y-7">
      {/* Editorial Split: Natural-proportion Black & White Portrait + Bio */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5">
          <div className="w-full max-w-[300px] mx-auto md:mx-0 rounded-2xl overflow-hidden border border-[#2B2E35] bg-[#0B0C0E]">
            <img
              src={PERSONAL_IDENTITY.images.aboutEditorial}
              alt="Kashif Mashi — Black and white portrait"
              width={600}
              height={900}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
              {PERSONAL_IDENTITY.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-[#918D84]">
              {PERSONAL_IDENTITY.roles.join(' · ')}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-[#918D84] pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
              <span>Sargodha, Pakistan</span>
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-[#DDD7CB] leading-relaxed">
            {PERSONAL_IDENTITY.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenApp('cybersecurity')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors whitespace-nowrap"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Cybersecurity Workspace</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenApp('contact')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D1F25] hover:bg-[#262930] border border-[#2E3139] text-xs font-medium text-[#F3EFE6] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#918D84]" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>

      <hr className="border-[#252830]" />

      {/* Philosophy & Interests */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 p-5 rounded-xl bg-[#181A1F] border border-[#282B33] space-y-2.5">
          <div className="text-xs font-mono text-[#C85A32]">Philosophy</div>
          <blockquote className="text-sm sm:text-[15px] text-[#F3EFE6] leading-relaxed font-medium">
            “{PERSONAL_IDENTITY.philosophy}”
          </blockquote>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          <h2 className="text-sm font-semibold text-[#F3EFE6]">Focus Areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-[13px] text-[#DDD7CB]">
            {PERSONAL_IDENTITY.careerInterests.map((interest) => (
              <div
                key={interest}
                className="py-2 px-3 rounded-lg bg-[#17191E] border border-[#252830]"
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social & Direct Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={PERSONAL_IDENTITY.profiles.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1E2128] border border-[#252830] text-xs transition-colors"
        >
          <div>
            <div className="font-semibold text-[#F3EFE6]">GitHub</div>
            <div className="font-mono text-[11px] text-[#918D84]">@Kashif-Mashi</div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
        </a>
        <a
          href={PERSONAL_IDENTITY.profiles.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1E2128] border border-[#252830] text-xs transition-colors"
        >
          <div>
            <div className="font-semibold text-[#F3EFE6]">LinkedIn</div>
            <div className="font-mono text-[11px] text-[#918D84]">kashif-masih-security</div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
        </a>
        <a
          href={PERSONAL_IDENTITY.profiles.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#17191E] hover:bg-[#1E2128] border border-[#252830] text-xs transition-colors"
        >
          <div>
            <div className="font-semibold text-[#F3EFE6]">Instagram</div>
            <div className="font-mono text-[11px] text-[#918D84]">@kashifmashi.sec</div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
        </a>
      </div>
    </div>
  );
};
