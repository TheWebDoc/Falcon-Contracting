import kavanKitchenBefore from '@assets/falcon-kavan-kitchen-before.webp';
import kavanKitchenSink from '@assets/falcon-kavan-kitchen-sink-backsplash.webp';
import greyKitchenIsland from '@assets/falcon-kitchen-island-grey-cabinets.webp';
import greyKitchenAppliances from '@assets/falcon-kitchen-grey-cabinets-appliances.webp';

import carousel01White from '@assets/kitchen-carousel/01--falcon-calgary-kitchen-01-white-kitchen.webp';
import carousel02WoodIsland from '@assets/kitchen-carousel/02--falcon-calgary-kitchen-02-wood-cabinetry-island.webp';
import carousel03TwoTone from '@assets/kitchen-carousel/03--falcon-calgary-kitchen-03-two-tone-kitchen.webp';
import carousel04TwoToneAlt from '@assets/kitchen-carousel/04--falcon-calgary-kitchen-04-two-tone-kitchen-alternate.webp';
import carousel05PendantIsland from '@assets/kitchen-carousel/05--falcon-calgary-kitchen-05-island-pendant-lighting.webp';
import carousel06Shaker from '@assets/kitchen-carousel/06--falcon-calgary-kitchen-06-shaker-kitchen.webp';
import carousel07WetBar from '@assets/kitchen-carousel/07--falcon-calgary-kitchen-07-stacked-stone-wet-bar.webp';
import carousel08GlassCab from '@assets/kitchen-carousel/08--falcon-calgary-kitchen-08-illuminated-glass-cabinetry.webp';
import carousel09LShaped from '@assets/kitchen-carousel/09--falcon-calgary-kitchen-09-l-shaped-kitchen.webp';
import carousel10SuiteKitchen from '@assets/kitchen-carousel/10--falcon-calgary-kitchen-10.webp';

export const kitchenCarouselPhotos = [
  {
    src: carousel01White,
    width: 1920,
    height: 1440,
    alt: 'Bright white Calgary kitchen renovation by Falcon Contracting featuring modern cabinetry, light countertops and stainless steel appliances.',
    caption: 'Bright white kitchen renovation with custom cabinetry, quartz countertops and stainless steel appliances.',
  },
  {
    src: carousel02WoodIsland,
    width: 1920,
    height: 1081,
    alt: 'Calgary kitchen renovation by Falcon Contracting with warm wood cabinetry and a central prep island.',
    caption: 'Warm wood cabinetry paired with a functional central kitchen island and coordinated finishes.',
  },
  {
    src: carousel03TwoTone,
    width: 1920,
    height: 863,
    alt: 'Two-tone Calgary kitchen renovation by Falcon Contracting featuring contrasting upper and lower cabinets with light countertops.',
    caption: 'Two-tone kitchen renovation combining contrasting upper and lower cabinetry with light quartz countertops.',
  },
  {
    src: carousel04TwoToneAlt,
    width: 1920,
    height: 1920,
    alt: 'Alternate view of a two-tone Calgary kitchen renovation by Falcon Contracting highlighting cabinetry, backsplash and layout.',
    caption: 'Alternate perspective of a two-tone kitchen renovation showcasing detailed tilework and custom storage.',
  },
  {
    src: carousel05PendantIsland,
    width: 1920,
    height: 1337,
    alt: 'Renovated Calgary kitchen island with hanging pendant lighting, light countertops and custom cabinetry by Falcon Contracting.',
    caption: 'Kitchen island centerpiece with statement pendant lighting, generous seating and modern cabinetry.',
  },
  {
    src: carousel06Shaker,
    width: 1920,
    height: 1081,
    alt: 'Classic shaker-style Calgary kitchen renovation by Falcon Contracting with crisp cabinetry, tile backsplash and stainless steel hood.',
    caption: 'Timeless shaker-style kitchen renovation with clean lines, tiled backsplash and stainless steel fixtures.',
  },
  {
    src: carousel07WetBar,
    width: 1920,
    height: 1920,
    alt: 'Custom stacked-stone wet bar and kitchen entertaining station built by Falcon Contracting in Calgary.',
    caption: 'Custom stacked-stone wet bar featuring dark countertops, glass-front uppers and integrated beverage storage.',
  },
  {
    src: carousel08GlassCab,
    width: 1920,
    height: 1920,
    alt: 'Calgary kitchen cabinetry renovation by Falcon Contracting with illuminated glass-front display cabinets.',
    caption: 'Illuminated glass-front display cabinetry adding warmth, depth and showcase storage.',
  },
  {
    src: carousel09LShaped,
    width: 1920,
    height: 1081,
    alt: 'L-shaped Calgary kitchen renovation by Falcon Contracting maximizing counter space and everyday workflow.',
    caption: 'L-shaped kitchen layout designed for open circulation, generous counter space and practical storage.',
  },
  {
    src: carousel10SuiteKitchen,
    width: 1600,
    height: 901,
    alt: 'Completed two-tone Calgary suite kitchen by Falcon Contracting with glossy white upper cabinets, wood-grain lower cabinets, quartz countertops and stainless appliances.',
    caption: 'Two-tone kitchen installation with glossy white upper cabinets, wood-grain lowers, marble-look countertops and stainless steel appliances.',
  },
];

