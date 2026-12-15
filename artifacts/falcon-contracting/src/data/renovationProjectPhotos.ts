import finishedBasement from '@assets/falcon-house-finished-basement.webp';
import bedroomAdjoiningRoom from '@assets/falcon-house-bedroom-adjoining-room.webp';
import mainLivingRoom from '@assets/falcon-house-main-living-room.webp';
import finishedBedroom from '@assets/falcon-house-finished-bedroom.webp';
import interiorFraming from '@assets/falcon-house-interior-framing.webp';

import fullHome00HeroA from '@assets/full-home-carousel/Hero--HR-01-A.webp';
import fullHome01B from '@assets/full-home-carousel/01--HR-01-B.webp';
import fullHome02A from '@assets/full-home-carousel/02--HR-02-A.webp';
import fullHome03B from '@assets/full-home-carousel/03--HR-02-B.webp';
import fullHome04A from '@assets/full-home-carousel/04--HR-03-A.webp';
import fullHome05B from '@assets/full-home-carousel/05--HR-03-B.webp';
import fullHome06A from '@assets/full-home-carousel/06--HR-04-A.webp';
import fullHome07B from '@assets/full-home-carousel/07--HR-04-B.webp';
import fullHome08A from '@assets/full-home-carousel/08--HR-05-A.webp';
import fullHome09B from '@assets/full-home-carousel/09--HR-05-B.webp';
import fullHome10A from '@assets/full-home-carousel/10--HR-06-A.webp';
import fullHome11B from '@assets/full-home-carousel/11--HR-06-B.webp';
import fullHome12A from '@assets/full-home-carousel/12--HR-07-A.webp';
import fullHome13B from '@assets/full-home-carousel/13--HR-07-B.webp';

export const fullHomeCarouselPhotos = [
  {
    src: fullHome00HeroA, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 1.',
    caption: 'Complete Calgary home renovation highlighting coordinated interior finishes and refreshed living spaces.',
  },
  {
    src: fullHome01B, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 2.',
    caption: 'Updated interior layout with modern flooring, crisp trim and balanced natural light.',
  },
  {
    src: fullHome02A, width: 1920, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 3.',
    caption: 'Multi-room home renovation showing seamless transitions and consistent finish quality.',
  },
  {
    src: fullHome03B, width: 1920, height: 909,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 4.',
    caption: 'Wide interior view of a renovated Calgary home with modern lighting and updated surfaces.',
  },
  {
    src: fullHome04A, width: 1920, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 5.',
    caption: 'Interior renovation progress and finished craftsmanship across connected rooms.',
  },
  {
    src: fullHome05B, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 6.',
    caption: 'Refreshed living space with neutral paint, new interior doors and updated millwork.',
  },
  {
    src: fullHome06A, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 7.',
    caption: 'Thoughtfully planned renovation balancing functionality, comfort and clean architectural lines.',
  },
  {
    src: fullHome07B, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 8.',
    caption: 'Coordinated interior upgrades delivering bright, cohesive living areas.',
  },
  {
    src: fullHome08A, width: 1920, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 9.',
    caption: 'Whole-home renovation detailing modern finishes, fixtures and craftsmanship.',
  },
  {
    src: fullHome09B, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 10.',
    caption: 'Refined interior updates designed for everyday living and long-term durability.',
  },
  {
    src: fullHome10A, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 11.',
    caption: 'Updated Calgary residence featuring cohesive flooring, walls and finish carpentry.',
  },
  {
    src: fullHome11B, width: 909, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 12.',
    caption: 'Bright renovated interior rooms completed under unified project management.',
  },
  {
    src: fullHome12A, width: 1920, height: 1920,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 13.',
    caption: 'Comprehensive home renovation showcasing modern materials and clean detailing.',
  },
  {
    src: fullHome13B, width: 1920, height: 909,
    alt: 'Calgary full home renovation by Falcon Contracting — transformation view 14.',
    caption: 'Completed Calgary full home renovation delivered from planning to final walkthrough.',
  },
];

// One selected view per room or detail; omit repeated angles and earlier finish stages.
export const renovationProjectPhotos = [
  {
    image: mainLivingRoom, width: 1800, height: 1352,
    category: 'Framing & renovations', label: 'Home renovation · Living space',
    title: 'A refreshed main living space.',
    caption: 'Finished interior with neutral walls, white trim and wood-look flooring. This selected view shows the room layout and the connections to adjoining spaces.',
    alt: 'Renovated living space with grey walls, white trim, wood-look flooring and a large window.',
    serviceSlugs: ['home-renovations'],
  },
  {
    image: bedroomAdjoiningRoom, width: 1800, height: 1352,
    category: 'Framing & renovations', label: 'Home renovation · Bedroom',
    title: 'A bedroom connected to the home.',
    caption: 'A finished bedroom with updated wall finishes and wood-look flooring, shown alongside the doorway to an adjoining room.',
    alt: 'Finished bedroom with neutral walls, wood-look flooring and an open doorway to an adjoining room.',
    serviceSlugs: ['home-renovations'],
  },
  {
    image: finishedBedroom, width: 1800, height: 1352,
    category: 'Framing & renovations', label: 'Home renovation · Interior finishes',
    title: 'Simple, coordinated room finishes.',
    caption: 'Finished bedroom showing neutral paint, white baseboards and a continuous wood-look floor.',
    alt: 'Renovated bedroom with grey walls, white baseboards and wood-look flooring.',
    serviceSlugs: ['home-renovations'],
  },
  {
    image: finishedBasement, width: 1800, height: 1352,
    category: 'Basements', label: 'Basement renovation · Finished room',
    title: 'A finished lower-level room.',
    caption: 'Finished lower-level interior with wood-look flooring, neutral walls, closet doors and a ceiling bulkhead.',
    alt: 'Finished basement room with wood-look flooring, grey walls, white closet doors and a ceiling bulkhead.',
    serviceSlugs: ['home-renovations', 'basement-development', 'basement-finishing', 'basement-renovations'],
  },
  {
    image: interiorFraming, width: 1800, height: 1352,
    category: 'Framing & renovations', label: 'Interior framing · Work in progress',
    title: 'Interior framing before the finishes.',
    caption: 'Construction-stage photograph showing exposed wood studs and an interior opening before drywall and finishing.',
    alt: 'Interior renovation in progress with exposed wood wall studs and a framed opening before drywall.',
    serviceSlugs: ['home-renovations', 'basement-development', 'basement-framing'],
  },
];
