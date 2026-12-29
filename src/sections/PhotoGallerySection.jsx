import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Shuffle, Play, Sparkles, Calendar } from 'lucide-react';
import { CATEGORIES, MONTHS_META, SITE_CONFIG } from '../data/memories.js';
import PolaroidCard from '../components/PolaroidCard.jsx';

export default function PhotoGallerySection({
  memories,
  isFavorite,
  favoritesCount,
  onToggleFavorite,
  onOpenLightbox,
  onRandomMemory,
  onStartSlideshow,
}) {
  const [activeCategory, setActiveCategory] = useState('All Memories');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const filteredMemories = useMemo(() => {
    return memories.filter((item) => {
      if (favoritesOnly && !isFavorite(item.id)) return false;
      if (activeCategory !== 'All Memories' && item.category !== activeCategory) {
        return false;
      }
      return true;
    });
  }, [memories, activeCategory, favoritesOnly, isFavorite]);

  const groupedByMonth = useMemo(() => {
    return MONTHS_META.map((month) => ({
      ...month,
      photos: filteredMemories.filter((m) => m.monthKey === month.key),
    }));
  }, [filteredMemories]);

  const visibleMonths = useMemo(() => {
    // When showing "All Memories" without favorites filter, display all 12 months
    if (activeCategory === 'All Memories' && !favoritesOnly) {
      return groupedByMonth;
    }
    // When filtered, show months that contain matching memories
    return groupedByMonth.filter((m) => m.photos.length > 0);
  }, [groupedByMonth, activeCategory, favoritesOnly]);

  const jumpToMonth = (key) => {
    const el = document.getElementById(`month-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="memories" className="relative py-20 sm:py-28 px-5">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-script text-3xl sm:text-4xl text-[#FFD700] mb-2">
            Our {SITE_CONFIG.memoryYear} Scrapbook
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F8FAFC]">
            Twelve Months of Cherished Moments
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#BDE7FF]/80 font-light">
            Hover to straighten a Polaroid, click any photograph to open the full keepsake view, or press the heart to bookmark your favorites.
          </p>
        </motion.div>

        {/* Filter & Action Toolbar */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category && !favoritesOnly;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setFavoritesOnly(false);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FFD700] text-[#080E21] shadow-[0_0_20px_rgba(255,215,0,0.4)]'
                      : 'bg-white/6 text-[#E2E8F0] hover:bg-white/12 border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {/* Favorites Filter Toggle */}
            <button
              type="button"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                favoritesOnly
                  ? 'bg-[#C41E3A] text-white shadow-[0_0_18px_rgba(196,30,58,0.5)]'
                  : 'bg-white/6 text-[#FFE0E6] hover:bg-[#C41E3A]/25 border border-[#C41E3A]/35'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-current' : ''}`} />
              <span>Favorites</span>
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-black/25 text-[11px]">
                {favoritesCount}
              </span>
            </button>
          </div>

          {/* Quick Interactive Actions + Month Jump Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onRandomMemory}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm text-[#FFE699] bg-[#FFD700]/10 hover:bg-[#FFD700]/20 border border-[#FFD700]/30 transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#FFD700]" />
              <span>Random Memory</span>
            </button>

            <button
              type="button"
              onClick={() => onStartSlideshow(filteredMemories)}
              disabled={filteredMemories.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm text-[#BDE7FF] bg-[#BDE7FF]/10 hover:bg-[#BDE7FF]/20 border border-[#BDE7FF]/25 transition-colors cursor-pointer disabled:opacity-40"
            >
              <Play className="w-3.5 h-3.5 text-[#BDE7FF]" />
              <span>Play Slideshow ({filteredMemories.length})</span>
            </button>
          </div>

          {/* 12-Month Jump Ribbon */}
          {visibleMonths.length > 1 && (
            <div className="mt-2 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
              <Calendar className="w-3.5 h-3.5 text-[#FFD700]/70 shrink-0 mr-1 hidden sm:block" />
              {visibleMonths.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => jumpToMonth(m.key)}
                  className="shrink-0 px-3 py-1 rounded-full text-xs text-[#BDE7FF]/80 hover:text-[#FFD700] bg-white/4 hover:bg-white/10 border border-white/8 transition-colors cursor-pointer"
                >
                  {m.name.slice(0, 3)}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty Filter State */}
        {visibleMonths.length === 0 ? (
          <div className="mt-16 winter-glass rounded-3xl p-10 text-center max-w-md mx-auto">
            <Sparkles className="w-8 h-8 text-[#FFD700] mx-auto mb-3" />
            <h3 className="font-serif text-xl text-[#F8FAFC]">
              {favoritesOnly ? 'No Favorite Memories Yet' : 'No Matching Memories'}
            </h3>
            <p className="mt-2 text-sm text-[#BDE7FF]/75">
              {favoritesOnly
                ? 'Tap the heart icon on any Polaroid to build your personal keepsake collection.'
                : 'Try choosing another category filter to see more moments from 2026.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Memories');
                setFavoritesOnly(false);
              }}
              className="mt-5 px-5 py-2 rounded-full text-sm font-medium bg-[#FFD700] text-[#080E21] cursor-pointer"
            >
              Show All Memories
            </button>
          </div>
        ) : (
          /* Monthly Scrapbook Chapters */
          <div className="mt-14 space-y-24">
            {visibleMonths.map((month, monthIdx) => (
              <div
                key={month.key}
                id={`month-${month.key}`}
                className="scroll-mt-24"
              >
                {/* Chapter Header */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#FFD700]/20 pb-5"
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#FFD700]/80 mb-1.5">
                      <span>Chapter {String(monthIdx + 1).padStart(2, '0')}</span>
                      <span className="w-1 h-1 rounded-full bg-[#FFD700]" />
                      <span>{SITE_CONFIG.memoryYear}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F8FAFC]">
                      {month.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#BDE7FF]/75 max-w-2xl font-light">
                      {month.description}
                    </p>
                  </div>

                  <span className="self-start sm:self-end shrink-0 px-3 py-1 rounded-full text-xs text-[#F5E29C] bg-white/5 border border-[#FFD700]/25">
                    {month.photos.length}{' '}
                    {month.photos.length === 1 ? 'memory' : 'memories'}
                  </span>
                </motion.div>

                {/* Masonry Polaroid Wall */}
                {month.photos.length > 0 ? (
                  <div className="scrapbook-masonry pt-3">
                    {month.photos.map((photo, photoIdx) => (
                      <PolaroidCard
                        key={photo.id}
                        memory={photo}
                        index={photoIdx}
                        isFavorite={isFavorite(photo.id)}
                        onToggleFavorite={onToggleFavorite}
                        onOpen={(selected) =>
                          onOpenLightbox(selected, filteredMemories, false)
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <div className="winter-glass rounded-2xl p-8 text-center text-sm text-[#BDE7FF]/70">
                    Drop photos into <code className="text-[#FFD700]">public/images/{month.key}/</code> to fill {month.name}&apos;s chapter automatically.
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
