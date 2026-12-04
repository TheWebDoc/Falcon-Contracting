import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const read = (route) => readFileSync(path.join(root, route, 'index.html'), 'utf8');
const pages = ['', 'about', 'services', 'sitemap', 'thank-you'].map((route) => ({ route, html: read(route) }));
for (const { route, html } of pages) {
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route || 'home'} must have exactly one H1`);
  assert.equal((html.match(/id="falcon-jsonld"/g) || []).length, 1, `${route} has duplicate business schema`);
  for (const match of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    if (match[1].startsWith('/')) assert(existsSync(path.join(root, match[1])), `Missing image: ${match[1]}`);
  }
  for (const match of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const url = new URL(href, 'https://test.invalid');
    assert(existsSync(path.join(root, url.pathname, 'index.html')) || existsSync(path.join(root, url.pathname)), `Missing link from ${route || 'home'}: ${href}`);
    if (url.hash) {
      const destination = read(url.pathname);
      assert(destination.includes(`id="${url.hash.slice(1)}"`), `Missing anchor target ${href}`);
    }
  }
}
const home = pages[0].html;
const about = pages[1].html;
const services = pages[2].html;
for (const [html, faqPrefix] of [[home, 'home'], [services, 'services']]) {
  assert.equal((html.match(new RegExp(`id="${faqPrefix}-q-`, 'g')) || []).length, 10, `${faqPrefix} must have ten approved FAQs`);
  const schema = JSON.parse(html.match(/<script id="falcon-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema['@graph'].find((entity) => entity['@type'] === 'FAQPage').mainEntity.length, 10);
}
for (const anchor of ['home-renovations', 'basement-development', 'detached-garages', 'landscaping-outdoor-living']) {
  assert(services.includes(`id="${anchor}"`), `Missing division section ${anchor}`);
  assert(services.includes(`href="#${anchor}"`), `Missing division shortcut ${anchor}`);
}
assert.equal((services.match(/data-testid="link-services-(?:home-renovations|basement-development|detached-garages|landscaping-outdoor-living)-/g) || []).length, 15);
assert(home.includes('id="estimate"'));
assert(home.indexOf('id="faq"') < home.indexOf('id="estimate"'));
assert(!home.includes('Featured Projects'));
for (const [html, label] of [[home, 'home'], [about, 'about'], [services, 'services']]) {
  const visible = html.split('<div id="root">')[1].split('<noscript>')[0];
  assert.equal((visible.match(/<form[\s>]/g) || []).length, label === 'home' ? 1 : 0, `Unexpected visible estimate forms on ${label}`);
}
const registeredFields = ['firstName', 'lastName', 'email', 'phone', 'projectLocation', 'category', 'service', 'message', 'budget', 'startDate', 'attachment', 'submissionId', 'originatingPage', 'utm_source'];
for (const field of registeredFields) assert(home.includes(`name="${field}"`), `Missing Netlify registration: ${field}`);
assert(read('thank-you').includes('name="robots" content="noindex, follow"'));
assert(!readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('/thank-you'));
assert(services.includes('Home Improvement &amp; Construction Services Calgary | Falcon Contracting') || services.includes('Home Improvement & Construction Services Calgary | Falcon Contracting'));
console.log('December static checks passed: page structure, all new-page internal links/images, division shortcuts, 15 service links, 20 FAQs, central form, schema and thank-you indexing.');
