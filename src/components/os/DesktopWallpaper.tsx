import React from 'react';

export const DesktopWallpaper: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#0D0E11]" aria-hidden="true">
      {/* Warm architectural charcoal gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 72% 28%, rgba(200, 90, 50, 0.13) 0%, rgba(200, 90, 50, 0.03) 42%, transparent 72%), radial-gradient(ellipse 65% 55% at 18% 78%, rgba(221, 215, 203, 0.05) 0%, transparent 65%), linear-gradient(160deg, #0B0C0E 0%, #131519 52%, #0E1013 100%)',
        }}
      />

      {/* Precision topographic / architectural contour lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="os-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke="rgba(243,239,230,0.16)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#os-grid)" />
        <circle cx="1040" cy="270" r="240" fill="none" stroke="rgba(200,90,50,0.35)" strokeWidth="0.9" />
        <circle cx="1040" cy="270" r="350" fill="none" stroke="rgba(243,239,230,0.18)" strokeWidth="0.7" />
        <circle cx="1040" cy="270" r="470" fill="none" stroke="rgba(243,239,230,0.10)" strokeWidth="0.6" />
        <path
          d="M 160 900 C 380 680, 620 620, 1040 270"
          fill="none"
          stroke="rgba(200,90,50,0.22)"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
};
