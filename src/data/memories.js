import { DISCOVERED_PHOTOS, HAS_LOCAL_MUSIC } from './photoManifest.generated.js';
import { withBaseUrl } from '../utils/helpers.js';

/**
 * ============================================================================
 * CENTRALIZED SITE & MEMORY CONFIGURATION
 * ============================================================================
 * Customize the year, countdown target, month descriptions, captions,
 * categories, timeline highlights, and Christmas gift surprises all right here!
 *
 * HOW TO ADD YOUR OWN PHOTOS:
 * 1. Drop images (.jpg, .png, .webp) into public/images/<month>/
 *    (e.g. public/images/january/my-photo.jpg)
 * 2. They are discovered automatically on dev/build!
 * 3. Optionally add a custom caption, date, and category in CUSTOM_MEMORIES below.
 */

export const SITE_CONFIG = {
  projectName: 'A Year to Remember — 2026',
  memoryYear: 2026,
  nextYear: 2027,
  // January 1, 2027 at 12:00 AM Philippine Time (UTC+8)
  countdownTargetISO: '2027-01-01T00:00:00+08:00',
  timezoneLabel: 'Philippine Time (UTC+8)',
  musicPath: withBaseUrl('music/background.mp3'),
  hasLocalMusic: HAS_LOCAL_MUSIC,
};

export const CATEGORIES = [
  'All Memories',
  'Family',
  'Friends',
  'Adventures',
  'Celebrations',
  'Random Moments',
];

export const MONTHS_META = [
  {
    key: 'january',
    name: 'January',
    title: 'January — New Beginnings',
    description:
      'Fresh calendars, quiet winter mornings, warm mugs, and the hopeful sparkle of brand new chapters.',
    accent: '#BDE7FF',
  },
  {
    key: 'february',
    name: 'February',
    title: 'February — Love and Laughter',
    description:
      'Candlelit dinners, sweet surprises, inside jokes, and the warmth of the people who feel like home.',
    accent: '#F4A3B4',
  },
  {
    key: 'march',
    name: 'March',
    title: 'March — Little Adventures',
    description:
      'Spontaneous road trips, scenic detours, and discovering beauty in places just beyond the familiar.',
    accent: '#9EE2C0',
  },
  {
    key: 'april',
    name: 'April',
    title: 'April — Sunshine and Smiles',
    description:
      'Golden afternoons, blooming skies, easy laughter, and memories soaked in warmth.',
    accent: '#FFE082',
  },
  {
    key: 'may',
    name: 'May',
    title: 'May — Moments Worth Keeping',
    description:
      'Slow weekends, sunlit tables, and small everyday moments that quietly turned into favorites.',
    accent: '#F7C97E',
  },
  {
    key: 'june',
    name: 'June',
    title: 'June — Halfway Through the Year',
    description:
      'Pausing beneath starry summer skies to appreciate how far we had already come together.',
    accent: '#A9D6FF',
  },
  {
    key: 'july',
    name: 'July',
    title: 'July — Unexpected Memories',
    description:
      'Rainy afternoon rescues, unplanned detours, and the kind of magic you never see coming.',
    accent: '#C4B5FD',
  },
  {
    key: 'august',
    name: 'August',
    title: 'August — Days to Remember',
    description:
      'Late-night conversations, sunset horizons, and friendships that made time stand still.',
    accent: '#FDBA74',
  },
  {
    key: 'september',
    name: 'September',
    title: 'September — Simple Joys',
    description:
      'Cozy playlists, favorite coffee corners, and finding gratitude in beautifully ordinary days.',
    accent: '#FCD34D',
  },
  {
    key: 'october',
    name: 'October',
    title: 'October — Beautiful Changes',
    description:
      'Crisp autumn light, new milestones, and embracing every season of growth with an open heart.',
    accent: '#FB923C',
  },
  {
    key: 'november',
    name: 'November',
    title: "November — Things We're Thankful For",
    description:
      'Long tables filled with laughter, warm embraces, and hearts full of quiet gratitude.',
    accent: '#EAB308',
  },
  {
    key: 'december',
    name: 'December',
    title: 'December — The Magic of Christmas',
    description:
      'Twinkling lights, pine-scented evenings, wrapped surprises, and celebrating the close of an unforgettable year.',
    accent: '#FFD700',
  },
];

