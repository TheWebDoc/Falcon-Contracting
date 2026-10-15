import finishedExterior from '@assets/falcon-addition-finished-exterior.webp';
import finishedInterior from '@assets/falcon-addition-finished-interior.webp';
import sheathingProgress from '@assets/falcon-addition-sheathing-progress.webp';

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
