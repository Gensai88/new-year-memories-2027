# A Year to Remember — 2026 ✨🎄🎆

An interactive, nostalgic **Christmas & New Year 2027 digital scrapbook** built with React, Vite, Tailwind CSS, Framer Motion, Lucide Icons, and custom HTML5 Canvas snowfall and fireworks animations.

Designed to feel like unwrapping a warm holiday gift filled with an entire year's worth of memories—ready to share with family, friends, and loved ones on New Year's Eve.

---

## ✨ Highlights & Features

- **Animated Gift Box Opening**: Full-screen winter night sky with twinkling stars, hanging Christmas lights, evergreen pine corners, and an interactive wrapped gift that pops open with a burst of golden particles and confetti.
- **Cinematic HTML5 Canvas Snowfall**: Multi-layered depth-of-field snow (small background particles, rotating crystalline mid-layer flakes, blurred bokeh foreground flakes, occasional golden glitter flakes), gentle mouse wind interaction, organic bottom snow accumulation, adaptive mobile counts, tab-visibility pausing, and `prefers-reduced-motion` support.
- **Hero Section & Live 2027 Countdown**: Metallic golden `2027` typography, floating parallax Polaroids, hanging ornaments, subtle background fireworks, and a live frosted-glass countdown to **January 1, 2027 at 12:00 AM Philippine Time (UTC+8)**—automatically switching to a celebratory *"Happy New Year 2027!"* fireworks experience at midnight (or whenever opened after Jan 1, 2027).
- **12-Month Polaroid Scrapbook Gallery**: Masonry layout across all twelve months (`January` through `December`) with randomized tilts, translucent masking tape, festive stickers, snow caps, hover straightening & golden glow, category filters (`All Memories`, `Family`, `Friends`, `Adventures`, `Celebrations`, `Random Moments`), `localStorage` Favorites, Random Memory Generator, and Quick Month Jump pills.
- **Full-Screen Lightbox & Slideshow**: Uncropped aspect-ratio-preserving viewer with keyboard shortcuts (`←`, `→`, `Space`, `Esc`), mobile swipe gestures, auto-advancing slideshow progress bar, favorite toggle, and one-click photo download.
- **2026 Memory Timeline**: Glowing golden vertical spine with animated star, heart, snowflake, and ornament markers highlighting milestones throughout the year.
- **Special Christmas Section**: Decorated animated Christmas tree with lights, baubles, candy canes, wrapped presents, intensified snowfall while viewing, December keepsake Polaroids, and an interactive secret Christmas gift box that reveals hidden photos and notes.
- **Handwritten New Year Letter & Grand Fireworks**: Warm cream parchment letter with wax seal, subtle typewriter reveal, and a **"Celebrate Together"** button launching full-screen fireworks and golden confetti.
- **Floating Festive Control Dock**: Music play/pause, volume slider, snowfall toggle, fireworks button, random memory picker, slideshow launcher, fullscreen toggle, and back-to-top button—plus clickable top Christmas lights and a subtle desktop cursor sparkle trail.

---

## 📁 Project Structure

```text
├── public/
│   ├── images/
│   │   ├── january/        # Drop January photos here
│   │   ├── february/       # Drop February photos here
│   │   ├── march/
│   │   ├── april/
│   │   ├── may/
│   │   ├── june/
│   │   ├── july/
│   │   ├── august/
│   │   ├── september/
│   │   ├── october/
│   │   ├── november/
│   │   └── december/       # Drop December & Christmas photos here
│   └── music/
│       └── background.mp3  # Optional: drop your own background soundtrack here
├── scripts/
│   └── generate-photo-manifest.mjs  # Auto-discovers all monthly photos & music
├── src/
│   ├── components/         # SnowCanvas, FireworksCanvas, OpeningGift, PolaroidCard, Lightbox, etc.
│   ├── data/
│   │   ├── memories.js     # Centralized captions, dates, categories, timeline, and site config
│   │   └── photoManifest.generated.js  # Auto-generated before dev & build
│   ├── hooks/              # useAudio, useCountdown, useFavorites, usePrefersReducedMotion
│   ├── sections/           # Hero, Countdown, PhotoGallery, Timeline, Christmas, NewYearLetter
│   ├── styles/             # Tailwind CSS v4 theme, Polaroid paper & parchment styles
│   └── utils/              # Helpers & image download
├── vercel.json             # Ready-to-deploy Vercel configuration
└── vite.config.js          # Includes live watcher for newly added photos
```

