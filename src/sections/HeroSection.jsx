import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles, Compass } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories.js';
import { triggerFireworks } from '../components/FireworksCanvas.jsx';
import PineCornerBranches from '../components/PineCornerBranches.jsx';

const FLOATING_POSITIONS = [
  {
    className: 'hidden lg:block left-[4%] top-[18%] w-40 xl:w-48',
    rotate: -9,
    speed: -55,
    floatDur: '6.4s',
  },
  {
    className: 'hidden lg:block right-[4.5%] top-[16%] w-44 xl:w-52',
    rotate: 8,
    speed: -75,
    floatDur: '7.1s',
  },
  {
    className: 'hidden xl:block left-[7%] bottom-[13%] w-40 xl:w-44',
    rotate: 6,
    speed: -40,
    floatDur: '5.8s',
  },
  {
    className: 'hidden xl:block right-[7%] bottom-[12%] w-40 xl:w-44',
    rotate: -7,
    speed: -60,
    floatDur: '6.9s',
  },
];

function HangingOrnament({ left, height, color, accent, swayDur }) {
  return (
    <div
      aria-hidden="true"
      className="hidden md:flex flex-col items-center absolute top-0 pointer-events-none select-none animate-ornament-sway"
      style={{ left, '--sway-dur': swayDur }}
    >
      <div className="w-[1.5px] bg-gradient-to-b from-[#FFD700]/75 to-[#FFD700]/30" style={{ height }} />
      <div className="w-3 h-2 rounded-t-sm bg-gradient-to-b from-[#FFE680] to-[#B8860B]" />
      <div
        className="w-9 h-9 rounded-full shadow-[0_8px_18px_rgba(0,0,0,0.45)] relative overflow-hidden"
        style={{
          background: `radial-gradient(circle at 32% 28%, ${accent} 0%, ${color} 60%, #0A0E1C 100%)`,
        }}
      >
        <span className="absolute top-1.5 left-2 w-2.5 h-2.5 rounded-full bg-white/45 blur-[1px]" />
      </div>
    </div>
  );
}

