import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const html = read('services/garages');
const services = [
  { anchor: 'detached-garage-construction', href: '/services/detached-garage-builds' },
  { anchor: 'garage-finishing', href: '/services/garage-renovations' },
];

assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
assert(html.includes('Professional Detached Garage Construction &amp; Finishing in Calgary'));
assert.equal((html.match(/<section[\s>]/g) || []).length, 6);
assert(html.includes('<title>Detached Garages &amp; Finishing Calgary | Falcon Contracting Inc.</title>') || html.includes('<title>Detached Garages & Finishing Calgary | Falcon Contracting Inc.</title>'));
assert(html.includes('content="Professional detached garage construction and finishing in Calgary. Custom garages, insulation, drywall and interior upgrades. Get a free estimate."'));
assert(html.includes('rel="canonical" href="https://falconcontractinginc.com/services/garages"'));

const projectImages = [...html.matchAll(/<img[^>]+>/g)].map(([tag]) => tag).filter((tag) => !tag.includes('alt="Falcon Contracting Inc. logo"'));
assert.equal(projectImages.length, 3);
assert(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'));
assert.equal(projectImages.filter((tag) => tag.includes('loading="lazy"')).length, 2);

const visible = html.split('<div id="root">')[1].split('<noscript>')[0];
assert(!visible.includes('<form'));

for (const { anchor, href } of services) {
  assert(html.includes(`id="${anchor}"`), `Missing section anchor: ${anchor}`);
  assert(html.includes(`id="${anchor}-heading"`), `Missing heading anchor: ${anchor}-heading`);
  assert(html.includes(`href="#${anchor}"`), `Missing jump link: #${anchor}`);
  assert(html.includes(`href="${href}"`), `Missing destination link: ${href}`);
}

for (const anchor of ['garage-process', 'garage-faqs', 'get-started']) {
  assert(html.includes(`id="${anchor}"`), `Missing section anchor: ${anchor}`);
}

assert(html.includes('Ready to Get Your Garage Project Started?'));
assert.equal((html.match(/href="\/\?category=Detached%20Garages#estimate"/g) || []).length, 3);
assert(html.includes('href="/gallery?category=detached-garages"'));
assert(html.includes('href="/contact"'));
assert(html.includes('href="tel:+15874357321"'));
assert(html.includes('href="mailto:info@falconcontractinginc.com"'));

const faqMarkup = html.split('id="garage-faqs"')[1].split('id="get-started"')[0];
assert.equal((faqMarkup.match(/aria-expanded="true"/g) || []).length, 1);
assert.equal((faqMarkup.match(/aria-expanded="false"/g) || []).length, 9);

const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 10);
const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
assert.deepEqual(breadcrumb.itemListElement.map((item) => item.name), ['Home', 'Services', 'Detached Garages']);
const serviceSchema = schema['@graph'].find((item) => item['@type'] === 'Service');
assert.equal(serviceSchema.name, 'Detached Garages');

for (const question of faq.mainEntity) {
  const escaped = (text) => text.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;').replaceAll('>', '&gt;').replaceAll('<', '&lt;');
  assert(html.includes(escaped(question.name)), `FAQ question missing from HTML: ${question.name}`);
  assert(html.includes(escaped(question.acceptedAnswer.text)), `FAQ answer missing from HTML: ${question.name}`);
}

for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
  assert(src.startsWith('/') || src.startsWith('data:'), `Unresolved image URL: ${src}`);
  if (src.startsWith('/')) assert(existsSync(path.join(root, src)), `Missing image: ${src}`);
}

for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
  if (!href.startsWith('/') || href.startsWith('//')) continue;
  const url = new URL(href.replaceAll('&amp;', '&'), 'https://test.invalid');
  assert(existsSync(path.join(root, url.pathname, 'index.html')), `Missing internal destination: ${href}`);
  if (url.hash) assert(read(url.pathname).includes(`id="${url.hash.slice(1)}"`), `Missing anchor: ${href}`);
}

assert(read('sitemap').includes('href="/services/garages"'));
assert(readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('https://falconcontractinginc.com/services/garages'));
console.log('Detached Garages checks passed: six sections, two service destinations and anchors, three project photos, three preselected estimate links, ten crawlable FAQs with matching schema, breadcrumbs, service schema, metadata, both sitemaps and internal links/images.');
