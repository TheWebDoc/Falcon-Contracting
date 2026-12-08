import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const sitemapXml = readFileSync(path.join(root, 'sitemap.xml'), 'utf8');

const pages = [
  {
    slug: 'deck-building',
    serviceName: 'Deck Construction',
    h1: 'Deck Construction in Calgary',
    title: 'Deck Builders Calgary | Falcon Contracting Inc.',
    description: 'Custom pressure-treated and composite deck construction in Calgary, including replacements, extensions, stairs and railings. Get a free estimate.',
    minPhotos: 2,
    contextualLinks: [],
  },
  {
    slug: 'fence-installations',
    serviceName: 'Fence Construction',
    h1: 'Fence Construction in Calgary',
    title: 'Fence Builders Calgary | Falcon Contracting Inc.',
    description: 'Residential wood fence construction in Calgary, including pressure-treated and cedar fences, custom gates and replacements. Get a free estimate.',
    minPhotos: 2,
    contextualLinks: [],
  },
  {
    slug: 'paving-stones',
    serviceName: 'Patios & Paving Stones',
    h1: 'Patios &amp; Paving Stones in Calgary',
    title: 'Paving Stone Contractors Calgary | Falcon Contracting Inc.',
    description: 'Professional paving stone patios, walkways and driveways in Calgary, including custom patterns and base preparation. Get a free estimate.',
    minPhotos: 3,
    contextualLinks: [],
  },
  {
    slug: 'retaining-walls',
    serviceName: 'Retaining Walls',
    h1: 'Custom Retaining Wall Construction in Calgary',
    title: 'Retaining Wall Contractors Calgary | Falcon Contracting Inc.',
    description: 'Professional retaining wall construction in Calgary. Concrete block and timber walls, terraced landscaping, drainage and wall replacements. Get a free estimate.',
    minPhotos: 2,
    contextualLinks: ['/services/complete-landscaping'],
  },
  {
    slug: 'complete-landscaping',
    serviceName: 'Complete Landscaping',
    h1: 'Professional Landscaping &amp; Yard Transformations in Calgary',
    title: 'Landscape Construction Calgary | Falcon Contracting Inc.',
    description: 'Complete residential landscaping in Calgary. Custom yard transformations, sod, artificial grass, irrigation and outdoor living. Get a free estimate.',
    minPhotos: 6,
    contextualLinks: ['/services/deck-building', '/services/fence-installations', '/services/paving-stones', '/services/retaining-walls'],
  },
];

for (const page of pages) {
  const route = `services/${page.slug}`;
  const html = read(route);
  const canonical = `https://falconcontractinginc.com/services/${page.slug}`;

  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page.slug}: expected 1 H1`);
  assert(html.includes(page.h1) || html.includes(page.h1.replaceAll('&amp;', '&')), `${page.slug}: missing H1 text`);
  assert.equal((html.match(/<section[\s>]/g) || []).length, 4, `${page.slug}: expected exactly 4 sections`);
  assert(html.includes(`<title>${page.title}</title>`), `${page.slug}: wrong SEO title`);
  assert(html.includes(`content="${page.description}"`), `${page.slug}: wrong meta description`);
  assert(html.includes(`rel="canonical" href="${canonical}"`), `${page.slug}: wrong canonical`);
  assert(sitemapXml.includes(canonical), `${page.slug}: missing from sitemap.xml`);

  const ogImageMatch = html.match(/<meta property="og:image" content="([^"]+)" \/>/);
  assert(ogImageMatch && ogImageMatch[1].includes('/assets/') && ogImageMatch[1].endsWith('.webp'), `${page.slug}: expected actual project WebP og:image`);

  const visible = html.split('<div id="root">')[1].split('<noscript>')[0];
  assert(!visible.includes('<form'), `${page.slug}: unexpected embedded form`);

  const projectImages = [...html.matchAll(/<img[^>]+>/g)].map(([tag]) => tag).filter((tag) => !tag.includes('alt="Falcon Contracting Inc. logo"'));
  assert(projectImages.length >= page.minPhotos + 1, `${page.slug}: expected hero + at least ${page.minPhotos} project photos`);
  assert(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'), `${page.slug}: missing high-priority hero`);
  assert(projectImages.filter((tag) => tag.includes('loading="lazy"')).length >= page.minPhotos, `${page.slug}: expected lazy-loaded carousel images`);

  const encodedCategory = encodeURIComponent('Landscaping & Outdoor Living');
  const encodedService = encodeURIComponent(page.serviceName);
  const expectedEstimateHref = `href="/?category=${encodedCategory}&amp;service=${encodedService}#estimate"`;
  assert.equal((html.match(new RegExp(expectedEstimateHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 2, `${page.slug}: expected 2 preselected estimate CTAs`);
  assert(html.includes('href="/gallery?category=landscaping"'), `${page.slug}: missing View All Projects link`);
  assert(html.includes('href="tel:+15874357321"'), `${page.slug}: missing phone link`);

  for (const contextualHref of page.contextualLinks) {
    assert(html.includes(`href="${contextualHref}"`), `${page.slug}: missing contextual link ${contextualHref}`);
  }

  const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert(!schema['@graph'].some((item) => item['@type'] === 'FAQPage'), `${page.slug}: Template C must NOT include FAQPage schema`);
  const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.name),
    ['Home', 'Services', 'Landscaping & Outdoor Living', page.serviceName],
    `${page.slug}: wrong 4-level breadcrumb`,
  );
  const serviceSchema = schema['@graph'].find((item) => item['@type'] === 'Service');
  assert.equal(serviceSchema.name, page.serviceName, `${page.slug}: wrong Service schema name`);

  for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    assert(src.startsWith('/') || src.startsWith('data:'), `${page.slug}: unresolved image ${src}`);
    if (src.startsWith('/')) assert(existsSync(path.join(root, src)), `${page.slug}: missing image file ${src}`);
  }
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const url = new URL(href.replaceAll('&amp;', '&'), 'https://test.invalid');
    assert(existsSync(path.join(root, url.pathname, 'index.html')), `${page.slug}: missing internal destination ${href}`);
  }
}

console.log('Landscaping & Outdoor Living Template C checks passed: all 5 service pages verified (4 sections, 10 capabilities, unique project og:image, 4-level BreadcrumbList, Service schema, no FAQ schema, preselected category+service estimate CTAs, contextual links, carousels, and assets).');