/**
 * Custom photo metadata.
 * Match any photo by its `image` path (e.g., "/images/january/photo1.jpg").
 * Any photo placed in public/images/<month>/ without an entry here will still
 * appear automatically with a friendly default caption and date!
 */
export const CUSTOM_MEMORIES = [
  // January
  {
    id: 1,
    image: '/images/january/photo1.jpg',
    month: 'January',
    category: 'Family',
    date: 'January 1, 2026',
    caption: 'Starting the year with my favorite people under warm winter lights.',
    featured: true,
  },
  {
    id: 2,
    image: '/images/january/photo2.jpg',
    month: 'January',
    category: 'Random Moments',
    date: 'January 14, 2026',
    caption: 'Steaming cocoa, frosty windows, and quiet hopes for the months ahead.',
  },

  // February
  {
    id: 3,
    image: '/images/february/photo1.jpg',
    month: 'February',
    category: 'Celebrations',
    date: 'February 14, 2026',
    caption: 'Candlelight, heartfelt toasts, and laughter that lasted past midnight.',
    featured: true,
  },
  {
    id: 4,
    image: '/images/february/photo2.jpg',
    month: 'February',
    category: 'Friends',
    date: 'February 22, 2026',
    caption: 'Sweet pastries and three hours of nonstop catching up.',
  },

  // March
  {
    id: 5,
    image: '/images/march/photo1.jpg',
    month: 'March',
    category: 'Adventures',
    date: 'March 9, 2026',
    caption: 'Winding mountain roads and a view that made every mile worth it.',
    featured: true,
  },
  {
    id: 6,
    image: '/images/march/photo2.jpg',
    month: 'March',
    category: 'Friends',
    date: 'March 26, 2026',
    caption: 'Chasing golden hour along the harbor with the best company.',
  },

  // April
  {
    id: 7,
    image: '/images/april/photo1.jpg',
    month: 'April',
    category: 'Adventures',
    date: 'April 11, 2026',
    caption: 'Picnic blankets under drifting blossoms and endless afternoon sunshine.',
  },
  {
    id: 8,
    image: '/images/april/photo2.jpg',
    month: 'April',
    category: 'Family',
    date: 'April 19, 2026',
    caption: 'Sunday garden brunch filled with bright smiles and fresh fruit.',
  },

  // May
  {
    id: 9,
    image: '/images/may/photo1.jpg',
    month: 'May',
    category: 'Friends',
    date: 'May 8, 2026',
    caption: 'Lantern-lit patio conversations we never wanted to end.',
  },
  {
    id: 10,
    image: '/images/may/photo2.jpg',
    month: 'May',
    category: 'Random Moments',
    date: 'May 24, 2026',
    caption: 'A pocket of calm by the water before the week began again.',
  },

  // June
  {
    id: 11,
    image: '/images/june/photo1.jpg',
    month: 'June',
    category: 'Adventures',
    date: 'June 15, 2026',
    caption: 'Salt air, warm sand, and watching the horizon glow amber.',
    featured: true,
  },
  {
    id: 12,
    image: '/images/june/photo2.jpg',
    month: 'June',
    category: 'Celebrations',
    date: 'June 28, 2026',
    caption: 'Mid-year toast to every dream already taking flight.',
  },

  // July
  {
    id: 13,
    image: '/images/july/photo1.jpg',
    month: 'July',
    category: 'Random Moments',
    date: 'July 6, 2026',
    caption: 'Ducking out of a summer downpour into the coziest corner café.',
  },
  {
    id: 14,
    image: '/images/july/photo2.jpg',
    month: 'July',
    category: 'Friends',
    date: 'July 19, 2026',
    caption: 'Sparklers in the backyard and laughter echoing through the warm night.',
  },

  // August
  {
    id: 15,
    image: '/images/august/photo1.jpg',
    month: 'August',
    category: 'Adventures',
    date: 'August 12, 2026',
    caption: 'Campfire embers, acoustic guitars, and a sky full of shooting stars.',
  },
  {
    id: 16,
    image: '/images/august/photo2.jpg',
    month: 'August',
    category: 'Family',
    date: 'August 27, 2026',
    caption: 'Homemade recipes and three generations gathered in one kitchen.',
  },

  // September
  {
    id: 17,
    image: '/images/september/photo1.jpg',
    month: 'September',
    category: 'Random Moments',
    date: 'September 10, 2026',
    caption: 'Quiet bookstore corners and golden afternoon rays across the floor.',
  },
  {
    id: 18,
    image: '/images/september/photo2.jpg',
    month: 'September',
    category: 'Friends',
    date: 'September 21, 2026',
    caption: 'Rooftop city lights and dreaming out loud together.',
  },

  // October
  {
    id: 19,
    image: '/images/october/photo1.jpg',
    month: 'October',
    category: 'Adventures',
    date: 'October 14, 2026',
    caption: 'Amber leaves crunching underfoot on a crisp autumn trail.',
    featured: true,
  },
  {
    id: 20,
    image: '/images/october/photo2.jpg',
    month: 'October',
    category: 'Celebrations',
    date: 'October 30, 2026',
    caption: 'Warm spiced cider, glowing lanterns, and unforgettable smiles.',
  },

  // November
  {
    id: 21,
    image: '/images/november/photo1.jpg',
    month: 'November',
    category: 'Family',
    date: 'November 22, 2026',
    caption: 'A table overflowing with warmth, stories, and endless gratitude.',
  },
  {
    id: 22,
    image: '/images/november/photo2.jpg',
    month: 'November',
    category: 'Random Moments',
    date: 'November 29, 2026',
    caption: 'Unpacking the first box of holiday ornaments as winter arrived.',
  },

  // December
  {
    id: 23,
    image: '/images/december/photo1.jpg',
    month: 'December',
    category: 'Celebrations',
    date: 'December 18, 2026',
    caption: 'Walking through glowing holiday markets hand in hand.',
    featured: true,
    christmasHighlight: true,
  },
  {
    id: 24,
    image: '/images/december/photo2.jpg',
    month: 'December',
    category: 'Family',
    date: 'December 24, 2026',
    caption: 'Christmas Eve by the tree — warm lights, wrapped gifts, and full hearts.',
    christmasHighlight: true,
  },
  {
    id: 25,
    image: '/images/december/photo3.jpg',
    month: 'December',
    category: 'Celebrations',
    date: 'December 25, 2026',
    caption: 'Morning cocoa, pine needles, and the purest magic of Christmas.',
    christmasHighlight: true,
  },
];

