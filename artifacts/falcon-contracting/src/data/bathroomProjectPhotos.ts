import bathroomBefore from '@assets/falcon-bathroom-before.webp';
import finishedVanity from '@assets/falcon-bathroom-finished-vanity.webp';
import finishedRoom from '@assets/falcon-bathroom-finished-room.webp';

export const bathroomProjectPhotos = [
  {
    image: bathroomBefore, width: 1800, height: 1800,
    category: 'Bathrooms', label: 'Bathroom renovation · Before',
    title: 'Before the bathroom transformation.',
    caption: 'The bathroom during preparation, with the old mirror removed, wall repairs underway and the existing vanity exposed.',
    alt: 'Bathroom before renovation with the mirror removed, exposed vanity cabinetry and wall surfaces awaiting repairs.',
    serviceSlugs: ['bathroom-renovations'],
  },
  {
    image: finishedVanity, width: 1800, height: 1800,
    category: 'Bathrooms', label: 'Bathroom renovation · After · Vanity',
    title: 'A refreshed vanity and lighting.',
    caption: 'Finished vanity view showing dark cabinetry, a white basin, a black faucet, an illuminated mirror and a sculptural wall light.',
    alt: 'Renovated bathroom vanity with dark cabinetry, a white sink, black faucet, backlit mirror and curved wall light.',
    serviceSlugs: ['bathroom-renovations'],
  },
  {
    image: finishedRoom, width: 1800, height: 1800,
    category: 'Bathrooms', label: 'Bathroom renovation · After · Room view',
    title: 'The finished bathroom details.',
    caption: 'A second finished view showing the toilet, window blind, refreshed walls and the relationship between the vanity, mirror and lighting.',
    alt: 'Finished bathroom with white toilet, window blind, neutral walls and an illuminated mirror beside the vanity.',
    serviceSlugs: ['bathroom-renovations'],
  },
];
