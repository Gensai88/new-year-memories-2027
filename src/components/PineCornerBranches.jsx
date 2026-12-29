export default function PineCornerBranches({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Top-Left Evergreen Pine Branch */}
      <svg
        viewBox="0 0 260 180"
        className="absolute top-0 left-0 w-44 sm:w-64 md:w-72 opacity-90 drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]"
        fill="none"
      >
        <path
          d="M-8 -4 C 45 28, 118 42, 224 22"
          stroke="#0E3B22"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-4 6 C 48 56, 86 108, 134 148"
          stroke="#124729"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Pine needles cluster 1 */}
        {[
          [20, 12, 58, 2],
          [38, 18, 86, 4],
          [64, 24, 114, 6],
          [94, 28, 146, 10],
          [124, 30, 178, 12],
          [156, 28, 204, 12],
          [32, 22, 68, 48],
          [62, 28, 96, 56],
          [92, 32, 128, 58],
          [124, 32, 160, 52],
          [158, 28, 192, 46],
          [18, 34, 42, 82],
          [38, 52, 72, 92],
          [58, 72, 96, 108],
          [78, 94, 118, 124],
          [24, 48, 8, 96],
          [46, 70, 26, 118],
          [68, 96, 52, 142],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={idx % 2 === 0 ? '#165B33' : '#1E7543'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}
        {/* Frost snow tips */}
        <circle cx="88" cy="6" r="2.2" fill="#F8FAFC" opacity="0.85" />
        <circle cx="146" cy="12" r="2.5" fill="#BDE7FF" opacity="0.8" />
        <circle cx="192" cy="45" r="2" fill="#F8FAFC" opacity="0.75" />
        <circle cx="96" cy="108" r="2.4" fill="#F8FAFC" opacity="0.75" />
        {/* Holly berries */}
        <circle cx="52" cy="36" r="5" fill="#C41E3A" />
        <circle cx="63" cy="42" r="4.5" fill="#E12D4B" />
        <circle cx="56" cy="48" r="4.2" fill="#9E162E" />
        <circle cx="50" cy="34" r="1.4" fill="#FFD9DF" />
        {/* Hanging gold mini bauble */}
        <line x1="142" y1="32" x2="142" y2="74" stroke="#FFD700" strokeWidth="1.2" opacity="0.85" />
        <circle cx="142" cy="84" r="11" fill="url(#goldOrbLeft)" />
        <circle cx="138" cy="80" r="3" fill="#FFFDF0" opacity="0.75" />
        <defs>
          <radialGradient id="goldOrbLeft" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5B8" />
            <stop offset="55%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#9A6B11" />
          </radialGradient>
        </defs>
      </svg>

      {/* Top-Right Evergreen Pine Branch (mirrored) */}
      <svg
        viewBox="0 0 260 180"
        className="absolute top-0 right-0 w-44 sm:w-64 md:w-72 opacity-90 -scale-x-100 drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]"
        fill="none"
      >
        <path
          d="M-8 -4 C 45 28, 118 42, 224 22"
          stroke="#0E3B22"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-4 6 C 48 56, 86 108, 134 148"
          stroke="#124729"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {[
          [20, 12, 58, 2],
          [38, 18, 86, 4],
          [64, 24, 114, 6],
          [94, 28, 146, 10],
          [124, 30, 178, 12],
          [156, 28, 204, 12],
          [32, 22, 68, 48],
          [62, 28, 96, 56],
          [92, 32, 128, 58],
          [124, 32, 160, 52],
          [158, 28, 192, 46],
          [18, 34, 42, 82],
          [38, 52, 72, 92],
          [58, 72, 96, 108],
          [78, 94, 118, 124],
          [24, 48, 8, 96],
          [46, 70, 26, 118],
          [68, 96, 52, 142],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={idx % 2 === 0 ? '#165B33' : '#1E7543'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}
        <circle cx="88" cy="6" r="2.2" fill="#F8FAFC" opacity="0.85" />
        <circle cx="146" cy="12" r="2.5" fill="#BDE7FF" opacity="0.8" />
        <circle cx="52" cy="36" r="5" fill="#C41E3A" />
        <circle cx="63" cy="42" r="4.5" fill="#E12D4B" />
        <circle cx="56" cy="48" r="4.2" fill="#9E162E" />
        <line x1="142" y1="32" x2="142" y2="70" stroke="#FFD700" strokeWidth="1.2" opacity="0.85" />
        <circle cx="142" cy="80" r="10.5" fill="url(#redOrbRight)" />
        <circle cx="138" cy="76" r="2.8" fill="#FFE0E6" opacity="0.7" />
        <defs>
          <radialGradient id="redOrbRight" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7B90" />
            <stop offset="55%" stopColor="#C41E3A" />
            <stop offset="100%" stopColor="#6D0B1D" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
