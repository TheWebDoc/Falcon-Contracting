import { renovationProjectPhotos } from '@/data/renovationProjectPhotos';
import { bathroomProjectPhotos } from '@/data/bathroomProjectPhotos';
import { kitchenProjectPhotos } from '@/data/kitchenProjectPhotos';
import { wallRemovalProjectPhotos } from '@/data/wallRemovalProjectPhotos';
import { homeAdditionProjectPhotos } from '@/data/homeAdditionProjectPhotos';
import { basementProjectPhotos } from '@/data/basementProjectPhotos';
import { garageProjectPhotos } from '@/data/garageProjectPhotos';

import falconKitchen from '@assets/falcon2_1787964570371.webp';
import falconLivingRoom from '@assets/Falcon3_1787964656305.webp';
import falconDeck from '@assets/falcon4_1787964676730.webp';
import falconExterior from '@assets/falcon6_1787964708171.webp';
import patioPaversAerial from '@assets/20250605_200900_1788206982005.webp';
import patioPaversFinished from '@assets/PXL_20250609_221615345_1788206995349.webp';
import patioPaversGarden from '@assets/PXL_20250609_221959473_1788206953307.webp';
import frontLandscaping from '@assets/20250725_144702_1788207036749.webp';
import compositeDeck from '@assets/20250928_170229_1788207115440.webp';
import cedarFence from '@assets/20251003_104810_1788207160724.webp';
import basementFinishingBar from '@assets/falcon-basement-finishing-bar-hero.webp';
import basementRenovationsStair from '@assets/falcon-basement-renovations-stair-slat-wall.webp';
import secondarySuiteLiving from '@assets/falcon-secondary-suites-hero.webp';
import secondarySuiteKitchen from '@assets/falcon-secondary-suite-kitchen-hero.webp';
import secondarySuiteShower from '@assets/falcon-secondary-suite-shower-bathroom.webp';
import secondarySuiteBathroom from '@assets/falcon-secondary-suite-bathroom.webp';
import detachedGarageCompleted from '@assets/falcon-detached-garage-completed-hero.webp';
import detachedGarageSidingProgress from '@assets/falcon-detached-garage-siding-progress.webp';
import garageRenovationsHero from '@assets/falcon-garage-renovations-hero.webp';
import garageRenovationsRoof from '@assets/falcon-garage-renovations-roof.webp';

export type ProjectDivisionKey =
  | 'home-renovations'
  | 'basement-development'
  | 'detached-garages'
  | 'landscaping';

export type ProjectFilterKey = 'all' | ProjectDivisionKey;

export interface ProjectCategoryMeta {
  key: ProjectFilterKey;
  label: string;
  estimateCategory?: string;
  aliases: string[];
}

