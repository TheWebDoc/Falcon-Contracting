import type { ServiceDetailData } from '@/components/service-detail';
import { basementProjectPhotos } from '@/data/basementProjectPhotos';

import peymanLivingArea from '@assets/falcon-peyman-basement-living-area.webp';
import peymanFraming from '@assets/falcon-peyman-basement-framing.webp';
import basementFinishingBar from '@assets/falcon-basement-finishing-bar-hero.webp';
import basementRenovationsStair from '@assets/falcon-basement-renovations-stair-slat-wall.webp';
import houseFinishedBasement from '@assets/falcon-house-finished-basement.webp';
import secondarySuiteKitchen from '@assets/falcon-secondary-suite-kitchen-hero.webp';
import secondarySuiteLiving from '@assets/falcon-secondary-suites-hero.webp';
import secondarySuiteShower from '@assets/falcon-secondary-suite-shower-bathroom.webp';
import secondarySuiteBathroom from '@assets/falcon-secondary-suite-bathroom.webp';

const BASEMENT_DEVELOPMENT_DIVISION = { name: 'Basement Development', href: '/services/basement-development' };

export const basementDevelopmentServices: Record<string, ServiceDetailData> = {
  'basement-finishing': {
    slug: 'basement-finishing',
    serviceName: 'Basement Finishing',
    division: BASEMENT_DEVELOPMENT_DIVISION,
    seo: {
      title: 'Basement Finishing Calgary | Falcon Contracting Inc.',
      description: 'Transform your unfinished basement with professional basement finishing in Calgary. Custom layouts, bathrooms, bedrooms and living spaces. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/basement-finishing',
    },
    hero: {
      title: 'Basement Finishing in Calgary',
      tagline: 'From Unfinished Space to Exceptional Living.',
      cta: 'Get a Free Estimate',
      photo: {
        src: peymanLivingArea,
        alt: 'Completed Calgary basement living space finished by Falcon Contracting with custom dark built-in cabinetry, a wet bar, recessed lighting and a linear fireplace.',
        width: 1600,
        height: 1600,
        position: '50% 52%',
      },
    },
    description: {
      kicker: "Unlock Your Basement's Full Potential",
      title: 'Turn Unused Space Into Exceptional Living Space',
      paragraphs: [
        ["An unfinished basement offers an excellent opportunity to expand your home's usable living space without increasing its existing footprint. Whether you're looking to create a comfortable family room, additional bedrooms, a home office, a personal gym or a dedicated entertainment area, Falcon Contracting Inc. provides customized basement finishing solutions tailored to your lifestyle, vision and budget."],
        ['We provide comprehensive basement finishing services in Calgary, transforming undeveloped lower levels into comfortable, functional and beautifully finished living spaces.'],
        [
          'From initial layout planning and permit coordination to framing, insulation, electrical, plumbing, heating and ventilation, we manage the construction requirements of your basement development project. Our services also include drywall, painting, flooring, ',
          { text: 'bathroom construction', href: '/services/bathroom-renovations' },
          ' and finish carpentry.',
        ],
        ['With careful attention to moisture management, thermal comfort, lighting and applicable building code requirements, we focus on creating basement spaces that feel like a natural extension of your home.'],
      ],
      capabilitiesTitle: 'Our Basement Finishing Capabilities',
      capabilities: [
        'Basement Layout & Space Planning',
        'Building Permits & Inspection Coordination',
        'Framing, Bulkheads & Interior Walls',
        'Insulation & Soundproofing',
        'Electrical & Lighting Installation',
        'Plumbing, Heating & Ventilation',
        'Drywall, Taping & Painting',
        'Flooring & Interior Finishes',
        'Bathroom & Bedroom Development',
        'Doors, Trim & Finish Carpentry',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Basement Transformations',
      intro: 'From unfinished concrete spaces to beautifully completed living areas, discover how thoughtful planning, quality craftsmanship and professional construction bring our basement finishing projects to life.',
      cta: 'View All Projects',
      photos: [
        {
          src: basementProjectPhotos[3].image,
          alt: basementProjectPhotos[3].alt,
          caption: basementProjectPhotos[3].caption,
          width: basementProjectPhotos[3].width,
          height: basementProjectPhotos[3].height,
        },
        {
          src: basementProjectPhotos[0].image,
          alt: basementProjectPhotos[0].alt,
          caption: basementProjectPhotos[0].caption,
          width: basementProjectPhotos[0].width,
          height: basementProjectPhotos[0].height,
        },
        {
          src: basementProjectPhotos[1].image,
          alt: basementProjectPhotos[1].alt,
          caption: basementProjectPhotos[1].caption,
          width: basementProjectPhotos[1].width,
          height: basementProjectPhotos[1].height,
        },
        {
          src: basementProjectPhotos[2].image,
          alt: basementProjectPhotos[2].alt,
          caption: basementProjectPhotos[2].caption,
          width: basementProjectPhotos[2].width,
          height: basementProjectPhotos[2].height,
        },
        {
          src: basementFinishingBar,
          alt: 'Finished Calgary basement bar and entertaining space with stone backsplash, sliding wood barn doors, plank flooring and recessed lighting.',
          caption: 'Completed Calgary basement entertaining area featuring a built-in wet bar, stone backsplash, sliding wood barn doors and plank flooring.',
          width: 1350,
          height: 1800,
        },
        {
          src: houseFinishedBasement,
          alt: 'Finished lower-level basement room in Calgary with wood-look flooring, neutral walls, white closet doors and a finished ceiling bulkhead.',
          caption: 'Finished lower-level room with continuous wood-look flooring, neutral wall finishes, white closet doors and a drywall ceiling bulkhead.',
          width: 1800,
          height: 1352,
        },
      ],
    },
    closing: {
      kicker: "Let's Unlock Your Basement's Potential",
      title: 'More Living Space. Endless Possibilities.',
      body: "Whether you're planning a family recreation room, additional bedrooms, a home office or a completely customized living space, Falcon Contracting Inc. is ready to help bring your basement to life. Tell us about your project and take the first step toward transforming your unfinished basement.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Basement Development', service: 'Basement Finishing' },
    trackPrefix: 'basement_finishing',
  },

  'basement-renovations': {
    slug: 'basement-renovations',
    serviceName: 'Basement Renovations',
    division: BASEMENT_DEVELOPMENT_DIVISION,
    seo: {
      title: 'Basement Renovations Calgary | Falcon Contracting Inc.',
      description: 'Transform your existing basement with professional basement renovations in Calgary. Layout modifications, bathroom upgrades and modern finishes. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/basement-renovations',
    },
    hero: {
      title: 'Basement Renovations in Calgary',
      tagline: 'Reimagine Your Basement. Rediscover Its Potential.',
      cta: 'Get a Free Estimate',
      photo: {
        src: basementRenovationsStair,
        alt: 'Modernized Calgary basement staircase and lower level renovated by Falcon Contracting with a vertical wood slat accent wall, plank flooring and recessed lighting.',
        width: 1350,
        height: 1800,
        position: '50% 48%',
      },
    },
    description: {
      kicker: 'Reimagine Your Existing Space',
      title: 'Give Your Basement a New Purpose',
      paragraphs: [
        ['An existing finished basement may no longer meet the needs of your household. Outdated finishes, inefficient layouts, insufficient lighting and underutilized rooms can prevent you from enjoying the full potential of your lower level.'],
        [
          "At Falcon Contracting Inc., we provide comprehensive basement renovation services in Calgary, helping homeowners modernize, reconfigure and transform their existing basement spaces. Whether you're refreshing an outdated recreation room, renovating a ",
          { text: 'basement bathroom', href: '/services/bathroom-renovations' },
          ' or completely redesigning your lower level, we deliver customized solutions tailored to your lifestyle and budget.',
        ],
        [
          'Our services range from selective demolition and layout modifications to flooring replacement, drywall restoration, electrical and plumbing upgrades, bathroom remodeling and interior finishing. Where ',
          { text: 'structural modifications', href: '/services/load-bearing-wall-removal' },
          ' are required, we coordinate the appropriate engineering and permit requirements.',
        ],
        ['By combining thoughtful planning, quality materials and professional craftsmanship, we help transform outdated basements into comfortable, functional and inviting spaces that complement the rest of your home.'],
      ],
      capabilitiesTitle: 'Our Basement Renovation Capabilities',
      capabilities: [
        'Basement Layout Redesign & Modifications',
        'Selective Demolition & Disposal',
        'Interior Wall Removal & Reconstruction',
        'Basement Bathroom Renovations',
        'Flooring Replacement & Upgrades',
        'Electrical & Lighting Modernization',
        'Plumbing, Heating & Ventilation Upgrades',
        'Insulation & Soundproofing Improvements',
        'Drywall, Ceiling Restoration & Painting',
        'Custom Storage & Interior Finishing',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Basement Renovation Projects',
      intro: 'Discover how outdated and underutilized basements can be transformed into modern, functional and beautifully renovated living spaces through thoughtful planning and quality craftsmanship.',
      cta: 'View All Projects',
      photos: [
        {
          src: basementRenovationsStair,
          alt: 'Renovated Calgary basement staircase and lower-level living area featuring a vertical wood slat accent wall, new plank flooring and recessed lighting.',
          caption: 'Modernized Calgary basement staircase and lower level featuring a vertical wood slat accent wall, updated plank flooring and recessed lighting.',
          width: 1350,
          height: 1800,
        },
        {
          src: houseFinishedBasement,
          alt: 'Renovated lower-level basement room with wood-look flooring, neutral walls, white closet doors and finished ceiling bulkhead.',
          caption: 'Refreshed lower-level room with new wood-look flooring, neutral painted walls, white closet doors and clean trim details.',
          width: 1800,
          height: 1352,
        },
        {
          src: basementProjectPhotos[0].image,
          alt: basementProjectPhotos[0].alt,
          caption: basementProjectPhotos[0].caption,
          width: basementProjectPhotos[0].width,
          height: basementProjectPhotos[0].height,
        },
        {
          src: basementProjectPhotos[1].image,
          alt: basementProjectPhotos[1].alt,
          caption: basementProjectPhotos[1].caption,
          width: basementProjectPhotos[1].width,
          height: basementProjectPhotos[1].height,
        },
        {
          src: basementProjectPhotos[2].image,
          alt: basementProjectPhotos[2].alt,
          caption: basementProjectPhotos[2].caption,
          width: basementProjectPhotos[2].width,
          height: basementProjectPhotos[2].height,
        },
      ],
    },
    closing: {
      kicker: "Let's Reimagine Your Basement",
      title: 'A Fresh Start for Your Existing Space.',
      body: "Whether you're updating an outdated basement, improving its layout or planning a complete transformation, Falcon Contracting Inc. is ready to help you rediscover the potential of your existing space. Tell us about your renovation plans and take the first step toward a basement designed around your lifestyle.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Basement Development', service: 'Basement Renovations' },
    trackPrefix: 'basement_renovations',
  },

  'secondary-suites': {
    slug: 'secondary-suites',
    serviceName: 'Legal Secondary Suites',
    division: BASEMENT_DEVELOPMENT_DIVISION,
    seo: {
      title: 'Legal Secondary Suites Calgary | Falcon Contracting Inc.',
      description: 'Professional legal secondary suite development in Calgary. Complete basement suites, separate entrances, permit coordination and construction. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/secondary-suites',
    },
    hero: {
      title: 'Legal Secondary Suite Development in Calgary',
      tagline: "Create Independent Living Space. Unlock Your Property's Potential.",
      cta: 'Get a Free Estimate',
      photo: {
        src: secondarySuiteKitchen,
        alt: 'Completed secondary suite kitchen with custom cabinetry, light countertops, tile backsplash and stainless steel appliances in Calgary.',
        width: 2000,
        height: 924,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Create Space. Unlock Value.',
      title: 'Transform Your Basement Into an Independent Living Space',
      paragraphs: [
        [
          "A legal secondary suite offers an excellent opportunity to make better use of your property, create potential rental income or provide comfortable, independent living accommodations for family members. Whether you're ",
          { text: 'developing an unfinished basement', href: '/services/basement-finishing' },
          ' or ',
          { text: 'converting an existing developed space', href: '/services/basement-renovations' },
          ', Falcon Contracting Inc. provides comprehensive secondary suite construction solutions tailored to your property, objectives and budget.',
        ],
        ['We provide legal secondary suite development services in Calgary, coordinating the planning, permitting and construction requirements involved in creating a self-contained residential unit.'],
        [
          'From suite layout planning and separate entrance solutions to ',
          { text: 'kitchen', href: '/services/kitchen-renovations' },
          ' and ',
          { text: 'bathroom construction', href: '/services/bathroom-renovations' },
          ', electrical and plumbing installations, heating and ventilation, we manage the various construction disciplines required for your project.',
        ],
        ['Our approach includes careful attention to applicable building and fire safety requirements, sound separation, emergency egress and municipal approvals. We coordinate with qualified professionals and the relevant authorities throughout the project to help achieve a compliant, functional and professionally finished secondary suite.'],
        ['By combining thoughtful design, quality craftsmanship and coordinated project management, we help homeowners create comfortable independent living spaces that enhance the long-term functionality and potential value of their properties.'],
      ],
      capabilitiesTitle: 'Our Legal Secondary Suite Capabilities',
      capabilities: [
        'Secondary Suite Layout & Design Coordination',
        'Building Permits & Inspection Coordination',
        'Separate Entrance Construction & Modifications',
        'Framing & Structural Modifications',
        'Fire Separation & Soundproofing',
        'Complete Kitchen & Bathroom Development',
        'Electrical & Plumbing Systems',
        'Heating & Ventilation Solutions',
        'Egress Windows & Safety Requirements',
        'Drywall, Flooring & Complete Interior Finishing',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Secondary Suite Projects',
      intro: 'Discover how thoughtful layouts, coordinated construction and quality craftsmanship come together to create comfortable, functional and professionally finished independent living spaces.',
      cta: 'View All Projects',
      photos: [
        {
          src: secondarySuiteKitchen,
          alt: 'Completed secondary suite kitchen with custom cabinetry, light countertops, tile backsplash and stainless steel appliances in Calgary.',
          caption: 'Completed basement secondary suite kitchen featuring custom cabinetry, light countertops, tile backsplash and stainless steel appliances.',
          width: 2000,
          height: 924,
        },
        {
          src: secondarySuiteLiving,
          alt: 'Finished independent basement living area in Calgary with luxury vinyl plank flooring, drywall bulkheads, interior doors and recessed lighting.',
          caption: 'Finished independent basement living area with luxury vinyl plank flooring, clean drywall bulkheads, interior doors and recessed lighting.',
          width: 2000,
          height: 1502,
        },
        {
          src: secondarySuiteShower,
          alt: 'Completed secondary suite bathroom with tiled shower, glass enclosure and modern vanity finishes in Calgary.',
          caption: 'Completed secondary suite bathroom with tiled shower enclosure, modern vanity and coordinated flooring.',
          width: 1800,
          height: 1800,
        },
        {
          src: secondarySuiteBathroom,
          alt: 'Completed secondary suite bathroom featuring contemporary vanity storage, modern fixtures and tiled finishes in Calgary.',
          caption: 'Secondary suite bathroom detail showing contemporary fixtures, vanity storage and clean tiled finishes.',
          width: 1352,
          height: 1800,
        },
        {
          src: peymanFraming,
          alt: 'Basement construction stage showing wood partition framing, framed openings, exposed ceiling joists and rough-in services over concrete floor.',
          caption: 'Construction-stage basement partition framing and service rough-ins prior to insulation, fire and sound separation, and interior finishing.',
          width: 1600,
          height: 1600,
        },
      ],
    },
    closing: {
      kicker: "Unlock Your Property's Potential",
      title: 'Your Secondary Suite Starts Here.',
      body: "Whether you're looking to generate rental income, create independent living accommodations for family members or convert your existing basement into a legal secondary suite, Falcon Contracting Inc. is ready to help. Tell us about your property and project goals, and take the first step toward creating a functional, professionally constructed secondary suite.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Basement Development', service: 'Legal Secondary Suites' },
    trackPrefix: 'legal_secondary_suites',
  },
};
