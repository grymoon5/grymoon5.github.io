import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const errors = [];

if (!existsSync(dist)) {
  throw new Error('dist/ does not exist. Run the production build first.');
}

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const relativeFiles = new Set(files.map((file) => relative(dist, file).split(sep).join('/')));

function routeFor(file) {
  const path = relative(dist, file).split(sep).join('/');
  if (path === 'index.html') return '/';
  if (path.endsWith('/index.html')) return `/${path.slice(0, -'index.html'.length)}`;
  return `/${path}`;
}

function targetExists(pathname) {
  const clean = decodeURIComponent(pathname).replace(/^\//, '');
  if (clean === '') return relativeFiles.has('index.html');
  if (relativeFiles.has(clean)) return true;
  if (relativeFiles.has(`${clean.replace(/\/$/, '')}/index.html`)) return true;
  return false;
}

const expectedRoutes = [
  '/', '/work/', '/writing/', '/speaking/', '/about/', '/contact/',
  '/build-in-public/', '/case-studies/', '/career-notes/',
  '/categories/build-in-public/', '/categories/case-studies/', '/categories/career/',
  '/blog/building-a-volunteer-task-board-part-1/',
  '/blog/building-a-volunteer-task-board-part-2/',
  '/blog/circle-line/', '/blog/circle-line-2/', '/blog/youngest-in-room/',
  '/rss.xml', '/sitemap-index.xml',
];

for (const route of expectedRoutes) {
  if (!targetExists(route)) errors.push(`Missing protected route: ${route}`);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const route = routeFor(file);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${route}: missing title`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${route}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/grymoon5\.github\.io\//.test(html)) errors.push(`${route}: missing canonical URL`);
  if (!/<main(?:\s|>)/.test(html)) errors.push(`${route}: missing main landmark`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicateIds.length) errors.push(`${route}: duplicate IDs: ${[...new Set(duplicateIds)].join(', ')}`);

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(?:=(?:"[^"]*"|'[^']*'))?(?:\s|>)/.test(match[0])) {
      errors.push(`${route}: image missing alt attribute`);
    }
  }

  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const reference = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|#)/.test(reference)) continue;
    const resolved = new URL(reference, `https://site.invalid${route}`).pathname;
    if (!targetExists(resolved)) errors.push(`${route}: broken internal reference ${reference}`);
  }
}

const publicHtml = htmlFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
for (const forbidden of ['200+ hours', 'WomenTech Network nomination', 'building-a-volunteer-task-board-part-3', 'what-event-planning-taught-me-about-system-design']) {
  if (publicHtml.includes(forbidden)) errors.push(`Unpublished or unverified content found in output: ${forbidden}`);
}

function luminance(hex) {
  const channels = hex.match(/[a-f\d]{2}/gi).map((value) => Number.parseInt(value, 16) / 255)
    .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

const contrastChecks = [
  ['light text', '#24213d', '#f8f7ff', 4.5],
  ['light muted text', '#625e78', '#f8f7ff', 4.5],
  ['light primary', '#6d52c6', '#f8f7ff', 4.5],
  ['dark text', '#f7f5ff', '#11172e', 4.5],
  ['dark muted text', '#b5b5d0', '#11172e', 4.5],
  ['dark primary', '#b9a7ff', '#11172e', 4.5],
  ['accent button', '#30270a', '#f4d66a', 4.5],
];

for (const [label, foreground, background, minimum] of contrastChecks) {
  const ratio = contrast(foreground, background);
  if (ratio < minimum) errors.push(`${label}: contrast ${ratio.toFixed(2)} is below ${minimum}:1`);
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML files, ${expectedRoutes.length} protected routes, internal references, metadata, image alt attributes, publication gates and colour contrast.`);
