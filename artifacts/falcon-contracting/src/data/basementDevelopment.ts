import {
  Archive, Bath, ChefHat, ClipboardCheck, DoorOpen, Droplets, Fan, FileCheck2, Frame,
  Hammer, HardHat, Home, Lamp, LayoutGrid, LayoutPanelLeft, Layers, Lightbulb,
  MessageSquare, PaintRoller, PencilRuler, Plug, Ruler, Search, ShieldCheck, Square, Wrench,
} from 'lucide-react';
import type { FaqItem } from '@/components/falcon-ui';
import type { DivisionOverviewData } from '@/data/homeRenovations';

import photoHeroBasement from '@assets/falcon-peyman-basement-living-area.webp';
import photoBasementFinishing from '@assets/bd-02-basement-finishing.webp';
import photoBasementRenovations from '@assets/bd-03-basement-renovations.webp';
import photoSecondarySuites from '@assets/bd-04-secondary-suites.webp';

export const basementDevelopmentFaqs: FaqItem[] = [
  {
    question: 'How much does basement development cost in Calgary?',
    answer: 'Basement development costs vary depending on the size of the basement, existing conditions, intended use, layout, material selections and construction requirements. Falcon Contracting Inc. provides customized estimates based on your specific project requirements following an initial consultation and site assessment.',
  },
  {
    question: 'How long does basement development take?',
    answer: 'Construction timelines depend on the size and complexity of the project, existing basement conditions, material availability, applicable permits and inspection requirements. We establish an anticipated construction schedule during the planning stage and provide regular progress updates throughout the project.',
  },
  {
    question: 'What is the difference between basement finishing and basement renovation?',
    answer: "Basement finishing involves transforming an unfinished basement into a functional living space. Basement renovation focuses on upgrading, modernizing or reconfiguring an existing finished basement. Falcon Contracting Inc. provides both services, tailored to your property's existing conditions and your desired outcome.",
  },
  {
    question: 'Do I need a building permit to develop my basement in Calgary?',
    answer: 'Permit requirements depend on the scope and intended use of the basement. Basement development, structural modifications, secondary suites and certain electrical, plumbing and mechanical work may require applicable permits and inspections. We assist with coordinating these requirements as part of the agreed project scope.',
  },
  {
    question: 'Can you help design my basement layout?',
    answer: 'Yes. We assist with floor plan development, space planning, functional layouts and material selections while considering existing structural elements, mechanical systems and applicable construction requirements. Where specialized design or engineering services are required, we can assist with coordinating the appropriate professionals.',
  },
  {
    question: 'Can I add a bathroom or additional bedrooms to my basement?',
    answer: 'Yes. We can incorporate bathrooms, bedrooms, recreation areas, home offices, storage spaces and other functional features into your basement development. Feasibility depends on available space, existing plumbing and mechanical systems, ceiling heights and applicable building requirements.',
  },
  {
    question: 'Can my basement be converted into a legal secondary suite?',
    answer: "Many properties may be suitable for secondary suite development, subject to applicable municipal regulations, building requirements and existing property conditions. We assess your basement's suitability and assist with planning, permit coordination and construction. More detailed information is available on our Legal Secondary Suites service page.",
  },
  {
    question: 'Can I remain in my home during basement construction?',
    answer: 'In many cases, homeowners can remain in their homes during basement development. We discuss construction access, dust management, noise, safety considerations and potential utility interruptions before work begins to help minimize disruption to your household.',
  },
  {
    question: 'How do you address moisture and insulation during basement development?',
    answer: 'We assess visible existing basement conditions and consider appropriate insulation, ventilation and moisture management requirements during project planning. Any identified water infiltration or moisture-related concerns should be addressed before affected areas are enclosed or finished.',
  },
  {
    question: 'Do you provide a warranty on basement development?',
    answer: 'Falcon Contracting Inc. stands behind its workmanship with a minimum 3-year workmanship warranty, subject to the applicable warranty terms. Relevant warranty information is provided as part of the project handover process.',
  },
];

