import { motion } from 'framer-motion';
import { Sparkles, Star, Heart, Snowflake } from 'lucide-react';
import { SITE_CONFIG, TIMELINE_MILESTONES } from '../data/memories.js';

function TimelineMarker({ ornament, accent }) {
  return (
    <div
      className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[#0C1633] border-2 border-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.5)] z-10"
      style={{ boxShadow: `0 0 22px ${accent}88` }}
    >
      {ornament === 'star' && (
        <Star className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" />
      )}
      {ornament === 'heart' && (
        <Heart className="w-5 h-5 text-[#FF6B81] fill-[#C41E3A]" />
      )}
      {ornament === 'snowflake' && (
        <Snowflake className="w-5 h-5 text-[#BDE7FF]" />
      )}
      {ornament.startsWith('bauble') && (
        <span
          className="w-5 h-5 rounded-full block shadow-inner relative"
          style={{
            background: `radial-gradient(circle at 32% 30%, #FFFFFF 0%, ${accent} 62%, #080E21 100%)`,
          }}
        />
      )}
    </div>
  );
}

export default function TimelineSection({ memories, onSelectByImage }) {
  const handleCardClick = (milestone) => {
    const match = memories.find(
      (m) => m.image.toLowerCase() === milestone.image.toLowerCase()
    );
    if (match) {
      onSelectByImage(match);
    } else {
      onSelectByImage({
        id: milestone.id,
        image: milestone.image,
        month: milestone.month,
        monthKey: milestone.month.toLowerCase(),
        category: 'Milestone',
        date: milestone.date,
        caption: milestone.message,
      });
    }
  };

  return (
    <section id="timeline" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24"
        >
          <p className="font-script text-3xl sm:text-4xl text-[#FFD700] mb-2">
            Footprints Across the Seasons
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F8FAFC]">
            Our {SITE_CONFIG.memoryYear} Memory Timeline
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#BDE7FF]/80 font-light">
            The milestones, quiet turning points, and golden evenings that carried us from January to December.
          </p>
        </motion.div>

        {/* Vertical Golden Timeline */}
        <div className="relative">
          {/* Glowing Golden Spine Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#FFD700] to-transparent shadow-[0_0_16px_rgba(255,215,0,0.65)]"
          />

          <div className="space-y-14 sm:space-y-20">
            {TIMELINE_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                >
                  {/* Ornament Node */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-3 md:top-1/2 md:-translate-y-1/2 z-20">
                    <TimelineMarker ornament={item.ornament} accent={item.accent} />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`pl-16 md:pl-0 ${
                      isLeft
                        ? 'md:pr-12 md:text-right'
                        : 'md:col-start-2 md:pl-12 md:text-left'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCardClick(item)}
                      className="w-full text-left group cursor-pointer focus:outline-none"
                    >
                      <div className="winter-glass rounded-2xl p-4 sm:p-5 border border-[#FFD700]/20 hover:border-[#FFD700]/55 transition-all duration-300 hover:-translate-y-1 shadow-[0_18px_40px_rgba(3,7,20,0.55)]">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                          {/* Mini Polaroid Thumbnail */}
                          <div
                            className={`polaroid-paper p-1.5 pb-4 rounded-[2px] w-full sm:w-36 shrink-0 transition-transform duration-300 group-hover:rotate-0 ${
                              isLeft ? '-rotate-2' : 'rotate-2'
                            }`}
                          >
                            <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                              <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          </div>

                          {/* Milestone Text */}
                          <div className="flex-1 text-left">
                            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#FFD700] font-medium">
                              <Sparkles className="w-3 h-3" />
                              {item.date}
                            </span>
                            <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#FFE8A3] transition-colors">
                              {item.title}
                            </h3>
                            <p className="mt-2 font-script text-2xl text-[#BDE7FF]/95 leading-snug">
                              “{item.message}”
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
