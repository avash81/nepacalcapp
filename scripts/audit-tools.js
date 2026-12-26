const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const appJs = fs.readFileSync(path.join(root, 'www', 'app.js'), 'utf8');
const toolsBlockMatch = appJs.match(/const TOOLS = \[([\s\S]*?)\n  \];/);
if (!toolsBlockMatch) {
  console.error('Could not locate TOOLS array');
  process.exit(1);
}

const toolLines = toolsBlockMatch[1].match(/\{\s*id:\s*'[^']+'[^\n]+\}/g) || [];
const missingDescNe = [];
const headingCounts = {};
const badFiles = [];
const noInputPages = [];

for (const line of toolLines) {
  const id = (line.match(/id:\s*'([^']+)'/) || [])[1];
  const p = (line.match(/path:\s*'([^']+)'/) || [])[1];
  if (!id || !p) continue;
  if (!line.includes('descNe:')) missingDescNe.push(id);
  const f = path.join(root, 'www', p.replace(/^\/+|\/+$/g, ''), 'index.html');
  if (!fs.existsSync(f)) {
    badFiles.push(`${id}:MISSING`);
    continue;
  }
  const html = fs.readFileSync(f, 'utf8');
  if (html.length < 5000) badFiles.push(`${id}:SMALL(${html.length})`);
  if (!/<input|<select|<table/i.test(html)) noInputPages.push(id);

  const matches = [...html.matchAll(/<h[23][^>]*>([^<]{3,70})/g)].map((m) =>
    m[1].replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim().toLowerCase()
  );
  const seen = new Set();
  for (const h of matches) {
    if (seen.has(h)) continue;
    seen.add(h);
    headingCounts[h] = (headingCounts[h] || 0) + 1;
  }
}

console.log(`Total TOOLS: ${toolLines.length}`);
console.log(`Missing descNe: ${missingDescNe.length}`);
console.log(`Missing/small HTML files: ${badFiles.length}`, badFiles);
console.log(`Pages with no input/select/table: ${noInputPages.length}`, noInputPages);
console.log('\nTop repeated H2/H3 headings across all 54 pages:');
Object.entries(headingCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 35)
  .forEach(([k, v]) => console.log(`  [${v}x] ${k}`));
