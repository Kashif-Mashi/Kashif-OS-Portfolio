import React, { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import { CERTIFICATES, PERSONAL_IDENTITY } from '../../data/osData';
import { CertificateItem } from '../../types/os';

function getComputedCertStatus(cert: CertificateItem): 'Verified Credential' | 'Completed' {
  return cert.verificationUrl || cert.credentialId ? 'Verified Credential' : 'Completed';
}

export const CertificatesApp: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (cert: CertificateItem, triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl;
    setPreviewCert(cert);
  };

  const closeModal = () => {
    setPreviewCert(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!previewCert) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [previewCert]);

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-7">
      <div className="pb-5 border-b border-[#252830] space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3EFE6]">
          Certificates
        </h1>
        <p className="text-sm text-[#918D84]">
          Cybersecurity, networking, prompting, and competition credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CERTIFICATES.map((cert) => {
          const status = getComputedCertStatus(cert);
          const issuedLabel = cert.issueDate ?? 'Issued · Self-paced';

          return (
            <article
              key={cert.id}
              className="rounded-2xl bg-[#17191E] border border-[#262931] p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="rounded-xl border border-[#2C3039] bg-[#101215] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#918D84]">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="shrink-0">{issuedLabel}</span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display text-lg font-semibold text-[#F3EFE6] leading-snug">
                      {cert.title}
                    </h2>
                    <p className="text-xs text-[#DDD7CB]">{PERSONAL_IDENTITY.fullName}</p>
                    {cert.credentialId && (
                      <p className="text-[11px] font-mono text-[#C85A32]">
                        Credential ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                  <div className="pt-3 border-t border-[#23262D] flex items-center justify-between text-[11px] font-mono text-[#918D84]">
                    <span>{status}</span>
                    <button
                      type="button"
                      onClick={(e) => openModal(cert, e.currentTarget)}
                      className="inline-flex items-center gap-1 text-[#DDD7CB] hover:text-[#F3EFE6]"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>

                <ul className="space-y-1 text-xs text-[#DDD7CB]">
                  {cert.focusAreas.map((area) => (
                    <li key={area}>• {area}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#24272E] flex items-center justify-between gap-3">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C85A32] hover:bg-[#D96B43] text-xs font-semibold text-[#F3EFE6] transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => openModal(cert, e.currentTarget)}
                    className="px-3.5 py-2 rounded-lg bg-[#21242B] hover:bg-[#2B2E36] text-xs font-medium text-[#F3EFE6] transition-colors"
                  >
                    View Details
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {previewCert && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-dialog-title"
            className="w-full max-w-2xl bg-[#15171B] border border-[#343842] rounded-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="text-xs font-mono text-[#C85A32]">
                {previewCert.issuer} · {getComputedCertStatus(previewCert)}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="px-3 py-1.5 rounded-lg bg-[#22252C] hover:bg-[#2D313A] text-xs text-[#DDD7CB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
              >
                Close
              </button>
            </div>

            <div className="rounded-xl border border-[#2B2E35] bg-[#0E1013] p-6 sm:p-8 space-y-5 text-center">
              <Award className="w-8 h-8 text-[#C85A32] mx-auto" />
              <div className="space-y-1.5">
                <h3
                  id="cert-dialog-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6] text-balance"
                >
                  {previewCert.title}
                </h3>
                <p className="text-sm text-[#DDD7CB]">
                  Issued to{' '}
                  <span className="font-semibold text-[#F3EFE6]">
                    {PERSONAL_IDENTITY.fullName}
                  </span>
                </p>
                {previewCert.credentialId && (
                  <p className="text-xs font-mono text-[#C85A32]">
                    Credential ID: {previewCert.credentialId}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#23262D] grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
                <div className="p-3 rounded-lg bg-[#15171B] border border-[#252830]">
                  <div className="text-[#918D84]">Issuer</div>
                  <div className="text-[#F3EFE6] font-medium mt-0.5">{previewCert.issuer}</div>
                </div>
                <div className="p-3 rounded-lg bg-[#15171B] border border-[#252830]">
                  <div className="text-[#918D84]">Status</div>
                  <div className="text-[#F3EFE6] font-medium mt-0.5">
                    {getComputedCertStatus(previewCert)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#15171B] border border-[#252830]">
                  <div className="text-[#918D84]">Issued</div>
                  <div className="text-[#F3EFE6] font-medium mt-0.5">
                    {previewCert.issueDate ?? 'Self-paced completion'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
