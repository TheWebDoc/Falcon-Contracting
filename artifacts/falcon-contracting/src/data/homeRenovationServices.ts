import type { ServiceDetailData } from '@/components/service-detail';
import { kitchenProjectPhotos } from '@/data/kitchenProjectPhotos';
import { bathroomProjectPhotos } from '@/data/bathroomProjectPhotos';
import { renovationProjectPhotos } from '@/data/renovationProjectPhotos';
import { wallRemovalProjectPhotos } from '@/data/wallRemovalProjectPhotos';
import { homeAdditionProjectPhotos } from '@/data/homeAdditionProjectPhotos';

import falconKitchen from '@assets/falcon2_1787964570371.webp';
import falconLivingRoom from '@assets/Falcon3_1787964656305.webp';
import greyKitchenIsland from '@assets/falcon-kitchen-island-grey-cabinets.webp';
import freestandingTub from '@assets/falcon-bathroom-freestanding-tub.webp';
import mainLivingRoom from '@assets/falcon-house-main-living-room.webp';
import vinceteOpenLivingArea from '@assets/falcon-vincete-open-living-area.webp';
import additionFinishedExterior from '@assets/falcon-addition-finished-exterior.webp';

const HOME_RENOVATIONS_DIVISION = { name: 'Home Renovations', href: '/services/home-renovations' };