/**
 * Memory Timeline highlights across 2026.
 * Each item can link to a photo path from public/images/.
 */
export const TIMELINE_MILESTONES = [
  {
    id: 'tl-1',
    date: 'January 1, 2026',
    month: 'January',
    title: 'A Toast to Brand New Beginnings',
    message:
      'We welcomed 2026 with hopeful hearts, warm hugs, and a promise to savor the little things.',
    image: withBaseUrl('images/january/photo1.jpg'),
    ornament: 'star',
    accent: '#FFD700',
  },
  {
    id: 'tl-2',
    date: 'February 14, 2026',
    month: 'February',
    title: 'An Evening of Love & Laughter',
    message:
      'Soft candlelight, favorite songs, and a reminder that the best gift is who sits beside you.',
    image: withBaseUrl('images/february/photo1.jpg'),
    ornament: 'heart',
    accent: '#C41E3A',
  },
  {
    id: 'tl-3',
    date: 'March 9, 2026',
    month: 'March',
    title: 'Our First Big Road Trip of the Year',
    message:
      'Windows down, playlists up, and scenic stops that turned into stories we still tell.',
    image: withBaseUrl('images/march/photo1.jpg'),
    ornament: 'bauble-green',
    accent: '#165B33',
  },
  {
    id: 'tl-4',
    date: 'June 15, 2026',
    month: 'June',
    title: 'Halfway Milestone by the Coast',
    message:
      'Watching the golden sun melt into the waves, grateful for six beautiful months behind us.',
    image: withBaseUrl('images/june/photo1.jpg'),
    ornament: 'snowflake',
    accent: '#BDE7FF',
  },
  {
    id: 'tl-5',
    date: 'August 12, 2026',
    month: 'August',
    title: 'Stargazing Around the Campfire',
    message:
      'Sparks drifting into the night sky while we wished upon August shooting stars.',
    image: withBaseUrl('images/august/photo1.jpg'),
    ornament: 'star',
    accent: '#FFD700',
  },
  {
    id: 'tl-6',
    date: 'October 14, 2026',
    month: 'October',
    title: 'Season of Beautiful Changes',
    message:
      'New chapters, golden autumn trails, and quiet pride in how much we grew this year.',
    image: withBaseUrl('images/october/photo1.jpg'),
    ornament: 'bauble-gold',
    accent: '#F59E0B',
  },
  {
    id: 'tl-7',
    date: 'November 22, 2026',
    month: 'November',
    title: 'Gathered in Gratitude',
    message:
      'Sharing a warm feast and naming every blessing that made 2026 unforgettable.',
    image: withBaseUrl('images/november/photo1.jpg'),
    ornament: 'bauble-red',
    accent: '#C41E3A',
  },
  {
    id: 'tl-8',
    date: 'December 24, 2026',
    month: 'December',
    title: 'Christmas Eve Magic Together',
    message:
      'Twinkling branches, cozy laughter, and hearts ready to welcome 2027 hand in hand.',
    image: withBaseUrl('images/december/photo2.jpg'),
    ornament: 'star',
    accent: '#FFD700',
  },
];

