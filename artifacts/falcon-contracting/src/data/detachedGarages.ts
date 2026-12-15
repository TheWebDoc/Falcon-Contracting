import {
  ClipboardCheck, DoorOpen, FileCheck2, Flame, Frame, Hammer, HardHat, Home,
  Lamp, Layers, LayoutGrid, Lightbulb, MessageSquare, PaintRoller, PencilRuler,
  Search, ShieldCheck, Square, Warehouse,
} from 'lucide-react';
import type { FaqItem } from '@/components/falcon-ui';
import type { DivisionOverviewData } from '@/data/homeRenovations';

import photoHeroGarage from '@assets/dg-01-hero.webp';
import photoGarageConstruction from '@assets/dg-02-garage-construction.webp';
import photoGarageFinishing from '@assets/dg-03-garage-finishing-before-after.webp';

export const detachedGarageFaqs: FaqItem[] = [
  {
    question: 'How much does it cost to build a detached garage in Calgary?',
    answer: "Detached garage construction costs vary depending on the garage size, foundation requirements, site conditions, material selections, design complexity and additional features. Falcon Contracting Inc. provides customized estimates based on your property's conditions and specific project requirements.",
  },
  {
    question: 'How long does it take to build a detached garage?',
    answer: 'Construction timelines depend on the size and complexity of the garage, permit approvals, weather conditions, material availability and site preparation requirements. We establish an anticipated construction schedule during the planning stage and provide regular progress updates throughout the project.',
  },
  {
    question: 'Do I need a permit to build a detached garage in Calgary?',
    answer: 'New detached garage construction generally requires a building permit. Depending on the proposed design, location and property conditions, additional approvals or trade permits may also be required. Falcon Contracting Inc. assists with coordinating applicable permits and inspections as part of the agreed project scope.',
  },
  {
    question: 'Can you build custom-sized detached garages?',
    answer: "Yes. We provide single-car, double-car and customized detached garage construction solutions tailored to your property's available space, vehicle requirements, storage needs and intended use, subject to applicable municipal and building requirements.",
  },
  {
    question: 'Can you build a garage on an existing concrete slab?',
    answer: 'An existing concrete slab may be suitable for garage construction depending on its dimensions, condition, structural capacity and foundation design. We assess existing conditions and coordinate professional structural evaluations where necessary before determining whether the slab can be reused.',
  },
  {
    question: 'Can you match my new garage to the exterior of my home?',
    answer: 'Yes. We can coordinate siding, roofing, exterior colours and other architectural finishes to complement your existing home, subject to material availability and applicable design requirements.',
  },
  {
    question: 'Can you insulate and finish my existing garage?',
    answer: "Yes. Our garage finishing services include wall and ceiling insulation, vapour barrier installation where appropriate, drywall installation, taping, painting and other interior improvements tailored to your garage's existing conditions and intended use.",
  },
  {
    question: 'Can you install heating and electrical systems in my garage?',
    answer: 'Yes. We coordinate garage heating, electrical installations and lighting upgrades according to your intended use, available utility capacity and applicable safety requirements. Where required, work is performed by qualified trades with the appropriate permits and inspections.',
  },
  {
    question: 'Do you offer epoxy garage floor coatings?',
    answer: 'Yes. We provide epoxy garage floor coating solutions designed to enhance the appearance, durability and ease of maintenance of concrete garage floors. Existing concrete conditions, moisture levels and surface preparation requirements are assessed before installation.',
  },
  {
    question: 'Do you provide a warranty on garage construction and finishing?',
    answer: 'Falcon Contracting Inc. stands behind its workmanship with a minimum 3-year workmanship warranty, subject to the applicable warranty terms. Relevant warranty and maintenance information is provided as part of the project handover process.',
  },
];

