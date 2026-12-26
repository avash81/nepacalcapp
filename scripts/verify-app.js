const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const wwwDir = path.join(root, 'www');
const appJsPath = path.join(wwwDir, 'app.js');
const indexHtmlPath = path.join(wwwDir, 'index.html');
const offlineHtmlPath = path.join(wwwDir, 'offline.html');
const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

let errors = 0;

function pass(msg) {
  console.log(`[PASS] ${msg}`);
}

function fail(msg) {
  console.error(`[FAIL] ${msg}`);
  errors += 1;
}

// 1. JS syntax check
try {
  execSync(`node --check "${appJsPath}"`, { stdio: 'pipe' });
  pass('www/app.js syntax is valid');
} catch (err) {
  fail(`www/app.js syntax error: ${err.stderr?.toString() || err.message}`);
}

// 2. Check all tool.path entries exist in www/.../index.html
const appJs = fs.readFileSync(appJsPath, 'utf8');
const pathMatches = [...appJs.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
if (!pathMatches.length) {
  fail('No tool paths found in www/app.js');
} else {
  const missing = [];
  for (const p of pathMatches) {
    const clean = p.replace(/^\/+|\/+$/g, '');
    const target = path.join(wwwDir, clean, 'index.html');
    if (!fs.existsSync(target)) {
      missing.push(p);
    }
  }
  if (missing.length) {
    fail(`Missing bundled HTML pages (${missing.length}): ${missing.join(', ')}`);
  } else {
    pass(`All ${pathMatches.length}/${pathMatches.length} bundled tool paths exist in www/`);
  }
}

// 3. Check zero AdMob / AdSense / disabled publisher ID in shell and Android config
const forbiddenPatterns = [/adsbygoogle/i, /admob/i, /pub-9123093080720168/i, /pagead2\.googlesyndication/i];
const scanTargets = [
  indexHtmlPath,
  offlineHtmlPath,
  appJsPath,
  path.join(wwwDir, 'styles.css'),
  manifestPath,
  path.join(root, 'android', 'app', 'build.gradle'),
];
for (const file of scanTargets) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const rx of forbiddenPatterns) {
    if (rx.test(content)) {
      fail(`Forbidden ad reference (${rx}) found in ${path.relative(root, file)}`);
    }
  }
}
pass('Zero AdSense/AdMob/disabled publisher ID references in app shell & Android config');

// 4. Check zero em-dashes or en-dashes in app shell files
const dashTargets = [indexHtmlPath, offlineHtmlPath, appJsPath];
let dashFound = false;
for (const file of dashTargets) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('\u2014') || content.includes('\u2013')) {
    fail(`Em-dash or en-dash found in ${path.relative(root, file)}`);
    dashFound = true;
  }
}
if (!dashFound) {
  pass('Zero em-dashes or en-dashes in www/index.html, www/offline.html, www/app.js');
}

// 5. Check AndroidManifest permissions
const manifest = fs.readFileSync(manifestPath, 'utf8');
if (manifest.includes('android.permission.INTERNET') && manifest.includes('android.permission.ACCESS_NETWORK_STATE')) {
  pass('AndroidManifest.xml includes INTERNET and ACCESS_NETWORK_STATE');
} else {
  fail('AndroidManifest.xml missing required INTERNET or ACCESS_NETWORK_STATE permission');
}

// 6. Check PWA files exist for desktop/browser install
const pwaManifest = path.join(wwwDir, 'manifest.webmanifest');
const pwaSw = path.join(wwwDir, 'sw.js');
if (fs.existsSync(pwaManifest) && fs.existsSync(pwaSw)) {
  pass('PWA manifest.webmanifest and sw.js exist');
} else {
  fail('Missing www/manifest.webmanifest or www/sw.js');
}

// 7. Check styles.css brace balance so no broken media query ships to Android WebView
const stylesCss = fs.readFileSync(path.join(wwwDir, 'styles.css'), 'utf8');
let cssDepth = 0;
let cssNeg = false;
for (const ch of stylesCss) {
  if (ch === '{') cssDepth += 1;
  if (ch === '}') cssDepth -= 1;
  if (cssDepth < 0) cssNeg = true;
}
if (!cssNeg && cssDepth === 0) {
  pass('www/styles.css brace balance is valid (depth 0)');
} else {
  fail(`www/styles.css brace mismatch (final depth ${cssDepth}, negative=${cssNeg})`);
}

if (errors > 0) {
  console.error(`\nVerification failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nAll NepaCalc app checks passed.');
