import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, RefreshCw, X } from 'lucide-react';
import { CHRISTMAS_SURPRISES } from '../data/memories.js';
import { triggerFireworks } from '../components/FireworksCanvas.jsx';
import PineCornerBranches from '../components/PineCornerBranches.jsx';

function DecoratedChristmasTree() {
  const treeLights = [
    { cx: 140, cy: 112, c: '#FFD700', d: '0s' },
    { cx: 116, cy: 138, c: '#C41E3A', d: '0.4s' },
    { cx: 164, cy: 142, c: '#BDE7FF', d: '0.9s' },
    { cx: 102, cy: 184, c: '#FFD700', d: '0.2s' },
    { cx: 142, cy: 176, c: '#FFF5CC', d: '1.1s' },
    { cx: 180, cy: 188, c: '#C41E3A', d: '0.6s' },
    { cx: 88, cy: 238, c: '#BDE7FF', d: '0.8s' },
    { cx: 126, cy: 228, c: '#FFD700', d: '0.3s' },
    { cx: 162, cy: 236, c: '#C41E3A', d: '1.3s' },
    { cx: 196, cy: 244, c: '#FFD700', d: '0.5s' },
    { cx: 74, cy: 292, c: '#C41E3A', d: '0.7s' },
    { cx: 114, cy: 286, c: '#FFF5CC', d: '1.0s' },
    { cx: 152, cy: 294, c: '#BDE7FF', d: '0.2s' },
    { cx: 190, cy: 288, c: '#FFD700', d: '1.4s' },
    { cx: 214, cy: 300, c: '#C41E3A', d: '0.6s' },
  ];

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Warm fireplace-like golden halo behind the tree */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-radial from-[#FFD700]/22 via-[#165B33]/18 to-transparent blur-3xl pointer-events-none"
      />

      <svg
        viewBox="0 0 280 390"
        className="w-64 sm:w-80 md:w-[340px] h-auto drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] relative z-10"
        aria-label="Decorated Christmas Tree with lights, ornaments, candy canes, and presents"
      >
        <defs>
          <linearGradient id="treeGreen1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E7B46" />
            <stop offset="55%" stopColor="#165B33" />
            <stop offset="100%" stopColor="#0D3B20" />
          </linearGradient>
          <linearGradient id="treeGreen2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#23894E" />
            <stop offset="60%" stopColor="#14532E" />
            <stop offset="100%" stopColor="#0B301A" />
          </linearGradient>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBE0" />
            <stop offset="45%" stopColor="#FFD700" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Starlight halo */}
        <circle cx="140" cy="44" r="34" fill="url(#starGlow)" opacity="0.7" />

        {/* Tree Trunk */}
        <rect x="122" y="314" width="36" height="44" rx="4" fill="#4E2F1A" />
        <rect x="122" y="314" width="12" height="44" rx="2" fill="#633D22" opacity="0.6" />

        {/* Bottom Bough */}
        <path
          d="M140 200 L246 318 Q195 330 140 324 Q85 330 34 318 Z"
          fill="url(#treeGreen1)"
        />
        {/* Mid-Lower Bough */}
        <path
          d="M140 148 L226 254 Q182 266 140 260 Q98 266 54 254 Z"
          fill="url(#treeGreen2)"
        />
        {/* Mid-Upper Bough */}
        <path
          d="M140 100 L206 192 Q170 202 140 198 Q110 202 74 192 Z"
          fill="url(#treeGreen1)"
        />
        {/* Top Bough */}
        <path
          d="M140 52 L184 134 Q162 142 140 138 Q118 142 96 134 Z"
          fill="url(#treeGreen2)"
        />

        {/* Delicate golden tinsel garlands */}
        <path
          d="M104 128 Q142 152 178 124"
          fill="none"
          stroke="#FFD700"
          strokeWidth="2"
          strokeDasharray="3 3"
          opacity="0.78"
        />
        <path
          d="M84 184 Q142 214 198 182"
          fill="none"
          stroke="#FFE680"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          opacity="0.78"
        />
        <path
          d="M62 246 Q142 284 220 244"
          fill="none"
          stroke="#FFD700"
          strokeWidth="2.4"
          strokeDasharray="4 3"
          opacity="0.78"
        />

        {/* Candy Cane Ornaments */}
        <g transform="translate(105 212) rotate(-18)">
          <path
            d="M0 18 L0 4 C0 -2, 8 -2, 8 4"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M0 18 L0 4 C0 -2, 8 -2, 8 4"
            fill="none"
            stroke="#C41E3A"
            strokeWidth="4.2"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(174 260) rotate(16)">
          <path
            d="M0 18 L0 4 C0 -2, 8 -2, 8 4"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M0 18 L0 4 C0 -2, 8 -2, 8 4"
            fill="none"
            stroke="#C41E3A"
            strokeWidth="4.2"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
        </g>

        {/* Glass Baubles */}
        {[
          { x: 132, y: 156, r: 7, fill: '#C41E3A' },
          { x: 156, y: 204, r: 7.5, fill: '#FFD700' },
          { x: 96, y: 266, r: 8, fill: '#C41E3A' },
          { x: 184, y: 214, r: 6.5, fill: '#BDE7FF' },
          { x: 140, y: 264, r: 8.5, fill: '#FFD700' },
          { x: 204, y: 280, r: 7, fill: '#C41E3A' },
        ].map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={b.fill} />
            <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.28} fill="#FFFFFF" opacity="0.65" />
          </g>
        ))}

        {/* Twinkling Fairy Lights on Tree */}
        {treeLights.map((l, idx) => (
          <circle
            key={idx}
            cx={l.cx}
            cy={l.cy}
            r="3.8"
            fill={l.c}
            className="animate-twinkle"
            style={{
              '--twinkle-dur': '2.4s',
              '--twinkle-delay': l.d,
              filter: `drop-shadow(0 0 6px ${l.c})`,
            }}
          />
        ))}

        {/* Golden Topper Star */}
        <path
          d="M140 20 L146 36 L163 36 L149 46 L154 62 L140 52 L126 62 L131 46 L117 36 L134 36 Z"
          fill="#FFD700"
          stroke="#FFF8D6"
          strokeWidth="1.2"
          style={{ filter: 'drop-shadow(0 0 12px #FFD700)' }}
        />

        {/* Wrapped Presents Beneath the Tree */}
        {/* Left Red Gift */}
        <g transform="translate(52 328)">
          <rect width="46" height="36" rx="4" fill="#C41E3A" />
          <rect x="19" width="8" height="36" fill="#FFD700" />
          <rect y="14" width="46" height="7" fill="#FFD700" />
          <rect x="-2" y="-5" width="50" height="8" rx="3" fill="#D92947" />
        </g>

        {/* Center Gold Gift */}
        <g transform="translate(106 336)">
          <rect width="54" height="32" rx="4" fill="#D4AF37" />
          <rect x="23" width="8" height="32" fill="#C41E3A" />
          <rect y="12" width="54" height="7" fill="#C41E3A" />
          <rect x="-2" y="-5" width="58" height="8" rx="3" fill="#F0CE59" />
        </g>

        {/* Right Pine Green Gift */}
        <g transform="translate(172 326)">
          <rect width="48" height="40" rx="4" fill="#165B33" />
          <rect x="20" width="8" height="40" fill="#F8FAFC" />
          <rect y="16" width="48" height="7" fill="#F8FAFC" />
          <rect x="-2" y="-5" width="52" height="8" rx="3" fill="#1E7B46" />
        </g>
      </svg>
    </div>
  );
}

