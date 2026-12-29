import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/memories.js';

const NAV_ITEMS = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#memories', label: 'Memories' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#christmas', label: 'Christmas' },
  { href: '#letter', label: 'Letter' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-14 left-1/2 -translate-x-1/2 z-30 max-w-[calc(100vw-1rem)] transition-all duration-300 ${
        scrolled ? 'opacity-100 translate-y-0' : 'opacity-92'
      }`}
    >
      <nav
        aria-label="Primary sections"
        className={`flex items-center justify-center gap-0.5 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 max-w-full overflow-x-auto ${
          scrolled
            ? 'winter-glass shadow-[0_12px_32px_rgba(3,7,20,0.65)]'
            : 'bg-[#080E21]/50 backdrop-blur-md border border-white/10'
        }`}
      >
        <a
          href="#top"
          className="hidden sm:inline-flex items-center gap-1.5 pr-3 mr-1 border-r border-white/12 font-serif text-sm font-semibold text-[#FFD700] whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{SITE_CONFIG.memoryYear}</span>
        </a>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium text-[#E2E8F0]/90 hover:text-[#FFD700] hover:bg-white/8 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