export const homeRenovationServices: Record<string, ServiceDetailData> = {
  'kitchen-renovations': {
    slug: 'kitchen-renovations',
    serviceName: 'Kitchen Renovations',
    division: HOME_RENOVATIONS_DIVISION,
    seo: {
      title: 'Kitchen Renovations Calgary | Falcon Contracting Inc.',
      description: 'Transform your kitchen with Falcon Contracting Inc. Professional kitchen renovations in Calgary, including cabinetry, countertops and custom layouts. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/kitchen-renovations',
    },
    hero: {
      title: 'Kitchen Renovations in Calgary',
      tagline: 'Beautiful Spaces. Functional Designs. Exceptional Craftsmanship.',
      cta: 'Get a Free Estimate',
      photo: {
        src: greyKitchenIsland,
        alt: 'Completed Calgary kitchen renovation by Falcon Contracting featuring grey shaker cabinetry, a light island countertop, black sink and faucet, subway-tile backsplash and glass pendant lighting.',
        width: 1800,
        height: 1013,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Custom Kitchen Renovation Solutions',
      title: 'Transform the Heart of Your Home',
      paragraphs: [
        ['Your kitchen is more than a place to prepare meals. It is a central gathering space that should reflect your lifestyle, complement your home and provide the functionality you need every day.'],
        ["At Falcon Contracting Inc., we provide comprehensive kitchen renovation services in Calgary, combining thoughtful design, quality craftsmanship and professional project management. Whether you're modernizing an outdated kitchen, improving storage and functionality or completely reconfiguring your existing layout, we deliver customized solutions tailored to your vision and budget."],
        [
          'From cabinetry, countertops and backsplashes to flooring, lighting, plumbing and structural modifications, we coordinate every aspect of your kitchen renovation. We can also help create open-concept living spaces through the ',
          { text: 'removal of load-bearing walls', href: '/services/load-bearing-wall-removal' },
          ', with appropriate engineering and permit coordination where required.',
        ],
        ['Our goal is to create a beautiful, practical and thoughtfully constructed kitchen that enhances your everyday living experience.'],
      ],
      capabilitiesTitle: 'Our Kitchen Renovation Capabilities',
      capabilities: [
        'Kitchen Layout & Design',
        'Demolition & Site Preparation',
        'Custom Cabinetry & Storage',
        'Countertops & Backsplashes',
        'Flooring & Interior Finishes',
        'Electrical & Lighting',
        'Plumbing & Fixtures',
        'Load-Bearing Wall Removal',
        'Kitchen Islands & Custom Features',
        'Appliance Installation',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Kitchen Renovation Projects',
      intro: 'Discover the quality craftsmanship, thoughtful designs and attention to detail behind our completed kitchen renovations.',
      cta: 'View All Projects',
      photos: [
        {
          src: kitchenProjectPhotos[0].image,
          alt: kitchenProjectPhotos[0].alt,
          caption: kitchenProjectPhotos[0].caption,
          width: kitchenProjectPhotos[0].width,
          height: kitchenProjectPhotos[0].height,
        },
        {
          src: kitchenProjectPhotos[1].image,
          alt: kitchenProjectPhotos[1].alt,
          caption: kitchenProjectPhotos[1].caption,
          width: kitchenProjectPhotos[1].width,
          height: kitchenProjectPhotos[1].height,
        },
        {
          src: falconKitchen,
          alt: 'Completed Calgary-area kitchen renovation with white cabinetry, light countertops and stainless steel appliances.',
          caption: 'Completed Calgary kitchen renovation featuring white cabinetry, light countertops, coordinated backsplash and stainless steel appliances.',
          width: 1360,
          height: 612,
        },
        {
          src: kitchenProjectPhotos[2].image,
          alt: kitchenProjectPhotos[2].alt,
          caption: kitchenProjectPhotos[2].caption,
          width: kitchenProjectPhotos[2].width,
          height: kitchenProjectPhotos[2].height,
        },
        {
          src: kitchenProjectPhotos[3].image,
          alt: kitchenProjectPhotos[3].alt,
          caption: kitchenProjectPhotos[3].caption,
          width: kitchenProjectPhotos[3].width,
          height: kitchenProjectPhotos[3].height,
        },
      ],
    },
    closing: {
      kicker: "Let's Transform Your Kitchen",
      title: 'Your Dream Kitchen Starts Here.',
      body: "Whether you're planning a simple kitchen upgrade or a complete transformation, Falcon Contracting Inc. is ready to bring your vision to life. Tell us about your project and take the first step toward creating a kitchen designed around you.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Home Renovations', service: 'Kitchen Renovations' },
    trackPrefix: 'kitchen_renovations',
  },

  'bathroom-renovations': {
    slug: 'bathroom-renovations',
    serviceName: 'Bathroom Renovations',
    division: HOME_RENOVATIONS_DIVISION,
    seo: {
      title: 'Bathroom Renovations Calgary | Falcon Contracting Inc.',
      description: 'Professional bathroom renovations in Calgary. Custom showers, bathtubs, vanities, tilework and complete bathroom transformations. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/bathroom-renovations',
    },
    hero: {
      title: 'Bathroom Renovations in Calgary',
      tagline: 'Exceptional Comfort. Timeless Style. Quality Craftsmanship.',
      cta: 'Get a Free Estimate',
      photo: {
        src: freestandingTub,
        alt: 'Completed Calgary bathroom renovation by Falcon Contracting with a white freestanding bathtub, floor-mounted filler, marble-look wall tile and dark hexagonal flooring.',
        width: 1800,
        height: 832,
        position: '50% 55%',
      },
    },
    description: {
      kicker: 'Custom Bathroom Renovation Solutions',
      title: 'Create Your Own Everyday Retreat',
      paragraphs: [
        ["A well-designed bathroom combines comfort, functionality and personal style. Whether you're updating a guest bathroom, modernizing your ensuite or completely transforming an outdated space, Falcon Contracting Inc. provides customized bathroom renovation solutions tailored to your lifestyle, preferences and budget."],
        ['We offer comprehensive bathroom renovation services in Calgary, managing every aspect of your project from initial layout planning and demolition to plumbing, electrical work, waterproofing and final finishes.'],
        ['From custom walk-in showers and freestanding bathtubs to elegant vanities, premium tilework and practical storage solutions, we help you create a bathroom that balances visual appeal with everyday functionality.'],
        ['With careful attention to moisture protection, ventilation, material selection and installation quality, we focus on delivering beautiful, comfortable and durable bathrooms designed for everyday use.'],
      ],
      capabilitiesTitle: 'Our Bathroom Renovation Capabilities',
      capabilities: [
        'Bathroom Layout & Design',
        'Demolition & Site Preparation',
        'Custom Showers & Bathtubs',
        'Vanities & Storage Solutions',
        'Tilework & Flooring',
        'Plumbing & Fixtures',
        'Electrical & Lighting',
        'Waterproofing & Moisture Protection',
        'Ventilation & Heated Flooring',
        'Glass Shower Enclosures',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Bathroom Renovation Projects',
      intro: 'Discover how thoughtful design, quality materials and professional craftsmanship come together in our completed bathroom renovations.',
      cta: 'View All Projects',
      photos: bathroomProjectPhotos.map((photo) => ({
        src: photo.image,
        alt: photo.alt,
        caption: photo.caption,
        width: photo.width,
        height: photo.height,
      })),
    },
    closing: {
      kicker: "Let's Transform Your Bathroom",
      title: 'Your Dream Bathroom Starts Here.',
      body: "Whether you're planning a simple bathroom upgrade or a complete renovation, Falcon Contracting Inc. is ready to bring your vision to life. Tell us about your project and discover how we can create a bathroom designed around your comfort, style and everyday needs.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Home Renovations', service: 'Bathroom Renovations' },
    trackPrefix: 'bathroom_renovations',
  },

  'full-home-renovations': {
    slug: 'full-home-renovations',
    serviceName: 'Full Home Renovations',
    division: HOME_RENOVATIONS_DIVISION,
    seo: {
      title: 'Full Home Renovations Calgary | Falcon Contracting Inc.',
      description: 'Transform your home with professional full home renovations in Calgary. Complete interior renovations, structural upgrades and custom layouts. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/full-home-renovations',
    },
    hero: {
      title: 'Full Home Renovations in Calgary',
      tagline: 'Reimagine Your Home. Redefine Your Living Space.',
      cta: 'Get a Free Estimate',
      photo: {
        src: mainLivingRoom,
        alt: 'Completed Calgary full home renovation by Falcon Contracting showing a refreshed main living space with neutral walls, white trim and continuous wood-look flooring.',
        width: 1800,
        height: 1352,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Complete Home Transformation Solutions',
      title: 'Transform Your Home. Enhance Your Lifestyle.',
      paragraphs: [
        ["Your home should reflect the way you live. Whether you're modernizing an older property, improving the functionality of your living spaces or completely transforming your home's interior, Falcon Contracting Inc. provides comprehensive home renovation solutions tailored to your vision, lifestyle and budget."],
        [
          'We specialize in full home renovations in Calgary, bringing together multiple construction disciplines under one coordinated approach. From ',
          { text: 'kitchen', href: '/services/kitchen-renovations' },
          ' and ',
          { text: 'bathroom renovations', href: '/services/bathroom-renovations' },
          ' to structural modifications, layout improvements, flooring and interior finishes, we manage the various aspects of your renovation through a single point of contact.',
        ],
        [
          'Our services include ',
          { text: 'creating open-concept living spaces', href: '/services/load-bearing-wall-removal' },
          ', reconfiguring interior layouts, upgrading electrical and plumbing systems and modernizing outdated finishes. Where structural changes are required, we coordinate with qualified professionals and applicable permitting authorities.',
        ],
        ['By combining thoughtful planning, quality craftsmanship and professional project management, we help create cohesive, functional and beautifully renovated homes designed to meet your needs today and into the future.'],
      ],
      capabilitiesTitle: 'Our Full Home Renovation Capabilities',
      capabilities: [
        'Complete Interior Renovations',
        'Kitchen & Bathroom Renovations',
        'Interior Layout Reconfiguration',
        'Load-Bearing Wall Removal',
        'Demolition & Structural Modifications',
        'Electrical, Plumbing & HVAC Upgrades',
        'Flooring & Interior Finishes',
        'Drywall, Painting & Ceiling Finishes',
        'Interior Doors, Trim & Finish Carpentry',
        'Custom Cabinetry & Storage Solutions',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Home Transformations',
      intro: 'Discover how thoughtful planning, quality craftsmanship and coordinated construction come together to transform homes into beautiful, functional living spaces.',
      cta: 'View All Projects',
      photos: [
        {
          src: renovationProjectPhotos[0].image,
          alt: renovationProjectPhotos[0].alt,
          caption: renovationProjectPhotos[0].caption,
          width: renovationProjectPhotos[0].width,
          height: renovationProjectPhotos[0].height,
        },
        {
          src: falconLivingRoom,
          alt: 'Open-concept Calgary living and dining room renovation with fireplace surround, seating and warm wood flooring.',
          caption: 'Completed open-concept main living and dining room renovation with updated fireplace surround, warm flooring and neutral finishes.',
          width: 768,
          height: 1020,
        },
        {
          src: renovationProjectPhotos[4].image,
          alt: renovationProjectPhotos[4].alt,
          caption: renovationProjectPhotos[4].caption,
          width: renovationProjectPhotos[4].width,
          height: renovationProjectPhotos[4].height,
        },
        {
          src: renovationProjectPhotos[1].image,
          alt: renovationProjectPhotos[1].alt,
          caption: renovationProjectPhotos[1].caption,
          width: renovationProjectPhotos[1].width,
          height: renovationProjectPhotos[1].height,
        },
        {
          src: renovationProjectPhotos[2].image,
          alt: renovationProjectPhotos[2].alt,
          caption: renovationProjectPhotos[2].caption,
          width: renovationProjectPhotos[2].width,
          height: renovationProjectPhotos[2].height,
        },
        {
          src: wallRemovalProjectPhotos[5].image,
          alt: wallRemovalProjectPhotos[5].alt,
          caption: wallRemovalProjectPhotos[5].caption,
          width: wallRemovalProjectPhotos[5].width,
          height: wallRemovalProjectPhotos[5].height,
        },
        {
          src: kitchenProjectPhotos[0].image,
          alt: kitchenProjectPhotos[0].alt,
          caption: kitchenProjectPhotos[0].caption,
          width: kitchenProjectPhotos[0].width,
          height: kitchenProjectPhotos[0].height,
        },
      ],
    },
    closing: {
      kicker: "Let's Transform Your Home",
      title: 'A New Vision for the Home You Love.',
      body: "Whether you're planning a complete home transformation or renovating multiple areas of your property, Falcon Contracting Inc. is ready to bring your vision to life. Tell us about your renovation plans and take the first step toward creating a home that truly reflects your lifestyle.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Home Renovations', service: 'Full Home Renovations' },
    trackPrefix: 'full_home_renovations',
  },

  'load-bearing-wall-removal': {
    slug: 'load-bearing-wall-removal',
    serviceName: 'Load-Bearing Wall Removal',
    division: HOME_RENOVATIONS_DIVISION,
    seo: {
      title: 'Load-Bearing Wall Removal Calgary | Falcon Contracting Inc.',
      description: 'Professional load-bearing wall removal in Calgary. Structural beam installation, engineering coordination and open-concept renovations. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/load-bearing-wall-removal',
    },
    hero: {
      title: 'Load-Bearing Wall Removal in Calgary',
      tagline: 'Open Up Your Space. Transform the Way You Live.',
      cta: 'Get a Free Estimate',
      photo: {
        src: vinceteOpenLivingArea,
        alt: 'Completed open-concept Calgary living space by Falcon Contracting after load-bearing wall removal, with an enclosed structural beam, recessed lighting and continuous wood-look flooring.',
        width: 1800,
        height: 1013,
        position: '50% 45%',
      },
    },
    description: {
      kicker: 'Professional Structural Modification Solutions',
      title: 'Create Open Spaces Without Compromising Structural Integrity',
      paragraphs: [
        [
          "Transform your home's interior by removing restrictive walls and creating brighter, more spacious and connected living areas. Whether you're ",
          { text: 'opening your kitchen', href: '/services/kitchen-renovations' },
          ' to the living room, combining separate rooms or ',
          { text: "completely reconfiguring your home's layout", href: '/services/full-home-renovations' },
          ', Falcon Contracting Inc. provides professional load-bearing wall removal and structural modification services in Calgary.',
        ],
        ['Removing a load-bearing wall requires careful planning, structural assessment and professional execution. We coordinate with qualified structural engineers to determine appropriate structural solutions, including engineered wood beams, steel beams, support columns and foundation modifications where required.'],
        ['From engineering and building permit coordination to temporary structural support, controlled demolition, beam installation and applicable inspections, we manage the construction requirements of your project with careful attention to safety and structural integrity.'],
        ['Our comprehensive approach also includes coordinating the relocation of affected electrical, plumbing and mechanical systems, along with drywall repairs, ceiling restoration and interior finishes, helping your newly opened space integrate seamlessly with the rest of your home.'],
      ],
      capabilitiesTitle: 'Our Structural Modification Capabilities',
      capabilities: [
        'Structural Assessment & Engineering Coordination',
        'Load-Bearing Wall Removal',
        'Building Permits & Inspection Coordination',
        'Temporary Structural Support',
        'LVL & Engineered Wood Beam Installation',
        'Structural Steel Beam Installation',
        'Flush & Dropped Beam Solutions',
        'Support Columns & Foundation Modifications',
        'Electrical, Plumbing & HVAC Relocation',
        'Drywall, Ceiling & Interior Restoration',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Structural Transformations',
      intro: 'From structural beam installations to complete open-concept transformations, discover the craftsmanship, technical expertise and attention to detail behind our load-bearing wall removal projects.',
      cta: 'View All Projects',
      photos: wallRemovalProjectPhotos.map((photo) => ({
        src: photo.image,
        alt: photo.alt,
        caption: photo.caption,
        width: photo.width,
        height: photo.height,
      })),
    },
    closing: {
      kicker: "Let's Open Up Your Living Space",
      title: 'Remove the Walls. Discover the Possibilities.',
      body: 'Thinking about removing a load-bearing wall or creating an open-concept living space? Falcon Contracting Inc. can help you explore your options and coordinate the structural and construction requirements of your project. Tell us about your plans and take the first step toward transforming your home.',
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Home Renovations', service: 'Load-Bearing Wall Removal' },
    trackPrefix: 'load_bearing_wall_removal',
  },

  'home-additions': {
    slug: 'home-additions',
    serviceName: 'Home Additions',
    division: HOME_RENOVATIONS_DIVISION,
    seo: {
      title: 'Home Additions Calgary | Falcon Contracting Inc.',
      description: 'Expand your living space with professional home additions in Calgary. Custom home extensions, structural construction and interior finishing. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/home-additions',
    },
    hero: {
      title: 'Home Additions in Calgary',
      tagline: 'More Space. More Possibilities. The Same Home You Love.',
      cta: 'Get a Free Estimate',
      photo: {
        src: additionFinishedExterior,
        alt: 'Completed rear home addition in Calgary by Falcon Contracting featuring light stucco, white trim, corner windows and roof integration beside the backyard deck.',
        width: 1600,
        height: 1600,
        position: '50% 45%',
      },
    },
    description: {
      kicker: 'Custom Home Expansion Solutions',
      title: 'Expand Your Home. Enhance Your Lifestyle.',
      paragraphs: [
        [
          'As your lifestyle evolves, your home should be able to evolve with you. Whether you need additional bedrooms, ',
          { text: 'a larger kitchen', href: '/services/kitchen-renovations' },
          ', an ',
          { text: 'expanded living area', href: '/services/full-home-renovations' },
          ' or a dedicated space for work and relaxation, a professionally constructed home addition can provide the extra space you need without leaving the home and neighbourhood you love.',
        ],
        [
          'At Falcon Contracting Inc., we provide customized home addition services in Calgary, bringing together design coordination, ',
          { text: 'structural construction', href: '/services/load-bearing-wall-removal' },
          ' and professional project management to create functional extensions of existing homes.',
        ],
        ['From initial planning, engineering and permit coordination to foundations, structural framing, roofing and exterior finishes, we manage the construction requirements of your addition. Our comprehensive approach also includes insulation, electrical, plumbing, heating and interior finishing, according to the requirements of your project.'],
        ['With careful attention to architectural integration, energy efficiency, structural integrity and material selection, we aim to create additional living spaces that complement your existing home and provide lasting functionality and comfort.'],
      ],
      capabilitiesTitle: 'Our Home Addition Capabilities',
      capabilities: [
        'Home Addition Planning & Design Coordination',
        'Rear & Side Home Extensions',
        'Kitchen & Living Area Expansions',
        'Additional Bedrooms & Living Spaces',
        'Engineering, Permits & Inspections',
        'Excavation & Foundation Construction',
        'Structural Framing & Roof Integration',
        'Windows, Doors & Exterior Finishes',
        'Electrical, Plumbing & HVAC Integration',
        'Insulation, Drywall & Interior Finishing',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Home Addition Projects',
      intro: 'Discover how thoughtful planning, structural expertise and quality craftsmanship come together to create additional living spaces that complement and enhance existing homes.',
      cta: 'View All Projects',
      photos: [
        {
          src: homeAdditionProjectPhotos[2].image,
          alt: homeAdditionProjectPhotos[2].alt,
          caption: homeAdditionProjectPhotos[2].caption,
          width: homeAdditionProjectPhotos[2].width,
          height: homeAdditionProjectPhotos[2].height,
        },
        {
          src: homeAdditionProjectPhotos[0].image,
          alt: homeAdditionProjectPhotos[0].alt,
          caption: homeAdditionProjectPhotos[0].caption,
          width: homeAdditionProjectPhotos[0].width,
          height: homeAdditionProjectPhotos[0].height,
        },
        {
          src: homeAdditionProjectPhotos[1].image,
          alt: homeAdditionProjectPhotos[1].alt,
          caption: homeAdditionProjectPhotos[1].caption,
          width: homeAdditionProjectPhotos[1].width,
          height: homeAdditionProjectPhotos[1].height,
        },
      ],
    },
    closing: {
      kicker: "Let's Make Room for More",
      title: 'More Room for the Life You Live.',
      body: "Whether you're looking to expand your kitchen, create additional living space or build a customized extension to your home, Falcon Contracting Inc. is ready to help bring your vision to life. Tell us about your home addition plans and discover the possibilities for your property.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Home Renovations', service: 'Home Additions' },
    trackPrefix: 'home_additions',
  },
};
