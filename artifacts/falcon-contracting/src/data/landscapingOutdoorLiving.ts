import {
  BrickWall, ClipboardCheck, Columns3, Compass, Droplets, Fence, FileCheck2, Frame,
  Grid2x2, Hammer, HardHat, Layers, LayoutGrid, LayoutPanelLeft, MessageSquare,
  PaintRoller, PencilRuler, Ruler, Search, ShieldCheck, Shovel, Sprout, SquareStack,
  Trees, Wrench,
} from 'lucide-react';
import type { FaqItem } from '@/components/falcon-ui';
import type { DivisionOverviewData } from '@/data/homeRenovations';

import photoHeroLandscaping from '@assets/lo-01-hero.webp';
import photoDeck from '@assets/lo-02-deck-construction.webp';
import photoFence from '@assets/lo-03-fence-construction.webp';
import photoPatio from '@assets/lo-04-patios-paving-stones.webp';
import photoRetainingWall from '@assets/lo-05-retaining-walls.webp';
import photoCompleteLandscaping from '@assets/lo-06-complete-landscaping.webp';

export const landscapingFaqs: FaqItem[] = [
  {
    question: 'How much does landscaping cost in Calgary?',
    answer: 'Landscaping costs vary depending on the size of your property, existing site conditions, material selections, design complexity and scope of work. Falcon Contracting Inc. provides customized estimates based on your specific outdoor living requirements and project budget.',
  },
  {
    question: 'How long does a landscaping project take to complete?',
    answer: 'Project timelines depend on the scope of work, site preparation requirements, material availability, weather conditions and applicable permit approvals. We establish an anticipated project schedule during the planning stage and provide regular progress updates throughout construction.',
  },
  {
    question: 'What is the best time of year to start a landscaping project in Calgary?',
    answer: 'Spring, summer and early fall are generally suitable for outdoor construction and landscaping projects in Calgary. However, the ideal timing depends on the type of work, ground conditions and weather. We recommend beginning the planning and estimating process well in advance of your preferred construction date.',
  },
  {
    question: 'Do I need a permit for my deck, fence or retaining wall?',
    answer: 'Permit requirements depend on the type of structure, dimensions, location and applicable municipal regulations. Falcon Contracting Inc. assists with coordinating required permits and inspections as part of the agreed project scope.',
  },
  {
    question: 'What is the difference between pressure-treated and composite decking?',
    answer: 'Pressure-treated wood generally offers a lower initial material cost and a traditional natural wood appearance, while composite decking typically requires less routine maintenance and offers a wide range of colours and finishes. We help you evaluate material options based on your budget, design preferences and long-term maintenance expectations.',
  },
  {
    question: 'Can you replace my existing deck or fence?',
    answer: 'Yes. We provide deck and fence replacement services, including demolition, disposal and construction of new structures. Existing foundations and structural components are assessed to determine whether they can be safely reused or require replacement.',
  },
  {
    question: 'How do you ensure paving stone patios and retaining walls are durable?',
    answer: "Proper excavation, base preparation, compaction, drainage and material selection are essential to long-term performance. We consider site-specific conditions, including Calgary's seasonal freeze-thaw cycles, when planning and constructing patios and retaining walls.",
  },
  {
    question: 'Can you help with landscaping design and material selection?',
    answer: 'Yes. We assist with outdoor layout planning, material selection and construction design coordination to create a functional and visually appealing outdoor space that complements your home, lifestyle and budget. Where specialized design or engineering is required, we coordinate with appropriate professionals.',
  },
  {
    question: 'Can you complete my entire backyard transformation as one project?',
    answer: 'Yes. Our comprehensive landscaping and outdoor living services allow us to coordinate decks, fences, patios, retaining walls, sod, artificial grass and other landscaping features within a single project, providing one point of contact and coordinated project management.',
  },
  {
    question: 'Do you provide a warranty on landscaping and outdoor construction?',
    answer: 'Falcon Contracting Inc. stands behind its workmanship with a minimum 3-year workmanship warranty, subject to applicable warranty terms. Material warranties, maintenance requirements and any applicable exclusions are communicated as part of the project documentation.',
  },
];

