import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw, FastForward, PartyPopper } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories.js';
import { triggerFireworks } from '../components/FireworksCanvas.jsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

const LETTER_TEXT = `Dear 2026,

Thank you for the laughter, the lessons, the unexpected adventures, and the people who made every moment worthwhile.

Some days were difficult, some were unforgettable, and others were beautifully ordinary.

As we welcome 2027, may we carry the memories, cherish the people, and look forward to creating even more beautiful moments together.

Here's to another year of happiness, growth, love, and adventures.

Happy New Year!`;

const FULL_PARAGRAPHS = LETTER_TEXT.split('\n\n');

function renderParagraphs(paragraphs, showCursor = false) {
  return paragraphs.map((para, idx) => {
    const isSalutation = idx === 0;
    const isClosing = para.trim() === 'Happy New Year!';
    const isLastVisible = idx === paragraphs.length - 1;

    return (
      <p
        key={idx}
        className={
          isSalutation
            ? 'font-script text-4xl sm:text-5xl text-[#9E162E] mb-6'
            : isClosing
              ? 'font-script text-4xl sm:text-5xl text-[#165B33] mt-7'
              : 'font-serif text-base sm:text-lg leading-8 text-[#273449] mb-5'
        }
      >
        {para}
        {isLastVisible && showCursor && (
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-5 bg-[#C41E3A] ml-0.5 align-middle animate-pulse"
          />
        )}
      </p>
    );
  });
}

export default function NewYearLetterSection() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(reducedMotion);
  const [charCount, setCharCount] = useState(reducedMotion ? LETTER_TEXT.length : 0);
  const [celebrating, setCelebrating] = useState(false);

  const isComplete = charCount >= LETTER_TEXT.length;

  // Start handwriting / typewriter reveal when scrolled into view
  useEffect(() => {
    if (reducedMotion) {
      setHasStarted(true);
      setCharCount(LETTER_TEXT.length);
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasStarted || isComplete) return undefined;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCharCount((prev) => {
        const next = prev + 2;
        if (next >= LETTER_TEXT.length) {
          window.clearInterval(timer);
          return LETTER_TEXT.length;
        }
        return next;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [hasStarted, isComplete]);

  const handleRevealFull = () => {
    setHasStarted(true);
    setCharCount(LETTER_TEXT.length);
  };

  const handleReplay = () => {
    setHasStarted(true);
    setCharCount(0);
  };

  const handleCelebrate = () => {
    triggerFireworks('grand');
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 3800);
  };

  const revealedText = LETTER_TEXT.slice(0, charCount);
  const paragraphs = revealedText.split('\n\n');

  return (
    <section
      id="letter"
      ref={containerRef}
      className="relative py-24 sm:py-32 px-5 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Intro Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-script text-3xl sm:text-4xl text-[#FFD700] mb-2">
            A Note Before Midnight
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F8FAFC]">
            With Gratitude for {SITE_CONFIG.memoryYear}
          </h2>
        </motion.div>

        {/* Warm Parchment Letter Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="letter-parchment relative rounded-2xl p-7 sm:p-12 md:p-14 text-[#1E293B]"
        >
          {/* Decorative inner stationery frame */}
          <div
            aria-hidden="true"
            className="absolute inset-3 sm:inset-4 rounded-xl border border-[#C99A2E]/35 pointer-events-none"
          />

          {/* Top-right Wax Seal */}
          <div
            aria-hidden="true"
            className="absolute -top-5 right-6 sm:right-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#DF2946] via-[#C41E3A] to-[#7A0E22] border-2 border-[#FFD700]/75 shadow-[0_8px_22px_rgba(122,14,34,0.55)] flex items-center justify-center rotate-6"
          >
            <span className="font-serif text-xs sm:text-sm font-bold text-[#FFE8A3] tracking-wider">
              {SITE_CONFIG.nextYear}
            </span>
          </div>

          {/* Stable-height grid: invisible full text reserves exact height so zero layout shift occurs */}
          <div className="relative z-10 grid">
            <div
              aria-hidden="true"
              className="[grid-area:1/1] invisible select-none pointer-events-none"
            >
              {renderParagraphs(FULL_PARAGRAPHS, false)}
            </div>
            <div className="[grid-area:1/1]">
              {renderParagraphs(paragraphs, hasStarted && !isComplete)}
            </div>
          </div>

          {/* Letter playback utility controls */}
          <div className="relative z-10 mt-6 pt-4 border-t border-[#C99A2E]/25 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
            <span className="font-serif italic">
              December 31, {SITE_CONFIG.memoryYear}
            </span>

            <div className="flex items-center gap-4">
              {!isComplete && (
                <button
                  type="button"
                  onClick={handleRevealFull}
                  className="inline-flex items-center gap-1.5 text-[#9E162E] hover:text-[#C41E3A] font-medium cursor-pointer"
                >
                  <FastForward className="w-3.5 h-3.5" />
                  <span>Reveal full letter</span>
                </button>
              )}
              {isComplete && (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#080E21] font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay writing</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Celebrate Together CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-12 text-center flex flex-col items-center"
        >
          <motion.button
            type="button"
            onClick={handleCelebrate}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-semibold text-base sm:text-lg text-[#080E21] bg-gradient-to-r from-[#F0BE38] via-[#FFD700] to-[#FFE787] shadow-[0_0_36px_rgba(255,215,0,0.48),0_12px_28px_rgba(0,0,0,0.45)] hover:shadow-[0_0_52px_rgba(255,215,0,0.78)] transition-shadow cursor-pointer"
          >
            <PartyPopper className="w-5 h-5 text-[#7A4F00]" />
            <span>Celebrate Together</span>
            <Sparkles className="w-4 h-4 text-[#7A4F00]" />
          </motion.button>

          {celebrating && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 font-script text-3xl text-[#FFD700] drop-shadow-[0_0_14px_rgba(255,215,0,0.5)]"
            >
              Cheers to {SITE_CONFIG.nextYear} — Happy New Year!
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
