import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vite = await createServer({ root, configFile: path.join(root, 'vite.config.ts'), server: { middlewareMode: true }, appType: 'custom' });
const values = new Map();
const listeners = new Map();
const events = [];
const originalGlobals = Object.fromEntries(['window', 'document', 'sessionStorage', 'Element'].map((key) => [key, globalThis[key]]));

try {
  const estimate = await vite.ssrLoadModule('/src/lib/estimate.ts');
  assert.equal(Object.values(estimate.estimateCategories).flat().length, 15);
  assert.equal(Object.keys(estimate.estimateCategories).length, 6);
  assert.deepEqual(estimate.estimateSelection(), { category: '', service: '' });
  globalThis.sessionStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  globalThis.window = {
    location: { origin: 'https://example.test', pathname: '/services/kitchen-renovations', search: '?utm_source=google&utm_campaign=renovations&gclid=sample-click-id' },
    dispatchEvent: (event) => { events.push(event); },
  };
  globalThis.document = { referrer: 'https://www.google.com/search?q=private-query', addEventListener: (name, callback) => listeners.set(name, callback) };
  let attribution = estimate.captureEstimateAttribution();
  assert.equal(attribution.utm_source, 'google');
  assert.equal(attribution.landingPage, '/services/kitchen-renovations');
  assert.equal(attribution.referrer, 'https://www.google.com');
  assert.equal(attribution.leadSource, 'google');
  estimate.initializeEstimateTracking();
  globalThis.Element = class {
    closest() {
      return {
        href: 'https://example.test/?category=Home%20Renovations&service=Kitchen%20Renovations#estimate',
        getAttribute: () => '/?category=Home%20Renovations&service=Kitchen%20Renovations#estimate',
      };
    }
  };
  listeners.get('click')({ target: new globalThis.Element() });
  window.location.pathname = '/';
  window.location.search = '';
  assert.deepEqual(estimate.estimateSelection(), { category: 'Home Renovations', service: 'Kitchen Renovations' });
  attribution = estimate.leadAttribution();
  assert.equal(attribution.originatingPage, '/services/kitchen-renovations');
  assert.equal(attribution.utm_campaign, 'renovations');
  assert.equal(attribution.gclid, 'sample-click-id');
  window.location.search = '?category=Detached%20Garages&service=Kitchen%20Renovations';
  assert.deepEqual(estimate.estimateSelection(), { category: 'Detached Garages', service: '' });
  window.location.search = '?category=not-a-category';
  assert.equal(estimate.estimateSelection().category, '');
  window.location.search = '?utm_source=facebook&fbclid=new-click-id';
  attribution = estimate.captureEstimateAttribution();
  assert.equal(attribution.gclid, undefined);
  assert.equal(attribution.utm_campaign, undefined);
  assert.equal(attribution.fbclid, 'new-click-id');
  estimate.emitEstimateEvent('falcon_estimate_success', { submission_id: 'test-id', service_category: 'Home Renovations' });
  assert.deepEqual(window.dataLayer.at(-1), { event: 'falcon_estimate_success', submission_id: 'test-id', service_category: 'Home Renovations' });
  assert.equal(estimate.hasEstimateReceipt(), false);
  estimate.saveEstimateReceipt('test-id');
  assert.equal(estimate.hasEstimateReceipt(), true);
  sessionStorage.getItem = () => { throw new Error('storage disabled'); };
  sessionStorage.setItem = () => { throw new Error('storage disabled'); };
  assert.doesNotThrow(() => estimate.captureEstimateAttribution());
  assert.doesNotThrow(() => estimate.estimateSelection());
  assert.equal(estimate.hasEstimateReceipt(), false);
  console.log('Estimate regression checks passed: categories, preselection, attribution, privacy-safe event payload and unavailable storage.');
} finally {
  for (const [key, value] of Object.entries(originalGlobals)) {
    if (value === undefined) delete globalThis[key]; else globalThis[key] = value;
  }
  await vite.close();
}
