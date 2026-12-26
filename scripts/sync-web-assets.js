const fs = require('fs');
const path = require('path');

/**
 * Copies the built static website from ../calcpro-final-build/out directly into ./www/
 * so root-relative Next.js assets (/_next/static/..., /logo.webp, /data/...) resolve natively.
 * Preserves the mobile app shell files (index.html, styles.css, app.js, offline.html)
 * and NEVER modifies anything inside ../calcpro-final-build/.
 */
const ROOT = path.resolve(__dirname, '..');
const SOURCE_OUT = path.resolve(ROOT, '..', 'calcpro-final-build', 'out');
const DEST_WWW = path.join(ROOT, 'www');
const OLD_DEST_SITE = path.join(DEST_WWW, 'site');

const SKIP_DIRS = new Set(['admin', 'api']);
const SHELL_FILES = new Set([
  'index.html',
  'styles.css',
  'app.js',
  'offline.html',
  'manifest.webmanifest',
  'sw.js',
]);

function copyDirRecursive(src, dest, isRoot = false) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  let count = 0;

  for (const entry of entries) {
    if (isRoot && SKIP_DIRS.has(entry.name)) {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath, false);
    } else if (entry.isFile()) {
      // Never overwrite the app shell files at root
      if (isRoot && SHELL_FILES.has(entry.name)) {
        continue;
      }
      // Skip large source maps or server-only metadata files
      if (
        entry.name.endsWith('.map') ||
        entry.name === '.htaccess' ||
        entry.name === '.deployed-sha'
      ) {
        continue;
      }
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

if (!fs.existsSync(SOURCE_OUT)) {
  console.error(`Source build not found: ${SOURCE_OUT}`);
  console.error('Run a static build in calcpro-final-build first, then retry npm run sync:web.');
  process.exit(1);
}

// Clean up legacy www/site/ folder if present
if (fs.existsSync(OLD_DEST_SITE)) {
  fs.rmSync(OLD_DEST_SITE, { recursive: true, force: true });
}

console.log(`Syncing static assets from:\n  ${SOURCE_OUT}\nto:\n  ${DEST_WWW}`);
const copied = copyDirRecursive(SOURCE_OUT, DEST_WWW, true);
console.log(`Done! Synced ${copied} files into www/ (app shell preserved, website source untouched).`);