/**
 * Hidden surprises revealed by the interactive Christmas Gift Box.
 */
export const CHRISTMAS_SURPRISES = [
  {
    id: 'gift-1',
    title: 'A Secret Christmas Keepsake',
    image: withBaseUrl('images/december/photo2.jpg'),
    date: 'December 24, 2026',
    message:
      'May the warmth of this Christmas night stay glowing inside your heart all through 2027. Thank you for being the brightest part of my 2026.',
    signature: 'With all my love, always',
  },
  {
    id: 'gift-2',
    title: 'A Wish Wrapped in Starlight',
    image: withBaseUrl('images/december/photo3.jpg'),
    date: 'December 25, 2026',
    message:
      'Here is to slow mornings, warm cocoa, gentle surprises, and another twelve months of unforgettable memories waiting just ahead.',
    signature: 'Merry Christmas & Happy New Year 2027',
  },
];

function prettifyFilename(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Builds the complete, merged list of memories from:
 * 1. Auto-discovered images in public/images/<month>/
 * 2. Custom metadata overrides in CUSTOM_MEMORIES
 */
function normalizeKey(imagePath) {
  return imagePath
    .toLowerCase()
    .replace(/^\/+/, '')
    .replace(/\.[^.]+$/, '');
}

export function buildMemories() {
  const customByImage = new Map(
    CUSTOM_MEMORIES.map((item) => [normalizeKey(item.image), item])
  );

  const merged = [];
  const seen = new Set();
  let nextId = 100;

  // First, add every auto-discovered image so dropping a file into public/images/<month>/ works automatically
  for (const photo of DISCOVERED_PHOTOS) {
    const key = normalizeKey(photo.image);
    seen.add(key);
    const custom = customByImage.get(key);

    if (custom) {
      merged.push({
        ...custom,
        monthKey: photo.monthKey,
        month: custom.month || photo.month,
        image: withBaseUrl(photo.image),
      });
    } else {
      const monthInfo = MONTHS_META.find((m) => m.key === photo.monthKey);
      const fallbackCategories = ['Family', 'Friends', 'Adventures', 'Celebrations', 'Random Moments'];
      const catIndex = nextId % fallbackCategories.length;
      merged.push({
        id: nextId++,
        image: withBaseUrl(photo.image),
        month: photo.month,
        monthKey: photo.monthKey,
        category: fallbackCategories[catIndex],
        date: `${photo.month} ${SITE_CONFIG.memoryYear}`,
        caption: `${prettifyFilename(photo.filename)} — ${monthInfo ? monthInfo.title.split('—')[1].trim() : photo.month}.`,
        featured: false,
        christmasHighlight: photo.monthKey === 'december',
      });
    }
  }

  // Also include any CUSTOM_MEMORIES entries whose image wasn't found yet (handled gracefully with fallback UI)
  for (const custom of CUSTOM_MEMORIES) {
    const key = normalizeKey(custom.image);
    if (!seen.has(key)) {
      const monthKey = custom.month.toLowerCase();
      merged.push({
        ...custom,
        image: withBaseUrl(custom.image),
        monthKey,
      });
    }
  }

  // Sort by month order then by id
  const monthOrder = new Map(MONTHS_META.map((m, idx) => [m.key, idx]));
  merged.sort((a, b) => {
    const ma = monthOrder.get(a.monthKey) ?? 99;
    const mb = monthOrder.get(b.monthKey) ?? 99;
    if (ma !== mb) return ma - mb;
    return (a.id ?? 0) - (b.id ?? 0);
  });

  return merged;
}

export const MEMORIES = buildMemories();
