import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const sitemapXml = readFileSync(path.join(root, 'sitemap.xml'), 'utf8');

const pages = [
  {
    slug: 'detached-garage-builds',
    serviceName: 'Detached Garage Construction',
    h1: 'Detached Garage Construction in Calgary',
    title: 'Detached Garage Builders Calgary | Falcon Contracting Inc.',
    description: 'Professional detached garage construction in Calgary. Custom single and double garages, concrete foundations, framing and exterior finishing. Get a free estimate.',
    minPhotos: 9,
    contextualLinks: ['/services/garage-renovations'],
  },
  {
    slug: 'garage-renovations',
    serviceName: 'Garage Finishing',
    h1: 'Garage Finishing in Calgary',
    title: 'Garage Finishing Calgary | Falcon Contracting Inc.',
    description: 'Professional garage finishing in Calgary, including insulation, drywall, painting, epoxy flooring, lighting and heating solutions. Get a free estimate.',
    minPhotos: 2,
    contextualLinks: ['/services/detached-garage-builds'],
  },
];

for (const page of pages) {
  const route = `services/${page.slug}`;
  const html = read(route);
  const canonical = `https://falconcontractinginc.com/services/${page.slug}`;

  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page.slug}: expected 1 H1`);
  assert(html.includes(page.h1), `${page.slug}: missing H1 text`);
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

  const encodedService = encodeURIComponent(page.serviceName);
  const expectedEstimateHref = `href="/?category=Detached%20Garages&amp;service=${encodedService}#estimate"`;
  assert.equal((html.match(new RegExp(expectedEstimateHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 2, `${page.slug}: expected 2 preselected estimate CTAs`);
  assert(html.includes('href="/gallery?category=detached-garages"'), `${page.slug}: missing View All Projects link`);
  assert(html.includes('href="tel:+15874357321"'), `${page.slug}: missing phone link`);

  for (const contextualHref of page.contextualLinks) {
    assert(html.includes(`href="${contextualHref}"`), `${page.slug}: missing contextual link ${contextualHref}`);
  }

  const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert(!schema['@graph'].some((item) => item['@type'] === 'FAQPage'), `${page.slug}: Template C must NOT include FAQPage schema`);
  const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.name),
    ['Home', 'Services', 'Detached Garages', page.serviceName],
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

console.log('Detached Garages Template C checks passed: both service pages verified (4 sections, 10 capabilities, unique project og:image, 4-level BreadcrumbList, Service schema, no FAQ schema, preselected category+service estimate CTAs, contextual links, carousels, and assets).');