export const basementDevelopmentOverview: DivisionOverviewData = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Basement Development' },
  ],
  hero: {
    kicker: "Unlock Your Basement's Full Potential",
    title: 'Professional Basement Development in Calgary',
    paragraphs: [
      "Transform your basement into a functional, comfortable and beautifully designed living space that complements your home and lifestyle. Whether you're finishing an undeveloped basement, renovating an existing space or creating a legal secondary suite, Falcon Contracting Inc. delivers customized basement development solutions tailored to your needs, vision and budget.",
      'From initial planning to final completion, we combine quality craftsmanship with professional project management to maximize the potential of your lower level.',
    ],
    cta: 'Get a Free Estimate',
    navAriaLabel: 'Jump to a basement development service',
    photo: {
      src: photoHeroBasement,
      alt: 'Finished Calgary basement living area developed by Falcon Contracting with custom dark built-in cabinets, recessed lighting, a wet bar and a linear fireplace.',
      width: 1600,
      height: 1600,
      position: '50% 52%',
    },
  },
  services: [
    {
      anchor: 'basement-finishing',
      navLabel: 'Basement Finishing',
      navIcon: Layers,
      kicker: 'From Unfinished to Exceptional',
      title: 'Basement Finishing',
      paragraphs: [
        "Transform your unfinished basement into a comfortable, functional and beautifully designed extension of your home. Whether you're creating additional bedrooms, a family recreation area, a home office or an entertainment space, Falcon Contracting Inc. delivers customized basement finishing solutions tailored to your lifestyle, needs and budget.",
        'From initial layout planning and framing to mechanical systems and interior finishes, we coordinate every aspect of your basement finishing project.',
      ],
      capabilities: [
        { label: 'Layout & Space Planning', icon: PencilRuler },
        { label: 'Framing & Insulation', icon: Frame },
        { label: 'Electrical & Lighting', icon: Lightbulb },
        { label: 'Plumbing & HVAC', icon: Droplets },
        { label: 'Drywall & Painting', icon: PaintRoller },
        { label: 'Flooring & Interior Finishes', icon: Layers },
        { label: 'Bathroom Development', icon: Bath },
        { label: 'Doors & Finish Carpentry', icon: DoorOpen },
      ],
      cta: 'Explore Basement Finishing',
      href: '/services/basement-finishing',
      tone: 'light',
      photo: {
        src: photoBasementFinishing,
        alt: 'Bright finished Calgary basement living space by Falcon Contracting with warm wood-look plank flooring, crisp white trim, panelled interior doors and recessed pot lights.',
        width: 1600,
        height: 900,
        position: '50% 50%',
      },
    },
    {
      anchor: 'basement-renovations',
      navLabel: 'Basement Renovations',
      navIcon: Hammer,
      kicker: 'Reimagine Your Existing Space',
      title: 'Basement Renovations',
      paragraphs: [
        "Breathe new life into your existing basement with professional renovation solutions that enhance comfort, functionality and visual appeal. Whether you're modernizing outdated finishes, reconfiguring your layout or completely transforming your lower level, Falcon Contracting Inc. delivers customized solutions designed around your evolving needs.",
        'From selective upgrades to comprehensive basement transformations, we combine quality craftsmanship with professional project management to create a space that complements your home and lifestyle.',
      ],
      capabilities: [
        { label: 'Layout Modifications', icon: Ruler },
        { label: 'Demolition & Reconstruction', icon: Hammer },
        { label: 'Bathroom Renovations', icon: Bath },
        { label: 'Flooring & Finish Upgrades', icon: LayoutGrid },
        { label: 'Electrical & Lighting Upgrades', icon: Lamp },
        { label: 'Plumbing & HVAC Upgrades', icon: Wrench },
        { label: 'Drywall & Painting', icon: PaintRoller },
        { label: 'Custom Storage Solutions', icon: Archive },
      ],
      cta: 'Explore Basement Renovations',
      href: '/services/basement-renovations',
      tone: 'dark',
      photo: {
        src: photoBasementRenovations,
        alt: 'Modern renovated Calgary basement by Falcon Contracting featuring double sliding wood barn doors, a vertical wood slat accent wall, built-in wet bar and plank flooring.',
        width: 1254,
        height: 1254,
        position: '50% 55%',
      },
    },
    {
      anchor: 'legal-secondary-suites',
      navLabel: 'Legal Secondary Suites',
      navIcon: Home,
      kicker: 'Create Space. Unlock Value.',
      title: 'Legal Secondary Suites',
      paragraphs: [
        "Unlock your property's potential with a professionally developed legal secondary suite that provides comfortable, functional and independent living space. Whether you're creating a rental unit, accommodating extended family or converting an existing basement into a legal suite, Falcon Contracting Inc. delivers comprehensive construction solutions tailored to your property and investment goals.",
        'From suite layout planning and permit coordination to construction and required inspections, we manage the development process with careful attention to applicable municipal and building code requirements.',
      ],
      capabilities: [
        { label: 'Suite Layout & Design', icon: LayoutPanelLeft },
        { label: 'Permits & Inspections', icon: FileCheck2 },
        { label: 'Separate Entrance Solutions', icon: DoorOpen },
        { label: 'Kitchen & Bathroom Development', icon: ChefHat },
        { label: 'Fire & Sound Separation', icon: ShieldCheck },
        { label: 'Electrical & Plumbing Systems', icon: Plug },
        { label: 'Heating & Ventilation', icon: Fan },
        { label: 'Egress & Safety Requirements', icon: Square },
      ],
      cta: 'Explore Legal Secondary Suites',
      href: '/services/secondary-suites',
      tone: 'light',
      photo: {
        src: photoSecondarySuites,
        alt: 'Completed Calgary legal secondary suite by Falcon Contracting featuring a bright living area, egress window, floating wood media cabinet, plank flooring and full suite kitchen.',
        width: 1600,
        height: 900,
        position: '50% 50%',
      },
    },
  ],
  process: {
    anchor: 'basement-development-process',
    kicker: 'Our Basement Development Process',
    title: 'From Vision to Completion',
    intro: "A successful basement development begins with thoughtful planning, a clear understanding of your property's existing conditions and professional project management. At Falcon Contracting Inc., our organized development process ensures clear communication and coordination throughout every stage of your project, from initial consultation to final handover.",
    steps: [
      {
        title: 'Initial Consultation',
        body: 'Understanding your basement development goals, intended use, design preferences, functional requirements and estimated budget.',
        icon: MessageSquare,
      },
      {
        title: 'Site Assessment & Estimate',
        body: 'Evaluating existing basement conditions, ceiling heights, mechanical systems, access requirements and construction feasibility to prepare a detailed estimate.',
        icon: Search,
      },
      {
        title: 'Design & Planning',
        body: 'Coordinating floor plans, material selections, applicable permits, technical requirements and construction scheduling.',
        icon: PencilRuler,
      },
      {
        title: 'Construction & Project Management',
        body: 'Coordinating trades, managing construction activities, arranging required inspections, monitoring workmanship and providing regular progress updates.',
        icon: HardHat,
      },
      {
        title: 'Final Walkthrough & Handover',
        body: 'Reviewing the completed basement, addressing outstanding items, confirming applicable inspection requirements and providing relevant warranty information.',
        icon: ClipboardCheck,
      },
    ],
    cta: 'Start Your Basement Project',
  },
  faq: {
    anchor: 'basement-development-faqs',
    kicker: 'Helpful Information',
    title: 'Frequently Asked Questions About Basement Development',
    intro: 'Planning to transform your basement? Explore answers to common questions about basement development costs, construction timelines, permits, design options and our project management approach to help you make informed decisions about your next project.',
    items: basementDevelopmentFaqs,
    closingTitle: 'Have a Question About Your Basement Project?',
    closingBody: 'Our team is here to help you explore your basement development options and plan your next project.',
    cta: 'Contact Our Team',
  },
  closing: {
    anchor: 'get-started',
    kicker: "Let's Transform Your Basement",
    title: "Your Vision. Our Expertise. Let's Build.",
    paragraphs: [
      "Whether you're finishing an undeveloped basement, transforming an existing living space or creating a legal secondary suite, Falcon Contracting Inc. is ready to bring your vision to life.",
      'Tell us about your basement development plans and discover how our expertise, quality craftsmanship and professional project management can help unlock the full potential of your home.',
    ],
    primary: 'Get a Free Estimate',
    secondary: 'View Our Projects',
  },
  estimatePreselect: { category: 'Basement Development' },
  trackPrefix: 'basement_development',
};