export const landscapingOverview: DivisionOverviewData = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Landscaping & Outdoor Living' },
  ],
  hero: {
    kicker: 'Transform Your Outdoor Space',
    title: 'Professional Landscaping & Outdoor Living Services in Calgary',
    paragraphs: [
      'Create a beautiful, functional and inviting outdoor space that complements your home and lifestyle. From custom decks and fences to paving stone patios, retaining walls and complete landscape transformations, Falcon Contracting Inc. delivers customized outdoor living solutions tailored to your property, vision and budget.',
      "From initial planning to final completion, we combine quality craftsmanship, durable materials and professional project management to create outdoor spaces designed for Calgary's climate and your everyday enjoyment.",
    ],
    cta: 'Get a Free Estimate',
    navAriaLabel: 'Jump to a landscaping and outdoor living service',
    photo: {
      src: photoHeroLandscaping,
      alt: 'Expansive Calgary backyard paving stone patio built by Falcon Contracting with warm string-lit stained wood privacy fencing, black rock edging and corner planting bed.',
      width: 1600,
      height: 800,
      position: '50% 45%',
      frameClass: 'aspect-[16/9]',
    },
  },
  services: [
    {
      anchor: 'deck-construction',
      navLabel: 'Deck Construction',
      navIcon: Layers,
      kicker: 'Elevate Your Outdoor Living',
      title: 'Deck Construction',
      paragraphs: [
        'Create an inviting outdoor extension of your home with a custom deck designed around your lifestyle, property and budget. Whether you are building a new deck, replacing an aging structure or expanding your outdoor living area, Falcon Contracting Inc. provides tailored solutions using pressure-treated or composite decking.',
        'From foundations and framing to railings, stairs and custom features, we coordinate the construction process with attention to durability and functionality.',
      ],
      capabilities: [
        { label: 'Pressure-Treated Decks', icon: Layers },
        { label: 'Composite Decks', icon: SquareStack },
        { label: 'Deck Replacements', icon: Hammer },
        { label: 'Deck Extensions', icon: Ruler },
        { label: 'Railings & Stairs', icon: Columns3 },
        { label: 'Deck Foundations', icon: Frame },
        { label: 'Pergolas & Privacy Screens', icon: LayoutPanelLeft },
        { label: 'Custom Deck Features', icon: PencilRuler },
      ],
      cta: 'Explore Deck Construction',
      href: '/services/deck-building',
      tone: 'light',
      photo: {
        src: photoDeck,
        alt: 'Elevated dark composite deck and stairs with white aluminum railings and concrete pile footings built by Falcon Contracting in Calgary.',
        width: 1600,
        height: 900,
        position: '50% 50%',
      },
    },
    {
      anchor: 'fence-construction',
      navLabel: 'Fence Construction',
      navIcon: Fence,
      kicker: 'Privacy, Security & Style',
      title: 'Fence Construction',
      paragraphs: [
        'Enhance your property with a professionally constructed fence that balances privacy, security and curb appeal. Whether you need a new boundary fence, a replacement or custom gates, Falcon Contracting Inc. offers solutions tailored to your property and preferences.',
        'From post installation to finishing and removal of existing fencing, we coordinate the work to create a practical and attractive result.',
      ],
      capabilities: [
        { label: 'Pressure-Treated Fences', icon: Fence },
        { label: 'Cedar Fences', icon: Trees },
        { label: 'Privacy Fences', icon: ShieldCheck },
        { label: 'Decorative Fences', icon: LayoutGrid },
        { label: 'Custom Gates', icon: Frame },
        { label: 'Fence Replacements', icon: Hammer },
        { label: 'Post Installation', icon: Shovel },
        { label: 'Demolition & Disposal', icon: Wrench },
      ],
      cta: 'Explore Fence Construction',
      href: '/services/fence-installations',
      tone: 'dark',
      photo: {
        src: photoFence,
        alt: 'Completed warm wood privacy fence with post caps and crisp horizontal framing built by Falcon Contracting in a sunny Calgary backyard.',
        width: 1600,
        height: 800,
        position: '50% 50%',
      },
    },
    {
      anchor: 'patios-paving-stones',
      navLabel: 'Patios & Paving Stones',
      navIcon: Grid2x2,
      kicker: 'Beautiful Spaces Built to Last',
      title: 'Patios & Paving Stones',
      paragraphs: [
        'Transform your outdoor areas with paving stone patios, walkways and hardscaping designed to complement your home. Falcon Contracting Inc. helps you create functional outdoor spaces with material choices, patterns and layouts suited to your property.',
        'From excavation and base preparation to installation, borders and drainage, we focus on a durable and thoughtfully finished surface.',
      ],
      capabilities: [
        { label: 'Paving Stone Patios', icon: Grid2x2 },
        { label: 'Walkways & Pathways', icon: Compass },
        { label: 'Paving Stone Driveways', icon: LayoutGrid },
        { label: 'Base Preparation', icon: Shovel },
        { label: 'Decorative Borders', icon: SquareStack },
        { label: 'Custom Patterns', icon: PencilRuler },
        { label: 'Patio Extensions', icon: Ruler },
        { label: 'Drainage & Grading', icon: Droplets },
      ],
      cta: 'Explore Patios & Paving Stones',
      href: '/services/paving-stones',
      tone: 'light',
      photo: {
        src: photoPatio,
        alt: 'Curved flagstone-style patio with charcoal soldier-course paver border and built-in stone fire pit built by Falcon Contracting in Calgary.',
        width: 1600,
        height: 758,
        position: '50% 45%',
      },
    },
    {
      anchor: 'retaining-walls',
      navLabel: 'Retaining Walls',
      navIcon: BrickWall,
      kicker: 'Structure Meets Landscape Design',
      title: 'Retaining Walls',
      paragraphs: [
        'Make better use of sloped or uneven outdoor areas with retaining wall solutions that combine functionality and landscape design. Falcon Contracting Inc. coordinates wall construction and replacement tailored to your site conditions and intended use.',
        'From excavation and drainage to material selection and structural coordination where required, we plan each project around its specific requirements.',
      ],
      capabilities: [
        { label: 'Concrete Block Walls', icon: BrickWall },
        { label: 'Timber Retaining Walls', icon: Layers },
        { label: 'Garden Retaining Walls', icon: Sprout },
        { label: 'Terraced Landscaping', icon: LayoutPanelLeft },
        { label: 'Excavation & Preparation', icon: Shovel },
        { label: 'Drainage Systems', icon: Droplets },
        { label: 'Structural Coordination', icon: FileCheck2 },
        { label: 'Wall Replacements', icon: Hammer },
      ],
      cta: 'Explore Retaining Walls',
      href: '/services/retaining-walls',
      tone: 'dark',
      photo: {
        src: photoRetainingWall,
        alt: 'Curved natural grey segmental block retaining wall with smooth capstones, dark crushed rock bed and feature boulder built by Falcon Contracting in Calgary.',
        width: 1600,
        height: 758,
        position: '50% 55%',
      },
    },
    {
      anchor: 'complete-landscaping',
      navLabel: 'Complete Landscaping',
      navIcon: Trees,
      kicker: 'Bring Your Outdoor Vision to Life',
      title: 'Complete Landscaping',
      paragraphs: [
        'Bring your outdoor vision together with a coordinated landscape transformation designed around your home, lifestyle and budget. Falcon Contracting Inc. combines soft landscaping, hardscaping and outdoor construction to create a cohesive and functional yard.',
        'From layout planning and grading to sod, artificial grass, decorative materials and irrigation, we coordinate the agreed scope through final completion.',
      ],
      capabilities: [
        { label: 'Landscape Layout & Planning', icon: PencilRuler },
        { label: 'Sod Installation', icon: Sprout },
        { label: 'Artificial Grass', icon: Layers },
        { label: 'Decorative Rock & Mulch', icon: LayoutGrid },
        { label: 'Garden Beds & Planting', icon: Trees },
        { label: 'Irrigation Systems', icon: Droplets },
        { label: 'Grading & Site Preparation', icon: Shovel },
        { label: 'Complete Yard Transformations', icon: PaintRoller },
      ],
      cta: 'Explore Complete Landscaping',
      href: '/services/complete-landscaping',
      tone: 'light',
      photo: {
        src: photoCompleteLandscaping,
        alt: 'Complete Calgary backyard landscaping transformation by Falcon Contracting featuring a paving stone patio, stepping-stone rock walkway, artificial turf, timber-framed planting beds with evergreens and dark privacy fencing.',
        width: 1600,
        height: 900,
        position: '50% 50%',
      },
    },
  ],
  process: {
    anchor: 'landscaping-process',
    kicker: 'Our Landscaping & Outdoor Living Process',
    title: 'From Outdoor Vision to Reality',
    intro: 'A successful outdoor transformation begins with thoughtful planning, a clear understanding of your property and professional execution. At Falcon Contracting Inc., our organized landscaping and construction process ensures clear communication, quality workmanship and coordinated project management throughout every stage of your project.',
    steps: [
      {
        title: 'Initial Consultation',
        body: 'Understanding your outdoor living goals, design preferences, functional requirements and estimated project budget.',
        icon: MessageSquare,
      },
      {
        title: 'Site Assessment & Estimate',
        body: 'Evaluating property conditions, measurements, grading, drainage, site access and construction requirements to prepare a detailed estimate.',
        icon: Search,
      },
      {
        title: 'Design & Planning',
        body: 'Coordinating layouts, material selections, applicable permits, technical requirements and construction scheduling.',
        icon: PencilRuler,
      },
      {
        title: 'Construction & Project Management',
        body: 'Managing site preparation, construction activities, trade coordination, applicable inspections, workmanship and regular progress updates.',
        icon: HardHat,
      },
      {
        title: 'Final Walkthrough & Handover',
        body: 'Reviewing your completed outdoor space, addressing outstanding items and providing applicable warranty and maintenance information.',
        icon: ClipboardCheck,
      },
    ],
    closingLine: 'Ready to Transform Your Outdoor Space?',
    cta: 'Start Your Outdoor Project',
  },
  faq: {
    anchor: 'landscaping-faqs',
    kicker: 'Helpful Information',
    title: 'Frequently Asked Questions About Landscaping & Outdoor Living',
    intro: 'Planning to transform your outdoor space? Explore answers to common questions about landscaping costs, construction timelines, material options, permits and outdoor project planning to help you make informed decisions about your next project.',
    items: landscapingFaqs,
    closingTitle: 'Have a Question About Your Outdoor Project?',
    closingBody: 'Our team is here to help you explore your landscaping and outdoor living options and plan your next project.',
    cta: 'Contact Our Team',
  },
  closing: {
    anchor: 'get-started',
    kicker: "Let's Transform Your Outdoor Space",
    title: "Your Vision. Our Expertise. Let's Build.",
    paragraphs: [
      "Whether you're planning a custom deck, replacing your fence, creating a beautiful patio, building a retaining wall or completely transforming your landscape, Falcon Contracting Inc. is ready to bring your outdoor vision to life.",
      'Tell us about your outdoor living plans and discover how our expertise, quality craftsmanship and professional project management can help create a beautiful, functional and lasting extension of your home.',
    ],
    primary: 'Get a Free Estimate',
    secondary: 'View Our Projects',
  },
  estimatePreselect: { category: 'Landscaping & Outdoor Living' },
  trackPrefix: 'landscaping_outdoor_living',
};
