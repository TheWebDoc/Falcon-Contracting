import falconKitchen from '@assets/falcon2_1787964570371.webp';
import falconLivingRoom from '@assets/Falcon3_1787964656305.webp';
import falconDeck from '@assets/falcon4_1787964676730.webp';
import falconExterior from '@assets/falcon6_1787964708171.webp';
import accessoryBuildingHero from '@assets/falcon-accessory-building-hero.webp';
import patioPaversAerial from '@assets/PXL_20250609_221959473_1788206953307.webp';
import patioPaversFinished from '@assets/20250605_200900_1788206982005.webp';
import patioPaversGarden from '@assets/PXL_20250609_221615345_1788206995349.webp';
import frontLandscaping from '@assets/20250725_144702_1788207036749.webp';
import compositeDeck from '@assets/20250928_170229_1788207115440.webp';
import cedarFence from '@assets/20251003_104810_1788207160724.webp';
import bathroomShowerHero from '@assets/falcon-bathroom-shower-hero.webp';
import greyVanity from '@assets/falcon-bathroom-grey-vanity.webp';
import backlitVanity from '@assets/falcon-bathroom-backlit-vanity.webp';
import finishedBasement from '@assets/falcon-house-finished-basement.webp';
import basementFinishingHero from '@assets/falcon-basement-finishing-bar-hero.webp';
import secondarySuitesHero from '@assets/falcon-secondary-suites-hero.webp';
import secondarySuiteKitchenHero from '@assets/falcon-secondary-suite-kitchen-hero.webp';
import secondarySuiteBathroom from '@assets/falcon-secondary-suite-bathroom.webp';
import secondarySuiteShowerBathroom from '@assets/falcon-secondary-suite-shower-bathroom.webp';
import basementRenovationStairs from '@assets/falcon-basement-renovations-stair-slat-wall.webp';
import garageRenovationsHero from '@assets/falcon-garage-renovations-hero.webp';
import garageRenovationsRoof from '@assets/falcon-garage-renovations-roof.webp';
import detachedGarageSiding from '@assets/falcon-detached-garage-siding-progress.webp';
import bedroomAdjoining from '@assets/falcon-house-bedroom-adjoining-room.webp';
import mainLiving from '@assets/falcon-house-main-living-room.webp';
import finishedBedroom from '@assets/falcon-house-finished-bedroom.webp';
import interiorFraming from '@assets/falcon-house-interior-framing.webp';
import wallRemovalBeam from '@assets/falcon-vista-wall-removal-beam.webp';
import kitchenSinkBacksplash from '@assets/falcon-kavan-kitchen-sink-backsplash.webp';
import additionExterior from '@assets/falcon-addition-finished-exterior.webp';
import additionInterior from '@assets/falcon-addition-finished-interior.webp';

type Photo = { src: string; w: number; h: number; alt: string; caption: string; aspect?: 'square' | 'portrait' | 'natural'; objectPosition?: string };

