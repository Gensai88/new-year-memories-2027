import fs from 'node:fs';
import path from 'node:path';

const MONTHS = [
  { key: 'january', label: 'January' },
  { key: 'february', label: 'February' },
  { key: 'march', label: 'March' },
  { key: 'april', label: 'April' },
  { key: 'may', label: 'May' },
  { key: 'june', label: 'June' },
  { key: 'july', label: 'July' },
  { key: 'august', label: 'August' },
  { key: 'september', label: 'September' },
  { key: 'october', label: 'October' },
  { key: 'november', label: 'November' },
  { key: 'december', label: 'December' },
];

const SUPPORTED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
]);

const rootDir = process.cwd();
const imagesRoot = path.join(rootDir, 'public', 'images');
const musicFile = path.join(rootDir, 'public', 'music', 'background.mp3');
const outputPath = path.join(rootDir, 'src', 'data', 'photoManifest.generated.js');

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function generateManifest() {
  const discovered = [];

  for (const month of MONTHS) {
    const monthDir = path.join(imagesRoot, month.key);
    if (!fs.existsSync(monthDir)) {
      fs.mkdirSync(monthDir, { recursive: true });
      continue;
    }

    const files = fs
      .readdirSync(monthDir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return SUPPORTED_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort(naturalSort);

    for (const filename of files) {
      discovered.push({
        monthKey: month.key,
        month: month.label,
        filename,
        image: `/images/${month.key}/${filename}`,
      });
    }
  }

  const hasLocalMusic = fs.existsSync(musicFile) && fs.statSync(musicFile).size > 0;

  const content = `// AUTO-GENERATED FILE — Do not edit manually.
// Run "npm run generate:manifest" or add photos inside public/images/<month>/ to update.

export const HAS_LOCAL_MUSIC = ${JSON.stringify(hasLocalMusic)};

export const DISCOVERED_PHOTOS = ${JSON.stringify(discovered, null, 2)};
`;

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, content, 'utf8');
  console.log(
    `[photo-manifest] Indexed ${discovered.length} photo(s) across 12 months. Local music: ${hasLocalMusic ? 'found' : 'using winter music-box fallback'}.`
  );
}

generateManifest();
