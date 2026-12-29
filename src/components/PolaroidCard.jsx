import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ImageOff } from 'lucide-react';
import { getPolaroidDecoration } from '../utils/helpers.js';

function ScrapbookSticker({ type }) {
  if (type === 'holly') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7 drop-shadow-sm" aria-hidden="true">
        <path d="M18 18 C11 14, 7 8, 4 12 C8 16, 6 20, 4 22 C10 21, 14 20, 18 18 Z" fill="#165B33" />
        <path d="M18 18 C25 14, 29 8, 32 12 C28 16, 30 20, 32 22 C26 21, 22 20, 18 18 Z" fill="#1E7543" />
        <circle cx="18" cy="18" r="3.4" fill="#C41E3A" />
        <circle cx="14.6" cy="21" r="2.8" fill="#DF2946" />
        <circle cx="21.4" cy="21" r="2.8" fill="#9E162E" />
      </svg>
    );
  }
  if (type === 'snowflake') {
    return (
      <svg viewBox="0 0 32 32" className="w-6 h-6 text-[#7CC4FA] drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <line x1="16" y1="4" x2="16" y2="28" />
        <line x1="4" y1="16" x2="28" y2="16" />
        <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" />
        <line x1="24.5" y1="7.5" x2="7.5" y2="24.5" />
        <circle cx="16" cy="16" r="2.5" fill="#BDE7FF" />
      </svg>
    );
  }
  if (type === 'pine') {
    return (
      <svg viewBox="0 0 32 32" className="w-6 h-6 drop-shadow-sm" aria-hidden="true">
        <polygon points="16,3 25,15 21,15 27,25 5,25 11,15 7,15" fill="#165B33" />
        <rect x="14" y="25" width="4" height="4" fill="#7C4A27" />
        <circle cx="16" cy="4" r="2.2" fill="#FFD700" />
      </svg>
    );
  }
  if (type === 'ribbon') {
    return (
      <svg viewBox="0 0 32 32" className="w-6 h-6 drop-shadow-sm" aria-hidden="true">
        <path d="M16 14 C10 8, 4 10, 6 16 C8 20, 13 18, 16 15 Z" fill="#C41E3A" />
        <path d="M16 14 C22 8, 28 10, 26 16 C24 20, 19 18, 16 15 Z" fill="#DF2946" />
        <circle cx="16" cy="15" r="2.6" fill="#FFD700" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" className="w-5 h-5 drop-shadow-sm" aria-hidden="true">
      <path
        d="M14 2l3.1 7.6L25 10.6l-6 5.4 1.8 8-6.8-4.1L7.2 24 9 16l-6-5.4 7.9-1z"
        fill="#EAB308"
        stroke="#B45309"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export default function PolaroidCard({
  memory,
  isFavorite,
  onToggleFavorite,
  onOpen,
  index = 0,
}) {
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const decor = getPolaroidDecoration(memory.id, memory.monthKey);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, rotate: decor.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: decor.rotation }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25) }}
      whileHover={{
        rotate: 0,
        scale: 1.035,
        y: -6,
        zIndex: 25,
        transition: { duration: 0.28, ease: 'easeOut' },
      }}
      className="masonry-item relative group"
    >
      {/* Decorative Masking Tape */}
      {decor.tape.type === 'center' ? (
        <div
          aria-hidden="true"
          className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 z-20 pointer-events-none"
          style={{
            backgroundColor: decor.tape.color,
            transform: `rotate(${decor.tape.rotate}deg)`,
          }}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-2 -left-2 w-12 h-4 z-20 pointer-events-none -rotate-[28deg]"
            style={{ backgroundColor: decor.tape.color }}
          />
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-2 -right-2 w-12 h-4 z-20 pointer-events-none rotate-[28deg]"
            style={{ backgroundColor: decor.tape.color }}
          />
        </>
      )}

      {/* Polaroid Paper Card */}
      <div className="polaroid-paper relative rounded-[3px] p-3 sm:p-3.5 pb-5 sm:pb-6 transition-shadow duration-300">
        {/* Optional soft snow dusting along top edge */}
        {decor.showSnowCap && (
          <svg
            viewBox="0 0 220 14"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -top-1 left-2 right-2 w-[calc(100%-16px)] h-3 z-10 pointer-events-none opacity-85"
          >
            <path
              d="M0 8 Q 28 0, 58 6 T 118 5 T 174 7 T 220 4 L 220 0 L 0 0 Z"
              fill="#F8FAFC"
            />
          </svg>
        )}

        {/* Clickable Photograph Frame (preserves natural aspect ratio) */}
        <div className="relative overflow-hidden bg-[#101D42]/10 rounded-[2px]">
          <button
            type="button"
            onClick={() => onOpen(memory)}
            className="block w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            aria-label={`View photograph: ${memory.caption}`}
          >
            {imgError ? (
              <div className="aspect-[4/3] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#101D42] to-[#080E21] text-[#BDE7FF]/75 p-6 text-center">
                <ImageOff className="w-8 h-8 text-[#FFD700]/70 mb-2" />
                <p className="font-serif text-sm text-[#F8FAFC]">{memory.month} Memory</p>
                <p className="text-[11px] text-[#BDE7FF]/60 mt-1">
                  Add your photo to {memory.image}
                </p>
              </div>
            ) : (
              <div className="relative">
                {!loaded && (
                  <div className="aspect-[4/3] w-full bg-slate-200/70 animate-pulse" />
                )}
                <img
                  src={memory.image}
                  alt={memory.caption}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => {
                    setImgError(true);
                    setLoaded(true);
                  }}
                  className={`w-full h-auto block transition-all duration-500 group-hover:scale-[1.02] ${
                    loaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                />
              </div>
            )}
          </button>

          {/* Subtle golden hover vignette & category pill */}
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wider uppercase bg-[#080E21]/70 text-[#FFE8A3] backdrop-blur-sm border border-[#FFD700]/30 pointer-events-none">
            {memory.category}
          </span>

          {/* Favorite Heart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(memory.id);
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
              isFavorite
                ? 'bg-[#C41E3A] text-white shadow-[0_0_14px_rgba(196,30,58,0.65)] scale-105'
                : 'bg-[#080E21]/55 text-white/85 hover:bg-[#C41E3A]/85 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Handwritten Scrapbook Caption Area */}
        <div className="pt-3.5 px-1 relative">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-script text-[1.45rem] leading-snug text-[#1E293B]">
                {memory.caption}
              </p>
              <p className="mt-1.5 text-[11px] font-medium tracking-wide text-[#64748B] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C99A2E]" />
                <span>{memory.date}</span>
              </p>
            </div>
          </div>

          {/* Festive Corner Sticker */}
          <div className="absolute -bottom-2 -right-1 pointer-events-none opacity-90">
            <ScrapbookSticker type={decor.sticker} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
