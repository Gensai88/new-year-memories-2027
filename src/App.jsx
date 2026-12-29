import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { MEMORIES, SITE_CONFIG } from './data/memories.js';
import { useAudio } from './hooks/useAudio.js';
import { useFavorites } from './hooks/useFavorites.js';
import SnowCanvas from './components/SnowCanvas.jsx';
import FireworksCanvas, { triggerFireworks } from './components/FireworksCanvas.jsx';
import ChristmasLights from './components/ChristmasLights.jsx';
import CursorSparkle from './components/CursorSparkle.jsx';
import OpeningGift from './components/OpeningGift.jsx';
import Navbar from './components/Navbar.jsx';
import PhotoLightbox from './components/PhotoLightbox.jsx';
import FloatingControls from './components/FloatingControls.jsx';
import HeroSection from './sections/HeroSection.jsx';
import CountdownSection from './sections/CountdownSection.jsx';
import PhotoGallerySection from './sections/PhotoGallerySection.jsx';
import TimelineSection from './sections/TimelineSection.jsx';
import ChristmasSection from './sections/ChristmasSection.jsx';
import NewYearLetterSection from './sections/NewYearLetterSection.jsx';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [christmasSnowBoost, setChristmasSnowBoost] = useState(false);

  // Lightbox state
  const [lightboxPhotos, setLightboxPhotos] = useState(MEMORIES);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxSlideshow, setLightboxSlideshow] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const audio = useAudio();
  const { isFavorite, favoritesCount, toggleFavorite } = useFavorites();

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const handleOpenLightbox = useCallback(
    (memory, collection = MEMORIES, startSlideshow = false) => {
      const list = collection.length > 0 ? collection : MEMORIES;
      const idx = list.findIndex((item) => item.id === memory.id);
      setLightboxPhotos(list);
      setLightboxIndex(idx >= 0 ? idx : 0);
      setLightboxSlideshow(startSlideshow);
    },
    []
  );

  const handleStartSlideshow = useCallback((collection = MEMORIES) => {
    const list = collection.length > 0 ? collection : MEMORIES;
    if (!list.length) return;
    setLightboxPhotos(list);
    setLightboxIndex(0);
    setLightboxSlideshow(true);
  }, []);

  const handleRandomMemory = useCallback(() => {
    if (!MEMORIES.length) return;
    const randomIdx = Math.floor(Math.random() * MEMORIES.length);
    const chosen = MEMORIES[randomIdx];
    setLightboxPhotos(MEMORIES);
    setLightboxIndex(randomIdx);
    setLightboxSlideshow(false);
    triggerFireworks('burst');
    showToast(`Random Memory: ${chosen.month} — ${chosen.date}`);
  }, [showToast]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxSlideshow(false);
  }, []);

  return (
    <div className="min-h-screen winter-sky-bg text-[#F8FAFC] relative selection:bg-[#FFD700]/30 selection:text-[#FFD700]">
      {/* Continuous HTML5 Canvas Snowfall & Fireworks & Desktop Cursor Sparkle */}
      <SnowCanvas enabled={snowEnabled} intensified={christmasSnowBoost} />
      <FireworksCanvas ambient={hasOpened} />
      <CursorSparkle />

      {/* Full-Screen Opening Gift Experience */}
      <AnimatePresence>
        {!hasOpened && (
          <OpeningGift
            onStartMusic={audio.startPlay}
            onOpenComplete={() => setHasOpened(true)}
          />
        )}
      </AnimatePresence>

      {/* Main Scrapbook Website */}
      {hasOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10"
        >
          {/* Hanging Interactive Christmas Lights across top */}
          <ChristmasLights fixed={true} bulbCount={20} interactive={true} />

          {/* Subtle Floating Section Nav */}
          <Navbar />

          {/* Page Sections */}
          <main>
            <HeroSection
              memories={MEMORIES}
              onSelectMemory={(m) => handleOpenLightbox(m, MEMORIES, false)}
            />

            {/* Soft golden star divider */}
            <div aria-hidden="true" className="max-w-xs mx-auto flex items-center gap-4 opacity-50">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent" />
              <Sparkles className="w-4 h-4 text-[#FFD700]" />
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent" />
            </div>

            <CountdownSection />

            <PhotoGallerySection
              memories={MEMORIES}
              isFavorite={isFavorite}
              favoritesCount={favoritesCount}
              onToggleFavorite={toggleFavorite}
              onOpenLightbox={handleOpenLightbox}
              onRandomMemory={handleRandomMemory}
              onStartSlideshow={handleStartSlideshow}
            />

            <TimelineSection
              memories={MEMORIES}
              onSelectByImage={(m) => handleOpenLightbox(m, MEMORIES, false)}
            />

            <ChristmasSection
              memories={MEMORIES}
              onOpenLightbox={handleOpenLightbox}
              onVisibilityChange={setChristmasSnowBoost}
            />

            <NewYearLetterSection />
          </main>

          {/* Warm Festive Footer */}
          <footer className="relative z-10 border-t border-white/10 py-12 px-5 text-center pb-24">
            <p className="font-script text-3xl text-[#FFD700]">
              {SITE_CONFIG.projectName}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#BDE7FF]/70 max-w-md mx-auto leading-relaxed">
              Made with{' '}
              <Heart className="w-3.5 h-3.5 inline-block align-text-bottom text-[#C41E3A] fill-[#C41E3A] mx-0.5" />{' '}
              for family, friends, and every memory of {SITE_CONFIG.memoryYear}.
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Tip: Click any Christmas light bulb at the top to toggle it, or double-click a bulb to switch lighting patterns.
            </p>
          </footer>

          {/* Floating Interactive Control Menu */}
          <FloatingControls
            isPlaying={audio.isPlaying}
            volume={audio.volume}
            audioSourceLabel={audio.audioSourceLabel}
            onToggleMusic={audio.togglePlay}
            onVolumeChange={audio.setVolume}
            snowEnabled={snowEnabled}
            onToggleSnow={() => setSnowEnabled((prev) => !prev)}
            onStartSlideshow={() => handleStartSlideshow(MEMORIES)}
            onRandomMemory={handleRandomMemory}
          />
        </motion.div>
      )}

      {/* Full-Screen Photo Lightbox & Slideshow */}
      <PhotoLightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={handleCloseLightbox}
        autoSlideshow={lightboxSlideshow}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />

      {/* Subtle Sparkle Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 winter-glass px-5 py-2.5 rounded-full text-xs sm:text-sm text-[#FFE8A3] border border-[#FFD700]/40 shadow-2xl flex items-center gap-2 pointer-events-none"
          >
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
