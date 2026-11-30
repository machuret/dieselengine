// Fails the build on structural problems, and reports the publish gate status
// so a deploy never silently ships pages nobody meant to publish.
// Reads content with fs rather than Vite's import.meta.glob, so it runs under
// plain node before Astro starts.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontMatter, toPage, sectionOf } from '../src/lib/gates.js';

// Routes that exist as .astro pages rather than content files, read from the
// route table so this check and the sitemap cannot disagree about what exists.
import site from '../site.config.json' with { type: 'json' };
import { editorialGuideRoutes } from '../src/data/editorial-guides.js';
import { supplierRoutes } from '../src/data/supplier-pages.js';
const STATIC_ROUTES = new Set([
  ...(site.staticRoutes ?? []).map((r) => r.url),
  ...editorialGuideRoutes.map((r) => r.url),
  ...supplierRoutes.map((r) => r.url),
]);
// Useful routes that deliberately remain outside the sitemap. Search results
// are navigational, query-dependent pages rather than landing pages.
const UTILITY_ROUTES = new Set(['/search/']);
// Endpoints generated at build time rather than served from public/.
const GENERATED = new Set(['/sitemap.xml', '/robots.txt', '/llms.txt', '/search-index.json']);

function walk(dir, ext = '.md') {
  return readdirSync(dir).flatMap((entry) => {
    const p = join(dir, entry);
    return statSync(p).isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}

const bodies = new Map();
const pages = walk('content').map((file) => {
  const { data, body } = parseFrontMatter(readFileSync(file, 'utf8'));
  bodies.set(file, body);
  return toPage(data, body, file);
});

const errors = [];
const seen = new Map();
for (const p of pages) {
  if (seen.has(p.url)) errors.push(`${p.file}: duplicate url ${p.url} (also ${seen.get(p.url)})`);
  seen.set(p.url, p.file);
}

// A page can be structurally valid and still be too slight to answer its own
// search intent. This is a floor, not a target: padding every article to the
// same arbitrary length would be as unhelpful as publishing a stub.
const MIN_CONTENT_WORDS = 320;
const thin = [];
for (const p of pages) {
  if (!p.indexable) continue;
  const body = bodies.get(p.file) ?? '';
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .match(/[A-Za-z0-9][A-Za-z0-9'’/-]*/g)?.length ?? 0;
  if (words < MIN_CONTENT_WORDS) {
    errors.push(`${p.file}: only ${words} content words; indexable pages need at least ${MIN_CONTENT_WORDS}`);
  } else if (words < 500) {
    thin.push({ url: p.url, words });
  }
}
if (thin.length) {
  console.log(`Content depth: ${thin.length} pages are between ${MIN_CONTENT_WORDS} and 499 words (review queue, not padded automatically).`);
}
for (const p of pages) {
  if (p.parent !== '/' && !seen.has(p.parent)) {
    errors.push(`${p.file}: parent ${p.parent} does not exist yet`);
  }
}

/**
 * Every internal link in a markdown BODY must resolve to a page that exists.
 *
 * This check was missing, and it cost 795 dead links in production — 58% of
 * every internal link on the site. The front-matter check validated `parent`
 * and the sweep below validated .astro templates, so both ends were covered
 * and the middle, where nearly all the linking actually happens, was not.
 *
 * Links were being written against the *planned* URL structure rather than the
 * built one: /services/impeller-replacement/adelaide/ reads perfectly well in a
 * draft and 404s until that page is generated. Nothing caught the difference.
 */
const known = new Set([...seen.keys(), ...STATIC_ROUTES, ...UTILITY_ROUTES, ...GENERATED]);

// relates_to drives the reverse index that puts "do it yourself" links on
// symptom and service pages. A typo there produces no error and no link — the
// same silent failure that let 795 dead body links reach production — so it is
// validated against the route table like everything else.
for (const p of pages) {
  for (const url of p.relatesTo ?? []) {
    if (!known.has(url)) {
      errors.push(`${p.file}: relates_to names ${url}, which is not a page`);
    }
  }
}
for (const [file, body] of bodies) {
  const bad = [];
  for (const [, href] of body.matchAll(/\]\((\/[^)#?\s]*)\)/g)) {
    if (!known.has(href)) bad.push(href);
  }
  if (bad.length) {
    const shown = [...new Set(bad)].slice(0, 3).join(', ');
    errors.push(
      `${file}: ${bad.length} link(s) to pages that do not exist — ${shown}` +
        (bad.length > 3 ? ` +${bad.length - 3} more` : '')
    );
  }
}

// Links hardcoded in layouts and .astro pages are not covered by the content
// front matter check, and a stale one in the shared layout breaks every page on
// the site at once. Verify them against the real route table.
// The homepage figure's src comes from config rather than from a literal in a
// template, so the href sweep below cannot see it. Check it here: a hero image
// that 404s is more damaging than no hero image.
if (site.heroFigure) {
  const { src, mobileSrc, alt, caption } = site.heroFigure;
  if (!src || !alt || !caption) {
    errors.push('site.config heroFigure needs src, alt and caption');
  } else if (!existsSync(join('public', src))) {
    errors.push(`site.config heroFigure.src ${src} is not in public/`);
  }
  if (mobileSrc && !existsSync(join('public', mobileSrc))) {
    errors.push(`site.config heroFigure.mobileSrc ${mobileSrc} is not in public/`);
  }
}

const templateFiles = walk('src', '.astro');
for (const file of templateFiles) {
  const src = readFileSync(file, 'utf8');
  for (const [, href] of src.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (GENERATED.has(href)) continue;
    if (/\.[a-z0-9]+$/i.test(href)) {
      // An asset reference, not a route. It must exist in public/, or the page
      // silently loads nothing — which is how a missing stylesheet or a
      // dangling feed link reaches production looking fine locally.
      if (!existsSync(join('public', href))) {
        errors.push(`${file}: references ${href}, which is not in public/`);
      }
    } else if (!seen.has(href) && !STATIC_ROUTES.has(href) && !UTILITY_ROUTES.has(href)) {
      errors.push(`${file}: links to ${href}, which is not a route`);
    }
  }
}

const indexable = pages.filter((p) => p.indexable);
console.log(`Pages: ${pages.length}   indexable: ${indexable.length}`);

if (indexable.length === 0) {
  console.log(
    '\n  All pages are served noindex and the sitemap is empty — nothing has\n' +
      '  cleared its publish gates yet. See docs/deployment.md to publish.\n'
  );
} else {
  const bySection = {};
  for (const p of indexable) {
    const s = sectionOf(p.url);
    bySection[s] = (bySection[s] ?? 0) + 1;
  }
  console.log('In sitemap by section:', bySection);
}

// Published pages can still be incomplete. These no longer block a deploy, so
// they are reported every build — otherwise "we'll add the operators later"
// quietly becomes never.
const outstanding = new Map();
for (const p of pages) {
  for (const w of p.warnings ?? []) {
    const key = w.replace(/^\d+\//, 'n/');
    if (!outstanding.has(key)) outstanding.set(key, []);
    outstanding.get(key).push(p.url);
  }
}
if (outstanding.size) {
  console.log('\nOutstanding on published pages:');
  for (const [what, urls] of [...outstanding].sort((a, b) => b[1].length - a[1].length)) {
    const sample = urls.length > 3 ? `${urls.slice(0, 3).join(', ')} +${urls.length - 3} more` : urls.join(', ');
    console.log(`  ${String(urls.length).padStart(3)}  ${what}`);
    console.log(`       ${sample}`);
  }
}

if (errors.length) {
  console.error('\nBuild failed:\n' + errors.map((e) => '  x ' + e).join('\n'));
  process.exit(1);
}
