import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Snowflake,
  Sparkles,
  Maximize2,
  Minimize2,
  Play,
  ArrowUp,
  Shuffle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { triggerFireworks } from './FireworksCanvas.jsx';

export default function FloatingControls({
  isPlaying,
  volume,
  audioSourceLabel,
  onToggleMusic,
  onVolumeChange,
  snowEnabled,
  onToggleSnow,
  onStartSlideshow,
  onRandomMemory,
}) {
  const [expanded, setExpanded] = useState(true);
  const [showVolume, setShowVolume] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  // Start collapsed on very small screens so mobile viewport stays uncluttered
  useEffect(() => {
    if (window.innerWidth < 640) {
      setExpanded(false);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const btnBase =
    'w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFD700]/70';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Volume Popover */}
      <AnimatePresence>
        {showVolume && expanded && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            className="winter-glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl"
          >
            <Volume2 className="w-4 h-4 text-[#FFD700] shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-[#BDE7FF]/75">
                {audioSourceLabel} • {Math.round(volume * 100)}%
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Music volume"
                className="w-28 accent-[#FFD700] cursor-pointer mt-1"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Dock */}
      <div className="winter-glass rounded-full p-1.5 flex items-center gap-1 shadow-[0_14px_38px_rgba(3,7,20,0.75)]">
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1 overflow-hidden pr-0.5"
            >
              {/* Music On/Off */}
              <button
                type="button"
                onClick={onToggleMusic}
                title={isPlaying ? `Pause ${audioSourceLabel}` : `Play ${audioSourceLabel}`}
                aria-label={isPlaying ? 'Turn music off' : 'Turn music on'}
                className={`${btnBase} ${
                  isPlaying
                    ? 'bg-[#FFD700] text-[#080E21] shadow-[0_0_16px_rgba(255,215,0,0.5)]'
                    : 'bg-white/6 text-[#E2E8F0] hover:bg-white/14'
                }`}
              >
                {isPlaying ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {/* Volume Adjust Toggle */}
              <button
                type="button"
                onClick={() => setShowVolume((prev) => !prev)}
                title="Adjust volume"
                aria-label="Adjust music volume"
                className={`${btnBase} ${
                  showVolume
                    ? 'bg-[#FFD700]/25 text-[#FFD700]'
                    : 'bg-white/6 text-[#BDE7FF] hover:bg-white/14'
                }`}
              >
                <span className="text-[11px] font-semibold tabular-nums">
                  {Math.round(volume * 100)}
                </span>
              </button>

              {/* Snowfall On/Off */}
              <button
                type="button"
                onClick={onToggleSnow}
                title={snowEnabled ? 'Turn snowfall off' : 'Turn snowfall on'}
                aria-label={snowEnabled ? 'Turn snowfall off' : 'Turn snowfall on'}
                className={`${btnBase} ${
                  snowEnabled
                    ? 'bg-[#BDE7FF]/22 text-[#BDE7FF] border border-[#BDE7FF]/40'
                    : 'bg-white/6 text-slate-400 hover:bg-white/14'
                }`}
              >
                <Snowflake className="w-4 h-4" />
              </button>

              {/* Fireworks Trigger */}
              <button
                type="button"
                onClick={() => triggerFireworks('burst')}
                title="Launch fireworks"
                aria-label="Launch fireworks"
                className={`${btnBase} bg-white/6 text-[#FFD700] hover:bg-[#FFD700]/20`}
              >
                <Sparkles className="w-4 h-4" />
              </button>

              {/* Random Memory */}
              <button
                type="button"
                onClick={onRandomMemory}
                title="Open a random memory"
                aria-label="Open a random memory"
                className={`${btnBase} bg-white/6 text-[#FFE699] hover:bg-white/14`}
              >
                <Shuffle className="w-4 h-4" />
              </button>

              {/* Slideshow Mode */}
              <button
                type="button"
                onClick={onStartSlideshow}
                title="Start slideshow mode"
                aria-label="Start slideshow mode"
                className={`${btnBase} bg-white/6 text-[#F8FAFC] hover:bg-white/14`}
              >
                <Play className="w-4 h-4" />
              </button>

              {/* Fullscreen Mode */}
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className={`${btnBase} hidden sm:flex bg-white/6 text-[#F8FAFC] hover:bg-white/14`}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>

              {/* Back to Top */}
              {showTop && (
                <button
                  type="button"
                  onClick={scrollToTop}
                  title="Back to top"
                  aria-label="Back to top"
                  className={`${btnBase} bg-[#C41E3A]/85 hover:bg-[#C41E3A] text-white`}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expand / Collapse Dock Button */}
        <button
          type="button"
          onClick={() => {
            setExpanded((prev) => !prev);
            if (expanded) setShowVolume(false);
          }}
          title={expanded ? 'Collapse controls' : 'Open festive controls'}
          aria-label={expanded ? 'Collapse controls' : 'Open festive controls'}
          className={`${btnBase} bg-white/10 hover:bg-white/20 text-[#FFD700]`}
        >
          {expanded ? (
            <X className="w-4 h-4" />
          ) : (
            <SlidersHorizontal className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
