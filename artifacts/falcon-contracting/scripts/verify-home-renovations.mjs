import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const home = read('services/home-renovations');
const anchors = ['kitchen-renovations', 'bathroom-renovations', 'full-home-renovations', 'load-bearing-wall-removal', 'home-additions'];
assert.equal((home.match(/<h1[\s>]/g) || []).length, 1);
assert(home.includes('Professional Home Renovations in Calgary'));
assert.equal((home.match(/<section[\s>]/g) || []).length, 9);
assert(home.includes('<title>Home Renovations Calgary | Falcon Contracting Inc.</title>'));
assert(home.includes('content="Professional home renovations in Calgary, including kitchens, bathrooms, full home renovations, structural modifications and additions. Get your free estimate."'));
assert(home.includes('rel="canonical" href="https://falconcontractinginc.com/services/home-renovations"'));
const projectImages = [...home.matchAll(/<img[^>]+>/g)].map(([tag]) => tag).filter((tag) => !tag.includes('alt="Falcon Contracting Inc. logo"'));
assert.equal(projectImages.length, 6);
assert(home.includes('fetchPriority="high"') || home.includes('fetchpriority="high"'));
assert.equal(projectImages.filter((tag) => tag.includes('loading="lazy"')).length, 5);
const visible = home.split('<div id="root">')[1].split('<noscript>')[0];
assert(!visible.includes('<form'));
for (const anchor of anchors) {
  assert(home.includes(`id="${anchor}"`));
  assert(home.includes(`id="${anchor}-heading"`));
  assert(home.includes(`href="#${anchor}"`));
  assert(home.includes(`href="/services/${anchor}"`));
}
for (const anchor of ['renovation-process', 'renovation-faqs', 'get-started']) assert(home.includes(`id="${anchor}"`));
assert.equal((home.match(/href="\/\?category=Home%20Renovations#estimate"/g) || []).length, 3);
const faqMarkup = home.split('id="renovation-faqs"')[1].split('id="get-started"')[0];
assert.equal((faqMarkup.match(/aria-expanded="true"/g) || []).length, 1);
assert.equal((faqMarkup.match(/aria-expanded="false"/g) || []).length, 9);
const schema = JSON.parse(home.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 10);
const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
assert.deepEqual(breadcrumb.itemListElement.map((item) => item.name), ['Home', 'Services', 'Home Renovations']);
for (const question of faq.mainEntity) {
  const escaped = (text) => text.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;').replaceAll('>', '&gt;').replaceAll('<', '&lt;');
  assert(home.includes(escaped(question.name)), `FAQ question missing from HTML: ${question.name}`);
  assert(home.includes(escaped(question.acceptedAnswer.text)), `FAQ answer missing from HTML: ${question.name}`);
}
for (const route of ['services/home-renovations', 'services/full-home-renovations']) {
  const html = read(route);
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
}
assert(read('sitemap').includes('href="/services/full-home-renovations"'));
assert(readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('https://falconcontractinginc.com/services/full-home-renovations'));
assert(read('services/full-home-renovations').includes('rel="canonical" href="https://falconcontractinginc.com/services/full-home-renovations"'));
console.log('Home Renovations checks passed: nine sections, five service destinations and anchors, six project photos, three preselected estimate links, ten crawlable FAQs with matching schema, breadcrumbs, metadata, both sitemaps and internal links/images.');
