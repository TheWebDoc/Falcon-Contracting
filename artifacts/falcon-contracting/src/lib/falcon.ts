export const phone = '587-435-7321';
export const phoneHref = 'tel:+15874357321';
export const email = 'info@falconcontractinginc.com';
export const emailHref = `mailto:${email}`;
/** Existing public Google review search used across the site. No Google Place ID is on file, so no direct "write a review" URL exists yet. */
export const reviewSearchUrl = 'https://www.google.com/search?q=Falcon+Contracting+Inc.+Calgary+reviews';
export const socialLinks = [
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/falconcontractinginc/' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/p/Falcon-Contracting-Inc-100076181383221/' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/falcon-contracting-inc-771855397/' },
  { key: 'google', label: 'Google Business Profile', href: 'https://www.google.com/maps?cid=8278174168889957355' },
] as const;
export const ESTIMATE_HASH = '#estimate';

type FalconEventDetails = Record<string, string | undefined>;

export function trackFalconEvent(name: string, details: FalconEventDetails = {}) {
  if (typeof window === 'undefined') return;
  const payload = { event: `falcon_${name}`, ...details };
  const dataLayer = (window as Window & { dataLayer?: Record<string, string | undefined>[] }).dataLayer;
  dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent('falcon:conversion', { detail: payload }));
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Scrolls to an element id, accounting for the sticky header via scroll-margin, and moves focus for keyboard users. */
export function scrollToId(id: string, focus = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  return true;
}
