import type { ServiceDetailData } from '@/components/service-detail';
import { garageProjectPhotos } from '@/data/garageProjectPhotos';

import detachedGarageHero from '@assets/calgary-detached-garage-construction-01_1797371865828.webp';
import detachedGarageCompleted from '@assets/falcon-detached-garage-completed-hero.webp';
import detachedGarageSidingProgress from '@assets/falcon-detached-garage-siding-progress.webp';
import garageRenovationsHero from '@assets/falcon-garage-renovations-hero.webp';
import garageRenovationsRoof from '@assets/falcon-garage-renovations-roof.webp';

const DETACHED_GARAGES_DIVISION = { name: 'Detached Garages', href: '/services/garages' };

export const detachedGarageServices: Record<string, ServiceDetailData> = {
  'detached-garage-builds': {
    slug: 'detached-garage-builds',
    serviceName: 'Detached Garage Construction',
    division: DETACHED_GARAGES_DIVISION,
    seo: {
      title: 'Detached Garage Builders Calgary | Falcon Contracting Inc.',
      description: 'Professional detached garage construction in Calgary. Custom single and double garages, concrete foundations, framing and exterior finishing. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/detached-garage-builds',
    },
    hero: {
      title: 'Detached Garage Construction in Calgary',
      tagline: 'Built for Your Property. Designed for Your Lifestyle.',
      cta: 'Get a Free Estimate',
      photo: {
        src: detachedGarageHero,
        alt: 'Completed detached garage in Calgary built by Falcon Contracting with charcoal horizontal siding, white overhead doors, entry doors, soffit lighting and concrete apron.',
        width: 1024,
        height: 473,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Built From the Ground Up',
      title: 'More Than Parking. A Valuable Addition to Your Property.',
      paragraphs: [
        ['A professionally constructed detached garage provides more than protection for your vehicles. It offers additional storage, dedicated workspace and greater functionality while complementing the appearance and overall layout of your property.'],
        ["At Falcon Contracting Inc., we provide comprehensive detached garage construction services in Calgary, delivering customized garage solutions tailored to your property, lifestyle and budget. Whether you're looking to build a single-car garage, a spacious double-car garage or a customized structure with additional storage and workspace, we coordinate the construction requirements from start to finish."],
        ['Our services include garage layout planning, permit coordination, site preparation, concrete foundations and slabs, structural framing, roofing, exterior siding, overhead garage doors, windows, entry doors and electrical installations.'],
        [
          "With careful attention to structural integrity, material selection, weather resistance and Calgary's climate conditions, we focus on constructing durable, functional garages designed for long-term performance. ",
          { text: 'Optional insulation, drywall and interior finishing', href: '/services/garage-renovations' },
          ' can also be incorporated to create a more comfortable and versatile space.',
        ],
      ],
      capabilitiesTitle: 'Our Detached Garage Construction Capabilities',
      capabilities: [
        'Custom Garage Layout & Design Coordination',
        'Building Permits & Inspection Coordination',
        'Site Preparation & Excavation',
        'Concrete Foundations & Garage Slabs',
        'Structural Framing & Roof Trusses',
        'Roofing, Soffit, Fascia & Exterior Siding',
        'Overhead Garage Doors & Openers',
        'Windows & Exterior Entry Doors',
        'Electrical & Lighting Installation',
        'Optional Insulation & Interior Finishing',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Detached Garage Projects',
      intro: 'From concrete foundations and structural framing to completed exterior finishes, discover the quality craftsmanship, construction expertise and attention to detail behind our detached garage projects.',
      cta: 'View All Projects',
      photos: [
        {
          src: garageProjectPhotos[1].image,
          alt: garageProjectPhotos[1].alt,
          caption: garageProjectPhotos[1].caption,
          width: garageProjectPhotos[1].width,
          height: garageProjectPhotos[1].height,
        },
        {
          src: garageProjectPhotos[2].image,
          alt: garageProjectPhotos[2].alt,
          caption: garageProjectPhotos[2].caption,
          width: garageProjectPhotos[2].width,
          height: garageProjectPhotos[2].height,
        },
        {
          src: garageProjectPhotos[0].image,
          alt: garageProjectPhotos[0].alt,
          caption: garageProjectPhotos[0].caption,
          width: garageProjectPhotos[0].width,
          height: garageProjectPhotos[0].height,
        },
        {
          src: garageProjectPhotos[4].image,
          alt: garageProjectPhotos[4].alt,
          caption: garageProjectPhotos[4].caption,
          width: garageProjectPhotos[4].width,
          height: garageProjectPhotos[4].height,
        },
        {
          src: garageProjectPhotos[5].image,
          alt: garageProjectPhotos[5].alt,
          caption: garageProjectPhotos[5].caption,
          width: garageProjectPhotos[5].width,
          height: garageProjectPhotos[5].height,
        },
        {
          src: garageProjectPhotos[3].image,
          alt: garageProjectPhotos[3].alt,
          caption: garageProjectPhotos[3].caption,
          width: garageProjectPhotos[3].width,
          height: garageProjectPhotos[3].height,
        },
        {
          src: detachedGarageSidingProgress,
          alt: 'Exterior siding installation in progress on a Calgary detached garage with house wrap and vertical trim.',
          caption: 'Exterior siding installation stage showing weather barrier, trim details and horizontal siding work in progress.',
          width: 832,
          height: 1800,
        },
        {
          src: garageRenovationsRoof,
          alt: 'Completed grey asphalt shingle roof with ridge cap and roof vents on a Calgary detached garage.',
          caption: 'Completed asphalt shingle garage roof with ridge cap and ventilation installed to suit Calgary weather conditions.',
          width: 2000,
          height: 924,
        },
        {
          src: detachedGarageCompleted,
          alt: 'Completed detached double-car garage in Calgary built by Falcon Contracting with dark siding, trim and overhead garage door.',
          caption: 'Completed Calgary detached garage exterior with dark horizontal siding, clean fascia and trim, and an overhead garage door.',
          width: 2000,
          height: 924,
        },
      ],
    },
    closing: {
      kicker: "Let's Build Your New Garage",
      title: 'Your Property. Your Garage. Your Possibilities.',
      body: "Whether you're planning a new detached garage for vehicle protection, additional storage or a dedicated workspace, Falcon Contracting Inc. is ready to help bring your plans to life. Tell us about your property and project requirements, and take the first step toward a garage built around your needs.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Detached Garages', service: 'Detached Garage Construction' },
    trackPrefix: 'detached_garage_construction',
  },

  'garage-renovations': {
    slug: 'garage-renovations',
    serviceName: 'Garage Finishing',
    division: DETACHED_GARAGES_DIVISION,
    seo: {
      title: 'Garage Finishing Calgary | Falcon Contracting Inc.',
      description: 'Professional garage finishing in Calgary, including insulation, drywall, painting, epoxy flooring, lighting and heating solutions. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/garage-renovations',
    },
    hero: {
      title: 'Garage Finishing in Calgary',
      tagline: 'Beyond Parking. Make More of Your Garage.',
      cta: 'Get a Free Estimate',
      photo: {
        src: garageRenovationsHero,
        alt: 'Residential garage interior finishing in Calgary by Falcon Contracting featuring taped drywall walls and ceiling, overhead lighting, overhead door opener and custom wood storage shelving.',
        width: 2000,
        height: 924,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'More Than Just a Garage',
      title: 'Transform Your Garage Into a Functional, Finished Space',
      paragraphs: [
        ['Your garage has the potential to be much more than a place to park your vehicles. With the right insulation, interior finishes, lighting and flooring, an unfinished garage can become a comfortable, organized and versatile extension of your property.'],
        [
          "At Falcon Contracting Inc., we provide comprehensive garage finishing services in Calgary for both attached and detached residential garages. Whether you're looking to ",
          { text: 'finish a newly constructed garage', href: '/services/detached-garage-builds' },
          ', upgrade an existing space or create a dedicated workshop, we offer customized solutions tailored to your needs and budget.',
        ],
        ["Our services include wall and ceiling insulation, vapour barrier installation where required, drywall installation and finishing, interior painting, epoxy floor coatings and electrical and lighting upgrades. We can also coordinate appropriate garage heating solutions to improve comfort throughout Calgary's colder months."],
        ['With careful attention to thermal performance, moisture management, applicable fire separation requirements and material durability, we focus on creating practical, attractive and professionally finished garages designed for everyday use.'],
      ],
      capabilitiesTitle: 'Our Garage Finishing Capabilities',
      capabilities: [
        'Wall & Ceiling Insulation',
        'Vapour Barrier Installation',
        'Wall & Ceiling Drywall Installation',
        'Drywall Taping & Finishing',
        'Interior Painting',
        'Epoxy Garage Floor Coatings',
        'Electrical & Lighting Upgrades',
        'Garage Heating Solutions',
        'Storage & Workspace Improvements',
        'Complete Garage Interior Finishing',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Garage Finishing Projects',
      intro: 'From exposed framing and unfinished concrete floors to insulated, professionally finished interiors, discover how quality craftsmanship and thoughtful improvements can transform the functionality and appearance of a garage.',
      cta: 'View All Projects',
      photos: [
        {
          src: garageProjectPhotos[4].image,
          alt: 'Garage interior before finishing showing exposed wood wall framing, roof trusses, sheathing and window and entry-door openings.',
          caption: 'Unfinished garage interior with exposed wall framing and roof trusses prior to insulation, vapour barrier and drywall installation.',
          width: garageProjectPhotos[4].width,
          height: garageProjectPhotos[4].height,
        },
        {
          src: garageRenovationsHero,
          alt: 'Garage interior finishing in Calgary with taped drywall walls and ceiling, ceiling light fixtures, overhead door opener and custom wood storage shelving.',
          caption: 'Garage interior during finishing with drywall installation and joint taping on walls and ceiling, lighting, entry doors and custom wood overhead storage shelving.',
          width: 2000,
          height: 924,
        },
      ],
    },
    closing: {
      kicker: 'Make More of Your Garage',
      title: 'An Unfinished Garage. Unlimited Potential.',
      body: "Whether you're looking to insulate your garage, upgrade its flooring, finish the walls and ceiling or completely transform its interior, Falcon Contracting Inc. is ready to help. Tell us about your project and discover how we can create a more comfortable, functional and professionally finished garage.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Detached Garages', service: 'Garage Finishing' },
    trackPrefix: 'garage_finishing',
  },
};
