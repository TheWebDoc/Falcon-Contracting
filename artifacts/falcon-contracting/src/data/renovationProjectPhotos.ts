import finishedBasement from '@assets/falcon-house-finished-basement.webp';
import bedroomAdjoiningRoom from '@assets/falcon-house-bedroom-adjoining-room.webp';
import mainLivingRoom from '@assets/falcon-house-main-living-room.webp';
import finishedBedroom from '@assets/falcon-house-finished-bedroom.webp';
import interiorFraming from '@assets/falcon-house-interior-framing.webp';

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
