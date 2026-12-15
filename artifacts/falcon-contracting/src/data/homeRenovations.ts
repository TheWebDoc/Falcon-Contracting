import type { LucideIcon } from 'lucide-react';
import {
  Bath, BrickWall, Building, Cable, ChefHat, ClipboardCheck, ClipboardList, Columns3, DoorOpen, Droplets, FileCheck2, Fan, Frame,
  Hammer, HardHat, Home, Lamp, LayoutGrid, LayoutPanelLeft, Layers, Lightbulb, MessageSquare, PaintRoller, Plug, Ruler, Search,
  ShowerHead, Archive, Square, SquareStack, Users, Warehouse, Wrench, Construction, PencilRuler, Waypoints, Grid2x2, Refrigerator,
} from 'lucide-react';
import type { FaqItem } from '@/components/falcon-ui';

import photoHeroKitchen from '@assets/hr-01-hero-before-after.webp';
import photoKitchen from '@assets/HR-02-_kitchen_1797370104454.webp';
import photoBathroom from '@assets/hr-03-bathroom-before-after.webp';
import photoFullHome from '@assets/hr-04-full-home-renovations.webp';
import photoWallRemoval from '@assets/HR-05_—_Load-Bearing_Wall_Removal_1797370209031.webp';
import photoAddition from '@assets/hr-06-home-additions.webp';

export type DivisionPhoto = { src: string; alt: string; width: number; height: number; position?: string; frameClass?: string };
export type Capability = { label: string; icon: LucideIcon };
export type DivisionService = {
  anchor: string; navLabel: string; navIcon: LucideIcon; kicker: string; title: string; paragraphs: string[];
  capabilities: Capability[]; cta: string; href: string; photo: DivisionPhoto; tone: 'light' | 'dark';
};
export type ProcessStep = { title: string; body: string; icon: LucideIcon };

export type DivisionOverviewData = {
  breadcrumb: { label: string; href?: string }[];
  hero: { kicker: string; title: string; paragraphs: string[]; cta: string; navAriaLabel?: string; photo: DivisionPhoto };
  services: DivisionService[];
  process: { anchor: string; kicker: string; title: string; intro: string; steps: ProcessStep[]; closingLine?: string; cta: string };
  faq: { anchor: string; kicker: string; title: string; intro: string; items: FaqItem[]; closingTitle: string; closingBody: string; cta: string };
  closing: { anchor: string; kicker: string; title: string; paragraphs: string[]; primary: string; secondary: string };
  estimatePreselect: { category: string };
  trackPrefix: string;
};

export const homeRenovationFaqs: FaqItem[] = [
  { question: 'How much does a home renovation cost in Calgary?', answer: 'Home renovation costs vary depending on the scope of work, existing property conditions, material selections, structural requirements and design complexity. Falcon Contracting Inc. provides customized estimates based on your specific project requirements following an initial consultation and site assessment.' },
  { question: 'How long does a home renovation take?', answer: 'Renovation timelines depend on the size and complexity of the project, material availability, applicable permits and existing property conditions. We discuss anticipated construction timelines during the planning stage and communicate scheduling updates throughout the project.' },
  { question: 'Do I need a building permit for my home renovation?', answer: 'Permit requirements depend on the nature and scope of the renovation. Structural modifications, additions and certain electrical, plumbing and mechanical work may require permits. Falcon Contracting Inc. assists with coordinating applicable permit applications, professional documentation and required inspections.' },
  { question: 'Can I live in my home during renovations?', answer: 'Depending on the scope of work, homeowners may be able to remain in their homes during construction. We assess safety considerations, access to essential facilities, utility interruptions and construction activities to help determine suitable arrangements before work begins.' },
  { question: 'Can you help with renovation design and material selections?', answer: 'Yes. We assist with layout considerations, material selections, functional improvements and construction planning. Where specialized architectural, interior design or engineering services are required, we can assist with coordinating the appropriate professionals.' },
  { question: 'Can you renovate multiple rooms at the same time?', answer: 'Yes. Our comprehensive renovation capabilities allow us to coordinate multiple rooms and construction activities within a single project. This approach can help improve scheduling efficiency, maintain consistent finishes and simplify overall project management.' },
  { question: 'Can you change the layout of my home or remove interior walls?', answer: 'Yes. We provide layout modifications and load-bearing wall removal services, subject to structural assessments and applicable requirements. Where necessary, we coordinate qualified engineering professionals, structural designs, permits and inspections.' },
  { question: 'Can I supply my own renovation materials and fixtures?', answer: 'Yes. Depending on the project, we can accommodate client-supplied materials, appliances and fixtures, subject to suitability, compatibility and the agreed scope of work. Material supply responsibilities are established before construction begins.' },
  { question: 'How do you handle unexpected issues during a renovation?', answer: 'Existing homes may contain concealed conditions that cannot be identified before construction begins. If unexpected issues arise, we communicate our findings, discuss available solutions and review any associated changes to the project cost or schedule before proceeding with additional work.' },
  { question: 'Do you provide a warranty on home renovations?', answer: 'Falcon Contracting Inc. stands behind its workmanship with a minimum 3-year workmanship warranty, subject to the applicable warranty terms. We review relevant warranty information with our clients as part of the project handover process.' },
];