export interface GalleryPhotoRecord {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  categories: ProjectDivisionKey[];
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

export function parseGalleryCategory(raw: string | null | undefined): ProjectFilterKey {
  if (!raw) return 'all';
  const normalized = raw.trim().toLowerCase();
  const match = projectCategories.find(
    (category) => category.key === normalized || category.aliases.includes(normalized),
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
  src: kitchenProjectPhotos[0].image,
  alt: 'Completed Calgary kitchen renovation by Falcon Contracting Inc. with custom grey cabinetry, island seating and pendant lighting.',
};

// Structured, CMS-ready gallery catalog.
// Newest projects appear first; strongest completed photograph leads each sequence,
// followed by related construction-stage and finishing-detail photographs.
// Supports multiple main-category assignments without duplicate display in All Projects.
const rawGalleryPhotos: Omit<GalleryPhotoRecord, 'order'>[] = [
  // Home Renovations — Kitchens
  {
    id: 'kitchen-grey-island',
    src: kitchenProjectPhotos[0].image,
    width: kitchenProjectPhotos[0].width,
    height: kitchenProjectPhotos[0].height,
    alt: kitchenProjectPhotos[0].alt,
    categories: ['home-renovations'],
    published: true,
  },
  {
    id: 'kitchen-grey-appliances',
    src: kitchenProjectPhotos[1].image,
    width: kitchenProjectPhotos[1].width,
    height: kitchenProjectPhotos[1].height,
    alt: kitchenProjectPhotos[1].alt,
    categories: ['home-renovations'],
    published: true,
  },
  {
    id: 'kitchen-kavan-finished',
    src: kitchenProjectPhotos[2].image,
    width: kitchenProjectPhotos[2].width,
    height: kitchenProjectPhotos[2].height,
    alt: kitchenProjectPhotos[2].alt,
    categories: ['home-renovations'],
    published: true,
  },
  {
    id: 'kitchen-kavan-before',
    src: kitchenProjectPhotos[3].image,
    width: kitchenProjectPhotos[3].width,
    height: kitchenProjectPhotos[3].height,
    alt: kitchenProjectPhotos[3].alt,
    categories: ['home-renovations'],
    published: true,
  },
  {
    id: 'kitchen-calgary-white',
    src: falconKitchen,
    width: 1360,
    height: 612,
    alt: 'Completed Calgary-area kitchen renovation with white cabinets, counters and stainless steel appliances.',
    categories: ['home-renovations'],
    published: true,
  },

  // Basement Development — Peyman & Finished Basements
  {
    id: 'basement-peyman-living',
    src: basementProjectPhotos[0].image,
    width: basementProjectPhotos[0].width,
    height: basementProjectPhotos[0].height,
    alt: basementProjectPhotos[0].alt,
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'basement-peyman-wet-bar',
    src: basementProjectPhotos[1].image,
    width: basementProjectPhotos[1].width,
    height: basementProjectPhotos[1].height,
    alt: basementProjectPhotos[1].alt,
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'basement-peyman-bathroom',
    src: basementProjectPhotos[2].image,
    width: basementProjectPhotos[2].width,
    height: basementProjectPhotos[2].height,
    alt: basementProjectPhotos[2].alt,
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'basement-peyman-framing',
    src: basementProjectPhotos[3].image,
    width: basementProjectPhotos[3].width,
    height: basementProjectPhotos[3].height,
    alt: basementProjectPhotos[3].alt,
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'basement-finishing-bar',
    src: basementFinishingBar,
    width: 2000,
    height: 924,
    alt: 'Finished Calgary basement recreation space with custom wood bar, cabinetry and warm pendant lighting.',
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'basement-stair-slat-wall',
    src: basementRenovationsStair,
    width: 2000,
    height: 924,
    alt: 'Renovated Calgary basement staircase and lower landing with vertical wood slat accent wall and modern flooring.',
    categories: ['basement-development'],
    published: true,
  },

  // Detached Garages — Completed & Construction Stages
  {
    id: 'garage-detached-completed-hero',
    src: detachedGarageCompleted,
    width: 2000,
    height: 924,
    alt: 'Completed detached double-car garage in Calgary built by Falcon Contracting with dark siding, trim and overhead garage door.',
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-single-completed',
    src: garageProjectPhotos[0].image,
    width: garageProjectPhotos[0].width,
    height: garageProjectPhotos[0].height,
    alt: garageProjectPhotos[0].alt,
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-single-siding',
    src: garageProjectPhotos[2].image,
    width: garageProjectPhotos[2].width,
    height: garageProjectPhotos[2].height,
    alt: garageProjectPhotos[2].alt,
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-single-sheathing',
    src: garageProjectPhotos[1].image,
    width: garageProjectPhotos[1].width,
    height: garageProjectPhotos[1].height,
    alt: garageProjectPhotos[1].alt,
    categories: ['detached-garages'],
    published: true,
  },

  // Landscaping & Outdoor Living — Patios, Decks, Fences, Front Yard
  {
    id: 'landscaping-patio-aerial',
    src: patioPaversAerial,
    width: 2000,
    height: 1125,
    alt: 'Newly installed patio pavers beside raised garden beds and a privacy fence in a Calgary backyard.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-patio-finished',
    src: patioPaversFinished,
    width: 2000,
    height: 2000,
    alt: 'Patterned patio pavers installed beside a backyard fence and raised garden bed in Calgary.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-patio-garden',
    src: patioPaversGarden,
    width: 2000,
    height: 1125,
    alt: 'Completed Calgary-area backyard patio with pavers, raised garden bed and privacy fencing.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-composite-deck',
    src: compositeDeck,
    width: 2000,
    height: 900,
    alt: 'Dark composite deck with white railings beside a Calgary home.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-cedar-fence',
    src: cedarFence,
    width: 2000,
    height: 924,
    alt: 'New cedar privacy fence enclosing a sunny Calgary-area residential backyard.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-front-yard',
    src: frontLandscaping,
    width: 2000,
    height: 900,
    alt: 'Front-yard landscaping in Calgary with white decorative rock, river stones and shaped evergreen shrubs.',
    categories: ['landscaping'],
    published: true,
  },
  {
    id: 'landscaping-wood-deck',
    src: falconDeck,
    width: 765,
    height: 1020,
    alt: 'Completed wood deck with white railings leading into a fenced Calgary backyard.',
    categories: ['landscaping'],
    published: true,
  },

  // Home Renovations — Bathrooms
  ...bathroomProjectPhotos.map((photo, idx) => ({
    id: `bathroom-project-${idx + 1}`,
    src: photo.image,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    categories: ['home-renovations'] as ProjectDivisionKey[],
    published: true,
  })),

  // Basement Development — Legal Secondary Suites
  {
    id: 'suite-living-area',
    src: secondarySuiteLiving,
    width: 2000,
    height: 924,
    alt: 'Completed Calgary legal secondary suite living room with recessed lighting and modern flooring.',
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'suite-kitchen',
    src: secondarySuiteKitchen,
    width: 1400,
    height: 1050,
    alt: 'Secondary suite kitchen in Calgary with blue cabinetry, stainless steel appliances and durable countertops.',
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'suite-shower-bathroom',
    src: secondarySuiteShower,
    width: 1200,
    height: 1600,
    alt: 'Secondary suite bathroom with tiled walk-in shower enclosure, modern fixtures and clean vanity finishes.',
    categories: ['basement-development'],
    published: true,
  },
  {
    id: 'suite-bathroom',
    src: secondarySuiteBathroom,
    width: 1200,
    height: 1600,
    alt: 'Finished legal secondary suite bathroom in Calgary with modern vanity, mirror and tiled tub surround.',
    categories: ['basement-development'],
    published: true,
  },

  // Detached Garages — Gabled Garage, Interior Finishing & Exterior Integration
  {
    id: 'garage-gabled-exterior',
    src: garageProjectPhotos[3].image,
    width: garageProjectPhotos[3].width,
    height: garageProjectPhotos[3].height,
    alt: garageProjectPhotos[3].alt,
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-gabled-roofing',
    src: garageProjectPhotos[5].image,
    width: garageProjectPhotos[5].width,
    height: garageProjectPhotos[5].height,
    alt: garageProjectPhotos[5].alt,
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-gabled-framing',
    src: garageProjectPhotos[4].image,
    width: garageProjectPhotos[4].width,
    height: garageProjectPhotos[4].height,
    alt: garageProjectPhotos[4].alt,
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-finishing-interior',
    src: garageRenovationsHero,
    width: 2000,
    height: 924,
    alt: 'Garage interior finishing in Calgary with taped drywall walls and ceiling, lighting, overhead door opener and custom wood storage shelving.',
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-siding-progress',
    src: detachedGarageSidingProgress,
    width: 832,
    height: 1800,
    alt: 'Exterior siding installation in progress on a Calgary detached garage with house wrap and vertical trim.',
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'garage-completed-roof',
    src: garageRenovationsRoof,
    width: 2000,
    height: 924,
    alt: 'Completed grey asphalt shingle roof with ridge cap and vents on a Calgary detached garage.',
    categories: ['detached-garages'],
    published: true,
  },
  {
    id: 'exterior-garage-front-landscaping',
    src: falconExterior,
    width: 765,
    height: 1020,
    alt: 'Finished Calgary-area residential front entry with landscaping, stone, siding and a wood garage door.',
    categories: ['detached-garages', 'landscaping'],
    published: true,
  },

  // Home Renovations — Structural Wall Removal & Open-Concept Living
  ...wallRemovalProjectPhotos.map((photo, idx) => ({
    id: `wall-removal-${idx + 1}`,
    src: photo.image,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    categories: ['home-renovations'] as ProjectDivisionKey[],
    published: true,
  })),
  {
    id: 'living-room-open-concept',
    src: falconLivingRoom,
    width: 768,
    height: 1020,
    alt: 'Open-concept living and dining room renovation with a fireplace, seating and warm wood floors.',
    categories: ['home-renovations'],
    published: true,
  },

  // Home Renovations — Home Additions
  ...homeAdditionProjectPhotos.map((photo, idx) => ({
    id: `home-addition-${idx + 1}`,
    src: photo.image,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    categories: ['home-renovations'] as ProjectDivisionKey[],
    published: true,
  })),

  // Home Renovations & Basement Development — Full Home Renovation Series
  ...renovationProjectPhotos.map((photo, idx) => ({
    id: `full-home-renovation-${idx + 1}`,
    src: photo.image,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    categories: photo.serviceSlugs.includes('basement-development')
      ? (['home-renovations', 'basement-development'] as ProjectDivisionKey[])
      : (['home-renovations'] as ProjectDivisionKey[]),
    published: true,
  })),
];

export const ourProjectsPhotos: GalleryPhotoRecord[] = (() => {
  const seenSrc = new Set<string>();
  const deduped: GalleryPhotoRecord[] = [];
  for (const item of rawGalleryPhotos) {
    if (seenSrc.has(item.src)) continue;
    seenSrc.add(item.src);
    deduped.push({ ...item, order: deduped.length + 1 });
  }
  return deduped;
})();

export function getPublishedProjects(filter: ProjectFilterKey): GalleryPhotoRecord[] {
  const published = ourProjectsPhotos
    .filter((item) => item.published)
    .sort((a, b) => a.order - b.order);
  if (filter === 'all') return published;
  return published.filter((item) => item.categories.includes(filter));
}
