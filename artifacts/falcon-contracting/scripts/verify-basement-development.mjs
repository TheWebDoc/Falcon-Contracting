import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const html = read('services/basement-development');
const services = [
  { anchor: 'basement-finishing', href: '/services/basement-finishing' },
  { anchor: 'basement-renovations', href: '/services/basement-renovations' },
  { anchor: 'legal-secondary-suites', href: '/services/secondary-suites' },
];

assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
assert(html.includes('Professional Basement Development in Calgary'));
assert.equal((html.match(/<section[\s>]/g) || []).length, 7);
assert(html.includes('<title>Basement Development Calgary | Falcon Contracting Inc.</title>'));
assert(html.includes('content="Professional basement development in Calgary, including basement finishing, renovations and legal secondary suites. Request your free estimate today."'));
assert(html.includes('rel="canonical" href="https://falconcontractinginc.com/services/basement-development"'));

const projectImages = [...html.matchAll(/<img[^>]+>/g)].map(([tag]) => tag).filter((tag) => !tag.includes('alt="Falcon Contracting Inc. logo"'));
assert.equal(projectImages.length, 4);
assert(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'));
assert.equal(projectImages.filter((tag) => tag.includes('loading="lazy"')).length, 3);

const visible = html.split('<div id="root">')[1].split('<noscript>')[0];
assert(!visible.includes('<form'));

for (const { anchor, href } of services) {
  assert(html.includes(`id="${anchor}"`), `Missing section anchor: ${anchor}`);
  assert(html.includes(`id="${anchor}-heading"`), `Missing heading anchor: ${anchor}-heading`);
  assert(html.includes(`href="#${anchor}"`), `Missing jump link: #${anchor}`);
  assert(html.includes(`href="${href}"`), `Missing destination link: ${href}`);
}

for (const anchor of ['basement-development-process', 'basement-development-faqs', 'get-started']) {
  assert(html.includes(`id="${anchor}"`), `Missing section anchor: ${anchor}`);
}

assert.equal((html.match(/href="\/\?category=Basement%20Development#estimate"/g) || []).length, 3);
assert(html.includes('href="/gallery?category=basement-development"'));
assert(html.includes('href="/contact"'));
assert(html.includes('href="tel:+15874357321"'));
assert(html.includes('href="mailto:info@falconcontractinginc.com"'));

const faqMarkup = html.split('id="basement-development-faqs"')[1].split('id="get-started"')[0];
assert.equal((faqMarkup.match(/aria-expanded="true"/g) || []).length, 1);
assert.equal((faqMarkup.match(/aria-expanded="false"/g) || []).length, 9);

const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
assert.equal(faq.mainEntity.length, 10);
const breadcrumb = schema['@graph'].find((item) => item['@type'] === 'BreadcrumbList');
assert.deepEqual(breadcrumb.itemListElement.map((item) => item.name), ['Home', 'Services', 'Basement Development']);
const serviceSchema = schema['@graph'].find((item) => item['@type'] === 'Service');
assert.equal(serviceSchema.name, 'Basement Development');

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

assert(read('sitemap').includes('href="/services/basement-development"'));
assert(readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('https://falconcontractinginc.com/services/basement-development'));
console.log('Basement Development checks passed: seven sections, three service destinations and anchors, four project photos, three preselected estimate links, ten crawlable FAQs with matching schema, breadcrumbs, service schema, metadata, both sitemaps and internal links/images.');
