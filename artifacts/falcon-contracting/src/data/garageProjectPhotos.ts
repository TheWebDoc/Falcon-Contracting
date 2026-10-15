import singleGarageCompleted from '@assets/falcon-single-garage-completed.webp';
import singleGarageSheathing from '@assets/falcon-single-garage-sheathing.webp';
import singleGarageSiding from '@assets/falcon-single-garage-siding.webp';

// One selected view per construction stage; do not add repeated project angles.
export const garageProjectPhotos = [
  {
    image: singleGarageCompleted, width: 1800, height: 1013,
    category: 'Garages & exteriors', label: 'Single detached garage · Completed exterior',
    title: 'A finished single detached garage.',
    caption: 'White horizontal siding, dark trim and a dark overhead door complete this compact detached garage. One finished exterior view is selected for this project.',
    alt: 'Completed single detached garage with white siding, dark roof trim, a dark overhead door and a concrete apron.',
    serviceSlugs: ['garages', 'detached-garage-builds'],
  },
  {
    image: singleGarageSheathing, width: 1800, height: 1013,
    category: 'Garages & exteriors', label: 'Single detached garage · Sheathing and framing',
    title: 'The structure before exterior finishes.',
    caption: 'Construction-stage view of the same single detached garage, showing wood sheathing, the framed overhead-door opening and the concrete slab before siding.',
    alt: 'Single detached garage under construction with wood sheathing, exposed framing at the overhead-door opening and a concrete slab.',
    serviceSlugs: ['garages', 'detached-garage-builds'],
  },
  {
    image: singleGarageSiding, width: 1800, height: 1013,
    category: 'Garages & exteriors', label: 'Single detached garage · Siding stage',
    title: 'Exterior siding before the garage door.',
    caption: 'A distinct siding-stage view shows the white exterior finish and dark roof edge, with the overhead-door opening still open before the final door installation.',
    alt: 'Single detached garage with white horizontal siding and dark roof trim, shown before the overhead garage door was installed.',
    serviceSlugs: [],
  },
];
