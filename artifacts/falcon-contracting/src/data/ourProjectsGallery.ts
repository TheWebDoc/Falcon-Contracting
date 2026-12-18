import { kitchenCarouselPhotos } from '@/data/kitchenProjectPhotos';
import { bathroomCarouselPhotos } from '@/data/bathroomProjectPhotos';
import { fullHomeCarouselPhotos } from '@/data/renovationProjectPhotos';
import { wallRemovalCarouselPhotos } from '@/data/wallRemovalProjectPhotos';
import { homeAdditionCarouselPhotos } from '@/data/homeAdditionProjectPhotos';
import {
  basementFinishingCarouselPhotos,
  basementRenovationsCarouselPhotos,
  secondarySuitesCarouselPhotos,
} from '@/data/basementProjectPhotos';
import {
  detachedGarageCarouselPhotos,
  garageFinishingCarouselPhotos,
} from '@/data/garageProjectPhotos';
import {
  completeLandscapingCarouselPhotos,
  deckCarouselPhotos,
  fenceCarouselPhotos,
  patiosCarouselPhotos,
  retainingWallsCarouselPhotos,
} from '@/data/landscapingCarouselPhotos';

export type ProjectDivisionKey =
  | 'home-renovations'
  | 'basement-development'
  | 'detached-garages'
  | 'landscaping';

export type ProjectFilterKey = 'all' | ProjectDivisionKey;

export type ProjectServiceKey =
  | 'kitchen-renovations'
  | 'bathroom-renovations'
  | 'full-home-renovations'
  | 'wall-removal'
  | 'home-additions'
  | 'basement-finishing'
  | 'basement-renovations'
  | 'secondary-suites'
  | 'detached-garage-construction'
  | 'garage-finishing'
  | 'deck-construction'
  | 'fence-construction'
  | 'patios-paving'
  | 'retaining-walls'
  | 'complete-landscaping';

export type ProjectServiceFilterKey = 'all' | ProjectServiceKey;

export interface ProjectCategoryMeta {
  key: ProjectFilterKey;
  label: string;
  estimateCategory?: string;
  aliases: string[];
}

export interface ProjectServiceMeta {
  key: ProjectServiceKey;
  label: string;
  division: ProjectDivisionKey;
  estimateService: string;
}

export interface GalleryPhotoRecord {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  categories: ProjectDivisionKey[];
  serviceKey: ProjectServiceKey;
  serviceLabel: string;
  serviceOrder: number;
  published: boolean;
  order: number;
}

export const projectCategories: ProjectCategoryMeta[] = [
  {
    key: 'all',
    label: 'All Projects',
    aliases: ['all', 'all-projects', 'all projects'],
  },
  {
    key: 'home-renovations',
    label: 'Home Renovations',
    estimateCategory: 'Home Renovations',
    aliases: ['home-renovations', 'home renovations', 'renovations', 'kitchens', 'bathrooms'],
  },
  {
    key: 'basement-development',
    label: 'Basement Development',
    estimateCategory: 'Basement Development',
    aliases: ['basement-development', 'basement development', 'basements', 'secondary-suites'],
  },
  {
    key: 'detached-garages',
    label: 'Detached Garages',
    estimateCategory: 'Detached Garages',
    aliases: ['detached-garages', 'detached garages', 'garages'],
  },
  {
    key: 'landscaping',
    label: 'Landscaping & Outdoor Living',
    estimateCategory: 'Landscaping & Outdoor Living',
    aliases: ['landscaping', 'landscaping-outdoor-living', 'landscaping & outdoor living', 'outdoor-living'],
  },
];

