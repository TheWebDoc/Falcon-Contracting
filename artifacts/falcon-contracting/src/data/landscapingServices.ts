import type { ServiceDetailData } from '@/components/service-detail';

import deckHero from '@assets/calgary-deck-construction-15_1797372052059.webp';
import compositeDeck from '@assets/20250928_170229_1788207115440.webp';
import woodDeck from '@assets/falcon4_1787964676730.webp';
import cedarFence from '@assets/20251003_104810_1788207160724.webp';
import patioPaversGarden from '@assets/PXL_20250609_221959473_1788206953307.webp';
import patioPaversFinished from '@assets/PXL_20250609_221615345_1788206995349.webp';
import patioPaversAerial from '@assets/20250605_200900_1788206982005.webp';
import frontLandscaping from '@assets/20250725_144702_1788207036749.webp';
import backyardTransformation from '@assets/falcon-home-card-landscaping.webp';
import residentialExterior from '@assets/falcon6_1787964708171.webp';

const LANDSCAPING_DIVISION = { name: 'Landscaping & Outdoor Living', href: '/services/landscaping' };

export const landscapingServices: Record<string, ServiceDetailData> = {
  'deck-building': {
    slug: 'deck-building',
    serviceName: 'Deck Construction',
    division: LANDSCAPING_DIVISION,
    seo: {
      title: 'Deck Builders Calgary | Falcon Contracting Inc.',
      description: 'Custom pressure-treated and composite deck construction in Calgary, including replacements, extensions, stairs and railings. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/deck-building',
    },
    hero: {
      title: 'Deck Construction in Calgary',
      tagline: 'Elevate Your Outdoor Living Experience.',
      cta: 'Get a Free Estimate',
      photo: {
        src: deckHero,
        alt: 'Custom elevated Calgary composite deck built by Falcon Contracting with warm wood-tone decking and black aluminum picket railings overlooking green parkland.',
        width: 1024,
        height: 1024,
        position: '50% 62%',
      },
    },
    description: {
      kicker: 'Elevate Your Outdoor Living',
      title: 'Create an Outdoor Space Built Around Your Lifestyle',
      paragraphs: [
        ['Falcon Contracting Inc. provides custom residential deck construction in Calgary, including pressure-treated wood and composite decks. We coordinate deck layout, foundations, framing, decking, stairs and railings, as well as replacements and extensions.'],
        ['Composite options include Trex and TimberTech; no certified installer status is claimed. Pergolas, privacy screens and custom features can complement the deck.'],
      ],
      capabilitiesTitle: 'Our Deck Construction Capabilities',
      capabilities: [
        'Deck Layout & Design Coordination',
        'Pressure-Treated Decks',
        'Composite Decks',
        'Deck Replacements',
        'Deck Extensions',
        'Deck Foundations & Framing',
        'Railings',
        'Stairs',
        'Pergolas & Privacy Screens',
        'Custom Deck Features',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Deck Construction Projects',
      intro: 'Discover completed decks and the craftsmanship behind their construction.',
      cta: 'View All Projects',
      photos: [
        {
          src: compositeDeck,
          alt: 'Dark composite deck with white railings beside a Calgary residential home.',
          caption: 'Completed dark composite residential deck with crisp white railings tailored to the home and backyard.',
          width: 2000,
          height: 900,
        },
        {
          src: woodDeck,
          alt: 'Completed wood deck with white railings leading into a fenced Calgary backyard.',
          caption: 'Residential wood deck construction with white railings providing a clean transition into the backyard.',
          width: 765,
          height: 1020,
        },
      ],
    },
    closing: {
      kicker: "Let's Build Your Deck",
      title: 'Your Backyard. Your Vision. Your Perfect Deck.',
      body: 'Tell us about your deck plans and take the first step toward a customized outdoor living space.',
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Landscaping & Outdoor Living', service: 'Deck Construction' },
    trackPrefix: 'deck_construction',
  },

  'fence-installations': {
    slug: 'fence-installations',
    serviceName: 'Fence Construction',
    division: LANDSCAPING_DIVISION,
    seo: {
      title: 'Fence Builders Calgary | Falcon Contracting Inc.',
      description: 'Residential wood fence construction in Calgary, including pressure-treated and cedar fences, custom gates and replacements. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/fence-installations',
    },
    hero: {
      title: 'Fence Construction in Calgary',
      tagline: 'Privacy, Security & Style.',
      cta: 'Get a Free Estimate',
      photo: {
        src: cedarFence,
        alt: 'New residential cedar privacy fence constructed by Falcon Contracting in Calgary.',
        width: 2000,
        height: 924,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Privacy, Security & Style',
      title: 'Create Privacy and Enhance Your Property',
      paragraphs: [
        ['Falcon Contracting Inc. provides residential wood fence construction in Calgary. Pressure-treated and cedar fencing can be configured for full privacy, semi-privacy or decorative designs.'],
        ['We coordinate fence replacement, post installation, custom gates and heavy-duty hardware, including fencing on sloped properties. Our focus is structural quality and craftsmanship.'],
      ],
      capabilitiesTitle: 'Our Fence Construction Capabilities',
      capabilities: [
        'Fence Layout & Design',
        'Pressure-Treated Fences',
        'Cedar Fences',
        'Full-Privacy Fences',
        'Semi-Privacy Fences',
        'Decorative Fences',
        'Custom Gates & Heavy-Duty Hardware',
        'Sloped Property Fencing',
        'Post Installation',
        'Fence Replacement & Disposal',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Fence Construction Projects',
      intro: 'Discover completed residential fences and the craftsmanship behind their construction.',
      cta: 'View All Projects',
      photos: [
        {
          src: cedarFence,
          alt: 'New cedar privacy fence enclosing a sunny Calgary residential backyard.',
          caption: 'Completed residential cedar privacy fence constructed with clean lines and durable framing.',
          width: 2000,
          height: 924,
        },
        {
          src: patioPaversGarden,
          alt: 'Wood privacy fence enclosing a Calgary backyard beside paving stones and raised garden beds.',
          caption: 'Wood privacy fencing integrated cleanly along a residential backyard patio and garden edge.',
          width: 2000,
          height: 1125,
        },
      ],
    },
    closing: {
      kicker: "Let's Build Your Fence",
      title: 'More Privacy. More Style. A Better Backyard.',
      body: 'Tell us about your fencing needs and take the first step toward a professionally constructed wood fence.',
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Landscaping & Outdoor Living', service: 'Fence Construction' },
    trackPrefix: 'fence_construction',
  },

  'paving-stones': {
    slug: 'paving-stones',
    serviceName: 'Patios & Paving Stones',
    division: LANDSCAPING_DIVISION,
    seo: {
      title: 'Paving Stone Contractors Calgary | Falcon Contracting Inc.',
      description: 'Professional paving stone patios, walkways and driveways in Calgary, including custom patterns and base preparation. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/paving-stones',
    },
    hero: {
      title: 'Patios & Paving Stones in Calgary',
      tagline: 'Beautiful Spaces Built to Last.',
      cta: 'Get a Free Estimate',
      photo: {
        src: patioPaversGarden,
        alt: 'Completed Calgary backyard paving stone patio beside raised garden beds and privacy fencing.',
        width: 2000,
        height: 1125,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Beautiful Spaces Built to Last',
      title: 'Create Beautiful and Functional Hardscapes',
      paragraphs: [
        ['Falcon Contracting Inc. provides residential paving stone installation in Calgary, including patios, walkways and paving stone driveways. Large-format slabs, decorative borders and custom patterns offer a range of design options.'],
        ['We emphasize excavation, base preparation, compaction, drainage and professional craftsmanship.'],
      ],
      capabilitiesTitle: 'Our Patios & Paving Stones Capabilities',
      capabilities: [
        'Hardscape Layout & Design',
        'Paving Stone Patios',
        'Walkways & Pathways',
        'Paving Stone Driveways',
        'Large-Format Patio Slabs',
        'Excavation & Base Preparation',
        'Compaction & Drainage',
        'Decorative Borders',
        'Custom Paving Patterns',
        'Patio Extensions & Replacements',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Patios & Paving Stone Projects',
      intro: 'Discover completed hardscaping and the construction quality behind our outdoor spaces.',
      cta: 'View All Projects',
      photos: [
        {
          src: patioPaversGarden,
          alt: 'Completed Calgary-area backyard patio with paving stones, raised garden bed and privacy fencing.',
          caption: 'Completed residential paving stone patio laid with crisp edges beside raised garden beds and fencing.',
          width: 2000,
          height: 1125,
        },
        {
          src: patioPaversFinished,
          alt: 'Patterned patio pavers installed beside a backyard fence and timber garden bed in Calgary.',
          caption: 'Patterned paving stone installation prepared with compacted base and clean transitions to surrounding yard features.',
          width: 2000,
          height: 1125,
        },
        {
          src: patioPaversAerial,
          alt: 'Newly installed paving stone patio viewed from above beside raised garden beds in Calgary.',
          caption: 'Full-layout view of a Calgary backyard paving stone patio designed for durable everyday outdoor living.',
          width: 2000,
          height: 2000,
        },
      ],
    },
    closing: {
      kicker: "Let's Build Your Outdoor Space",
      title: 'Exceptional Outdoor Spaces Start From the Ground Up.',
      body: 'Tell us about your patio or paving stone project and take the first step toward a professionally constructed hardscape.',
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Landscaping & Outdoor Living', service: 'Patios & Paving Stones' },
    trackPrefix: 'patios_paving_stones',
  },

  'retaining-walls': {
    slug: 'retaining-walls',
    serviceName: 'Retaining Walls',
    division: LANDSCAPING_DIVISION,
    seo: {
      title: 'Retaining Wall Contractors Calgary | Falcon Contracting Inc.',
      description: 'Professional retaining wall construction in Calgary. Concrete block and timber walls, terraced landscaping, drainage and wall replacements. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/retaining-walls',
    },
    hero: {
      title: 'Custom Retaining Wall Construction in Calgary',
      tagline: 'Engineered for Stability. Designed for Beauty.',
      cta: 'Get a Free Estimate',
      photo: {
        src: patioPaversFinished,
        alt: 'Raised timber garden retaining wall beside a newly paved Calgary backyard patio.',
        width: 2000,
        height: 1125,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Structure Meets Landscape Design',
      title: 'Transform Challenging Terrain Into Functional Outdoor Spaces',
      paragraphs: [
        ['A professionally constructed retaining wall can transform sloped and uneven terrain into attractive, functional outdoor spaces. Beyond retaining soil and managing elevation changes, retaining walls can create usable backyard areas, defined garden beds, terraced landscapes and distinctive architectural features.'],
        ["At Falcon Contracting Inc., we provide custom retaining wall construction services in Calgary, combining thoughtful planning, quality materials and professional craftsmanship to deliver solutions tailored to your property's terrain, functional requirements and overall landscape design."],
        [
          "Whether you're looking to construct a concrete block retaining wall, install a timber retaining wall, replace an aging structure or create a ",
          { text: 'multi-level outdoor living area', href: '/services/complete-landscaping' },
          ', we offer customized construction solutions suited to your project requirements.',
        ],
        ['Our services include excavation, foundation and base preparation, retaining wall installation, drainage systems, backfilling, compaction and decorative finishing. Where structural engineering or municipal approvals are required, we coordinate with the appropriate qualified professionals and authorities.'],
        ["With careful attention to soil conditions, water management, structural requirements and Calgary's seasonal freeze-thaw cycles, we focus on constructing durable retaining walls that balance functionality, stability and visual appeal."],
      ],
      capabilitiesTitle: 'Our Retaining Walls Capabilities',
      capabilities: [
        'Retaining Wall Layout & Design Coordination',
        'Segmental Concrete Block Retaining Walls',
        'Timber Retaining Walls',
        'Decorative Garden & Landscape Walls',
        'Terraced & Multi-Level Landscaping',
        'Retaining Wall Replacements',
        'Excavation & Foundation Preparation',
        'Drainage Systems, Backfilling & Compaction',
        'Integrated Landscape Stairs & Wall Finishes',
        'Structural Engineering & Permit Coordination',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Retaining Wall Projects',
      intro: 'From decorative garden walls to functional retaining structures and terraced outdoor spaces, discover how thoughtful planning, quality materials and professional craftsmanship come together to transform challenging terrain into beautiful, usable landscapes.',
      cta: 'View All Projects',
      photos: [
        {
          src: patioPaversFinished,
          alt: 'Raised timber garden wall integrated beside paving stones and backyard fencing in Calgary.',
          caption: 'Raised timber landscape wall framing a planting bed beside newly installed backyard paving stones.',
          width: 2000,
          height: 1125,
        },
        {
          src: backyardTransformation,
          alt: 'Timber-framed raised landscape garden wall with evergreens alongside backyard turf and stepping stones in Calgary.',
          caption: 'Timber-framed raised garden wall defining planting elevation cleanly along a finished Calgary yard.',
          width: 1600,
          height: 900,
        },
      ],
    },
    closing: {
      kicker: 'Build a Stronger Foundation for Your Landscape',
      title: 'Challenging Terrain. Endless Possibilities.',
      body: "Whether you're looking to manage elevation changes, replace an existing retaining wall or create a more functional outdoor living area, Falcon Contracting Inc. is ready to help. Tell us about your property and project requirements, and take the first step toward a professionally constructed retaining wall designed around your needs.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Landscaping & Outdoor Living', service: 'Retaining Walls' },
    trackPrefix: 'retaining_walls',
  },

  'complete-landscaping': {
    slug: 'complete-landscaping',
    serviceName: 'Complete Landscaping',
    division: LANDSCAPING_DIVISION,
    seo: {
      title: 'Landscape Construction Calgary | Falcon Contracting Inc.',
      description: 'Complete residential landscaping in Calgary. Custom yard transformations, sod, artificial grass, irrigation and outdoor living. Get a free estimate.',
      canonical: 'https://falconcontractinginc.com/services/complete-landscaping',
    },
    hero: {
      title: 'Professional Landscaping & Yard Transformations in Calgary',
      tagline: 'Your Outdoor Vision. Our Expertise. Exceptional Results.',
      cta: 'Get a Free Estimate',
      photo: {
        src: frontLandscaping,
        alt: 'Completed Calgary front-yard landscaping transformation with decorative rock, river stones and evergreen shrubs.',
        width: 2000,
        height: 900,
        position: '50% 50%',
      },
    },
    description: {
      kicker: 'Bring Your Outdoor Vision to Life',
      title: 'One Contractor. Complete Outdoor Transformations.',
      paragraphs: [
        ["Your outdoor space should be a natural extension of your home, combining functionality, comfort and visual appeal. Whether you're starting with an undeveloped yard or looking to completely transform an existing landscape, thoughtful planning and professional construction can unlock the full potential of your property."],
        ['At Falcon Contracting Inc., we provide comprehensive residential landscaping services in Calgary, delivering customized outdoor transformations tailored to your property, lifestyle, vision and budget.'],
        ['From initial landscape layout planning, excavation and grading to sod installation, artificial grass, decorative rock, garden beds and irrigation systems, we coordinate the various elements required to create a functional and cohesive outdoor environment.'],
        [
          'Our expertise also extends to ',
          { text: 'custom decks', href: '/services/deck-building' },
          ', ',
          { text: 'fences', href: '/services/fence-installations' },
          ', ',
          { text: 'paving stone patios', href: '/services/paving-stones' },
          ', ',
          { text: 'retaining walls', href: '/services/retaining-walls' },
          ', pergolas and other outdoor living features, allowing homeowners to complete multiple improvements through one coordinated contractor.',
        ],
        ['Whether you prefer a lush, natural landscape, a contemporary low-maintenance backyard or a fully customized outdoor entertainment area, we combine quality materials, professional craftsmanship and careful attention to detail to create outdoor spaces designed for long-term enjoyment.'],
      ],
      capabilitiesTitle: 'Our Complete Landscaping Capabilities',
      capabilities: [
        'Landscape Layout & Design Coordination',
        'Complete Front & Backyard Transformations',
        'Excavation, Grading & Site Preparation',
        'Natural Sod & Lawn Installation',
        'Artificial Grass Installation',
        'Decorative Rock, Gravel & Mulch Installation',
        'Garden Beds, Trees & Shrub Planting',
        'Irrigation & Drainage Solutions',
        'Integrated Decks, Fences & Hardscaping',
        'Pergolas, Privacy Screens & Outdoor Features',
      ],
    },
    projects: {
      kicker: 'Our Work Speaks for Itself',
      title: 'Explore Our Complete Landscape Transformations',
      intro: 'From undeveloped yards to beautifully finished outdoor living spaces, discover how thoughtful planning, coordinated construction and quality craftsmanship bring our landscaping projects to life. Explore the possibilities for transforming your own property.',
      cta: 'View All Projects',
      photos: [
        {
          src: backyardTransformation,
          alt: 'Completed Calgary backyard landscaping transformation with artificial turf, timber-framed garden bed, evergreens, stepping stones and privacy fencing.',
          caption: 'Multi-feature Calgary backyard transformation combining artificial grass, stepping stones, raised timber garden beds and fencing.',
          width: 1600,
          height: 900,
        },
        {
          src: frontLandscaping,
          alt: 'Front-yard landscaping in Calgary with decorative white rock, river stones and shaped evergreen shrubs.',
          caption: 'Low-maintenance front-yard landscape installation featuring decorative rock, river stone borders and evergreen planting.',
          width: 2000,
          height: 900,
        },
        {
          src: patioPaversGarden,
          alt: 'Completed Calgary-area backyard patio with paving stones, raised garden bed and privacy fencing.',
          caption: 'Coordinated backyard hardscaping and garden-bed construction enclosed by residential wood fencing.',
          width: 2000,
          height: 1125,
        },
        {
          src: compositeDeck,
          alt: 'Dark composite deck with white railings beside a Calgary residential home.',
          caption: 'Custom composite deck integrated seamlessly into the surrounding residential yard.',
          width: 2000,
          height: 900,
        },
        {
          src: cedarFence,
          alt: 'New cedar privacy fence enclosing a sunny Calgary residential backyard.',
          caption: 'New residential cedar privacy fence defining the yard perimeter cleanly.',
          width: 2000,
          height: 924,
        },
        {
          src: residentialExterior,
          alt: 'Finished Calgary residential front entry with stone, planting and front landscaping.',
          caption: 'Coordinated front entry landscaping and exterior curb-appeal finish.',
          width: 765,
          height: 1020,
        },
      ],
    },
    closing: {
      kicker: "Let's Bring Your Outdoor Vision to Life",
      title: 'Your Property. Your Vision. Your Outdoor Oasis.',
      body: "Whether you're starting with an undeveloped yard, refreshing your existing landscape or planning a complete outdoor transformation, Falcon Contracting Inc. is ready to help bring your vision to life. Tell us about your property and project ideas, and take the first step toward an outdoor space designed around your lifestyle.",
      cta: 'Get a Free Estimate',
    },
    estimatePreselect: { category: 'Landscaping & Outdoor Living', service: 'Complete Landscaping' },
    trackPrefix: 'complete_landscaping',
  },
};
