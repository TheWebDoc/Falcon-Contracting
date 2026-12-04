export const estimateCategories: Record<string, string[]> = {
  'Home Renovations': ['Kitchen Renovations', 'Bathroom Renovations', 'Full Home Renovations', 'Load-Bearing Wall Removal', 'Home Additions'],
  'Basement Development': ['Basement Finishing', 'Basement Renovations', 'Legal Secondary Suites'],
  'Detached Garages': ['Detached Garage Construction', 'Garage Finishing'],
  'Landscaping & Outdoor Living': ['Deck Construction', 'Fence Construction', 'Patios & Paving Stones', 'Retaining Walls', 'Complete Landscaping'],
  'Multiple Services': [],
  Other: [],
};

const attributionKey = 'falcon-estimate-attribution';
const selectionKey = 'falcon-estimate-selection';
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'] as const;
type Attribution = Record<string, string>;

function readSession(key: string): Attribution {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(sessionStorage.getItem(key) || '{}'); } catch { return {}; }
}

function writeSession(key: string, value: Attribution) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* Browsing without storage must not block inquiries. */ }
}

export function estimateSelection() {
  if (typeof window === 'undefined') return { category: '', service: '' };
  const query = new URLSearchParams(window.location.search);
  const saved = readSession(selectionKey);
  const category = query.get('category') ?? saved.category ?? '';
  const service = query.get('service') ?? saved.service ?? '';
  return {
    category: Object.hasOwn(estimateCategories, category) ? category : '',
    service: estimateCategories[category]?.includes(service) ? service : '',
  };
}

export function captureEstimateAttribution() {
  if (typeof window === 'undefined') return {};
  const saved = readSession(attributionKey);
  const query = new URLSearchParams(window.location.search);
  if (!saved.landingPage) saved.landingPage = window.location.pathname;
  if (!saved.referrer && document.referrer) {
    try { saved.referrer = new URL(document.referrer).origin; } catch { /* Ignore malformed referrers. */ }
  }
  const hasCampaign = campaignKeys.some((key) => query.has(key));
  if (hasCampaign) {
    for (const key of campaignKeys) {
      if (query.has(key)) saved[key] = (query.get(key) || '').slice(0, 500);
      else delete saved[key];
    }
    saved.leadSource = saved.utm_source || (saved.gclid || saved.gbraid || saved.wbraid ? 'google_ads' : saved.fbclid ? 'meta' : 'campaign');
  }
  if (!saved.leadSource) saved.leadSource = saved.referrer || 'direct';
  writeSession(attributionKey, saved);
  return saved;
}

export function leadAttribution() {
  return { ...captureEstimateAttribution(), originatingPage: readSession(attributionKey).originatingPage || (typeof window !== 'undefined' ? window.location.pathname : '/') };
}

export function emitEstimateEvent(event: string, fields: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const payload = { event, ...fields };
  const target = window as Window & { dataLayer?: Record<string, unknown>[] };
  (target.dataLayer ??= []).push(payload);
  window.dispatchEvent(new CustomEvent('falcon:analytics', { detail: payload }));
}

/** Captures engagement only. Successful leads are emitted exclusively after Netlify accepts the POST. */
export function initializeEstimateTracking() {
  captureEstimateAttribution();
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      emitEstimateEvent(href.startsWith('tel:') ? 'falcon_phone_click' : 'falcon_email_click', { location: window.location.pathname });
      return;
    }
    let url: URL;
    try { url = new URL(link.href); } catch { return; }
    if (url.origin !== window.location.origin) return;
    if (url.pathname.endsWith('/gallery')) emitEstimateEvent('falcon_portfolio_click', { location: window.location.pathname });
    if (url.hash !== '#estimate' && url.hash !== '#project-inquiry') return;
    const saved = captureEstimateAttribution();
    saved.originatingPage = window.location.pathname;
    writeSession(attributionKey, saved);
    const category = url.searchParams.get('category') || '';
    const service = url.searchParams.get('service') || '';
    if (url.searchParams.has('category')) {
      writeSession(selectionKey, { category, service });
      window.dispatchEvent(new CustomEvent('falcon:estimate-selection', { detail: { category, service } }));
    }
    emitEstimateEvent('falcon_estimate_click', { location: saved.originatingPage, category, service });
  }, true);
}

export function saveEstimateReceipt(submissionId: string) {
  try { sessionStorage.setItem('falcon-estimate-receipt', submissionId); } catch { /* Redirect still works without storage. */ }
}

export function hasEstimateReceipt() {
  try { return Boolean(sessionStorage.getItem('falcon-estimate-receipt')); } catch { return false; }
}