export default function HeroSection({ memories, onSelectMemory }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yearY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const polaroidShift = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const featuredPhotos = memories
    .filter((m) => m.featured)
    .slice(0, 4);

  const fallbackPhotos =
    featuredPhotos.length >= 4 ? featuredPhotos : memories.slice(0, 4);

  const scrollToGallery = () => {
    const el = document.getElementById('memories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-5"
    >
      {/* Subtle pine corners & hanging ornaments */}
      <PineCornerBranches className="absolute inset-0 z-10 opacity-75" />
      <HangingOrnament left="15%" height="78px" color="#C41E3A" accent="#FF8A9E" swayDur="5.4s" />
      <HangingOrnament left="84%" height="96px" color="#D4AF37" accent="#FFF6BF" swayDur="6.2s" />
      <HangingOrnament left="23%" height="52px" color="#165B33" accent="#57BA7F" swayDur="4.8s" />
      <HangingOrnament left="76%" height="62px" color="#C41E3A" accent="#FF8A9E" swayDur="5.9s" />

      {/* Warm starry radial glow behind 2027 */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] max-w-[92vw] rounded-full bg-radial from-[#FFD700]/14 via-[#1C3570]/22 to-transparent blur-3xl pointer-events-none"
      />

      {/* Floating Polaroids on Desktop */}
      <motion.div
        style={{ y: polaroidShift }}
        className="absolute inset-0 pointer-events-none z-10"
      >
        {fallbackPhotos.map((photo, idx) => {
          const pos = FLOATING_POSITIONS[idx];
          if (!pos) return null;
          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => onSelectMemory(photo)}
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 + idx * 0.14 }}
              whileHover={{ scale: 1.07, rotate: 0, zIndex: 30 }}
              style={{
                '--float-rot': `${pos.rotate}deg`,
                '--float-dur': pos.floatDur,
              }}
              className={`${pos.className} absolute pointer-events-auto cursor-pointer polaroid-paper p-2 pb-7 rounded-[3px] text-left animate-gentle-float transition-shadow focus:outline-none focus:ring-2 focus:ring-[#FFD700]`}
            >
              {/* Washi tape */}
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#FFE082]/60 rotate-[-2deg] shadow-sm"
              />
              <div className="overflow-hidden bg-[#101D42]/15 aspect-[4/3]">
                <img
                  src={photo.image}
                  alt={photo.caption}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 font-script text-base text-[#1E293B] truncate px-0.5 leading-tight">
                {photo.month} {SITE_CONFIG.memoryYear}
              </p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Main Centered Hero Typography */}
      <motion.div
        style={{ y: contentY, opacity: heroOpacity }}
        className="relative z-20 max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/6 border border-[#FFD700]/30 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#F5E29C] mb-5 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>{SITE_CONFIG.projectName}</span>
        </motion.div>

        {/* Animated Golden 2027 Monument Typography */}
        <motion.div
          style={{ y: yearY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative select-none"
        >
          <span
            aria-hidden="true"
            className="block font-serif font-bold text-[5.25rem] sm:text-[7.5rem] md:text-[9.5rem] leading-[0.88] tracking-[0.06em] gold-shimmer-text drop-shadow-[0_10px_35px_rgba(255,215,0,0.3)]"
          >
            {SITE_CONFIG.nextYear}
          </span>
          {/* Subtle star glints around 2027 */}
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-3 sm:right-2 text-[#FFD700] text-xl sm:text-2xl animate-twinkle"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-2 -left-2 sm:left-4 text-[#BDE7FF] text-sm sm:text-lg animate-twinkle"
            style={{ '--twinkle-delay': '1.2s' }}
          >
            ✦
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="mt-3 font-script text-5xl sm:text-6xl md:text-7xl text-[#F8FAFC] drop-shadow-[0_4px_24px_rgba(255,215,0,0.22)]"
        >
          Cheers to {SITE_CONFIG.nextYear}!
        </motion.h1>

        {/* Secondary Heading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-4 font-serif text-lg sm:text-2xl text-[#FFE8A3] tracking-wide"
        >
          365 Days. Countless Memories. One Beautiful Year.
        </motion.p>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mt-4 max-w-xl text-sm sm:text-base text-[#BDE7FF]/85 font-light leading-relaxed"
        >
          Before we welcome another chapter, let&apos;s remember the moments that made
          this one unforgettable.
        </motion.p>

        {/* Hero CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.54 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            onClick={scrollToGallery}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-[#080E21] bg-gradient-to-r from-[#F0BE38] via-[#FFD700] to-[#FFE787] shadow-[0_0_28px_rgba(255,215,0,0.4)] hover:shadow-[0_0_40px_rgba(255,215,0,0.65)] transition-shadow cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#784F00]" />
            <span>Explore Our Memories</span>
          </motion.button>

          <button
            type="button"
            onClick={() => triggerFireworks('burst')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-medium text-[#F8FAFC] bg-white/6 hover:bg-white/12 border border-[#BDE7FF]/25 hover:border-[#FFD700]/50 backdrop-blur-sm transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span>Light Fireworks</span>
          </button>
        </motion.div>

        {/* Mobile/Tablet Mini Polaroid Preview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.68 }}
          className="mt-10 flex lg:hidden items-center justify-center gap-3 flex-wrap"
        >
          {fallbackPhotos.slice(0, 3).map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectMemory(photo)}
              style={{ transform: `rotate(${i === 0 ? -5 : i === 1 ? 2 : 6}deg)` }}
              className="polaroid-paper w-24 sm:w-28 p-1.5 pb-4 rounded-[2px] cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={photo.image}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-1 font-script text-xs text-slate-700 truncate">
                {photo.month}
              </p>
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Glowing Scroll-Down Indicator */}
      <motion.button
        type="button"
        onClick={() => {
          document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05 }}
        aria-label="Scroll to New Year Countdown"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[#BDE7FF]/75 hover:text-[#FFD700] transition-colors cursor-pointer group"
      >
        <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-8 h-8 rounded-full border border-[#FFD700]/35 flex items-center justify-center bg-[#080E21]/40 shadow-[0_0_15px_rgba(255,215,0,0.2)] group-hover:border-[#FFD700]"
        >
          <ChevronDown className="w-4 h-4 text-[#FFD700]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