export const homeRenovationsOverview: DivisionOverviewData = {
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Home Renovations' }],
  hero: {
    kicker: 'Reimagine Your Living Space',
    title: 'Professional Home Renovations in Calgary',
    paragraphs: [
      'Transform your home into a space that reflects your lifestyle, enhances everyday functionality and delivers lasting value. From kitchen and bathroom renovations to complete home transformations, structural modifications and home additions, Falcon Contracting Inc. provides comprehensive renovation solutions tailored to your vision, needs and budget.',
      'With quality craftsmanship and professional project management, we bring your renovation plans to life from initial consultation to final completion.',
    ],
    cta: 'Get a Free Estimate',
    navAriaLabel: 'Jump to a renovation service',
    photo: { src: photoHeroKitchen, alt: 'Before and after Calgary home renovation by Falcon Contracting showing a traditional living room transformed into an open-concept living and dining area with a modern fireplace accent wall.', width: 1600, height: 901, position: 'center top', frameClass: 'aspect-video' },
  },
  services: [
    {
      anchor: 'kitchen-renovations', navLabel: 'Kitchen Renovations', navIcon: ChefHat, kicker: 'The Heart of Your Home', title: 'Kitchen Renovations',
      paragraphs: [
        "Transform your kitchen into a beautiful, functional space designed around your everyday lifestyle. Whether you're modernizing an outdated kitchen, improving its layout or planning a complete transformation, Falcon Contracting Inc. delivers customized renovation solutions that combine thoughtful design, quality materials and skilled craftsmanship.",
        'From cabinetry and countertops to lighting, flooring and structural modifications, we coordinate every aspect of your kitchen renovation.',
      ],
      capabilities: [
        { label: 'Kitchen Layout & Design', icon: PencilRuler }, { label: 'Cabinetry & Storage', icon: Archive },
        { label: 'Countertops & Backsplashes', icon: Grid2x2 }, { label: 'Flooring & Finishes', icon: Layers },
        { label: 'Lighting & Electrical', icon: Lightbulb }, { label: 'Plumbing & Fixtures', icon: Droplets },
        { label: 'Structural Modifications', icon: Columns3 }, { label: 'Appliance Installation', icon: Refrigerator },
      ],
      cta: 'Explore Kitchen Renovations', href: '/services/kitchen-renovations', tone: 'light',
      photo: { src: photoKitchen, alt: 'Renovated Calgary kitchen by Falcon Contracting with warm grey shaker cabinetry, white subway tile backsplash, chimney range hood, quartz island and black undermount sink.', width: 1024, height: 682 },
    },
    {
      anchor: 'bathroom-renovations', navLabel: 'Bathroom Renovations', navIcon: Bath, kicker: 'Comfort, Style & Functionality', title: 'Bathroom Renovations',
      paragraphs: [
        "Transform your bathroom into a comfortable, functional and beautifully designed space that complements your lifestyle. Whether you're updating an outdated bathroom, renovating your ensuite or planning a complete transformation, Falcon Contracting Inc. delivers customized solutions that combine modern design, practical functionality and quality craftsmanship.",
        'From custom showers and bathtubs to vanities, tilework, lighting and plumbing, we coordinate every aspect of your bathroom renovation.',
      ],
      capabilities: [
        { label: 'Bathroom Layout & Design', icon: LayoutPanelLeft }, { label: 'Custom Showers & Bathtubs', icon: ShowerHead },
        { label: 'Vanities & Storage', icon: SquareStack }, { label: 'Tilework & Flooring', icon: LayoutGrid },
        { label: 'Plumbing & Fixtures', icon: Wrench }, { label: 'Lighting & Electrical', icon: Lamp },
        { label: 'Waterproofing & Moisture Protection', icon: Droplets }, { label: 'Ventilation & Heating', icon: Fan },
      ],
      cta: 'Explore Bathroom Renovations', href: '/services/bathroom-renovations', tone: 'dark',
      photo: { src: photoBathroom, alt: 'Before and after Calgary bathroom renovation by Falcon Contracting transforming a dated beige tub bathroom into a modern dark-tile walk-in glass shower, vanity and backlit round mirror.', width: 1600, height: 901, position: 'center top', frameClass: 'aspect-video' },
    },
    {
      anchor: 'full-home-renovations', navLabel: 'Full Home Renovations', navIcon: Home, kicker: 'Reimagine Your Entire Home', title: 'Full Home Renovations',
      paragraphs: [
        'Bring new life to your home with a coordinated renovation that improves functionality, comfort and appearance. Falcon Contracting Inc. helps homeowners transform multiple rooms or entire living spaces through thoughtful planning, quality craftsmanship and professional project management.',
        'We coordinate interior finishes, layout changes and required trade work within a unified renovation plan tailored to your home and budget.',
      ],
      capabilities: [
        { label: 'Multi-Room Renovations', icon: Building }, { label: 'Interior Layout Improvements', icon: Ruler },
        { label: 'Flooring & Finishes', icon: Layers }, { label: 'Drywall & Painting', icon: PaintRoller },
        { label: 'Kitchen & Bathroom Upgrades', icon: Square }, { label: 'Electrical & Plumbing Coordination', icon: Plug },
        { label: 'Structural Modifications', icon: Columns3 }, { label: 'Project Coordination', icon: ClipboardList },
      ],
      cta: 'Explore Full Home Renovations', href: '/services/full-home-renovations', tone: 'light',
      photo: { src: photoFullHome, alt: 'Completed open-concept main-floor renovation in Calgary by Falcon Contracting featuring a dining area, glass pendant lighting, structural beam, hardwood flooring and fireplace feature wall.', width: 1600, height: 900, position: '50% 50%' },
    },
    {
      anchor: 'load-bearing-wall-removal', navLabel: 'Load-Bearing Wall Removal', navIcon: Construction, kicker: 'Open Up Your Living Space', title: 'Load-Bearing Wall Removal',
      paragraphs: [
        'Create a more open and functional living environment with professionally coordinated structural modifications. Falcon Contracting Inc. assists with assessing existing layouts and coordinating qualified engineering professionals to develop suitable structural solutions.',
        'From temporary support and beam installation to finishing affected areas, we coordinate the work in accordance with applicable engineered designs, permits and inspection requirements.',
      ],
      capabilities: [
        { label: 'Structural Assessment Coordination', icon: Search }, { label: 'Engineering & Permit Coordination', icon: FileCheck2 },
        { label: 'Temporary Support', icon: HardHat }, { label: 'Beam & Post Installation', icon: Columns3 },
        { label: 'Load Path & Support Coordination', icon: Waypoints }, { label: 'Trade Coordination', icon: Users },
        { label: 'Drywall & Finish Restoration', icon: PaintRoller }, { label: 'Inspection Coordination', icon: ClipboardCheck },
      ],
      cta: 'Explore Load-Bearing Wall Removal', href: '/services/load-bearing-wall-removal', tone: 'dark',
      photo: { src: photoWallRemoval, alt: 'Installed structural LVL support beam during a Calgary load-bearing wall removal by Falcon Contracting opening the kitchen and living room.', width: 1024, height: 576 },
    },
    {
      anchor: 'home-additions', navLabel: 'Home Additions', navIcon: Warehouse, kicker: 'Make Room for What Matters', title: 'Home Additions',
      paragraphs: [
        'Expand your living space with a thoughtfully planned addition that complements your existing home. Falcon Contracting Inc. coordinates residential addition projects around your space requirements, property conditions and design preferences.',
        'From planning and structural construction to exterior integration and interior finishes, we manage the construction activities required to bring your new space to life, subject to applicable approvals.',
      ],
      capabilities: [
        { label: 'Addition Planning & Design Coordination', icon: PencilRuler }, { label: 'Permit & Engineering Coordination', icon: FileCheck2 },
        { label: 'Foundation & Framing', icon: Frame }, { label: 'Roofing & Exterior Integration', icon: BrickWall },
        { label: 'Windows & Doors', icon: DoorOpen }, { label: 'Electrical, Plumbing & HVAC Coordination', icon: Cable },
        { label: 'Insulation & Drywall', icon: Layers }, { label: 'Interior Finishes', icon: Hammer },
      ],
      cta: 'Explore Home Additions', href: '/services/home-additions', tone: 'light',
      photo: { src: photoAddition, alt: 'Framed and sheathed residential home addition on screw piles in Calgary by Falcon Contracting tied into the existing stucco home and roofline.', width: 1600, height: 900, position: '50% 45%' },
    },
  ],
  process: {
    anchor: 'renovation-process', kicker: 'Our Renovation Process', title: 'From Vision to Transformation',
    intro: 'A successful home renovation begins with careful planning, clear communication and professional execution. At Falcon Contracting Inc., our organized renovation process keeps you informed and involved throughout every stage, from the initial consultation to the final walkthrough.',
    steps: [
      { title: 'Initial Consultation', body: 'Understanding your renovation goals, design preferences, functional requirements and estimated budget.', icon: MessageSquare },
      { title: 'Site Assessment & Estimate', body: 'Evaluating existing conditions, identifying construction requirements and preparing a detailed project estimate.', icon: Search },
      { title: 'Design & Planning', body: 'Coordinating layouts, material selections, engineering requirements, applicable permits and construction scheduling.', icon: PencilRuler },
      { title: 'Construction & Project Management', body: 'Coordinating trades, managing construction activities, monitoring workmanship and providing regular progress updates.', icon: HardHat },
      { title: 'Final Walkthrough & Handover', body: 'Reviewing the completed renovation with you, addressing outstanding items and providing applicable warranty information.', icon: ClipboardCheck },
    ],
    cta: 'Start Your Renovation',
  },
  faq: {
    anchor: 'renovation-faqs', kicker: 'Helpful Information', title: 'Frequently Asked Questions About Home Renovations',
    intro: 'Planning a home renovation? Explore answers to common questions about renovation costs, timelines, planning, construction requirements and our project management approach to help you make informed decisions about transforming your home.',
    items: homeRenovationFaqs,
    closingTitle: 'Have a Question About Your Renovation?',
    closingBody: 'Our team is here to help you explore your renovation options and plan your next project.',
    cta: 'Contact Our Team',
  },
  closing: {
    anchor: 'get-started', kicker: "Let's Transform Your Home", title: "Your Vision. Our Expertise. Let's Build.",
    paragraphs: [
      "Whether you're planning a kitchen or bathroom renovation, transforming your entire home, improving its layout or expanding your living space, Falcon Contracting Inc. is ready to bring your vision to life.",
      'Tell us about your renovation plans and discover how our expertise, quality craftsmanship and professional project management can help turn your ideas into reality.',
    ],
    primary: 'Get a Free Estimate', secondary: 'View Our Projects',
  },
  estimatePreselect: { category: 'Home Renovations' },
  trackPrefix: 'home_renovations',
};
