const fs = require('fs');
const path = require('path');

/**
 * Copies ONLY the bundled Nepal tools + shared assets (_next/, data/, logo.webp)
 * from ../calcpro-final-build/out directly into ./www/ for a fast, lightweight APK.
 * Preserves app shell files and NEVER modifies anything inside ../calcpro-final-build/.
 */
const ROOT = path.resolve(__dirname, '..');
const SOURCE_OUT = path.resolve(ROOT, '..', 'calcpro-final-build', 'out');
const DEST_WWW = path.join(ROOT, 'www');
const APP_JS = path.join(DEST_WWW, 'app.js');

const SHELL_FILES = new Set([
  'index.html',
  'styles.css',
  'app.js',
  'offline.html',
  'manifest.webmanifest',
  'sw.js',
]);

// Extra linked sub-pages inside Nepal tabs (not top-level tiles in app.js)
const EXTRA_ROUTES = [
  '/calculator/nepali-date/bulk/',
  '/nepali-calendar/2082/',
  '/nepali-calendar/2083/',
  '/nepali-calendar/2084/',
  '/privacy/',
  '/terms/',
  '/contact/',
];

function getToolRoutes() {
  const src = fs.readFileSync(APP_JS, 'utf8');
  const fromApp = [...src.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
  return [...new Set([...fromApp, ...EXTRA_ROUTES])];
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return 0;
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      if (entry.name.endsWith('.map') || entry.name === '.htaccess' || entry.name === '.deployed-sha') {
        continue;
      }
      fs.copyFileSync(srcPath, destPath);
      count += 1;
    }
  }
  return count;
}

if (!fs.existsSync(SOURCE_OUT)) {
  console.error(`Source build not found: ${SOURCE_OUT}`);
  process.exit(1);
}

// Clear previously synced non-shell files in www/
for (const entry of fs.readdirSync(DEST_WWW, { withFileTypes: true })) {
  if (entry.isFile() && SHELL_FILES.has(entry.name)) continue;
  fs.rmSync(path.join(DEST_WWW, entry.name), { recursive: true, force: true });
}

let copied = 0;

// 1. Copy shared runtime assets, live rate JSONs & ALL international market price pages
copied += copyDirRecursive(path.join(SOURCE_OUT, '_next'), path.join(DEST_WWW, '_next'));
copied += copyDirRecursive(path.join(SOURCE_OUT, 'data'), path.join(DEST_WWW, 'data'));
copied += copyDirRecursive(path.join(SOURCE_OUT, 'international'), path.join(DEST_WWW, 'international'));

// 2. Copy shared root branding images
for (const img of ['logo.webp', 'favicon.ico']) {
  const srcImg = path.join(SOURCE_OUT, img);
  if (fs.existsSync(srcImg)) {
    fs.copyFileSync(srcImg, path.join(DEST_WWW, img));
    copied += 1;
  }
}

// 3. Copy only the Nepal tool + national/international market rate pages
const routes = getToolRoutes();
for (const route of routes) {
  const clean = route.replace(/^\/+|\/+$/g, '');
  const srcDir = path.join(SOURCE_OUT, clean);
  const destDir = path.join(DEST_WWW, clean);
  copied += copyDirRecursive(srcDir, destDir);
}

console.log(`Synced lean Nepal-only bundle: ${copied} files across ${routes.length} routes (website source untouched).`);
