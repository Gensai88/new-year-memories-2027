import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, PartyPopper, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories.js';
import { useCountdown } from '../hooks/useCountdown.js';
import { triggerFireworks } from '../components/FireworksCanvas.jsx';

function CountdownUnit({ value, label }) {
  const padded = String(value).padStart(2, '0');

  return (
    <div className="winter-glass relative rounded-2xl px-4 py-5 sm:px-6 sm:py-7 flex flex-col items-center justify-center min-w-[78px] sm:min-w-[126px] overflow-hidden group">
      {/* Delicate gold corner brackets */}
      <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#FFD700]/45 rounded-tl-[2px]" />
      <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#FFD700]/45 rounded-tr-[2px]" />
      <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#FFD700]/45 rounded-bl-[2px]" />
      <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#FFD700]/45 rounded-br-[2px]" />

      <div className="relative h-12 sm:h-16 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: -22, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 22, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#F8FAFC] tabular-nums drop-shadow-[0_0_18px_rgba(255,215,0,0.28)]"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#FFD700]/90 font-medium">
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const [previewCelebration, setPreviewCelebration] = useState(false);

  const launchMidnightCelebration = useCallback(() => {
    triggerFireworks('grand');
  }, []);

  const { days, hours, minutes, seconds, isNewYear } = useCountdown(
    SITE_CONFIG.countdownTargetISO,
    launchMidnightCelebration
  );

  // If site is opened after Jan 1, 2027, show celebration automatically & fire a welcome burst once
  useEffect(() => {
    if (isNewYear) {
      const timer = window.setTimeout(() => {
        triggerFireworks('grand');
      }, 600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isNewYear]);

  const showCelebration = isNewYear || previewCelebration;

  const handleReplay = () => {
    triggerFireworks('grand');
  };

  return (
    <section
      id="countdown"
      className="relative py-20 sm:py-28 px-5 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#BDE7FF]/80 mb-3">
            <Clock className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Counting Down to Midnight • {SITE_CONFIG.timezoneLabel}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F8FAFC]">
            {showCelebration
              ? `Welcome to ${SITE_CONFIG.nextYear}!`
              : `Until We Ring in ${SITE_CONFIG.nextYear}`}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#BDE7FF]/80 max-w-lg mx-auto font-light">
            {showCelebration
              ? 'A brand new year has begun — may it shine brighter than every firework in the sky.'
              : `January 1, ${SITE_CONFIG.nextYear} at 12:00 AM Philippine Time`}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {showCelebration ? (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.55 }}
              className="mt-10 winter-glass rounded-3xl px-6 py-10 sm:py-12 border border-[#FFD700]/45 shadow-[0_0_50px_rgba(255,215,0,0.2)]"
            >
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD700]/15 border border-[#FFD700]/50 mb-4"
              >
                <PartyPopper className="w-7 h-7 text-[#FFD700]" />
              </motion.div>

              <h3 className="font-script text-5xl sm:text-7xl gold-shimmer-text py-2">
                Happy New Year {SITE_CONFIG.nextYear}!
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#F8FAFC]/85 max-w-md mx-auto">
                Cheers to fresh chapters, cherished people, and all the beautiful memories still ahead.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-[#080E21] bg-gradient-to-r from-[#F0BE38] via-[#FFD700] to-[#FFE787] shadow-[0_0_24px_rgba(255,215,0,0.45)] hover:scale-[1.03] transition-transform cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Replay Celebration</span>
                </button>

                {!isNewYear && (
                  <button
                    type="button"
                    onClick={() => setPreviewCelebration(false)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm text-[#BDE7FF] bg-white/6 hover:bg-white/12 border border-white/15 transition-colors cursor-pointer"
                  >
                    <span>Return to Live Countdown</span>
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="timer"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55 }}
              className="mt-10"
            >
              <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-2xl mx-auto">
                <CountdownUnit value={days} label="Days" />
                <CountdownUnit value={hours} label="Hours" />
                <CountdownUnit value={minutes} label="Minutes" />
                <CountdownUnit value={seconds} label="Seconds" />
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewCelebration(true);
                    launchMidnightCelebration();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm text-[#FFE699] bg-white/5 hover:bg-[#FFD700]/15 border border-[#FFD700]/30 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>Preview Midnight Celebration</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