const P = {
  additionExterior: { src: additionExterior, w: 1600, h: 1600, alt: 'Finished rear house addition with light stucco, white trim, corner windows and a roof connection to the existing home beside a wood deck.', caption: 'House addition · Finished exterior', objectPosition: 'center 28%' },
  additionInterior: { src: additionInterior, w: 1600, h: 1600, alt: 'House addition interior with windows awaiting final trim, neutral walls, light wood-look flooring, white baseboards and a ceiling fan.', caption: 'House addition · Interior finishes', aspect: 'natural' as const },
  kitchenSinkBacksplash: { src: kitchenSinkBacksplash, w: 1800, h: 810, alt: 'Renovated Kavan kitchen with grey lower cabinets, white upper cabinets, a light countertop, hexagonal-tile backsplash and black sink and faucet.', caption: 'Kitchen renovation · Sink and backsplash', aspect: 'natural' as const },
  wallRemovalBeam: { src: wallRemovalBeam, w: 1800, h: 810, alt: 'Exposed wood beam and framing over a wide interior opening during the Vista load-bearing wall removal project.', caption: 'Load-bearing wall removal · Exposed beam and opening', aspect: 'natural' as const },
  garageRoof: { src: garageRenovationsRoof, w: 2000, h: 924, alt: 'Garage roof with grey asphalt shingles, ridge caps and roof vents, viewed from above with neighbouring homes in the background.', caption: 'Garage renovations · Shingle roof', aspect: 'natural' as const },
  garageRenovation: { src: garageRenovationsHero, w: 2000, h: 924, alt: 'Garage interior with a sectional garage door, ceiling opener, drywall, overhead storage shelving, recessed lights and a concrete floor.', caption: 'Garage renovations · Interior' },
  detachedGarageSiding: { src: detachedGarageSiding, w: 832, h: 1800, alt: 'Detached garage under construction with dark horizontal siding, exposed house wrap, an open garage doorway and snow on the ground.', caption: 'Detached garage build · Siding in progress', aspect: 'natural' as const },
  detachedGarage: { src: accessoryBuildingHero, w: 2000, h: 924, alt: 'Completed detached garage with dark horizontal siding, two white garage doors, separate entry doors and a concrete apron.', caption: 'Detached garage build · Exterior' },
  basementStairs: { src: basementRenovationStairs, w: 1350, h: 1800, alt: 'Renovated basement with carpeted stairs, a vertical wood-slat feature wall, wood-look flooring and a wet bar.', caption: 'Basement renovations · Stairs and feature wall', aspect: 'portrait' as const },
  secondarySuiteShower: { src: secondarySuiteShowerBathroom, w: 1800, h: 1800, alt: 'Secondary suite bathroom with a frosted-glass corner shower, vertical grey tile, white vanity, large mirror and wood-look flooring.', caption: 'Secondary suites · Shower and vanity', aspect: 'square' as const },
  secondarySuiteKitchen: { src: secondarySuiteKitchenHero, w: 2000, h: 924, alt: 'Secondary suite kitchen with blue-fronted cabinets, white countertops, stainless steel appliances and wood-look flooring.', caption: 'Secondary suites · Kitchen' },
  secondarySuiteBathroom: { src: secondarySuiteBathroom, w: 1352, h: 1800, alt: 'Secondary suite bathroom with a light vanity, white basin, black-framed mirror, two wall lights, white toilet and wood-look flooring.', caption: 'Secondary suites · Bathroom', aspect: 'portrait' as const },
  secondarySuite: { src: secondarySuitesHero, w: 2000, h: 1502, alt: 'Finished lower-level interior with light grey walls, wood-look flooring, recessed lighting, white doors and a carpeted staircase.', caption: 'Secondary suites · Finished interior' },
  basementFinishing: { src: basementFinishingHero, w: 1350, h: 1800, alt: 'Finished basement with a wood-cabinet wet bar, black countertop and faucet, brick-look backsplash, sliding wood barn doors and wood-look flooring.', caption: 'Basement finishing · Wet bar and barn doors' },
  accessoryBuilding: { src: accessoryBuildingHero, w: 2000, h: 924, alt: 'Detached accessory building with grey horizontal siding, two white garage doors, separate entry doors and a concrete apron.', caption: 'Accessory residential building · Exterior' },
  kitchen: { src: falconKitchen, w: 1360, h: 612, alt: 'Completed Calgary-area kitchen with white cabinetry, countertops and stainless steel appliances.', caption: 'Kitchen · Calgary area' },
  living: { src: falconLivingRoom, w: 768, h: 1020, alt: 'Calgary-area living and dining room with a fireplace and warm wood flooring.', caption: 'Related interior · Calgary area' },
  deck: { src: falconDeck, w: 765, h: 1020, alt: 'Finished Calgary-area residential deck beside the home.', caption: 'Outdoor living · Calgary area' },
  exterior: { src: falconExterior, w: 765, h: 1020, alt: 'Calgary-area home exterior with stone, siding, landscaping and a wood garage door.', caption: 'Related residential exterior · Calgary area' },
  aerial: { src: patioPaversAerial, w: 2000, h: 1125, alt: 'Aerial view of a paving-stone patio and landscaped backyard.', caption: 'Paving-stone patio · Calgary area' },
  pavers: { src: patioPaversFinished, w: 2000, h: 2000, alt: 'Finished paving-stone patio with a clean pattern and edging.', caption: 'Paving-stone patio, finished' },
  garden: { src: patioPaversGarden, w: 2000, h: 1125, alt: 'Paving-stone patio set within a residential garden.', caption: 'Related landscaping · patio and garden' },
  front: { src: frontLandscaping, w: 2000, h: 900, alt: 'Landscaped residential front yard with planting beds and grade work.', caption: 'Related landscaping · front yard' },
  composite: { src: compositeDeck, w: 2000, h: 900, alt: 'Composite deck with railings attached to a residential home.', caption: 'Composite deck · Calgary area' },
  fence: { src: cedarFence, w: 2000, h: 924, alt: 'Cedar privacy fence along a residential property line.', caption: 'Cedar fence · Calgary area' },
  bathroomHero: { src: bathroomShowerHero, w: 2000, h: 924, alt: 'Renovated bathroom with glass-enclosed marble-look shower, recessed niche, grab bars, white vanity and oval mirror.', caption: 'Bathroom renovation · Shower and vanity' },
  vanity: { src: greyVanity, w: 1800, h: 1800, alt: 'Light grey bathroom vanity with white basin, round mirror and dark tile floor.', caption: 'Bathroom renovation · Vanity' },
  backlitVanity: { src: backlitVanity, w: 1800, h: 1800, alt: 'Dark bathroom vanity with white basin, black faucet, backlit rectangular mirror and sculptural wall light beside a white toilet.', caption: 'Bathroom renovation · Vanity and lighting', aspect: 'square' as const },
  basement: { src: finishedBasement, w: 1800, h: 1352, alt: 'Finished basement room with wood-look flooring and grey walls.', caption: 'Basement renovation · Finished room' },
  bedroomAdj: { src: bedroomAdjoining, w: 1800, h: 1352, alt: 'Finished bedroom with an open doorway to an adjoining room.', caption: 'Home renovation · Bedroom' },
  mainLiving: { src: mainLiving, w: 1800, h: 1352, alt: 'Renovated living space with grey walls, white trim and wood-look flooring.', caption: 'Home renovation · Living space' },
  bedroom: { src: finishedBedroom, w: 1800, h: 1352, alt: 'Renovated bedroom with grey walls, white baseboards and wood-look flooring.', caption: 'Home renovation · Interior finishes' },
  framing: { src: interiorFraming, w: 1800, h: 1352, alt: 'Interior framing with exposed wood studs before drywall.', caption: 'Interior framing · Work in progress' },
};
const related = (p: Photo, note: string): Photo => ({ ...p, caption: `${note} · ${p.caption.split(' · ').pop()}` });