// The Kavan kitchen overview is already on the site; keep only distinct additions.
export const kitchenProjectPhotos = [
  {
    image: greyKitchenIsland, width: 1800, height: 1013,
    category: 'Kitchens', label: 'Kitchen renovation · Island and cabinetry',
    title: 'An island kitchen with coordinated finishes.',
    caption: 'Kitchen renovation with grey shaker cabinetry, light countertops, a black island sink and faucet, subway-tile backsplash and glass pendant lighting.',
    alt: 'Renovated kitchen with grey shaker cabinets, a light island countertop, black sink and faucet, subway-tile backsplash and glass pendant lights.',
    serviceSlugs: [],
  },
  {
    image: greyKitchenAppliances, width: 1800, height: 1013,
    category: 'Kitchens', label: 'Kitchen renovation · Cabinetry and appliances',
    title: 'A kitchen arranged for everyday use.',
    caption: 'Kitchen renovation with grey cabinetry, light countertops, under-cabinet lighting and stainless steel appliances beside an open living area.',
    alt: 'Renovated kitchen with grey cabinets, light counters, under-cabinet lighting, a stainless steel refrigerator, range, microwave and dishwasher.',
    serviceSlugs: [],
  },
  {
    image: kavanKitchenBefore, width: 1800, height: 810,
    category: 'Kitchens', label: 'Kitchen renovation · Original kitchen',
    title: 'The kitchen before its update.',
    caption: 'Original kitchen from the Kavan renovation, with white cabinetry, dark countertops and a tiled backsplash before the updated finishes shown elsewhere in this gallery.',
    alt: 'Original Kavan kitchen with white cabinets, dark countertops and backsplash, a window over the sink and stainless steel appliances.',
    serviceSlugs: ['kitchen-renovations'],
  },
  {
    image: kavanKitchenSink, width: 1800, height: 810,
    category: 'Kitchens', label: 'Kitchen renovation · Sink and backsplash',
    title: 'A closer look at the kitchen finishes.',
    caption: 'Selected detail from the renovated Kavan kitchen showing grey lower cabinets, white upper cabinets, a light countertop, hexagonal-tile backsplash and black sink and faucet.',
    alt: 'Renovated kitchen sink area with grey lower cabinets, white upper cabinets, a light countertop, hexagonal-tile backsplash, black sink and faucet, and stainless dishwasher.',
    // This photo is the approach image on the kitchen service page.
    serviceSlugs: [],
  },
];
