import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const html = readFileSync(path.join(root, 'gallery', 'index.html'), 'utf8');
const sitemapXml = readFileSync(path.join(root, 'sitemap.xml'), 'utf8');

// 1. Metadata, canonical, sitemap, OG image
assert(
  html.includes('<title>Our Projects | Calgary Contractor Portfolio | Falcon Contracting Inc.</title>') ||
    html.includes('<title>Our Projects | Calgary Contractor Portfolio | Falcon Contracting</title>'),
  'Our Projects: unexpected SEO title',
);
assert(
  html.includes('content="Explore Falcon Contracting Inc.\'s completed Calgary projects, including home renovations, basement developments, detached garages and custom landscaping."') ||
    html.includes('content="Explore Falcon Contracting\'s completed Calgary projects, including home renovations, basement developments, detached garages and custom landscaping."'),
  'Our Projects: unexpected meta description',
);
assert(html.includes('rel="canonical" href="https://falconcontractinginc.com/gallery"'), 'Our Projects: wrong canonical');
assert(sitemapXml.includes('https://falconcontractinginc.com/gallery'), 'Our Projects: missing from sitemap.xml');

const ogImageMatch = html.match(/<meta property="og:image" content="([^"]+)" \/>/);
assert(ogImageMatch && ogImageMatch[1].includes('/assets/') && ogImageMatch[1].endsWith('.webp'), 'Our Projects: expected actual project WebP og:image');

// 2. Structure: single H1, 3 semantic sections (Hero, Filters+Grid, Closing CTA), no embedded form
assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, 'Our Projects: expected 1 H1');
assert(html.includes('Our Projects</h1>') || html.includes('>Our Projects</h1>'), 'Our Projects: missing H1 text');
assert(html.includes('OUR WORK SPEAKS FOR ITSELF'), 'Our Projects: missing hero eyebrow');
assert(html.includes('Built with Precision. Designed to Last.'), 'Our Projects: missing hero tagline');
assert(html.includes('YOUR PROJECT COULD BE NEXT'), 'Our Projects: missing closing CTA eyebrow');
assert(html.includes('Inspired by Our Work?'), 'Our Projects: missing closing CTA H2');
assert(html.includes('href="/#estimate"'), 'Our Projects: All Projects CTA should link to central estimate form without category preselection');
assert(html.includes('href="tel:+15874357321"'), 'Our Projects: missing click-to-call phone link');

const visible = html.split('<div id="root">')[1].split('<noscript>')[0];
assert(!visible.includes('<form'), 'Our Projects: unexpected embedded form');

// 3. Five main category controls
for (const key of ['all', 'home-renovations', 'basement-development', 'detached-garages', 'landscaping']) {
  assert(html.includes(`data-testid="button-gallery-category-${key}"`), `Our Projects: missing category button ${key}`);
}

// 4. Initial 24-photo batch & Load More button
const photoButtons = html.match(/data-testid="button-gallery-photo-\d+"/g) || [];
assert.equal(photoButtons.length, 24, `Our Projects: expected 24 initial photos, found ${photoButtons.length}`);
assert(html.includes('data-testid="button-gallery-load-more"'), 'Our Projects: expected Load More button when > 24 photos exist');

// 5. Structured data: BreadcrumbList (Home -> Our Projects) & CollectionPage
const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
assert(breadcrumb, 'Our Projects: missing BreadcrumbList schema');
assert.deepEqual(
  breadcrumb.itemListElement.map((item) => item.name),
  ['Home', 'Our Projects'],
  'Our Projects: wrong breadcrumb items',
);
const collection = schema['@graph'].find((item) => item['@type'] === 'CollectionPage');
assert(collection && collection.url === 'https://falconcontractinginc.com/gallery', 'Our Projects: missing CollectionPage schema');

// 6. Verify all rendered images & internal links resolve
for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
  assert(src.startsWith('/') || src.startsWith('data:'), `Our Projects: unresolved image ${src}`);
  if (src.startsWith('/')) assert(existsSync(path.join(root, src)), `Our Projects: missing image file ${src}`);
}
for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
  if (!href.startsWith('/') || href.startsWith('//')) continue;
  const url = new URL(href.replaceAll('&amp;', '&'), 'https://test.invalid');
  assert(existsSync(path.join(root, url.pathname, 'index.html')), `Our Projects: missing internal destination ${href}`);
}

console.log('Our Projects (/gallery) checks passed: compact hero, 5 division filters, 24-photo initial batch + Load More, CollectionPage & BreadcrumbList schema, WebP og:image, closing CTA without preselection on All Projects, and all assets verified.');
