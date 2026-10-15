import kavanKitchenBefore from '@assets/falcon-kavan-kitchen-before.webp';
import kavanKitchenSink from '@assets/falcon-kavan-kitchen-sink-backsplash.webp';

// The Kavan kitchen overview is already on the site; keep only distinct additions.
export const kitchenProjectPhotos = [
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
