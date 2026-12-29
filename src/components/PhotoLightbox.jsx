import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Heart,
  Download,
  Sparkles,
} from 'lucide-react';
import { downloadImage } from '../utils/helpers.js';

const SLIDESHOW_INTERVAL_MS = 4200;

export default function PhotoLightbox({
  photos,
  currentIndex,
  onChangeIndex,
  onClose,
  autoSlideshow = false,
  isFavorite,
  onToggleFavorite,
}) {
  const [isSlideshow, setIsSlideshow] = useState(autoSlideshow);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const isOpen = currentIndex !== null && photos.length > 0;
  const current = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    setIsSlideshow(autoSlideshow);
  }, [autoSlideshow, isOpen]);

  const goNext = useCallback(() => {
    if (!photos.length) return;
    setDirection(1);
    onChangeIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length, onChangeIndex]);

  const goPrev = useCallback(() => {
    if (!photos.length) return;
    setDirection(-1);
    onChangeIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length, onChangeIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsSlideshow((prev) => !prev);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  // Slideshow timer
  useEffect(() => {
    if (!isOpen || !isSlideshow || photos.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        goNext();
      }
    }, SLIDESHOW_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isOpen, isSlideshow, photos.length, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen memory lightbox"
          className="fixed inset-0 z-50 bg-[#040814]/94 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-3 max-w-6xl w-full mx-auto z-20"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#BDE7FF]/85">
              <span className="px-3 py-1 rounded-full bg-white/8 border border-white/15 font-medium tabular-nums">
                {currentIndex + 1} / {photos.length}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD700]/12 border border-[#FFD700]/30 text-[#FFE699]">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
                {current.month} • {current.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Slideshow Play/Pause */}
              <button
                type="button"
                onClick={() => setIsSlideshow((prev) => !prev)}
                aria-label={isSlideshow ? 'Pause slideshow' : 'Play slideshow'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isSlideshow
                    ? 'bg-[#FFD700] text-[#080E21]'
                    : 'bg-white/10 text-[#F8FAFC] hover:bg-white/18'
                }`}
              >
                {isSlideshow ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {isSlideshow ? 'Pause' : 'Slideshow'}
                </span>
              </button>

              {/* Favorite */}
              <button
                type="button"
                onClick={() => onToggleFavorite(current.id)}
                aria-label={
                  isFavorite(current.id)
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isFavorite(current.id)
                    ? 'bg-[#C41E3A] text-white'
                    : 'bg-white/10 text-white hover:bg-[#C41E3A]/80'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite(current.id) ? 'fill-current' : ''}`}
                />
              </button>

              {/* Download Photo */}
              <button
                type="button"
                onClick={() =>
                  downloadImage(
                    current.image,
                    `2026-${current.monthKey}-${current.id}.jpg`
                  )
                }
                aria-label="Download photograph"
                title="Download photograph"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/22 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage (preserves original uncropped aspect ratio) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-3 max-w-6xl w-full mx-auto min-h-0"
          >
            {/* Previous Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-0 sm:left-2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#080E21]/75 hover:bg-[#FFD700] text-white hover:text-[#080E21] border border-white/15 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -direction * 40, scale: 0.96 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="flex items-center justify-center max-h-full max-w-full px-10 sm:px-16"
              >
                <img
                  src={current.image}
                  alt={current.caption}
                  className="max-h-[68vh] sm:max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-[0_24px_70px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
                />
              </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-0 sm:right-2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#080E21]/75 hover:bg-[#FFD700] text-white hover:text-[#080E21] border border-white/15 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Caption & Slideshow Progress Footer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full mx-auto text-center z-20 pb-1"
          >
            <p className="font-script text-3xl sm:text-4xl text-[#FFF7D6] leading-snug">
              {current.caption}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#BDE7FF]/80 tracking-wide">
              {current.date} • {current.category}
            </p>

            {isSlideshow && (
              <div className="mt-3 h-1 w-48 mx-auto rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  key={`${current.id}-bar`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDESHOW_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ originX: 0 }}
                  className="h-full bg-gradient-to-r from-[#FFD700] to-[#FFF3B0]"
                />
              </div>
            )}

            <p className="mt-2 text-[11px] text-slate-400 hidden sm:block">
              Use ← / → arrow keys to browse • Space for slideshow • Esc to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