export const projectServices: ProjectServiceMeta[] = [
  { key: 'kitchen-renovations', label: 'Kitchen Renovations', division: 'home-renovations', estimateService: 'Kitchen Renovations' },
  { key: 'bathroom-renovations', label: 'Bathroom Renovations', division: 'home-renovations', estimateService: 'Bathroom Renovations' },
  { key: 'full-home-renovations', label: 'Full Home Renovations', division: 'home-renovations', estimateService: 'Full Home Renovations' },
  { key: 'wall-removal', label: 'Wall Removal', division: 'home-renovations', estimateService: 'Load-Bearing Wall Removal' },
  { key: 'home-additions', label: 'Home Additions', division: 'home-renovations', estimateService: 'Home Additions' },

  { key: 'basement-finishing', label: 'Basement Finishing', division: 'basement-development', estimateService: 'Basement Finishing' },
  { key: 'basement-renovations', label: 'Basement Renovations', division: 'basement-development', estimateService: 'Basement Renovations' },
  { key: 'secondary-suites', label: 'Secondary Suites', division: 'basement-development', estimateService: 'Secondary Suites' },

  { key: 'detached-garage-construction', label: 'Detached Garages', division: 'detached-garages', estimateService: 'Detached Garage Construction' },
  { key: 'garage-finishing', label: 'Garage Finishing & Renovations', division: 'detached-garages', estimateService: 'Garage Finishing & Renovations' },

  { key: 'deck-construction', label: 'Decks', division: 'landscaping', estimateService: 'Deck Construction' },
  { key: 'fence-construction', label: 'Fences', division: 'landscaping', estimateService: 'Fence Construction' },
  { key: 'patios-paving', label: 'Patios & Paving', division: 'landscaping', estimateService: 'Patios & Paving Stones' },
  { key: 'retaining-walls', label: 'Retaining Walls', division: 'landscaping', estimateService: 'Retaining Walls' },
  { key: 'complete-landscaping', label: 'Complete Landscaping', division: 'landscaping', estimateService: 'Complete Landscaping' },
];

export function getServicesForDivision(division: ProjectFilterKey): ProjectServiceMeta[] {
  if (division === 'all') return [];
  return projectServices.filter((service) => service.division === division);
}

export function parseGalleryCategory(raw: string | null | undefined): ProjectFilterKey {
  if (!raw) return 'all';
  const normalized = raw.trim().toLowerCase();
  const match = projectCategories.find(
    (category) => category.key === normalized || category.aliases.includes(normalized),
  );
  return match ? match.key : 'all';
}

export function parseGalleryService(
  raw: string | null | undefined,
  division: ProjectFilterKey,
): ProjectServiceFilterKey {
  if (!raw || division === 'all') return 'all';
  const normalized = raw.trim().toLowerCase();
  const match = projectServices.find(
    (service) => service.division === division && service.key === normalized,
  );
  return match ? match.key : 'all';
}

export function galleryHrefForDivision(divisionName: string): string {
  const normalized = divisionName.trim().toLowerCase();
  const match = projectCategories.find(
    (category) =>
      category.key !== 'all' &&
      (category.label.toLowerCase() === normalized ||
        category.estimateCategory?.toLowerCase() === normalized ||
        category.aliases.includes(normalized)),
  );
  return match ? `/gallery?category=${match.key}` : '/gallery';
}

export const ourProjectsGalleryOgImage = {
  src: kitchenCarouselPhotos[0].src,
  alt: kitchenCarouselPhotos[0].alt,
};

type CarouselPhotoInput = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

interface ServicePhotoCollection {
  serviceKey: ProjectServiceKey;
  serviceLabel: string;
  division: ProjectDivisionKey;
  photos: CarouselPhotoInput[];
}

