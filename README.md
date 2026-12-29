# A Year to Remember — 2026 ✨🎄🎆

[![Live Website](https://img.shields.io/badge/Live%20Website-GitHub%20Pages-FFD700?style=for-the-badge&logo=githubpages&logoColor=080E21)](https://gensai88.github.io/new-year-memories-2027/)
[![Deploy Status](https://github.com/Gensai88/new-year-memories-2027/actions/workflows/deploy.yml/badge.svg)](https://github.com/Gensai88/new-year-memories-2027/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=080E21)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **An interactive New Year 2027 photo collection website celebrating memories from 2026 with Christmas snowfall, animated fireworks, Polaroid scrapbook galleries, a milestone timeline, and a handwritten New Year letter.**

---

## 🌐 Live Website

👉 **[Open "A Year to Remember — 2026" on GitHub Pages](https://gensai88.github.io/new-year-memories-2027/)**

---

## 🖼️ Website Preview

| Winter Scrapbook Moments | Holiday Magic | New Year Glow |
| :---: | :---: | :---: |
| ![January Winter Memory](public/images/january/photo1.jpg) | ![December Christmas Market](public/images/december/photo1.jpg) | ![June Coastal Sunset](public/images/june/photo1.jpg) |
| *Cozy Winter Beginnings* | *The Magic of Christmas* | *Golden 2026 Highlights* |

**Interactive Experience Highlights:**
- 🎁 **Opening Gift Reveal** — Unwrap a glowing Christmas gift box beneath hanging fairy lights and pine corners to enter the scrapbook.
- ❄️ **Continuous Depth-of-Field Snowfall** — Multi-layer HTML5 Canvas snow with mouse wind drift and bottom snow accumulation.
- 🎆 **Fireworks & Live 2027 Countdown** — Real-time countdown to January 1, 2027 (Philippine Time, UTC+8) with celebratory fireworks and golden confetti.
- 📸 **12-Month Polaroid Gallery & Lightbox** — Masonry scrapbook wall with masking tape, festive stickers, category & Favorites filters, keyboard/swipe Lightbox, and Slideshow mode.

---

## ✨ Features

- **Animated Gift Box Opening**: Full-screen night sky with twinkling stars, evergreen pine corners, interactive hanging Christmas lights, and an animated gift box that pops open with a burst of golden sparks and confetti.
- **Realistic HTML5 Canvas Snowfall**: Background snow particles, rotating mid-layer crystalline flakes, soft blurred foreground bokeh flakes, occasional glittering flakes, pointer wind deflection, organic snowdrift accumulation along the bottom edge, mobile performance adaptation, tab-visibility pausing, and `prefers-reduced-motion` support.
- **Cinematic Hero & Live 2027 Countdown**: Shimmering golden `2027` typography, floating parallax Polaroids, hanging ornaments, subtle ambient fireworks, and a frosted-glass countdown to **January 1, 2027 at 12:00 AM Philippine Time (UTC+8)** that transitions automatically into a *"Happy New Year 2027!"* fireworks celebration (with Replay & Preview controls).
- **12-Month Interactive Polaroid Gallery**: Organized from January through December with personalized chapter titles, randomized tilts, decorative masking tape, Christmas stickers, snow caps, hover straightening & golden glow, category filters (`All Memories`, `Family`, `Friends`, `Adventures`, `Celebrations`, `Random Moments`), `localStorage` Favorites, Random Memory Generator, and Quick Month Jump pills.
- **Full-Screen Lightbox & Slideshow**: Preserves original uncropped aspect ratios with Previous/Next controls, keyboard navigation (`←`, `→`, `Space`, `Esc`), mobile swipe gestures, auto-advancing slideshow progress bar, favorite bookmarking, and photo download.
- **2026 Memory Timeline**: Glowing golden vertical spine with animated star, heart, snowflake, and ornament markers showcasing major milestones from the year.
- **Special Christmas Section**: Decorated animated Christmas tree with twinkling lights, baubles, candy canes, wrapped presents, intensified snowfall while in view, December Polaroids, and an interactive secret Christmas gift box revealing hidden keepsake photos and messages.
- **Handwritten New Year Letter**: Warm cream parchment letter with a `2027` wax seal, layout-stable typewriter reveal, instant reveal / replay controls, and a **"Celebrate Together"** grand fireworks trigger.
- **Floating Festive Control Dock**: Music play/pause (supports `public/music/background.mp3` with a built-in Web Audio API Winter Music Box fallback), volume slider, snowfall toggle, fireworks button, random memory launcher, slideshow mode, fullscreen mode, back-to-top button, clickable top Christmas lights, and a subtle desktop cursor sparkle trail.

---

## 🛠️ Technologies Used

- **React 19** — Component architecture and hooks
- **Vite 6** — Fast dev server, production bundling, and live photo-folder watcher plugin
- **Tailwind CSS 4** (`@tailwindcss/vite`) — Styling, responsive layout, and custom theme tokens
- **Framer Motion 12** — Smooth entrance, scroll parallax, lightbox, and gift box animations
- **Lucide React** — Crisp UI iconography
- **HTML5 Canvas** — Custom snowfall, fireworks, confetti, and desktop cursor sparkle engines
- **Web Audio API** — Built-in gentle Winter Music Box soundtrack fallback when no local MP3 is supplied
- **GitHub Actions & GitHub Pages** — Automated CI/CD deployment pipeline

---

## 📁 Project Structure

```text
new-year-memories-2027/
├── .github/
│   └── workflows/
│       └── deploy.yml                # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── january/                  # Monthly photo folders (january -> december)
│   │   ├── february/
│   │   ├── ...
│   │   └── december/
│   └── music/
│       ├── README.txt
│       └── background.mp3            # Optional: place your custom soundtrack here
├── scripts/
│   └── generate-photo-manifest.mjs   # Scans public/images/<month>/ before dev & build
├── src/
│   ├── components/                   # SnowCanvas, FireworksCanvas, OpeningGift, PolaroidCard, Lightbox, etc.
│   ├── data/
│   │   ├── memories.js               # Site config, captions, dates, categories, timeline & surprises
│   │   └── photoManifest.generated.js
│   ├── hooks/                        # useAudio, useCountdown, useFavorites, usePrefersReducedMotion
│   ├── sections/                     # Hero, Countdown, PhotoGallery, Timeline, Christmas, NewYearLetter
│   ├── styles/
│   │   └── index.css                 # Palette, fonts, Polaroid paper & parchment textures
│   ├── utils/
│   │   └── helpers.js                # BASE_URL resolver, seeded Polaroid decorations, downloads
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js                    # Configured with base: '/new-year-memories-2027/'
```

---

## 💻 Installation & Local Development

### Prerequisites
- **Node.js 20+** (recommended Node 22) and **npm**

### Setup & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Gensai88/new-year-memories-2027.git
cd new-year-memories-2027

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open the local URL shown in the terminal (e.g., `http://localhost:5173/new-year-memories-2027/`).

### Production Build & Local Preview

```bash
# Build for production (auto-runs photo manifest generation first)
npm run build

# Preview the production bundle locally
npm run preview
```

---

## 📸 How to Add Photographs

You do **not** need to edit any React components to add or replace photos:

1. Open `public/images/` and choose the month folder (`january` through `december`).
2. Add your image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.gif`)—using lowercase filenames is recommended for cross-platform compatibility.
3. Run `npm run dev` or `npm run build` (the manifest script runs automatically and indexes every file; during `npm run dev`, adding/removing files in `public/images/` updates the manifest live).
4. Commit and push to `main` to publish the new memories live!

---

## ✍️ How to Customize Captions, Dates & Categories

Open [`src/data/memories.js`](src/data/memories.js) and edit **`CUSTOM_MEMORIES`**:

```js
{
  id: 1,
  image: '/images/january/photo1.jpg',
  month: 'January',
  category: 'Family', // 'Family' | 'Friends' | 'Adventures' | 'Celebrations' | 'Random Moments'
  date: 'January 1, 2026',
  caption: 'Starting the year with my favorite people under warm winter lights.',
  featured: true,           // Show as a floating Polaroid in the Hero section
  christmasHighlight: false // Feature in the Special Christmas section
}
```

- **Month titles & descriptions**: Edit `MONTHS_META` in `src/data/memories.js`.
- **Memory Timeline milestones**: Edit `TIMELINE_MILESTONES` in `src/data/memories.js`.
- **Secret Christmas Gift surprises**: Edit `CHRISTMAS_SURPRISES` in `src/data/memories.js`.
- **Handwritten New Year Letter**: Edit `LETTER_TEXT` in `src/sections/NewYearLetterSection.jsx`.

---

## 🎵 How to Change Background Music

1. Place your MP3 file at:
   ```text
   public/music/background.mp3
   ```
2. Run `npm run generate:manifest` (or `npm run dev` / `npm run build`) so the manifest detects the file.
3. Audio never autoplays before user interaction—music begins when the visitor clicks **"Open Our Memories"** (with audio enabled) or toggles the speaker button in the floating dock.
4. When no `background.mp3` file is present, the site plays a gentle built-in **Winter Music Box** chime melody synthesized with the Web Audio API.

---

## ⏳ How to Update the Countdown

Open [`src/data/memories.js`](src/data/memories.js) and modify `SITE_CONFIG`:

```js
export const SITE_CONFIG = {
  projectName: 'A Year to Remember — 2026',
  memoryYear: 2026,
  nextYear: 2027,
  // ISO 8601 date with timezone offset (+08:00 = Philippine Time)
  countdownTargetISO: '2027-01-01T00:00:00+08:00',
  timezoneLabel: 'Philippine Time (UTC+8)',
  musicPath: withBaseUrl('music/background.mp3'),
  hasLocalMusic: HAS_LOCAL_MUSIC,
};
```

---

## 🚀 Deployment (GitHub Pages)

This repository deploys automatically to **GitHub Pages** using [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Every push to the `main` branch automatically installs dependencies (`npm ci`), generates the photo manifest (`npm run generate:manifest`), builds the production Vite bundle (`npm run build`), and deploys `dist/` to GitHub Pages.
2. You can also trigger a manual redeployment anytime from the repository's **Actions → Deploy to GitHub Pages → Run workflow** button.
3. Asset URLs are automatically resolved via `import.meta.env.BASE_URL` with `base: '/new-year-memories-2027/'` in `vite.config.js`.

---

## 👤 Author

**Gensai88**
- GitHub: [@Gensai88](https://github.com/Gensai88)
- Repository: [Gensai88/new-year-memories-2027](https://github.com/Gensai88/new-year-memories-2027)
