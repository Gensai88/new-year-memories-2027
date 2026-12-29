import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import ChristmasLights from './ChristmasLights.jsx';
import PineCornerBranches from './PineCornerBranches.jsx';
import { triggerFireworks } from './FireworksCanvas.jsx';
import { SITE_CONFIG } from '../data/memories.js';

export default function OpeningGift({ onOpenComplete, onStartMusic }) {
  const [opening, setOpening] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);

  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 19.7 + 7) % 100}%`,
        top: `${(i * 23.3 + 5) % 85}%`,
        size: 1.5 + (i % 3) * 1.1,
        dur: `${2.6 + (i % 5) * 0.7}s`,
        delay: `${(i % 7) * 0.45}s`,
        gold: i % 4 === 0,
      })),
    []
  );

  const goldMotes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 17) % 80)}%`,
        top: `${18 + ((i * 29) % 68)}%`,
        size: 3 + (i % 4) * 1.5,
        duration: 4.5 + (i % 4) * 1.4,
        delay: (i % 6) * 0.4,
      })),
    []
  );

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    triggerFireworks('gift');
    if (musicEnabled) {
      onStartMusic?.();
    }
    window.setTimeout(() => {
      onOpenComplete();
    }, 1350);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.75, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden winter-sky-bg px-5 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Opening Gift Experience"
    >
      {/* Twinkling starfield */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.gold ? '#FFD700' : '#F8FAFC',
              boxShadow: s.gold ? '0 0 8px #FFD700' : '0 0 6px #BDE7FF',
              '--twinkle-dur': s.dur,
              '--twinkle-delay': s.delay,
            }}
          />
        ))}
      </div>

      {/* Subtle golden floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {goldMotes.map((m) => (
          <motion.span
            key={m.id}
            className="absolute rounded-full bg-[#FFD700]/65 blur-[0.5px]"
            style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
            animate={{
              y: [0, -28, 0],
              opacity: [0.15, 0.75, 0.15],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: m.duration,
              delay: m.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Top pine corner branches & hanging fairy lights */}
      <PineCornerBranches className="fixed inset-0 z-10" />
      <ChristmasLights fixed={true} bulbCount={16} interactive={true} />

      {/* Center gift & copy */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-xl mx-auto mt-6">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-script text-3xl sm:text-4xl text-[#FFD700] mb-5 drop-shadow-[0_0_16px_rgba(255,215,0,0.45)]"
        >
          {SITE_CONFIG.projectName}
        </motion.p>

        {/* Interactive Animated Gift Box */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Open Christmas gift box to reveal 2026 memories"
          whileHover={opening ? {} : { scale: 1.05, y: -4 }}
          whileTap={opening ? {} : { scale: 0.97 }}
          className="relative mb-9 focus:outline-none group cursor-pointer"
        >
          {/* Warm ambient radial glow behind gift */}
          <motion.div
            animate={
              opening
                ? { scale: [1, 2.8], opacity: [0.65, 1, 0] }
                : { scale: [0.95, 1.12, 0.95], opacity: [0.45, 0.75, 0.45] }
            }
            transition={
              opening
                ? { duration: 1.1, ease: 'easeOut' }
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute -inset-8 rounded-full bg-radial from-[#FFD700]/45 via-[#FFD700]/12 to-transparent blur-2xl pointer-events-none"
          />

          {/* Golden light beam rising out when box opens */}
          <AnimatePresence>
            {opening && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0.1 }}
                animate={{ opacity: [0, 1, 0.85], scaleY: 1.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                style={{ originY: 1 }}
                className="absolute -top-28 left-1/2 -translate-x-1/2 w-44 h-48 bg-gradient-to-t from-[#FFD700]/80 via-[#FFF5B8]/40 to-transparent blur-xl pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Gift Box SVG Assembly */}
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-end justify-center">
            {/* Gift Lid + Bow */}
            <motion.div
              animate={
                opening
                  ? { y: -88, x: 26, rotate: 24, opacity: 0 }
                  : { y: [0, -3, 0], rotate: [0, -1.2, 1.2, 0] }
              }
              transition={
                opening
                  ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute top-3 sm:top-4 z-20 w-40 sm:w-48 flex flex-col items-center"
            >
              {/* Satin Ribbon Bow */}
              <svg viewBox="0 0 140 52" className="w-28 sm:w-32 -mb-2.5 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]">
                <defs>
                  <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF5B8" />
                    <stop offset="45%" stopColor="#FFD700" />
                    <stop offset="100%" stopColor="#B8860B" />
                  </linearGradient>
                </defs>
                {/* Left bow loop */}
                <path
                  d="M68 40 C 32 42, 8 28, 18 12 C 26 0, 56 12, 68 34 Z"
                  fill="url(#ribbonGold)"
                  stroke="#9C6F0A"
                  strokeWidth="1.2"
                />
                {/* Right bow loop */}
                <path
                  d="M72 40 C 108 42, 132 28, 122 12 C 114 0, 84 12, 72 34 Z"
                  fill="url(#ribbonGold)"
                  stroke="#9C6F0A"
                  strokeWidth="1.2"
                />
                {/* Center knot */}
                <rect
                  x="60"
                  y="24"
                  width="20"
                  height="18"
                  rx="6"
                  fill="url(#ribbonGold)"
                  stroke="#9C6F0A"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Lid Box */}
              <div className="relative w-36 sm:w-44 h-9 sm:h-10 rounded-lg bg-gradient-to-b from-[#D92644] via-[#C41E3A] to-[#98132B] border border-[#FF8599]/35 shadow-[0_8px_20px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 sm:w-7 bg-gradient-to-r from-[#C8961E] via-[#FFE680] to-[#B8860B] shadow-inner" />
                <div className="absolute inset-x-0 top-0 h-1 bg-white/25" />
              </div>
            </motion.div>

            {/* Gift Base Body */}
            <motion.div
              animate={opening ? { scale: [1, 1.07, 0.98] } : {}}
              transition={{ duration: 0.45 }}
              className="relative z-10 w-32 sm:w-40 h-24 sm:h-28 rounded-b-xl rounded-t-sm bg-gradient-to-br from-[#C41E3A] via-[#A81630] to-[#740D20] border border-[#FFD700]/25 shadow-[0_24px_45px_rgba(0,0,0,0.65)] overflow-hidden"
            >
              {/* Subtle festive diagonal pattern */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,215,0,0.35) 10px, rgba(255,215,0,0.35) 12px)',
                }}
              />
              {/* Vertical golden ribbon */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 sm:w-7 bg-gradient-to-r from-[#C8961E] via-[#FFE680] to-[#B8860B]" />
              {/* Horizontal golden ribbon */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-gradient-to-b from-[#FFE680] via-[#FFD700] to-[#B8860B] opacity-95" />
              {/* Top lip shadow */}
              <div className="absolute inset-x-0 top-0 h-2.5 bg-black/30" />
            </motion.div>

            {/* Soft ground shadow */}
            <div className="absolute -bottom-3 w-36 sm:w-44 h-5 rounded-full bg-black/55 blur-md" />
          </div>
        </motion.button>

        {/* Required Opening Text */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        >
          Another year, a thousand memories.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48 }}
          className="mt-4 text-base sm:text-lg text-[#BDE7FF]/90 font-light max-w-md leading-relaxed"
        >
          Let&apos;s look back at the moments that made {SITE_CONFIG.memoryYear} special.
        </motion.p>

        {/* Primary Glowing Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-medium text-[#080E21] bg-gradient-to-r from-[#F5C542] via-[#FFD700] to-[#FFE680] shadow-[0_0_30px_rgba(255,215,0,0.45),0_10px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_44px_rgba(255,215,0,0.72),0_12px_30px_rgba(0,0,0,0.5)] transition-shadow cursor-pointer disabled:opacity-75"
          >
            <Sparkles className="w-4 h-4 text-[#8A5A00]" />
            <span className="tracking-wide text-sm sm:text-base font-semibold">
              {opening ? 'Unwrapping 2026...' : 'Open Our Memories'}
            </span>
          </motion.button>

          {/* Opt-in audio toggle so audio never plays without user consent */}
          <button
            type="button"
            onClick={() => setMusicEnabled((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs text-[#BDE7FF]/80 hover:text-[#F8FAFC] bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
          >
            {musicEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#FFD700]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>
              {musicEnabled
                ? 'Cozy background music enabled on open'
                : 'Start quietly (music off)'}
            </span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
