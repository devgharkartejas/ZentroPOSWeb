import React from 'react';

/**
 * Minimal, crisp Indian floral & creeper (Bel-Patra & Lotus) horizontal divider.
 * Uses warm marigold (#dd651f) and forest leaf (#175540) accents.
 */
export function FloralCreeperDivider({ className = '' }) {
  return (
    <div className={`w-full flex items-center justify-center py-2 select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 640 32"
        className="w-full max-w-2xl h-6 sm:h-7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left flowing creeper vine */}
        <path
          d="M12 16 C 60 6, 110 26, 160 16 C 200 8, 235 22, 275 16"
          stroke="#175540"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <path d="M72 12 C 66 5, 76 3, 80 11 Z" fill="#175540" fillOpacity="0.35" />
        <path d="M128 20 C 122 27, 134 29, 136 20 Z" fill="#175540" fillOpacity="0.35" />
        <path d="M196 12 C 190 5, 202 3, 204 12 Z" fill="#dd651f" fillOpacity="0.4" />
        <path d="M242 20 C 236 27, 248 28, 250 19 Z" fill="#175540" fillOpacity="0.35" />

        <circle cx="48" cy="14" r="2.2" fill="#dd651f" fillOpacity="0.55" />
        <circle cx="162" cy="16" r="2.5" fill="#dd651f" fillOpacity="0.65" />
        <circle cx="272" cy="16" r="2" fill="#dd651f" fillOpacity="0.65" />

        {/* Center minimal Lotus motif */}
        <g transform="translate(320, 16)">
          <path d="M0 -11 C 4 -5, 4 2, 0 6 C -4 2, -4 -5, 0 -11 Z" fill="#dd651f" fillOpacity="0.85" />
          <path d="M-2 5 C -10 1, -13 -6, -8 -8 C -4 -5, -2 0, -2 5 Z" fill="#175540" fillOpacity="0.7" />
          <path d="M2 5 C 10 1, 13 -6, 8 -8 C 4 -5, 2 0, 2 5 Z" fill="#175540" fillOpacity="0.7" />
          <path d="M-4 6 C -14 6, -18 1, -15 -2 C -10 0, -6 3, -4 6 Z" fill="#dd651f" fillOpacity="0.45" />
          <path d="M4 6 C 14 6, 18 1, 15 -2 C 10 0, 6 3, 4 6 Z" fill="#dd651f" fillOpacity="0.45" />
          <circle cx="0" cy="8.5" r="1.8" fill="#175540" fillOpacity="0.8" />
        </g>

        {/* Right flowing creeper vine (mirrored) */}
        <path
          d="M628 16 C 580 6, 530 26, 480 16 C 440 8, 405 22, 365 16"
          stroke="#175540"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <path d="M568 12 C 574 5, 564 3, 560 11 Z" fill="#175540" fillOpacity="0.35" />
        <path d="M512 20 C 518 27, 506 29, 504 20 Z" fill="#175540" fillOpacity="0.35" />
        <path d="M444 12 C 450 5, 438 3, 436 12 Z" fill="#dd651f" fillOpacity="0.4" />
        <path d="M398 20 C 404 27, 392 28, 390 19 Z" fill="#175540" fillOpacity="0.35" />

        <circle cx="592" cy="14" r="2.2" fill="#dd651f" fillOpacity="0.55" />
        <circle cx="478" cy="16" r="2.5" fill="#dd651f" fillOpacity="0.65" />
        <circle cx="368" cy="16" r="2" fill="#dd651f" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

/**
 * Minimal corner creeper & flower flourish for hero/featured cards.
 */
export function CornerFloralAccent({ position = 'top-right' }) {
  const posClass =
    position === 'top-left'
      ? 'top-0 left-0'
      : position === 'bottom-right'
      ? 'bottom-0 right-0 rotate-180'
      : position === 'bottom-left'
      ? 'bottom-0 left-0 -scale-y-100'
      : 'top-0 right-0 -scale-x-100';

  return (
    <svg
      viewBox="0 0 80 80"
      className={`w-14 h-14 sm:w-16 sm:h-16 absolute pointer-events-none select-none opacity-45 ${posClass}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M4 60 C 12 36, 36 12, 62 6" stroke="#175540" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16 42 C 10 34, 18 26, 24 34 Z" fill="#175540" fillOpacity="0.45" />
      <path d="M32 22 C 26 14, 34 8, 40 16 Z" fill="#dd651f" fillOpacity="0.55" />
      <circle cx="14" cy="14" r="4.5" fill="#dd651f" fillOpacity="0.5" />
      <circle cx="14" cy="14" r="2" fill="#ffdfb3" />
      <circle cx="52" cy="10" r="2.2" fill="#dd651f" fillOpacity="0.6" />
      <circle cx="8" cy="48" r="2.2" fill="#175540" fillOpacity="0.5" />
    </svg>
  );
}

/**
 * Minimal Indian Toran (mango-leaf & marigold garland) top border strip.
 */
export function ToranGarlandStrip({ className = '' }) {
  return (
    <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 800 22"
        preserveAspectRatio="none"
        className="w-full h-4 sm:h-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {Array.from({ length: 20 }).map((_, idx) => {
          const x = idx * 40;
          return (
            <g key={idx} transform={`translate(${x}, 0)`}>
              <path
                d="M0 0 Q 20 14 40 0"
                stroke="#175540"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <path
                d="M16 4 C 13 11, 18 15, 20 15 C 22 15, 27 11, 24 4 Z"
                fill="#175540"
                fillOpacity="0.18"
              />
              <circle cx="20" cy="15" r="2.4" fill="#dd651f" fillOpacity="0.55" />
              <circle cx="0" cy="2" r="2" fill="#e8a850" fillOpacity="0.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Soft, minimal Indian Mandala watermark for hero / feature highlights.
 */
export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="88" stroke="#175540" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.22" />
      <circle cx="100" cy="100" r="64" stroke="#dd651f" strokeWidth="1" strokeOpacity="0.22" />
      <circle cx="100" cy="100" r="36" stroke="#175540" strokeWidth="1" strokeOpacity="0.25" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <path
            d="M100 18 C 106 34, 106 48, 100 60 C 94 48, 94 34, 100 18 Z"
            fill="#dd651f"
            fillOpacity="0.12"
          />
          <circle cx="100" cy="12" r="2.2" fill="#175540" fillOpacity="0.25" />
        </g>
      ))}
    </svg>
  );
}
