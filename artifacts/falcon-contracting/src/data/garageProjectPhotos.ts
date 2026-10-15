import singleGarageCompleted from '@assets/falcon-single-garage-completed.webp';
import singleGarageSheathing from '@assets/falcon-single-garage-sheathing.webp';
import singleGarageSiding from '@assets/falcon-single-garage-siding.webp';
import gabledGarageExterior from '@assets/falcon-gabled-garage-exterior.webp';
import gabledGarageFraming from '@assets/falcon-gabled-garage-framing.webp';
import gabledGarageRoofing from '@assets/falcon-gabled-garage-roofing-progress.webp';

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
  {
    image: gabledGarageExterior, width: 1600, height: 1600,
    category: 'Garages & exteriors', label: 'Gabled detached garage · Finished exterior',
    title: 'A detached garage with a gabled roof.',
    caption: 'Finished exterior view of a detached garage with blue-grey horizontal siding, white trim, a gabled roof and an open overhead door beside a wood privacy fence.',
    alt: 'Detached garage with blue-grey siding, white gable trim and gutters, an open overhead door and an adjoining wood privacy fence.',
    serviceSlugs: ['garages', 'detached-garage-builds'],
  },
  {
    image: gabledGarageFraming, width: 1600, height: 1600,
    category: 'Garages & exteriors', label: 'Gabled detached garage · Framing and roof trusses',
    title: 'Inside the garage structure.',
    caption: 'Construction-stage interior of the same gabled garage, showing exposed wall framing, wood sheathing and roof trusses before insulation and drywall.',
    alt: 'Detached garage interior under construction with exposed wood wall studs, roof trusses, sheathing, a window opening and an entry-door opening.',
    serviceSlugs: ['garages', 'detached-garage-builds'],
  },
  {
    image: gabledGarageRoofing, width: 1600, height: 1600,
    category: 'Garages & exteriors', label: 'Gabled detached garage · Roofing in progress',
    title: 'The roof during shingle installation.',
    caption: 'A roofing-stage detail from the garage build shows grey asphalt shingles being installed over roof underlayment. This is a work-in-progress view, not a completed roof.',
    alt: 'Detached garage roof during construction with partially installed grey asphalt shingles, exposed underlayment and roofing materials.',
    serviceSlugs: [],
  },
];