const map: Record<string, [Photo, Photo]> = {
  'home-renovations': [P.living, P.bedroomAdj],
  'kitchen-renovations': [P.kitchen, P.kitchenSinkBacksplash],
  'bathroom-renovations': [P.bathroomHero, P.backlitVanity],
  'kitchens-bathrooms': [P.kitchen, P.vanity],
  'load-bearing-wall-removal': [P.living, P.wallRemovalBeam],
  'home-additions': [P.additionExterior, P.additionInterior],
  'accessory-residential-buildings': [P.accessoryBuilding, related(P.garden, 'Related yard')],
  'basement-development': [P.basement, P.bedroom],
  'basement-finishing': [P.secondarySuite, P.secondarySuiteBathroom],
  'basement-renovations': [P.basement, P.basementStairs],
  'secondary-suites': [P.secondarySuiteKitchen, P.secondarySuiteShower],
  'basement-framing': [P.basement, P.framing],
  framing: [P.mainLiving, P.framing],
  garages: [related(P.exterior, 'Related exterior'), related(P.front, 'Related property')],
  'detached-garage-builds': [P.detachedGarage, P.detachedGarageSiding],
  'garage-renovations': [P.garageRenovation, P.garageRoof],
  'garage-flooring': [related(P.exterior, 'Related residential exterior'), related(P.pavers, 'Related paving-stone surface')],
  'garage-framing': [related(P.exterior, 'Related garage exterior'), related(P.front, 'Related property')],
  roofing: [related(P.exterior, 'Related residential exterior'), related(P.front, 'Related property')],
  landscaping: [P.aerial, P.deck],
  'retaining-walls': [related(P.front, 'Related grade and landscaping'), related(P.garden, 'Related yard')],
  'paving-stones': [P.aerial, P.pavers],
  'fence-installations': [P.fence, related(P.front, 'Related property')],
  'deck-building': [P.composite, P.deck],
  'custom-pergolas': [related(P.deck, 'Related outdoor living'), related(P.pavers, 'Related patio')],
  'concrete-services': [related(P.pavers, 'Related patio surface'), related(P.aerial, 'Related patio')],
};
const fallback: [Photo, Photo] = [P.mainLiving, related(P.exterior, 'Related exterior')];

export const servicePhotoSlugs = Object.keys(map);
export const getServicePhotos = (slug: string) => map[slug === 'full-home-renovations' ? 'home-renovations' : slug] ?? fallback;
export const approachPhotoFor = (slug: string): Photo => getServicePhotos(slug)[1];

export function ServiceHeroPhoto({ slug }: { slug: string }) {
  const p = getServicePhotos(slug)[0];
  return (
    <figure className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black" data-testid={`img-service-hero-${slug}`}>
      <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover" style={p.objectPosition ? { objectPosition: p.objectPosition } : undefined} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/80 opacity-50" aria-hidden="true" />
      <figcaption className="sr-only">{p.caption}</figcaption>
    </figure>
  );
}

export function ServiceApproachPhoto({ slug }: { slug: string }) {
  const p = approachPhotoFor(slug);
  return (
    <figure className="mt-10 max-w-lg overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))]" data-testid={`img-service-approach-${slug}`}>
      <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className={`${p.aspect === 'natural' ? 'aspect-auto' : p.aspect === 'portrait' ? 'aspect-[3/4]' : p.aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'} w-full object-cover`} />
      <figcaption className="sr-only">{p.caption}</figcaption>
    </figure>
  );
}