export default function ChristmasSection({
  memories,
  onOpenLightbox,
  onVisibilityChange,
}) {
  const sectionRef = useRef(null);
  const [giftOpened, setGiftOpened] = useState(false);
  const [surpriseIndex, setSurpriseIndex] = useState(0);

  // Intensify global snowfall while user is exploring the Christmas section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !onVisibilityChange) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        onVisibilityChange(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onVisibilityChange(false);
    };
  }, [onVisibilityChange]);

  const christmasPhotos = memories
    .filter((m) => m.christmasHighlight || m.monthKey === 'december')
    .slice(0, 3);

  const activeSurprise = CHRISTMAS_SURPRISES[surpriseIndex % CHRISTMAS_SURPRISES.length];

  const handleOpenGift = () => {
    setGiftOpened(true);
    triggerFireworks('gift');
  };

  const handleNextSurprise = () => {
    setSurpriseIndex((prev) => (prev + 1) % CHRISTMAS_SURPRISES.length);
    triggerFireworks('burst');
  };

  return (
    <section
      id="christmas"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 overflow-hidden"
    >
      {/* Warm festive glow background layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(22, 91, 51, 0.26) 0%, rgba(196, 30, 58, 0.14) 42%, transparent 78%)',
        }}
      />

      <PineCornerBranches className="absolute inset-0 opacity-65" />

      {/* Warm Bokeh Floating Lights */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: '12%', top: '24%', size: 80, color: 'rgba(255, 215, 0, 0.12)' },
          { left: '84%', top: '20%', size: 110, color: 'rgba(196, 30, 58, 0.14)' },
          { left: '78%', top: '76%', size: 95, color: 'rgba(255, 215, 0, 0.1)' },
          { left: '18%', top: '78%', size: 70, color: 'rgba(189, 231, 255, 0.1)' },
        ].map((orb, idx) => (
          <span
            key={idx}
            className="absolute rounded-full blur-2xl animate-twinkle"
            style={{
              left: orb.left,
              top: orb.top,
              width: orb.size,
              height: orb.size,
              backgroundColor: orb.color,
              '--twinkle-dur': `${4 + idx}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-script text-3xl sm:text-4xl text-[#FFD700] mb-2">
            December Magic &amp; Warmth
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F8FAFC]">
            The Most Wonderful Time of the Year
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#BDE7FF]/85 font-light">
            Where snowflakes fall a little heavier, fairy lights burn a little brighter, and a secret gift waits beneath the tree.
          </p>
        </motion.div>

        {/* Christmas Tree + Interactive Gift Box Stage */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left: Decorated Christmas Tree */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <DecoratedChristmasTree />
          </motion.div>

          {/* Right: Interactive Secret Christmas Gift Box */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="winter-glass rounded-3xl p-6 sm:p-8 border border-[#FFD700]/30 relative overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#FFD700] mb-3">
              <Gift className="w-4 h-4" />
              <span>Interactive Holiday Keepsake</span>
            </div>

            <AnimatePresence mode="wait">
              {!giftOpened ? (
                <motion.div
                  key="closed-gift"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-center py-6"
                >
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F8FAFC]">
                    A Secret Gift Under the Tree
                  </h3>
                  <p className="mt-2 text-sm text-[#BDE7FF]/80 max-w-sm">
                    Tap the wrapped present below to unwrap a hidden holiday photograph and a special Christmas note.
                  </p>

                  {/* Interactive Wrapped Gift Box */}
                  <motion.button
                    type="button"
                    onClick={handleOpenGift}
                    whileHover={{ scale: 1.07, rotate: [-1.5, 1.5, 0] }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Unwrap hidden Christmas gift"
                    className="relative mt-8 mb-6 w-36 h-36 flex items-end justify-center cursor-pointer focus:outline-none group"
                  >
                    <span className="absolute -inset-5 rounded-full bg-[#FFD700]/20 blur-2xl group-hover:bg-[#FFD700]/35 transition-colors" />
                    {/* Lid */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-3 z-20 flex flex-col items-center"
                    >
                      <div className="flex items-end -mb-1.5">
                        <span className="w-7 h-5 rounded-full border-4 border-[#FFD700] -rotate-20" />
                        <span className="w-7 h-5 rounded-full border-4 border-[#FFD700] rotate-20 -ml-2" />
                      </div>
                      <div className="w-36 h-8 rounded-lg bg-gradient-to-b from-[#1E7B46] to-[#124A2A] border border-[#FFD700]/45 shadow-lg relative overflow-hidden">
                        <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-[#C99A2E] via-[#FFE680] to-[#B8860B]" />
                      </div>
                    </motion.div>

                    {/* Base */}
                    <div className="relative z-10 w-32 h-24 rounded-b-xl bg-gradient-to-br from-[#165B33] via-[#124A2A] to-[#0B301A] border border-[#FFD700]/30 shadow-2xl overflow-hidden">
                      <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-[#C99A2E] via-[#FFE680] to-[#B8860B]" />
                      <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-gradient-to-b from-[#FFE680] via-[#FFD700] to-[#B8860B]" />
                    </div>
                  </motion.button>

                  <button
                    type="button"
                    onClick={handleOpenGift}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-[#080E21] bg-gradient-to-r from-[#F0BE38] via-[#FFD700] to-[#FFE787] shadow-[0_0_24px_rgba(255,215,0,0.4)] hover:scale-[1.03] transition-transform cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Unwrap Christmas Surprise</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`opened-${activeSurprise.id}`}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45 }}
                  className="pt-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#FFE8A3]">
                      {activeSurprise.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setGiftOpened(false)}
                      aria-label="Re-wrap Christmas gift"
                      className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 text-[#BDE7FF] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Revealed Hidden Photograph */}
                  <div className="mt-4 polaroid-paper p-2.5 pb-4 rounded-[3px] rotate-[-1deg]">
                    <div className="overflow-hidden rounded-[2px] max-h-60 bg-slate-200">
                      <img
                        src={activeSurprise.image}
                        alt={activeSurprise.title}
                        className="w-full h-56 object-cover"
                      />
                    </div>
                    <p className="mt-2.5 text-center font-script text-2xl text-[#1E293B]">
                      {activeSurprise.date}
                    </p>
                  </div>

                  {/* Personalized Christmas Message */}
                  <p className="mt-5 text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed font-light italic">
                    “{activeSurprise.message}”
                  </p>
                  <p className="mt-2 font-script text-3xl text-[#FFD700]">
                    — {activeSurprise.signature}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleNextSurprise}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#C41E3A] hover:bg-[#D92947] text-white transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Another Surprise Note</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGiftOpened(false)}
                      className="px-4 py-2 rounded-full text-xs sm:text-sm text-[#BDE7FF] bg-white/8 hover:bg-white/14 transition-colors cursor-pointer"
                    >
                      Wrap Gift Again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Christmas Polaroid Keepsake Strip */}
        {christmasPhotos.length > 0 && (
          <div className="mt-16">
            <p className="text-center font-script text-3xl text-[#FFE8A3] mb-8">
              Snapshots from Christmas Eve &amp; Holiday Lights
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 max-w-5xl mx-auto">
              {christmasPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenLightbox(photo, christmasPhotos, false)}
                  initial={{ opacity: 0, y: 24, rotate: idx === 0 ? -3 : idx === 1 ? 1.5 : 3 }}
                  whileInView={{ opacity: 1, y: 0, rotate: idx === 0 ? -3 : idx === 1 ? 1.5 : 3 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="polaroid-paper relative p-3 pb-5 rounded-[3px] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                >
                  {/* Red festive washi tape */}
                  <span
                    aria-hidden="true"
                    className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#C41E3A]/65 rotate-[-2deg]"
                  />
                  <div className="overflow-hidden aspect-[4/3] bg-slate-200 rounded-[2px]">
                    <img
                      src={photo.image}
                      alt={photo.caption}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-script text-2xl text-[#1E293B] leading-snug">
                    {photo.caption}
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B] font-medium">
                    {photo.date}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
