/**
 * JE monogram — navy & gold with globe and export arrows.
 * Rendered as vector so it stays sharp at every size.
 */
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Jahnavi Enterprises monogram logo"
      className={className}
    >
      <defs>
        <linearGradient id="jeNavy" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1e479a" />
          <stop offset="0.55" stopColor="#12306f" />
          <stop offset="1" stopColor="#0a1c48" />
        </linearGradient>
        <linearGradient id="jeGold" x1="40" y1="280" x2="360" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#a67a14" />
          <stop offset="0.45" stopColor="#d8b347" />
          <stop offset="0.72" stopColor="#f3db8d" />
          <stop offset="1" stopColor="#c0972a" />
        </linearGradient>
        <radialGradient id="jeGlobe" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#2b57ab" />
          <stop offset="1" stopColor="#0a1c48" />
        </radialGradient>
      </defs>

      {/* Globe */}
      <circle cx="92" cy="172" r="62" fill="url(#jeGlobe)" />
      <circle cx="92" cy="172" r="62" fill="none" stroke="#d8b347" strokeWidth="4" />
      <path
        d="M54 132c11-13 28-15 36-7 7 6 4 15-2 19-5 3-6 9-3 14 2 5-2 10-8 8-8-1-11-9-16-13-5-6-10-13-7-21z"
        fill="#f7f2e6"
      />
      <path d="M104 119c12-3 22 4 23 14 1 7-6 12-12 12-7 0-11-5-14-10-3-5-2-13 3-16z" fill="#f7f2e6" />
      <path d="M66 190c8-2 14 2 15 9 2 7-3 13-10 14-8 1-14-5-14-12 0-6 3-9 9-11z" fill="#f7f2e6" />
      <path d="M108 202c7 0 13 5 12 12-1 7-7 11-13 10-6-1-9-6-9-12 0-6 4-10 10-10z" fill="#f7f2e6" />
      <ellipse cx="92" cy="172" rx="62" ry="22" fill="none" stroke="#d8b347" strokeWidth="2" opacity="0.5" />
      <ellipse cx="92" cy="172" rx="23" ry="62" fill="none" stroke="#d8b347" strokeWidth="2" opacity="0.4" />

      {/* Letter J */}
      <path
        d="M122 24h50v156c0 46-30 74-72 74-32 0-56-17-66-44l32-17c6 16 15 24 30 24 21 0 32-14 32-37z"
        fill="url(#jeNavy)"
        stroke="#f7f2e6"
        strokeWidth="7"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        d="M6 208l32-15 5 34z"
        fill="url(#jeNavy)"
        stroke="#f7f2e6"
        strokeWidth="5"
        strokeLinejoin="round"
        paintOrder="stroke"
      />

      {/* Letter E */}
      <g fill="url(#jeNavy)" stroke="#f7f2e6" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke">
        <rect x="210" y="24" width="46" height="232" />
        <rect x="210" y="24" width="122" height="36" />
        <rect x="210" y="220" width="134" height="36" />
        <path d="M328 12l54 30-54 30z" />
      </g>

      {/* Gold growth swoosh crossing the letters */}
      <path
        d="M44 276C118 262 208 190 300 74"
        fill="none"
        stroke="#f7f2e6"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path d="M44 276C118 262 208 190 300 74" fill="none" stroke="url(#jeGold)" strokeWidth="22" strokeLinecap="round" />
      <path d="M292 80l42-20-13 48z" fill="url(#jeGold)" stroke="#f7f2e6" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" />

      {/* Gold middle bar of the E */}
      <rect x="256" y="118" width="100" height="30" rx="4" fill="url(#jeGold)" stroke="#f7f2e6" strokeWidth="4" />

      {/* Gold base swoosh */}
      <path d="M40 286C150 270 270 270 376 286" fill="none" stroke="url(#jeGold)" strokeWidth="15" strokeLinecap="round" />
    </svg>
  );
}
