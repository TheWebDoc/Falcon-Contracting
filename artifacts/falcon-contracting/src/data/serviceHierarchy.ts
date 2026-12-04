/**
 * Shared Falcon service hierarchy (Homepage brief section 02 / Services Overview brief).
 * Every link points to an EXISTING route. Where the approved label has no dedicated page,
 * the closest existing destination is used and flagged with `note` for owner approval.
 */
export type DivisionKey = 'home-renovations' | 'basement-development' | 'detached-garages' | 'landscaping-outdoor-living';

export type ServiceLink = { label: string; href: string; slug: string; note?: string };

export type Division = {
  key: DivisionKey;
  anchor: string;
  label: string;
  href: string;
  slug: string;
  services: ServiceLink[];
};

export const divisions: Division[] = [
  {
    key: 'home-renovations',
    anchor: 'home-renovations',
    label: 'Home Renovations',
    href: '/services/home-renovations',
    slug: 'home-renovations',
    services: [
      { label: 'Kitchen Renovations', href: '/services/kitchen-renovations', slug: 'kitchen-renovations' },
      { label: 'Bathroom Renovations', href: '/services/bathroom-renovations', slug: 'bathroom-renovations' },
      { label: 'Full Home Renovations', href: '/services/home-renovations', slug: 'home-renovations', note: 'No dedicated page; uses Home Renovations division page (covers whole-home and main-floor renovations).' },
      { label: 'Load-Bearing Wall Removal', href: '/services/load-bearing-wall-removal', slug: 'load-bearing-wall-removal' },
      { label: 'Home Additions', href: '/services/home-additions', slug: 'home-additions' },
    ],
  },
  {
    key: 'basement-development',
    anchor: 'basement-development',
    label: 'Basement Development',
    href: '/services/basement-development',
    slug: 'basement-development',
    services: [
      { label: 'Basement Finishing', href: '/services/basement-finishing', slug: 'basement-finishing' },
      { label: 'Basement Renovations', href: '/services/basement-renovations', slug: 'basement-renovations' },
      { label: 'Legal Secondary Suites', href: '/services/secondary-suites', slug: 'secondary-suites' },
    ],
  },
  {
    key: 'detached-garages',
    anchor: 'detached-garages',
    label: 'Detached Garages',
    href: '/services/garages',
    slug: 'garages',
    services: [
      { label: 'Detached Garage Construction', href: '/services/detached-garage-builds', slug: 'detached-garage-builds' },
      { label: 'Garage Finishing', href: '/services/garage-renovations', slug: 'garage-renovations', note: 'No dedicated Garage Finishing page; uses existing Garage Renovations page.' },
    ],
  },
  {
    key: 'landscaping-outdoor-living',
    anchor: 'landscaping-outdoor-living',
    label: 'Landscaping & Outdoor Living',
    href: '/services/landscaping',
    slug: 'landscaping',
    services: [
      { label: 'Deck Construction', href: '/services/deck-building', slug: 'deck-building' },
      { label: 'Fence Construction', href: '/services/fence-installations', slug: 'fence-installations' },
      { label: 'Patios & Paving Stones', href: '/services/paving-stones', slug: 'paving-stones' },
      { label: 'Retaining Walls', href: '/services/retaining-walls', slug: 'retaining-walls' },
      { label: 'Complete Landscaping', href: '/services/landscaping', slug: 'landscaping', note: 'No dedicated page; uses Landscaping division page.' },
    ],
  },
];

/** Category/service preselection for the central estimate form (/?category=..&service=..#estimate). */
const extraPreselect: Record<string, { category: string; service?: string }> = {
  'kitchens-bathrooms': { category: 'Home Renovations' },
  'accessory-residential-buildings': { category: 'Home Renovations' },
  'garage-flooring': { category: 'Detached Garages', service: 'Garage Finishing' },
  framing: { category: 'Other' },
  roofing: { category: 'Other' },
};

export function estimatePreselect(slug: string): { category?: string; service?: string } {
  for (const division of divisions) {
    if (division.slug === slug) {
      const own = division.services.find((s) => s.slug === slug);
      return own ? { category: division.label, service: own.label } : { category: division.label };
    }
    const match = division.services.find((s) => s.slug === slug);
    if (match) return { category: division.label, service: match.label };
  }
  return extraPreselect[slug] ?? {};
}

export function estimateHref(preselect: { category?: string; service?: string } = {}) {
  const params = new URLSearchParams();
  if (preselect.category) params.set('category', preselect.category);
  if (preselect.service) params.set('service', preselect.service);
  const query = params.toString().replace(/\+/g, '%20');
  return `/${query ? `?${query}` : ''}#estimate`;
}
