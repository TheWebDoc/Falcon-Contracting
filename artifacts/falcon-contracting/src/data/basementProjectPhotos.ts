import peymanLivingArea from '@assets/falcon-peyman-basement-living-area.webp';
import peymanWetBar from '@assets/falcon-peyman-basement-wet-bar.webp';
import peymanBathroom from '@assets/falcon-peyman-basement-bathroom.webp';
import peymanFraming from '@assets/falcon-peyman-basement-framing.webp';

// Distinct rooms and stages from the Peyman basement; omit repeated angles.
export const basementProjectPhotos = [
  {
    image: peymanLivingArea, width: 1600, height: 1600,
    category: 'Basements', label: 'Basement renovation · Finished living area',
    title: 'A basement made for gathering.',
    caption: 'Finished living area from the Peyman basement project with seating, built-in storage, recessed lighting, wood-look flooring, a wet bar and a linear fireplace.',
    alt: 'Finished basement living area with seating, a patterned rug, dark built-in cabinets, a wet bar, recessed lights and a linear fireplace.',
    serviceSlugs: ['basement-development', 'basement-finishing', 'basement-renovations'],
  },
  {
    image: peymanWetBar, width: 1600, height: 1600,
    category: 'Basements', label: 'Basement renovation · Wet bar',
    title: 'A wet bar within the living space.',
    caption: 'Selected wet-bar detail from the same basement, showing dark cabinetry, a light countertop, textured grey backsplash, sink, beverage fridge and microwave.',
    alt: 'Basement wet bar with dark wood cabinets, a light countertop, textured grey backsplash, black sink and faucet, beverage fridge and stainless microwave.',
    serviceSlugs: ['basement-development', 'basement-finishing', 'basement-renovations'],
  },
  {
    image: peymanBathroom, width: 1600, height: 1600,
    category: 'Basements', label: 'Basement renovation · Bathroom',
    title: 'A bathroom for the finished lower level.',
    caption: 'Bathroom from the Peyman basement project with a dark vanity, glass vessel sink, illuminated oval mirror, grey tile flooring and a curved glass shower enclosure.',
    alt: 'Basement bathroom with a dark floating vanity, glass vessel sink, illuminated oval mirror, toilet, grey floor tiles and a curved glass shower enclosure.',
    serviceSlugs: [],
  },
  {
    image: peymanFraming, width: 1600, height: 1600,
    category: 'Basements', label: 'Basement development · Framing stage',
    title: 'The layout before the finishes.',
    caption: 'Earlier construction stage of the Peyman basement showing wood partition framing, exposed ceiling joists and services before insulation, drywall and finish work.',
    alt: 'Basement under construction with wood partition framing, framed openings, exposed ceiling joists and services, and a concrete floor.',
    serviceSlugs: [],
  },
];
