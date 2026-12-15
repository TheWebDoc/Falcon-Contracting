import originalLayout from '@assets/falcon-vista-original-layout.webp';
import exposedBeam from '@assets/falcon-vista-wall-removal-beam.webp';
import openingFinishing from '@assets/falcon-vista-opening-finishing.webp';
import vinceteOriginalOpening from '@assets/falcon-vincete-original-opening.webp';
import vinceteExposedBeam from '@assets/falcon-vincete-exposed-beam.webp';
import vinceteOpenLivingArea from '@assets/falcon-vincete-open-living-area.webp';

import wall01Before from '@assets/wall-removal-carousel/01--calgary-load-bearing-wall-removal-01-01-before.webp';
import wall02During from '@assets/wall-removal-carousel/02--calgary-load-bearing-wall-removal-01-02-during.webp';
import wall03During from '@assets/wall-removal-carousel/03--calgary-load-bearing-wall-removal-01-03-during.webp';
import wall04Before from '@assets/wall-removal-carousel/04--calgary-load-bearing-wall-removal-01-05-before.webp';
import wall05During from '@assets/wall-removal-carousel/05--calgary-load-bearing-wall-removal-01-06-during.webp';
import wall06During from '@assets/wall-removal-carousel/06--calgary-load-bearing-wall-removal-01-07-during.webp';
import wall07After from '@assets/wall-removal-carousel/07--calgary-load-bearing-wall-removal-01-08-after.webp';
import wall08Before from '@assets/wall-removal-carousel/08--calgary-load-bearing-wall-removal-02-01-before.webp';
import wall09During from '@assets/wall-removal-carousel/09--calgary-load-bearing-wall-removal-02-02-during.webp';
import wall10During from '@assets/wall-removal-carousel/10--calgary-load-bearing-wall-removal-02-03-during.webp';
import wall11After from '@assets/11--calgary-load-bearing-wall-removal-02-04-after_1797371172595.webp';
import wall12Before from '@assets/wall-removal-carousel/12--calgary-load-bearing-wall-removal-02-05-before.webp';
import wall13During from '@assets/wall-removal-carousel/13--calgary-load-bearing-wall-removal-02-06-during.webp';
import wall14During from '@assets/wall-removal-carousel/14--calgary-load-bearing-wall-removal-02-07-during.webp';
import wall15After from '@assets/wall-removal-carousel/15--calgary-load-bearing-wall-removal-02-08-after.webp';

export const wallRemovalCarouselPhotos = [
  {
    src: wall01Before, width: 682, height: 682,
    alt: 'Calgary home before load-bearing wall removal showing the original enclosed interior layout.',
    caption: 'Project 1 (Before) — Original enclosed layout prior to structural wall removal.',
  },
  {
    src: wall02During, width: 720, height: 1600,
    alt: 'Load-bearing wall removal in progress in Calgary with temporary shoring and framing preparation.',
    caption: 'Project 1 (During) — Site preparation, temporary support and structural opening underway.',
  },
  {
    src: wall03During, width: 1600, height: 720,
    alt: 'Exposed structural beam installed across a newly opened Calgary main floor.',
    caption: 'Project 1 (During) — Engineered structural beam installed to carry the upper load cleanly.',
  },
  {
    src: wall04Before, width: 1024, height: 682,
    alt: 'Original living room and dining room dividing wall before Calgary load-bearing wall removal.',
    caption: 'Project 1 (Before) — Alternate view of the original wall separating the living and dining areas.',
  },
  {
    src: wall05During, width: 1600, height: 720,
    alt: 'Structural framing and beam installation during Calgary load-bearing wall removal.',
    caption: 'Project 1 (During) — Wide structural opening framed with support posts and engineered beam.',
  },
  {
    src: wall06During, width: 1600, height: 1600,
    alt: 'Drywall and ceiling finishing around the enclosed structural beam during wall removal.',
    caption: 'Project 1 (During) — Drywall finishing and ceiling restoration around the new beam opening.',
  },
  {
    src: wall07After, width: 1205, height: 1600,
    alt: 'Completed open-concept Calgary main floor after load-bearing wall removal by Falcon Contracting.',
    caption: 'Project 1 (After) — Completed open-concept living and dining area with clean beam finishing.',
  },
  {
    src: wall08Before, width: 1600, height: 901,
    alt: 'Second Calgary home before load-bearing wall removal showing original kitchen and living room partition.',
    caption: 'Project 2 (Before) — Original dividing wall separating the kitchen and main living area.',
  },
  {
    src: wall09During, width: 1600, height: 901,
    alt: 'Demolition and engineered beam installation during second Calgary load-bearing wall removal project.',
    caption: 'Project 2 (During) — Load-bearing wall removed and engineered beam set into place.',
  },
  {
    src: wall10During, width: 1600, height: 901,
    alt: 'Enclosed beam, recessed lighting and drywall finishing during Calgary wall removal project.',
    caption: 'Project 2 (During) — Enclosed structural beam with new recessed lighting and drywall finishes.',
  },
  {
    src: wall11After, width: 1600, height: 1200,
    alt: 'Completed open-concept Calgary kitchen and dining space after load-bearing wall removal by Falcon Contracting.',
    caption: 'Project 2 (After) — Bright open-concept kitchen and dining space connected through the new beam opening.',
  },
  {
    src: wall12Before, width: 1600, height: 901,
    alt: 'Alternate before view of the original wall and narrower doorway before Calgary structural modification.',
    caption: 'Project 2 (Before) — Original narrow doorway restricting sightlines and natural light.',
  },
  {
    src: wall13During, width: 1600, height: 901,
    alt: 'Exposed structural beam and open framing spanning the Calgary kitchen and living area.',
    caption: 'Project 2 (During) — Full-span engineered beam installation opening the main level.',
  },
  {
    src: wall14During, width: 1600, height: 901,
    alt: 'Finished drywall beam and flooring installation during Calgary load-bearing wall removal.',
    caption: 'Project 2 (During) — Smooth drywall beam enclosure, pot lights and continuous flooring.',
  },
  {
    src: wall15After, width: 1600, height: 1200,
    alt: 'Final completed open-concept Calgary home interior after load-bearing wall removal by Falcon Contracting.',
    caption: 'Project 2 (After) — Finished open-concept main floor with seamless sightlines and modern lighting.',
  },
];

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
