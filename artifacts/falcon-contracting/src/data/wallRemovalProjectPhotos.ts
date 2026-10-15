import originalLayout from '@assets/falcon-vista-original-layout.webp';
import exposedBeam from '@assets/falcon-vista-wall-removal-beam.webp';
import openingFinishing from '@assets/falcon-vista-opening-finishing.webp';
import vinceteOriginalOpening from '@assets/falcon-vincete-original-opening.webp';
import vinceteExposedBeam from '@assets/falcon-vincete-exposed-beam.webp';
import vinceteOpenLivingArea from '@assets/falcon-vincete-open-living-area.webp';

// Distinct project stages; Vista's furnished result already exists in the gallery.
export const wallRemovalProjectPhotos = [
  {
    image: originalLayout, width: 1024, height: 682,
    category: 'Framing & renovations', label: 'Wall removal · Original layout',
    title: 'The original living-room layout.',
    caption: 'Original-layout view from the Vista wall-removal project, showing the living room, fireplace and smaller opening to the adjoining dining space.',
    alt: 'Original living room with a fireplace, built-in shelves, traditional furniture and a smaller opening to the dining room on the right.',
    serviceSlugs: ['load-bearing-wall-removal'],
  },
  {
    image: exposedBeam, width: 1800, height: 810,
    category: 'Framing & renovations', label: 'Wall removal · Exposed beam and opening',
    title: 'The structural opening during construction.',
    caption: 'Construction-stage view from the Vista load-bearing wall removal project, showing the exposed wood beam, framing and wider opening before the wall and ceiling finishes.',
    alt: 'Wide interior opening during load-bearing wall removal, with an exposed wood beam, wall framing and protected floors.',
    // This image is already the service page's approach photo.
    serviceSlugs: [],
  },
  {
    image: openingFinishing, width: 1600, height: 1600,
    category: 'Framing & renovations', label: 'Wall removal · Finishing stage',
    title: 'The wider opening taking shape.',
    caption: 'Finishing-stage view of the Vista project with the beam enclosed, recessed lighting and an open connection between rooms. Floor protection and tools remain in place while work continues.',
    alt: 'Living room during finishing with an enclosed beam over a wide opening, recessed lights, a protected fireplace and protective film on the wood floor.',
    serviceSlugs: ['load-bearing-wall-removal'],
  },
  {
    image: vinceteOriginalOpening, width: 1800, height: 1013,
    category: 'Framing & renovations', label: 'Vincete wall removal · Original opening',
    title: 'The original division between rooms.',
    caption: 'Original-layout view from the Vincete load-bearing wall project, showing the existing wall sections and narrower connection between the living spaces before construction.',
    alt: 'Original interior layout with wall sections dividing the living area from a room with a window and sliding patio door.',
    serviceSlugs: ['load-bearing-wall-removal'],
  },
  {
    image: vinceteExposedBeam, width: 1800, height: 1013,
    category: 'Framing & renovations', label: 'Vincete wall removal · Exposed beam',
    title: 'The beam and framing during construction.',
    caption: 'Construction-stage detail from the Vincete wall-removal project showing an exposed wood beam, wall studs and the opening before the surrounding finishes were restored.',
    alt: 'Exposed wood beam and wall framing during the Vincete load-bearing wall removal project, with a ladder and window beyond the opening.',
    serviceSlugs: [],
  },
  {
    image: vinceteOpenLivingArea, width: 1800, height: 1013,
    category: 'Framing & renovations', label: 'Vincete wall removal · Open living area',
    title: 'A wider connection between living spaces.',
    caption: 'Later-stage view of the Vincete project showing the wider opening, enclosed beam, restored wall surfaces, recessed lighting and continuous wood-look flooring. Kitchen work remains visible in the background.',
    alt: 'Renovated living area with a wide opening beneath an enclosed beam, light wood-look flooring, recessed lighting, a window and sliding patio door.',
    serviceSlugs: ['load-bearing-wall-removal'],
  },
];