---

## 🚀 Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (auto-indexes public/images/ first)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## 📸 How to Add Your Own Photographs

You **never** need to edit React components to add or replace photos!

1. Open `public/images/` and pick any month folder (`january` through `december`).
2. Drop your photos (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.gif`) directly into that folder—or replace the sample `photo1.jpg`, `photo2.jpg` files.
3. Run `npm run dev` or `npm run build` (if the dev server is already running, it watches `public/images/` and automatically updates `src/data/photoManifest.generated.js`).
4. Every newly added image automatically appears in that month's Polaroid masonry gallery!

> **Tip:** Images keep their natural landscape, portrait, or square aspect ratio—no awkward cropping in either the gallery or the full-screen lightbox.

---

## ✍️ How to Change Captions, Dates, Categories & Highlights

Open [`src/data/memories.js`](src/data/memories.js) and edit **`CUSTOM_MEMORIES`**:

```js
{
  id: 1,
  image: '/images/january/photo1.jpg',
  month: 'January',
  category: 'Family', // 'Family' | 'Friends' | 'Adventures' | 'Celebrations' | 'Random Moments'
  date: 'January 1, 2026',
  caption: 'Starting the year with my favorite people under warm winter lights.',
  featured: true,           // Optional: show as a floating Polaroid in the Hero section
  christmasHighlight: false // Optional: feature in the Special Christmas section
}
```

- **Month titles & descriptions**: Edit `MONTHS_META` in `src/data/memories.js`.
- **Timeline milestones**: Edit `TIMELINE_MILESTONES` in `src/data/memories.js`.
- **Secret Christmas Gift Box surprises**: Edit `CHRISTMAS_SURPRISES` in `src/data/memories.js`.
- **New Year Letter text**: Edit `LETTER_TEXT` in `src/sections/NewYearLetterSection.jsx`.

---

## 🎵 How to Add Background Music

1. Place your audio file at:
   ```text
   public/music/background.mp3
   ```
2. Restart `npm run dev` or run `npm run build` so the auto-discovery script detects it.
3. Audio **never autoplays** before user interaction—music begins smoothly when visitors click **"Open Our Memories"** (with music enabled) or toggle the speaker button in the floating control dock.

> **Built-in Fallback:** If no `background.mp3` file is present yet, the website plays a gentle, built-in **Winter Music Box** melody synthesized with the Web Audio API so the music and volume controls always work right away.

---

## 🗓️ How to Customize the Year & Countdown Target

Open [`src/data/memories.js`](src/data/memories.js) and update `SITE_CONFIG`:

```js
export const SITE_CONFIG = {
  projectName: 'A Year to Remember — 2026',
  memoryYear: 2026,
  nextYear: 2027,
  // Format: YYYY-MM-DDTHH:mm:ss+08:00 (Philippine Time, UTC+8)
  countdownTargetISO: '2027-01-01T00:00:00+08:00',
  timezoneLabel: 'Philippine Time (UTC+8)',
  musicPath: '/music/background.mp3',
  hasLocalMusic: HAS_LOCAL_MUSIC,
};
```

Also update the `<title>` in `index.html` and the greeting years in `src/sections/NewYearLetterSection.jsx` if adapting the site for a future year.

---

## ☁️ Deploying to Vercel

This project is pre-configured for zero-effort deployment on **Vercel** (`vercel.json` included):

### Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build` (automatically runs `prebuild` to index your photos first!)
   - **Output Directory**: `dist`
4. Click **Deploy** and share your live URL with family and friends!

### Option 2: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel
# For production:
vercel --prod
```

---

Made with warmth, starlight, and nostalgia for **A Year to Remember — 2026**. 🥂✨
