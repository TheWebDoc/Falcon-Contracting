import type { ServiceDetailData } from '@/components/service-detail';
import {
  basementFinishingCarouselPhotos,
  basementRenovationsCarouselPhotos,
  secondarySuitesCarouselPhotos,
} from '@/data/basementProjectPhotos';

import basementFinishingHero from '@assets/calgary-basement-finishing-2026-01-after-finished-basement-st_1797371607116.webp';
import basementRenovationsHero from '@assets/calgary-basement-renovation-2024-01-after-staircase-and-wet-b_1797371680459.webp';
import secondarySuiteHero from '@assets/calgary-legal-secondary-suite-01_1797371786038.webp';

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
        src: basementFinishingHero,
        alt: 'Bright finished Calgary basement living space and wood-tread staircase by Falcon Contracting with plank flooring, recessed pot lights, egress window and crisp white trim.',
        width: 1024,
        height: 576,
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
      photos: basementFinishingCarouselPhotos,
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
        src: basementRenovationsHero,
        alt: 'Renovated Calgary basement staircase, vertical wood-slat feature wall, custom wet bar with stone backsplash and sliding barn doors by Falcon Contracting.',
        width: 1024,
        height: 1024,
        position: '50% 45%',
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
      photos: basementRenovationsCarouselPhotos,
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
        src: secondarySuiteHero,
        alt: 'Completed Calgary legal secondary suite by Falcon Contracting featuring a bright open living space, floating storage cabinetry, plank flooring, recessed lighting and two-tone suite kitchen.',
        width: 1024,
        height: 576,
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
      photos: secondarySuitesCarouselPhotos,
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