export const detachedGaragesOverview: DivisionOverviewData = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Detached Garages' },
  ],
  hero: {
    kicker: 'Built for Your Property & Lifestyle',
    title: 'Professional Detached Garage Construction & Finishing in Calgary',
    paragraphs: [
      "Enhance your property's functionality, convenience and long-term value with professional detached garage construction and finishing services. Whether you're building a new garage for your vehicles, creating additional storage or upgrading an existing garage, Falcon Contracting Inc. delivers customized solutions tailored to your property, lifestyle and budget.",
      'From initial planning and construction to interior finishing, we combine quality craftsmanship with professional project management to deliver durable, practical and thoughtfully constructed garage spaces.',
    ],
    cta: 'Get a Free Estimate',
    navAriaLabel: 'Jump to a detached garage service',
    photo: {
      src: photoHeroGarage,
      alt: 'Completed dark-siding multi-bay detached garage in Calgary built by Falcon Contracting with white overhead garage doors, side entry doors, soffit pot lights and concrete apron.',
      width: 1600,
      height: 738,
      position: '50% 50%',
      frameClass: 'aspect-[16/9]',
    },
  },
  services: [
    {
      anchor: 'detached-garage-construction',
      navLabel: 'Detached Garage Construction',
      navIcon: Warehouse,
      kicker: 'Built from the Ground Up',
      title: 'Detached Garage Construction',
      paragraphs: [
        "Enhance your property with a custom-built detached garage designed around your vehicles, storage requirements and lifestyle. Whether you're planning a single-car garage, a double-car garage or a customized garage space, Falcon Contracting Inc. delivers durable, functional and thoughtfully constructed solutions tailored to your property and budget.",
        'From initial planning and permit coordination to concrete foundations, structural framing and exterior finishes, we manage every stage of your garage construction project.',
      ],
      capabilities: [
        { label: 'Garage Layout & Design', icon: PencilRuler },
        { label: 'Permits & Inspections', icon: FileCheck2 },
        { label: 'Concrete Foundations & Slabs', icon: Layers },
        { label: 'Structural Framing', icon: Frame },
        { label: 'Roofing & Exterior Finishes', icon: Home },
        { label: 'Overhead Doors & Openers', icon: Warehouse },
        { label: 'Windows & Entry Doors', icon: DoorOpen },
        { label: 'Electrical & Lighting', icon: Lightbulb },
      ],
      cta: 'Explore Detached Garage Construction',
      href: '/services/detached-garage-builds',
      tone: 'light',
      photo: {
        src: photoGarageConstruction,
        alt: 'New Calgary double detached garage built by Falcon Contracting showing dark horizontal siding, gabled roof, concrete slab, structural wood framing and man door.',
        width: 1448,
        height: 1086,
        position: '50% 50%',
      },
    },
    {
      anchor: 'garage-finishing',
      navLabel: 'Garage Finishing',
      navIcon: PaintRoller,
      kicker: 'More Than Just a Garage',
      title: 'Garage Finishing',
      paragraphs: [
        "Transform your existing garage into a comfortable, organized and functional extension of your property. Whether you're looking to improve thermal comfort, upgrade interior finishes, create a dedicated workspace or enhance the appearance and durability of your garage floor, Falcon Contracting Inc. delivers customized finishing solutions tailored to your needs.",
        'From insulation and drywall installation to painting, epoxy flooring and interior upgrades, we help you maximize the functionality and long-term value of your garage.',
      ],
      capabilities: [
        { label: 'Wall & Ceiling Insulation', icon: ShieldCheck },
        { label: 'Vapour Barrier Installation', icon: Layers },
        { label: 'Drywall Installation', icon: Square },
        { label: 'Taping & Drywall Finishing', icon: Hammer },
        { label: 'Interior Painting', icon: PaintRoller },
        { label: 'Epoxy Floor Coatings', icon: LayoutGrid },
        { label: 'Electrical & Lighting Upgrades', icon: Lamp },
        { label: 'Garage Heating Solutions', icon: Flame },
      ],
      cta: 'Explore Garage Finishing',
      href: '/services/garage-renovations',
      tone: 'dark',
      photo: {
        src: photoGarageFinishing,
        alt: 'Before and after Calgary garage finishing by Falcon Contracting transforming taped drywall and bare concrete into a bright painted interior with LED ceiling lights, epoxy flake flooring and organized storage.',
        width: 1600,
        height: 800,
        position: 'center top',
        frameClass: 'aspect-[2/1]',
      },
    },
  ],
  process: {
    anchor: 'garage-process',
    kicker: 'Our Garage Construction & Finishing Process',
    title: 'From Planning to Completion',
    intro: "Whether you're building a new detached garage or upgrading an existing one, a successful project begins with careful planning, clear communication and professional execution. At Falcon Contracting Inc., our organized construction process ensures coordinated project management throughout every stage, from initial consultation to final completion.",
    steps: [
      {
        title: 'Initial Consultation',
        body: 'Understanding your garage construction or finishing goals, property requirements, intended use, design preferences and estimated budget.',
        icon: MessageSquare,
      },
      {
        title: 'Site Assessment & Estimate',
        body: 'Evaluating property conditions, available space, existing structures, site access and construction requirements to prepare a detailed project estimate.',
        icon: Search,
      },
      {
        title: 'Design & Planning',
        body: 'Coordinating garage layouts, material selections, applicable permits, technical requirements and construction scheduling.',
        icon: PencilRuler,
      },
      {
        title: 'Construction & Project Management',
        body: 'Coordinating trades, managing construction and finishing activities, arranging applicable inspections, monitoring workmanship and providing regular progress updates.',
        icon: HardHat,
      },
      {
        title: 'Final Walkthrough & Handover',
        body: 'Reviewing the completed garage with you, addressing outstanding items and providing applicable warranty and maintenance information.',
        icon: ClipboardCheck,
      },
    ],
    closingLine: 'Ready to Get Your Garage Project Started?',
    cta: 'Start Your Garage Project',
  },
  faq: {
    anchor: 'garage-faqs',
    kicker: 'Helpful Information',
    title: 'Frequently Asked Questions About Detached Garages',
    intro: 'Planning to build a new detached garage or upgrade an existing one? Explore answers to common questions about garage construction costs, timelines, permits, design options and interior finishing to help you make informed decisions about your next project.',
    items: detachedGarageFaqs,
    closingTitle: 'Have a Question About Your Garage Project?',
    closingBody: 'Our team is here to help you explore your garage construction and finishing options and plan your next project.',
    cta: 'Contact Our Team',
  },
  closing: {
    anchor: 'get-started',
    kicker: "Let's Build Your Ideal Garage",
    title: "Your Vision. Our Expertise. Let's Build.",
    paragraphs: [
      "Whether you're planning to build a custom detached garage or transform your existing garage into a more comfortable, functional and organized space, Falcon Contracting Inc. is ready to bring your vision to life.",
      "Tell us about your garage project and discover how our expertise, quality craftsmanship and professional project management can help enhance your property's functionality and long-term value.",
    ],
    primary: 'Get a Free Estimate',
    secondary: 'View Our Projects',
  },
  estimatePreselect: { category: 'Detached Garages' },
  trackPrefix: 'detached_garages',
};
