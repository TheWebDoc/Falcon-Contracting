import finishedExterior from '@assets/falcon-addition-finished-exterior.webp';
import finishedInterior from '@assets/falcon-addition-finished-interior.webp';
import sheathingProgress from '@assets/falcon-addition-sheathing-progress.webp';

import add01 from '@assets/home-additions-carousel/01--calgary-home-addition-project-01-01.webp';
import add02 from '@assets/home-additions-carousel/02--calgary-home-addition-project-01-02.webp';
import add03 from '@assets/home-additions-carousel/03--calgary-home-addition-project-01-03.webp';
import add04 from '@assets/home-additions-carousel/04--calgary-home-addition-project-01-04.webp';
import add05 from '@assets/home-additions-carousel/05--calgary-home-addition-project-01-06.webp';
import add06 from '@assets/home-additions-carousel/06--calgary-home-addition-project-01-07.webp';
import add07 from '@assets/home-additions-carousel/07--calgary-home-addition-project-01-08.webp';
import add08 from '@assets/home-additions-carousel/08--calgary-home-addition-project-02-01.webp';
import add09 from '@assets/home-additions-carousel/09--calgary-home-addition-project-02-02.webp';
import add10 from '@assets/home-additions-carousel/10--calgary-home-addition-project-02-03.webp';
import add11 from '@assets/home-additions-carousel/11--calgary-home-addition-project-02-04.webp';
import add12 from '@assets/home-additions-carousel/12--calgary-home-addition-project-02-05.webp';
import add13 from '@assets/home-additions-carousel/13--calgary-home-addition-project-02-06.webp';
import add14 from '@assets/home-additions-carousel/14--calgary-home-addition-project-02-07.webp';
import add15 from '@assets/home-additions-carousel/15--calgary-home-addition-project-02-08.webp';

export const homeAdditionCarouselPhotos = [
  {
    src: add01, width: 1920, height: 1440,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 1.',
    caption: 'Project 1 — Site preparation, foundation work and early structural framing for a rear Calgary home addition.',
  },
  {
    src: add02, width: 1920, height: 863,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 2.',
    caption: 'Project 1 — Framing and exterior sheathing integrated cleanly with the existing home.',
  },
  {
    src: add03, width: 1920, height: 1920,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 3.',
    caption: 'Project 1 — Roof tie-in, structural enclosure and window rough-ins.',
  },
  {
    src: add04, width: 1920, height: 1920,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 4.',
    caption: 'Project 1 — Exterior weatherproofing, soffits and siding integration.',
  },
  {
    src: add05, width: 1920, height: 1920,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 5.',
    caption: 'Project 1 — Interior drywall, trim and lighting installation.',
  },
  {
    src: add06, width: 1920, height: 1920,
    alt: 'Calgary home addition project 1 by Falcon Contracting — stage 6.',
    caption: 'Project 1 — Flooring, paint and window finishing in the new living space.',
  },
  {
    src: add07, width: 1920, height: 1920,
    alt: 'Calgary home addition project 1 by Falcon Contracting — completed view.',
    caption: 'Project 1 — Completed Calgary home addition blending seamlessly with the existing residence.',
  },
  {
    src: add08, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 1.',
    caption: 'Project 2 — Site preparation and structural foundation setup.',
  },
  {
    src: add09, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 2.',
    caption: 'Project 2 — Structural wall framing and floor assembly underway.',
  },
  {
    src: add10, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 3.',
    caption: 'Project 2 — Exterior sheathing, roof framing and tie-in to the main house.',
  },
  {
    src: add11, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 4.',
    caption: 'Project 2 — Envelope protection, windows and exterior finishing progress.',
  },
  {
    src: add12, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 5.',
    caption: 'Project 2 — Coordinated exterior finishes matching the home’s architecture.',
  },
  {
    src: add13, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 6.',
    caption: 'Project 2 — Interior insulation, drywall and mechanical integration.',
  },
  {
    src: add14, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — stage 7.',
    caption: 'Project 2 — Bright interior finishes with new flooring, trim and natural light.',
  },
  {
    src: add15, width: 1920, height: 1920,
    alt: 'Calgary home addition project 2 by Falcon Contracting — completed view.',
    caption: 'Project 2 — Finished home addition delivering expanded, comfortable everyday living space.',
  },
];

// One selected view per space or construction stage, without repeated angles.
export const homeAdditionProjectPhotos = [
  {
    image: finishedExterior, width: 1600, height: 1600,
    category: 'Framing & renovations', label: 'House addition · Finished exterior',
    title: 'An addition connected to the existing home.',
    caption: 'Finished exterior of a rear house addition with light stucco, white soffits and gutters, corner windows and a roof connection to the existing home beside the backyard deck.',
    alt: 'Finished rear house addition with light stucco, white trim, two windows and a roof connection to the existing home beside a wood deck.',
    // Already shown as the Home Additions hero photo.
    serviceSlugs: [],
  },
  {
    image: finishedInterior, width: 1600, height: 1600,
    category: 'Framing & renovations', label: 'House addition · Interior finishes',
    title: 'A bright new room taking shape.',
    caption: 'Interior view of the house addition showing windows on two walls, neutral wall finishes, white baseboards, light wood-look flooring and a ceiling fan. The window openings are awaiting final trim.',
    alt: 'House addition interior with windows awaiting final trim, neutral walls, white baseboards, light wood-look flooring and a ceiling fan.',
    // Already shown as the Home Additions approach photo.
    serviceSlugs: [],
  },
  {
    image: sheathingProgress, width: 1600, height: 1600,
    category: 'Framing & renovations', label: 'House addition · Sheathing stage',
    title: 'The addition before exterior finishes.',
    caption: 'Construction-stage view of the same house addition with exposed wood sheathing, roof framing, a window opening and foundation waterproofing before the stucco finish.',
    alt: 'Rear house addition during construction with exposed wood sheathing, roof framing and an unfinished window opening beside the existing house.',
    serviceSlugs: ['home-additions'],
  },
];
