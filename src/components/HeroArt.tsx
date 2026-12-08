export default function HeroArt() {
  return (
    <svg viewBox="0 0 520 420" fill="none" className="hero-art" role="img" aria-label="Illustration of a bridge connecting a student and a tutor">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6E8" />
          <stop offset="1" stopColor="#FDEBD2" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CDE8E2" />
          <stop offset="1" stopColor="#AED9D0" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="504" height="404" rx="28" fill="url(#sky)" />

      {/* sun */}
      <circle cx="400" cy="96" r="44" fill="#F5A623" />
      <circle cx="400" cy="96" r="62" stroke="#F5A623" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 9" />

      {/* clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="120" cy="90" rx="34" ry="14" />
        <ellipse cx="150" cy="82" rx="26" ry="12" />
        <ellipse cx="285" cy="140" rx="28" ry="12" />
      </g>

      {/* water */}
      <path d="M8 300 Q130 284 260 300 T512 300 V404 a28 28 0 0 1 -28 28 H36 a28 28 0 0 1 -28 -28 Z" fill="url(#water)" />
      <g stroke="#0E7C6B" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
        <path d="M120 340 q14 -8 28 0" />
        <path d="M330 356 q14 -8 28 0" />
        <path d="M220 372 q14 -8 28 0" />
      </g>

      {/* bridge deck */}
      <path d="M60 300 Q260 150 460 300" stroke="#191C28" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M60 300 H460" stroke="#191C28" strokeWidth="6" strokeLinecap="round" />
      {/* piers */}
      <g stroke="#191C28" strokeWidth="6" strokeLinecap="round">
        <path d="M110 279 V300" />
        <path d="M170 246 V300" />
        <path d="M260 224 V300" />
        <path d="M350 246 V300" />
        <path d="M410 279 V300" />
      </g>

      {/* dotted connection between people */}
      <path d="M150 210 Q260 130 370 210" stroke="#E8890C" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />

      {/* student (left) */}
      <g>
        <circle cx="150" cy="186" r="16" fill="#E8890C" />
        <path d="M150 202 c-18 0 -26 12 -26 26 h52 c0 -14 -8 -26 -26 -26z" fill="#E8890C" />
        <rect x="126" y="236" width="48" height="10" rx="5" fill="#191C28" />
        {/* book */}
        <rect x="136" y="216" width="28" height="20" rx="3" fill="#fff" stroke="#191C28" strokeWidth="3" />
        <path d="M150 218 v16" stroke="#191C28" strokeWidth="3" />
      </g>

      {/* tutor (right) */}
      <g>
        <circle cx="370" cy="186" r="16" fill="#0E7C6B" />
        <path d="M370 202 c-18 0 -26 12 -26 26 h52 c0 -14 -8 -26 -26 -26z" fill="#0E7C6B" />
        <rect x="346" y="236" width="48" height="10" rx="5" fill="#191C28" />
        {/* spark above tutor */}
        <path d="M370 146 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#F5A623" />
      </g>

      {/* caption chip */}
      <g>
        <rect x="140" y="34" width="252" height="40" rx="20" fill="#191C28" />
        <circle cx="163" cy="54" r="6" fill="#F5A623" />
        <text x="179" y="59" fontFamily="Inter, sans-serif" fontSize="14" fill="#FAF6F0" fontWeight="600">
          matched in Telugu, Mon 5 PM
        </text>
      </g>
    </svg>
  );
}