const servicePhotoCollections: ServicePhotoCollection[] = [
  // Interleaved across the 4 divisions so "All Projects" opens with a balanced showcase of every service
  { serviceKey: 'kitchen-renovations', serviceLabel: 'Kitchen Renovations', division: 'home-renovations', photos: kitchenCarouselPhotos },
  { serviceKey: 'basement-finishing', serviceLabel: 'Basement Finishing', division: 'basement-development', photos: basementFinishingCarouselPhotos },
  { serviceKey: 'detached-garage-construction', serviceLabel: 'Detached Garages', division: 'detached-garages', photos: detachedGarageCarouselPhotos },
  { serviceKey: 'deck-construction', serviceLabel: 'Decks', division: 'landscaping', photos: deckCarouselPhotos },

  { serviceKey: 'bathroom-renovations', serviceLabel: 'Bathroom Renovations', division: 'home-renovations', photos: bathroomCarouselPhotos },
  { serviceKey: 'basement-renovations', serviceLabel: 'Basement Renovations', division: 'basement-development', photos: basementRenovationsCarouselPhotos },
  { serviceKey: 'garage-finishing', serviceLabel: 'Garage Finishing & Renovations', division: 'detached-garages', photos: garageFinishingCarouselPhotos },
  { serviceKey: 'patios-paving', serviceLabel: 'Patios & Paving', division: 'landscaping', photos: patiosCarouselPhotos },

  { serviceKey: 'full-home-renovations', serviceLabel: 'Full Home Renovations', division: 'home-renovations', photos: fullHomeCarouselPhotos },
  { serviceKey: 'secondary-suites', serviceLabel: 'Secondary Suites', division: 'basement-development', photos: secondarySuitesCarouselPhotos },
  { serviceKey: 'fence-construction', serviceLabel: 'Fences', division: 'landscaping', photos: fenceCarouselPhotos },

  { serviceKey: 'wall-removal', serviceLabel: 'Wall Removal', division: 'home-renovations', photos: wallRemovalCarouselPhotos },
  { serviceKey: 'retaining-walls', serviceLabel: 'Retaining Walls', division: 'landscaping', photos: retainingWallsCarouselPhotos },

  { serviceKey: 'home-additions', serviceLabel: 'Home Additions', division: 'home-renovations', photos: homeAdditionCarouselPhotos },
  { serviceKey: 'complete-landscaping', serviceLabel: 'Complete Landscaping', division: 'landscaping', photos: completeLandscapingCarouselPhotos },
];

// Build deduplicated gallery catalog using round-robin interleaving across all 15 services.
// - In "All Projects" and division views, visitors immediately see a balanced variety of services.
// - When filtering to a specific service, photos appear in their original curated sequence (serviceOrder).
export const ourProjectsPhotos: GalleryPhotoRecord[] = (() => {
  const seenSrc = new Set<string>();
  const interleaved: GalleryPhotoRecord[] = [];
  const maxLength = Math.max(...servicePhotoCollections.map((c) => c.photos.length));

  for (let round = 0; round < maxLength; round++) {
    for (const collection of servicePhotoCollections) {
      const photo = collection.photos[round];
      if (!photo) continue;
      if (seenSrc.has(photo.src)) continue;
      seenSrc.add(photo.src);
      interleaved.push({
        id: `${collection.serviceKey}-${round + 1}`,
        src: photo.src,
        width: photo.width,
        height: photo.height,
        alt: photo.alt,
        caption: photo.caption,
        categories: [collection.division],
        serviceKey: collection.serviceKey,
        serviceLabel: collection.serviceLabel,
        serviceOrder: round + 1,
        published: true,
        order: interleaved.length + 1,
      });
    }
  }

  return interleaved;
})();

export function getPublishedProjects(
  filter: ProjectFilterKey,
  serviceFilter: ProjectServiceFilterKey = 'all',
): GalleryPhotoRecord[] {
  const published = ourProjectsPhotos.filter((item) => item.published);
  if (filter === 'all') {
    return published.sort((a, b) => a.order - b.order);
  }
  const byDivision = published.filter((item) => item.categories.includes(filter));
  if (serviceFilter !== 'all') {
    return byDivision
      .filter((item) => item.serviceKey === serviceFilter)
      .sort((a, b) => a.serviceOrder - b.serviceOrder);
  }
  return byDivision.sort((a, b) => a.order - b.order);
}

export function getCategoryPhotoCount(filter: ProjectFilterKey): number {
  return getPublishedProjects(filter).length;
}

export function getServicePhotoCount(
  division: ProjectDivisionKey,
  serviceKey: ProjectServiceKey,
): number {
  return ourProjectsPhotos.filter(
    (item) => item.published && item.categories.includes(division) && item.serviceKey === serviceKey,
  ).length;
}
