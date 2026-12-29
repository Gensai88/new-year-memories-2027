import { useState } from 'react';

const BULB_COLORS = ['#FFD700', '#C41E3A', '#FFF4C2', '#BDE7FF', '#2EA05E'];

export default function ChristmasLights({
  className = '',
  bulbCount = 18,
  interactive = true,
  fixed = true,
}) {
  const [mode, setMode] = useState('twinkle'); // 'twinkle' | 'wave' | 'steady'
  const [dimmed, setDimmed] = useState({});

  const bulbs = Array.from({ length: bulbCount }, (_, i) => {
    const t = (i + 0.5) / bulbCount;
    const x = t * 100;
    // Gentle double-swag catenary curve across the width
    const swag = Math.sin(t * Math.PI * 2);
    const y = 14 + Math.abs(swag) * 18;
    const color = BULB_COLORS[i % BULB_COLORS.length];
    return { id: i, x, y, color };
  });

  const toggleBulb = (id) => {
    if (!interactive) return;
    setDimmed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const cycleMode = () => {
    if (!interactive) return;
    setDimmed({});
    setMode((prev) =>
      prev === 'twinkle' ? 'wave' : prev === 'wave' ? 'steady' : 'twinkle'
    );
  };

  return (
    <div
      className={`${
        fixed ? 'fixed top-0 left-0 right-0 z-30' : 'relative w-full'
      } pointer-events-none select-none overflow-hidden ${className}`}
      style={{ height: '64px' }}
    >
      {/* Curved evergreen wire */}
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <path
          d="M 0 12 Q 300 44 600 12 Q 900 44 1200 12"
          fill="none"
          stroke="#193A2B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 0 14 Q 300 46 600 14 Q 900 46 1200 14"
          fill="none"
          stroke="rgba(255, 215, 0, 0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Hanging interactive glowing bulbs */}
      <div className="absolute inset-0">
        {bulbs.map((bulb) => {
          const isOff = Boolean(dimmed[bulb.id]);
          const animDelay =
            mode === 'wave' ? `${bulb.id * 0.14}s` : `${(bulb.id % 5) * 0.55}s`;
          const animDuration = mode === 'wave' ? '1.8s' : '3.2s';

          return (
            <button
              key={bulb.id}
              type="button"
              onClick={() => toggleBulb(bulb.id)}
              onDoubleClick={cycleMode}
              title={
                interactive
                  ? 'Click to toggle bulb • Double-click to change light pattern'
                  : undefined
              }
              aria-label={`Christmas light bulb ${bulb.id + 1}`}
              style={{
                left: `${bulb.x}%`,
                top: `${bulb.y}px`,
                '--bulb-color': bulb.color,
              }}
              className={`absolute -translate-x-1/2 flex flex-col items-center group ${
                interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
              } focus:outline-none`}
            >
              {/* Brass socket */}
              <span className="w-2 h-2 rounded-t-sm bg-[#23392B] border border-[#FFD700]/40 block" />
              {/* Glowing glass bulb */}
              <span
                className="w-3 h-4 sm:w-3.5 sm:h-5 rounded-full transition-all duration-300 group-hover:scale-125"
                style={{
                  background: isOff
                    ? 'rgba(148, 163, 184, 0.25)'
                    : `radial-gradient(circle at 35% 30%, #FFFFFF 0%, ${bulb.color} 55%, rgba(0,0,0,0.2) 100%)`,
                  boxShadow: isOff
                    ? 'none'
                    : `0 0 12px ${bulb.color}, 0 0 24px ${bulb.color}88`,
                  animation:
                    isOff || mode === 'steady'
                      ? 'none'
                      : `bulbGlow ${animDuration} ease-in-out ${animDelay} infinite`,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
