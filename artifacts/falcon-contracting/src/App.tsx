import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, Clock3, Hammer, House, Mail, MapPin, Menu, Phone, Quote, Ruler, ShieldCheck, Star, StarHalf, X, ExternalLink } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { legacyPages } from '@/data/legacyPages';
import { legacyPosts } from '@/data/legacyPostMetadata';

// Asset Imports
import falconLogo from '@assets/Falcon_Contracting_Logo_1787963078644.webp';
import falconWordmark from '@assets/falcon-contracting-full-wordmark.webp';
import falconKitchen from '@assets/falcon2_1787964570371.webp';
import falconLivingRoom from '@assets/Falcon3_1787964656305.webp';
import falconDeck from '@assets/falcon4_1787964676730.webp';
import falconExterior from '@assets/falcon6_1787964708171.webp';
import patioPaversAerial from '@assets/PXL_20250609_221959473_1788206953307.webp';
import patioPaversFinished from '@assets/20250605_200900_1788206982005.webp';
import patioPaversGarden from '@assets/PXL_20250609_221615345_1788206995349.webp';
import frontLandscaping from '@assets/20250725_144702_1788207036749.webp';
import compositeDeck from '@assets/20250928_170229_1788207115440.webp';
import cedarFence from '@assets/20251003_104810_1788207160724.webp';

const queryClient = new QueryClient();
const phone = '587-435-7321';
const phoneHref = 'tel:+15874357321';
const email = 'info@falconcontractinginc.com';
const emailHref = `mailto:${email}`;
const address = '20 Discovery Ridge Close SW #421, Calgary, AB T3H 5X4';

const primaryServices = [
  {
    slug: 'home-renovations', title: 'Home renovations', short: 'Careful improvements, load-bearing walls, kitchens, bathrooms, and additions.', number: '01', icon: Hammer,
    subservices: [
      { slug: 'kitchen-renovations', title: 'Kitchen renovations', short: 'Functional kitchen transformations planned around daily life.', number: '01.1' },
      { slug: 'load-bearing-wall-removal', title: 'Load-bearing wall removal', short: 'Structural openings coordinated from planning through finishing.', number: '01.2' },
      { slug: 'bathroom-renovations', title: 'Bathroom renovations', short: 'Durable, carefully finished bathrooms built for everyday use.', number: '01.3' },
      { slug: 'home-additions', title: 'Home additions', short: 'Thoughtful additions that expand the way your home works.', number: '01.4' },
    ],
  },
  {
    slug: 'basement-development', title: 'Basements', short: 'Turn the lower level into the room your household is missing.', number: '02', icon: House,
    subservices: [
      { slug: 'basement-finishing', title: 'Basement finishing', short: 'Complete unfinished square footage with a coordinated construction plan.', number: '02.1' },
      { slug: 'secondary-suites', title: 'Secondary suites', short: 'Practical, code-conscious spaces designed for family or tenants.', number: '02.2' },
      { slug: 'basement-renovations', title: 'Basement renovations', short: 'Rework an existing basement for better function, comfort, and flow.', number: '02.3' },
      { slug: 'basement-framing', title: 'Basement framing', short: 'Accurate framing that establishes a reliable base for the work ahead.', number: '02.4' },
    ],
  },
  {
    slug: 'garages', title: 'Garages', short: 'Useful, durable detached structures with a clean architectural line.', number: '03', icon: House,
    subservices: [
      { slug: 'detached-garage-builds', title: 'Detached garage builds', short: 'Complete detached garages planned for vehicles, storage, and access.', number: '03.1' },
      { slug: 'garage-renovations', title: 'Garage renovations', short: 'Upgrade existing garage space for better performance and usability.', number: '03.2' },
      { slug: 'garage-framing', title: 'Garage framing', short: 'Straight, dependable framing for new and expanded garage structures.', number: '03.3' },
      { slug: 'accessory-residential-buildings', title: 'Accessory residential buildings', short: 'Purpose-built backyard structures that complement the property.', number: '03.4' },
    ],
  },
  {
    slug: 'landscaping', title: 'Landscaping', short: 'Concrete work, fences, decks, retaining walls, and paving stones.', number: '04', icon: Ruler,
    subservices: [
      { slug: 'custom-pergolas', title: 'Custom pergolas', short: 'Defined outdoor spaces with shade, structure, and architectural character.', number: '04.1' },
      { slug: 'concrete-services', title: 'Concrete services', short: 'Durable concrete surfaces prepared for Calgary conditions.', number: '04.2' },
      { slug: 'retaining-walls', title: 'Retaining walls', short: 'Well-planned walls that manage grade changes and shape the yard.', number: '04.3' },
      { slug: 'paving-stones', title: 'Paving stones', short: 'Carefully prepared patios and walkways with a clean, lasting finish.', number: '04.4' },
      { slug: 'fence-installations', title: 'Fence installations', short: 'Straight, durable fencing that improves privacy and defines the property.', number: '04.5' },
      { slug: 'deck-building', title: 'Deck building', short: 'Outdoor living spaces built for gathering, access, and long-term use.', number: '04.6' },
    ],
  },
];

const legacyServices = [
  { slug: 'secondary-suites', title: 'Secondary suites', short: 'Thoughtful, code-conscious spaces that work for family or tenants.', number: '05', icon: ShieldCheck },
  { slug: 'kitchens-bathrooms', title: 'Kitchens & bathrooms', short: 'Hard-working rooms, resolved down to the last finish.', number: '06', icon: Ruler },
  { slug: 'framing', title: 'Framing', short: 'A straight, considered structure for the work that follows.', number: '07', icon: Hammer },
  { slug: 'roofing', title: 'Roofing', short: 'Dependable protection, installed with an eye for the details.', number: '08', icon: ShieldCheck },
];

const subservices = primaryServices.flatMap((service) => service.subservices.map((subservice) => ({ ...subservice, icon: service.icon, parentSlug: service.slug, parentTitle: service.title })));
const services = [...primaryServices, ...subservices, ...legacyServices];

const serviceContent: Record<string, {
  intro: string;
  sections: { title: string; body: string }[];
  scope: string[];
  seo?: { title: string; canonical: string; description?: string };
  process?: string[];
  checklist?: string[];
  faqs?: { question: string; answer: string }[];
  gallery?: { image: string; label: string; alt: string }[];
}> = {
  'home-renovations': {
    intro: 'Whole-home and focused residential renovations shaped around how the space needs to work, how the structure needs to perform, and how the finished rooms should feel together.',
    sections: [
      { title: 'A clear plan before demolition', body: 'Good renovation work starts by understanding the existing home. We talk through the intended use, structural conditions, priorities, finishes and practical constraints before the work begins, creating a scope that is easier to price, sequence and communicate.' },
      { title: 'Structural and finish work under one conversation', body: 'From load-bearing wall removals and layout changes to kitchens, bathrooms and general renovations, Falcon keeps the structural decisions connected to the final result. Home additions and residential accessory units receive the same careful approach to planning, transitions and everyday function.' },
    ],
    scope: ['Load-bearing wall removals', 'Kitchen renovations', 'Bathroom renovations', 'General home renovations', 'Residential accessory units', 'Home additions'],
  },
  'basement-development': {
    intro: 'Basement development that turns unfinished or underused square footage into a practical, comfortable part of the home.',
    sections: [
      { title: 'Designed around its real purpose', body: 'The best basement plan begins with how the household intends to use it. Bedrooms, family rooms, storage, utility areas and future flexibility all influence the layout. We help turn those priorities into a clear construction scope.' },
      { title: 'Careful work below grade', body: 'Existing mechanical systems, ceiling heights, moisture conditions, egress and access all matter in a basement. Falcon approaches framing, services, finishes and transitions as one coordinated build so the lower level feels connected to the rest of the home.' },
    ],
    scope: ['Layout and project planning', 'Framing and interior construction', 'Family and recreation spaces', 'Bedrooms and storage', 'Durable finish coordination', 'Final detailing and cleanup'],
  },
  garages: {
    intro: 'Detached garage construction planned for vehicles, storage, workshop use and the way the new structure connects to the property.',
    sections: [
      { title: 'More than a place to park', body: 'Vehicle clearance, storage, work areas, seasonal equipment and yard access all shape a useful garage. We begin with those needs so the footprint and interior arrangement support the way the structure will be used from day one.' },
      { title: 'Built to belong on the property', body: 'A detached garage should feel considered alongside the home. Falcon pays attention to proportion, exterior materials, weather protection, driveway access and site relationships while keeping the construction scope straightforward.' },
    ],
    scope: ['Detached garage construction', 'Vehicle and storage planning', 'Workshop-ready layouts', 'Exterior material coordination', 'Weather-conscious construction', 'Driveway and yard connections'],
  },
  landscaping: {
    intro: 'Construction-minded landscaping that makes outdoor areas more useful, durable and connected to the home.',
    sections: [
      { title: 'Outdoor work made for Calgary conditions', body: 'Exterior improvements need to manage weather, drainage, movement and everyday use—not simply look finished on installation day. We consider the base, materials and site conditions that help outdoor construction hold up.' },
      { title: 'A complete property, beyond the front door', body: 'Concrete work, fences, decks, retaining walls and paving stones can define how a property functions. Falcon brings these pieces into a practical scope so paths, boundaries, gathering areas and grade changes feel intentional together.' },
    ],
    scope: ['Concrete work', 'Fences and privacy structures', 'Deck construction', 'Retaining walls', 'Paving stones and patios', 'Construction-focused landscaping'],
  },
  'kitchen-renovations': {
    intro: 'Kitchen renovations shaped around movement, storage, durable finishes, and the way your household uses the room every day.',
    sections: [
      { title: 'Plan the room before choosing finishes', body: 'Cabinet placement, work zones, lighting, plumbing, and appliance clearances establish whether a kitchen will function well. We resolve those practical decisions before the finish selections take over.' },
      { title: 'One coordinated renovation', body: 'Demolition, framing, services, cabinetry, surfaces, and final details are sequenced as one project so every trade is working toward the same plan.' },
    ],
    scope: ['Layout changes', 'Cabinet and surface coordination', 'Lighting and service planning', 'Flooring and finishes', 'Open-concept transitions', 'Final detailing'],
  },
  'load-bearing-wall-removal': {
    intro: 'Carefully coordinated structural wall removal that creates a more open layout without separating engineering decisions from the finished space.',
    sections: [
      { title: 'Confirm the structure first', body: 'Before demolition, the existing load path and required support must be understood. Falcon coordinates the construction scope around the structural design and the conditions inside the home.' },
      { title: 'Finish the opening as part of the room', body: 'Temporary support, beam installation, framing, ceiling repairs, flooring transitions, and finishing details all contribute to an opening that feels intentional when the project is complete.' },
    ],
    scope: ['Existing-condition review', 'Structural coordination', 'Temporary support', 'Beam and post installation', 'Ceiling and wall repairs', 'Flooring transitions'],
  },
  'bathroom-renovations': {
    intro: 'Bathroom renovations that balance water management, durable materials, practical storage, and a calm finished result.',
    sections: [
      { title: 'Build from the waterproofing out', body: 'The parts hidden behind tile matter most. Substrate preparation, waterproofing, ventilation, and service locations are addressed before the visible finishes are installed.' },
      { title: 'Details that work every day', body: 'Fixture placement, lighting, storage, clearances, and easy-to-maintain surfaces are coordinated to make the finished bathroom comfortable and practical.' },
    ],
    scope: ['Demolition and preparation', 'Waterproofing systems', 'Tile and finish installation', 'Fixture coordination', 'Vanities and storage', 'Lighting and ventilation'],
  },
  'home-additions': {
    intro: 'Residential additions planned to create useful new space while connecting carefully to the existing structure, systems, and character of the home.',
    sections: [
      { title: 'Connect new and existing construction', body: 'An addition must resolve structure, rooflines, access, services, and exterior transitions together. Early planning helps the new space feel like part of the original home.' },
      { title: 'Build around the intended use', body: 'Whether the goal is a larger living area, added bedroom, mudroom, or flexible family space, the construction plan starts with how the addition needs to function.' },
    ],
    scope: ['Addition planning', 'Structural tie-ins', 'Framing and enclosure', 'Exterior transitions', 'Interior finishes', 'Service coordination'],
  },
  'basement-finishing': {
    intro: 'Complete basement finishing that turns unfinished square footage into a comfortable, coordinated extension of the home.',
    sections: [
      { title: 'Start with below-grade conditions', body: 'Ceiling heights, mechanical systems, moisture, egress, and access all influence a successful basement plan. We account for those conditions before framing and finishes begin.' },
      { title: 'A complete lower level', body: 'Framing, services, drywall, flooring, trim, and final details are coordinated so the finished basement feels connected to the rooms above.' },
    ],
    scope: ['Layout planning', 'Framing and insulation', 'Drywall and ceilings', 'Flooring and trim', 'Lighting coordination', 'Final finishing'],
  },
  'secondary-suites': {
    intro: 'Thoughtful secondary suites planned around privacy, function, durability, and the practical requirements of the existing home.',
    sections: [
      { title: 'Plan for independent daily use', body: 'Entry, bedrooms, kitchens, bathrooms, storage, sound control, and shared systems all influence whether a suite works well for its occupants and the rest of the household.' },
      { title: 'Coordinate the complete scope', body: 'Falcon connects layout, framing, services, life-safety considerations, and finishes in one construction conversation, with permit and code requirements confirmed for the specific property.' },
    ],
    scope: ['Suite layout planning', 'Kitchen and bathroom construction', 'Bedrooms and storage', 'Sound-conscious assemblies', 'Service coordination', 'Durable finishes'],
  },
  'basement-renovations': {
    intro: 'Basement renovations that improve an existing lower level through better layouts, updated finishes, and more useful rooms.',
    sections: [
      { title: 'Work with what is already there', body: 'Existing framing, utilities, ceiling conditions, and past finishes are reviewed before changes are planned, helping define what should remain and what needs to be rebuilt.' },
      { title: 'Rework the space around current needs', body: 'Family rooms, bedrooms, offices, storage, and recreation areas can be reorganized to make the basement more comfortable and easier to use.' },
    ],
    scope: ['Layout changes', 'Selective demolition', 'Room reconfiguration', 'Updated flooring and finishes', 'Lighting improvements', 'Repair and detailing'],
  },
  'basement-framing': {
    intro: 'Accurate basement framing that accounts for existing foundations, mechanical systems, future finishes, and the intended room layout.',
    sections: [
      { title: 'Establish a reliable base', body: 'Straight walls, planned openings, service clearances, and coordinated bulkheads create a better foundation for insulation, drywall, doors, and finish work.' },
      { title: 'Frame for the complete plan', body: 'Framing decisions are coordinated with bedrooms, bathrooms, storage, utilities, and ceiling conditions rather than treated as an isolated step.' },
    ],
    scope: ['Interior wall framing', 'Door and opening layouts', 'Bulkheads and service clearances', 'Backing and blocking', 'Room layout execution', 'Pre-finish review'],
  },
  'detached-garage-builds': {
    intro: 'Complete detached garage construction planned around vehicles, storage, property access, and a durable exterior envelope.',
    sections: [
      { title: 'Size the garage for its real job', body: 'Vehicle dimensions, door clearances, storage, work areas, and yard circulation shape the footprint before construction begins.' },
      { title: 'Build a complete structure', body: 'Foundation, framing, roofing, exterior materials, openings, and interior requirements are coordinated so the garage performs as one building.' },
    ],
    scope: ['Garage planning', 'Foundation coordination', 'Structural framing', 'Roofing and exterior finishes', 'Doors and openings', 'Interior options'],
  },
  'garage-renovations': {
    intro: 'Garage renovations that improve storage, access, durability, and the usefulness of an existing structure.',
    sections: [
      { title: 'Assess the existing garage', body: 'Framing, enclosure, roof condition, openings, and floor conditions are considered before deciding where repairs or upgrades will have the most value.' },
      { title: 'Upgrade function without unnecessary work', body: 'Targeted changes can improve organization, weather protection, workshop use, and everyday access while making practical use of the existing structure.' },
    ],
    scope: ['Existing-condition review', 'Framing repairs', 'Door and opening changes', 'Interior wall upgrades', 'Storage improvements', 'Exterior repairs'],
  },
  'garage-framing': {
    intro: 'Straight, dependable garage framing built around the final door openings, roof structure, exterior finish, and interior use.',
    sections: [
      { title: 'Accuracy supports every next step', body: 'Wall alignment, openings, roof geometry, and structural connections establish the quality of the enclosure and the finish work that follows.' },
      { title: 'Coordinate structure and use', body: 'Vehicle clearance, storage, workshop needs, and future interior finishes are considered while the framing package is laid out.' },
    ],
    scope: ['Wall framing', 'Garage door openings', 'Roof framing', 'Headers and structural details', 'Backing and blocking', 'Framing review'],
  },
  'accessory-residential-buildings': {
    intro: 'Purpose-built accessory structures designed around the property, the intended use, and a durable residential construction approach.',
    sections: [
      { title: 'Define what the building needs to do', body: 'Storage, workshop use, seasonal equipment, hobbies, and property access all affect the size, openings, and interior arrangement.' },
      { title: 'Make it belong on the site', body: 'Proportion, exterior materials, roof form, and placement are considered so the new structure complements the home and yard.' },
    ],
    scope: ['Use and layout planning', 'Site relationships', 'Structural construction', 'Exterior material coordination', 'Doors and windows', 'Interior options'],
  },
  'custom-pergolas': {
    intro: 'Custom pergolas that add shade, structure, and a defined gathering place to decks, patios, and landscaped yards.',
    sections: [
      { title: 'Designed for the space below it', body: 'Scale, post placement, circulation, furniture, and sunlight all influence how a pergola should be arranged within the yard.' },
      { title: 'Built as an outdoor structure', body: 'Foundations, connections, materials, and weather exposure are addressed so the finished pergola feels solid and intentional.' },
    ],
    scope: ['Custom sizing', 'Post and footing layout', 'Wood construction', 'Deck and patio integration', 'Privacy features', 'Finish coordination'],
  },
  'concrete-services': {
    intro: 'Residential concrete work prepared and placed for useful, durable exterior surfaces in Calgary conditions.',
    sections: [
      { title: 'Preparation determines performance', body: 'Excavation, base preparation, compaction, drainage, and forming are treated as essential parts of the finished concrete surface.' },
      { title: 'Build around movement and water', body: 'Slope, transitions, control joints, and adjacent grades are considered to help patios, walks, and other flatwork perform over time.' },
    ],
    scope: ['Patios and walkways', 'Concrete pads', 'Site preparation', 'Forming and placement', 'Drainage-conscious grading', 'Transitions and finishing'],
  },
  'retaining-walls': {
    intro: 'Retaining walls planned to manage grade changes, support the landscape, and create more useful outdoor areas.',
    sections: [
      { title: 'Understand the grade and load', body: 'Wall height, soil, drainage, nearby structures, and access influence the appropriate construction approach before materials are selected.' },
      { title: 'Drainage is part of the wall', body: 'Base preparation, backfill, drainage, and careful installation help the wall manage water and seasonal movement.' },
    ],
    scope: ['Grade assessment', 'Excavation and base preparation', 'Drainage installation', 'Segmental retaining walls', 'Steps and transitions', 'Landscape restoration'],
  },
  'paving-stones': {
    intro: 'Paving-stone patios and walkways built on carefully prepared bases for a clean finish and dependable outdoor use.',
    sections: [
      { title: 'A lasting surface starts underneath', body: 'Excavation depth, base material, compaction, slope, and edge restraint are planned before the first paver is laid.' },
      { title: 'Patterns resolved to the edges', body: 'Layout, cuts, borders, steps, and transitions are handled carefully so the finished surface feels considered throughout.' },
    ],
    scope: ['Patios', 'Walkways', 'Base preparation', 'Paver installation', 'Borders and edge restraint', 'Steps and transitions'],
  },
  'fence-installations': {
    intro: 'Residential fence installation focused on straight lines, durable construction, useful privacy, and clean property boundaries.',
    sections: [
      { title: 'Set the line before setting posts', body: 'Property relationships, gates, grade changes, and post spacing are considered before construction begins.' },
      { title: 'Build for exposure and everyday use', body: 'Post installation, framing, hardware, and board alignment are completed with Calgary weather and regular gate use in mind.' },
    ],
    scope: ['Fence layout', 'Post installation', 'Wood privacy fencing', 'Custom gates', 'Fence replacement', 'Site cleanup'],
  },
  'deck-building': {
    intro: 'Custom deck construction that creates a practical connection between the home and the yard.',
    sections: [
      { title: 'Plan around access and gathering', body: 'Door locations, stairs, furniture, circulation, privacy, and yard connections all shape a deck that is comfortable to use.' },
      { title: 'Structure before surface', body: 'Footings, framing, connections, drainage, and material requirements are resolved before decking and railings complete the outdoor space.' },
    ],
    scope: ['Deck layout and planning', 'Footings and framing', 'Wood and composite decking', 'Railings and stairs', 'Privacy features', 'Deck replacement'],
  },
};

const serviceSeo: Record<string, { title: string; canonical: string }> = {
  'home-renovations': { title: 'Calgary Home Renovation Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/home-renovations' },
  'kitchen-renovations': { title: 'Calgary Kitchen Renovation Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/kitchen-renovations' },
  'load-bearing-wall-removal': { title: 'Calgary Load-Bearing Wall Removal | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/load-bearing-wall-removal' },
  'bathroom-renovations': { title: 'Calgary Bathroom Renovation Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/bathroom-renovations' },
  'home-additions': { title: 'Calgary Home Addition Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/home-additions' },
  'basement-development': { title: 'Calgary Basement Development Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-development' },
  'basement-finishing': { title: 'Calgary Basement Finishing Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-finishing' },
  'secondary-suites': { title: 'Secondary Suite Builders in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/secondary-suites' },
  'basement-renovations': { title: 'Basement Renovations in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-renovations' },
  'basement-framing': { title: 'Basement Framing Contractors in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-framing' },
  garages: { title: 'Custom Garage Builders in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/garages' },
  'detached-garage-builds': { title: 'Detached Garage Builds in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/detached-garage-builds' },
  'garage-renovations': { title: 'Custom Garage Renovations in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/garage-renovations' },
  'garage-framing': { title: 'Garage Framing Contractors in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/garage-framing' },
  'accessory-residential-buildings': { title: 'Calgary Accessory Residential Buildings | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/accessory-residential-buildings' },
};

const extendService = (slug: string, details: Omit<typeof serviceContent[string], 'intro' | 'sections' | 'scope'> & { sections?: { title: string; body: string }[] }) => {
  const current = serviceContent[slug];
  serviceContent[slug] = { ...current, ...details, seo: serviceSeo[slug], sections: [...current.sections, ...(details.sections ?? [])] };
};

extendService('home-renovations', {
  sections: [{ title: 'Renovation planning for Calgary homes', body: 'We plan whole-home, main-floor, condo and older-home renovations around existing conditions and the rooms that matter most. Early conversations cover design priorities, budget direction, permit needs, construction access and timeline planning before work is committed.' }],
  process: ['Request a renovation consultation by phone, email or the quote form', 'Consultation and existing-home review', 'Scope, design priorities, timeline planning and feasibility', 'Required permit or structural coordination', 'Construction sequencing, communication and final walkthrough'],
  checklist: ['Which rooms and daily routines need to change?', 'Which existing details should be retained or matched?', 'Budget priorities and finish decisions', 'Condo, older-home or access constraints', 'Questions to confirm about permits and timing'],
  faqs: [{ question: 'Can Falcon help with a whole-home or main-floor renovation?', answer: 'Yes. We can discuss focused rooms, main-floor changes, whole-home work, condos and older Calgary homes, then define a practical scope for the property.' }, { question: 'When are permits considered?', answer: 'Permit requirements depend on the work and property. They are reviewed during planning so structural and construction decisions can be coordinated appropriately.' }],
});
extendService('kitchen-renovations', {
  sections: [{ title: 'A kitchen that supports the way you cook and gather', body: 'Galley, L-shaped, U-shaped and open kitchen layouts each need thoughtful circulation. We coordinate cabinetry, islands, countertops, lighting, flooring, plumbing and electrical with the planned appliances and adjacent rooms.' }],
  process: ['Discuss cooking, storage and gathering needs', 'Confirm layout, cabinetry and service locations', 'Coordinate demolition and construction sequence', 'Install finishes and complete final details'],
  checklist: ['Work zones and appliance clearances', 'Cabinet storage and island needs', 'Countertop, flooring and lighting selections', 'Plumbing and electrical changes', 'A plan for living at home during construction'],
  faqs: [{ question: 'How long does a kitchen renovation take?', answer: 'Duration depends on the existing room, scope, selections, services and coordination required. We review the sequence for your specific kitchen before construction begins.' }, { question: 'Can we live at home during a kitchen renovation?', answer: 'Often homeowners remain at home, but the practical setup depends on the project. We can discuss access, temporary meal arrangements and how work areas will be managed.' }],
  gallery: [{ image: falconKitchen, label: 'Interior · Kitchen', alt: 'Bright kitchen with white cabinets, counters and stainless steel appliances.' }],
});
extendService('load-bearing-wall-removal', {
  sections: [{ title: 'Structural opening planning', body: 'A load-bearing wall removal begins with assessment of the existing structure and coordination with the required engineering and permit process. Temporary support, beam and post installation, framing repairs and finishes are planned as connected work—not separate tasks.' }, { title: 'Open-concept transitions', body: 'Openings can improve the relationship between kitchens, dining areas and living spaces. Ceiling, flooring and adjacent-wall transitions are considered so the completed space reads as one room.' }, { title: 'Common layout-change possibilities', body: 'Depending on the structure, homeowners may explore a kitchen-to-dining opening, a clearer connection to the living room, or improved main-floor circulation between adjoining spaces. These are planning examples, not claims about specific completed projects; every opening requires its own assessment.' }],
  process: ['Review existing conditions and intended opening', 'Coordinate engineering and permit requirements', 'Prepare temporary support and protect the work area', 'Install required beam or posts and complete framing', 'Repair finishes and complete a final walkthrough'],
  checklist: ['Desired opening and adjoining-room use', 'Existing services in or near the wall', 'Engineering and permit questions', 'Temporary access and dust-control planning'],
  faqs: [{ question: 'Do all wall removals need engineering?', answer: 'Structural requirements depend on the wall and home. The existing load path is assessed and required engineering is coordinated before structural work proceeds.' }],
});
extendService('bathroom-renovations', {
  sections: [{ title: 'Bathrooms for different ways of living', body: 'We renovate ensuites, main bathrooms, powder rooms and accessible bathrooms with attention to layout, clearances and everyday maintenance. Waterproofing, tile, fixtures, ventilation and lighting are coordinated before visible finishes are completed.' }, { title: 'Plan materials before the build', body: 'A bathroom plan benefits from confirming fixture locations, storage, tile coverage, surfaces and lighting early. That gives the construction team a clearer order of work and helps guide the project timeline.' }],
  process: ['Review the room, use and accessibility needs', 'Confirm materials, fixtures and service locations', 'Prepare, waterproof and complete rough-in work', 'Install tile, fixtures, ventilation and lighting', 'Review the finished bathroom together'],
  checklist: ['Ensuite, main bath, powder room or accessible use', 'Fixture and vanity locations', 'Waterproofing and tile selections', 'Ventilation, lighting and storage', 'Material decisions before construction'],
  faqs: [{ question: 'Can I request a bathroom renovation estimate?', answer: 'Yes. Use the quote form below to share your Calgary bathroom project, contact details and the kind of room you are planning.' }],
});
extendService('home-additions', {
  sections: [{ title: 'Feasibility before design moves forward', body: 'Rear additions, second-storey additions, garage additions and living-space expansions each begin with the lot, existing structure, access and desired connection to the home. We discuss feasibility, design direction, permits and how new construction can integrate with existing rooms and exterior details.' }],
  process: ['Consult on use, lot and existing structure', 'Develop scope and coordinate design considerations', 'Review permit and structural requirements', 'Construct the addition and integrate services and finishes', 'Complete final walkthrough'],
  checklist: ['Rear, second-storey, garage or living-space goal', 'Lot access and site constraints', 'Existing structure and roof connections', 'Utility and interior integration needs', 'Permit and feasibility questions'],
  faqs: [{ question: 'How do you determine if an addition is feasible?', answer: 'Feasibility starts with the property, access, existing structure, intended use and applicable approval requirements. These items are discussed before a construction scope is finalized.' }],
});
extendService('basement-development', {
  sections: [{ title: 'Develop the lower level around real life', body: 'Calgary basement development can include family rooms, recreation areas, bedrooms, offices, storage and bathrooms. We review layout, ceiling conditions, mechanical systems, insulation, sound considerations, lighting and egress as part of the same plan.' }, { title: 'Plan for suites and services early', body: 'Where appropriate, a secondary-suite-ready layout can consider independent daily use, plumbing rough-ins and future service routes from the start. Permit requirements, egress and insulation are reviewed alongside those decisions for the specific property.' }],
  process: ['Review the unfinished basement and intended rooms', 'Plan layout, plumbing rough-ins, services, egress and finish priorities', 'Coordinate permits where required', 'Frame, insulate and complete construction', 'Walk through the finished lower level'],
  checklist: ['Rooms, storage and future flexibility', 'Mechanical and ceiling constraints', 'Bedroom or egress needs', 'Bathroom, plumbing rough-in and lighting locations', 'Secondary-suite-ready layout considerations', 'Finish priorities and permit questions'],
  faqs: [{ question: 'Can a basement be planned for future uses?', answer: 'Yes. Discuss current needs and anticipated future uses during the layout stage so framing, storage and services can be considered together.' }],
});
extendService('basement-finishing', {
  sections: [{ title: 'From unfinished space to complete rooms', body: 'Basement finishing brings insulation, framing, drywall, ceilings, flooring, trim, lighting and practical storage into a coordinated plan. Existing mechanical equipment, moisture conditions and access remain important throughout the work.' }, { title: 'Cost and scope planning starts with current conditions', body: 'Rather than applying a generic price, we assess the basement as it is today. The estimate and scope can then reflect required moisture or insulation work and the selected framing, drywall, ceiling, flooring, lighting and trim options.' }],
  process: ['Assess below-grade conditions and intended rooms', 'Confirm finishes and service coordination', 'Complete framing, insulation and wall or ceiling work', 'Install flooring, trim and final details'],
  checklist: ['Current moisture, insulation and mechanical conditions', 'Framing, drywall and ceiling options', 'Flooring and trim choices', 'Lighting, storage and access needs', 'An estimate based on the current basement condition and selected scope'],
  faqs: [{ question: 'What is the difference between basement development and finishing?', answer: 'The right term depends on the existing space and scope. We review what is already in place and identify the construction work needed to complete the rooms you want.' }],
});
extendService('secondary-suites', {
  sections: [{ title: 'Independent, respectful living spaces', body: 'Secondary suite planning considers entry, kitchen and bathroom function, bedrooms, storage, sound separation, heating and service coordination. Permit and code requirements are confirmed for the specific Calgary property before construction decisions proceed.' }],
  process: ['Discuss occupants, access and suite goals', 'Review existing conditions, services and privacy', 'Confirm applicable permit and code requirements', 'Construct and finish the coordinated suite scope'],
  checklist: ['Separate entry and circulation', 'Kitchen, bathroom and bedroom needs', 'Sound and privacy considerations', 'Shared services and utility access', 'Property-specific approvals'],
  faqs: [{ question: 'Can a suite be planned within an existing basement?', answer: 'Each home is different. We review access, layout, services, privacy and applicable requirements to determine a useful next step.' }, { question: 'How are suite entrances considered?', answer: 'Entry location, circulation, privacy and the existing home are reviewed as part of the property-specific layout.' }, { question: 'Can sound control and fire separation be planned?', answer: 'Sound-control assemblies and life-safety or fire-separation requirements are considered with the applicable code and permit requirements for the project.' }, { question: 'How are utilities handled for a secondary suite?', answer: 'Existing heating, electrical, plumbing and utility access are reviewed so the construction scope can be coordinated.' }, { question: 'Is my basement suitable for a secondary suite?', answer: 'Suitability depends on the home, layout, access, services, egress and applicable requirements. A site-specific consultation is the useful first step.' }],
});
extendService('basement-renovations', {
  sections: [{ title: 'Update what no longer works', body: 'Existing basement renovations can address dated rooms, inefficient layouts, family areas, home theatres, wet bars, offices, bedrooms, bathrooms, storage, flooring, lighting and repairs. We begin by identifying what is worth retaining and what should change.' }, { title: 'Evaluate the existing lower level', body: 'Before selecting finishes, we assess moisture, insulation, ceiling height, electrical and plumbing alongside existing framing and utilities.' }, { title: 'Examples of a changed-use basement', body: 'A planning conversation might explore turning a divided lower level into a more connected family area, converting unused space into an office or bedroom, or creating a home theatre or wet-bar area. These are illustrative possibilities, not before-and-after claims about specific projects.' }],
  process: ['Assess the current basement and its moisture, insulation, ceiling, electrical and plumbing conditions', 'Prioritize layout, repairs and finish changes', 'Coordinate demolition and construction', 'Complete finishes and walkthrough'],
  checklist: ['Existing finishes, moisture and insulation conditions', 'Ceiling height, electrical and plumbing evaluation', 'Rooms to reconfigure or retain', 'Home theatre or wet-bar requirements', 'Lighting, storage and flooring updates'],
  faqs: [{ question: 'Can a renovation be phased?', answer: 'Phasing depends on the project and connections between the work. We can discuss priorities and the sequence that makes sense for your basement.' }],
});
extendService('basement-framing', {
  sections: [{ title: 'Frame with the finished basement in mind', body: 'Basement framing establishes room divisions, door openings, backing, bulkheads and clearances around mechanical systems. We coordinate the walls with insulation, drywall, bathrooms, storage, lighting and future finishes.' }],
  process: ['Review layout and foundation or service conditions', 'Lay out walls, openings and bulkheads', 'Frame, block and provide needed backing', 'Review readiness for the next construction stage'],
  checklist: ['Room and door layout', 'Mechanical clearances and bulkheads', 'Bathroom or storage walls', 'Backing for future finishes'],
  faqs: [{ question: 'Why plan services before framing?', answer: 'Mechanical, electrical and plumbing routes affect wall locations and bulkheads. Reviewing them early helps the finished rooms work as intended.' }],
});
extendService('garages', {
  sections: [{ title: 'Garage planning starts at the property line', body: 'Custom Calgary garages are planned around vehicle and storage needs, workshop use, lot access, driveway connections, utilities, exterior materials and the relationship to the home. Detached structures require a clear site and approval conversation before construction.' }, { title: 'Build, expand or renew the right structure', body: 'We can discuss attached and detached garages, expansions and rebuilds. The existing structure, desired capacity, site access and how the garage should connect visually and functionally to the home guide the appropriate path.' }],
  process: ['Discuss use, vehicles and property access', 'Review lot, utilities and exterior integration', 'Confirm design, permit and construction requirements', 'Build and complete final walkthrough'],
  checklist: ['Vehicle capacity, storage and workshop use', 'Lot placement and rear-lane or driveway access', 'Insulation and electrical needs', 'Exterior materials that match the home', 'Utilities and interior needs', 'Permit questions'],
  faqs: [{ question: 'Can an existing garage be upgraded instead of rebuilt?', answer: 'Possibly. An existing-condition review helps identify practical repairs, upgrades or a different construction approach.' }],
});
extendService('detached-garage-builds', {
  sections: [{ title: 'A complete detached building plan', body: 'Detached garage builds coordinate site access, foundation, drainage, framing, roof, doors, power, exterior envelope and interior use. Vehicle clearance, storage and workshop needs guide decisions without assuming a one-size-fits-all structure.' }, { title: 'Layouts sized for the intended use', body: 'Single, double and oversized garage layouts can be considered alongside loft storage or workshop space. Placement, construction access, foundation and drainage, power needs and exterior finishes that relate to the home are all part of the early conversation.' }],
  process: ['Review site, access and intended use', 'Coordinate structure, utilities and approvals', 'Complete foundation and building construction', 'Install openings, exterior finishes and final details'],
  checklist: ['Single, double or oversized vehicle and door needs', 'Loft storage or workshop requirements', 'Site and construction access', 'Foundation, drainage and power needs', 'Exterior finishes that match the home'],
  faqs: [{ question: 'What needs to be reviewed before a detached garage build?', answer: 'We discuss the property, access, intended use, structure, utilities and applicable requirements before a detailed construction scope is developed.' }],
});
extendService('garage-renovations', {
  sections: [{ title: 'Make the existing garage work harder', body: 'Garage renovations can address deteriorated framing, weather exposure, doors and openings, insulation, drywall, lighting, electrical, storage, flooring, workshop finishes and exterior repairs. The existing structure is assessed before recommending targeted work.' }, { title: 'Renovate, expand or rebuild?', body: 'An existing-condition review helps distinguish targeted renovation work from an expansion or rebuild. Structure, enclosure, desired use, capacity, site constraints and the amount of change needed all inform that decision.' }],
  process: ['Assess existing garage conditions', 'Prioritize repairs and functional upgrades', 'Coordinate construction and required services', 'Complete details and walkthrough'],
  checklist: ['Roof, framing, insulation and enclosure condition', 'Door, lighting and electrical needs', 'Drywall, flooring, storage or workshop finish goals', 'Interior and exterior repair priorities', 'Renovation, expansion or rebuild considerations'],
  faqs: [{ question: 'Can garage renovations improve workshop use?', answer: 'Yes. Storage, access, wall upgrades and service needs can be discussed in relation to how you want to use the space.' }],
});
extendService('garage-framing', {
  sections: [{ title: 'Structure aligned with openings and roof work', body: 'Garage framing coordinates walls, headers, overhead-door openings, windows, service doors, roof geometry, backing and structural connections before enclosure and finishes. Vehicle clearance and future storage or workshop use are considered at the layout stage.' }, { title: 'Attached and detached framing considerations', body: 'Attached framing must coordinate with the existing home and its connections, while detached framing is planned around its own site, foundation and enclosure. In both cases, openings and future finishing needs should be understood before framing begins.' }],
  process: ['Confirm garage layout and structural requirements', 'Lay out walls, openings and roof connections', 'Frame and review alignment before enclosure'],
  checklist: ['Overhead doors, windows, service doors and vehicle clearance', 'Roof structure and exterior finish', 'Headers, backing and storage or workshop use', 'Future insulation, drywall or interior finishing'],
  faqs: [{ question: 'Why coordinate doors before framing?', answer: 'Garage door openings and headers affect the framing layout, so they should be considered before the structural package is built.' }],
});
extendService('accessory-residential-buildings', {
  sections: [{ title: 'Accessory buildings matched to the site', body: 'Backyard, garden and garage suites need more than a useful interior: lot placement, access, utilities, privacy, exterior integration and property-specific permits all shape feasibility. We start with the intended use and the conditions of the Calgary property.' }, { title: 'Layout considerations by building type', body: 'A backyard suite may prioritize a private entry and relationship to the yard; a garden suite may balance living space with paths and outdoor privacy; and a garage suite may coordinate vehicle access below with stairs and living space above. These are discussion points, not downloadable floor plans or claims about specific projects.' }],
  process: ['Discuss the building use and site', 'Review lot access, privacy and utilities', 'Confirm feasibility, design and permit requirements', 'Coordinate construction and final walkthrough'],
  checklist: ['Backyard, garden or garage-suite goal', 'Lot placement and construction access', 'Utility connections', 'Neighbouring privacy and exterior relationship', 'Permit and feasibility questions'],
  faqs: [{ question: 'Can Falcon assess an accessory building idea?', answer: 'Yes. Request a feasibility conversation to discuss the property, access, utilities, privacy, intended use and approval considerations.' }],
});

const galleryItems = [
  { image: falconKitchen, width: 1200, height: 900, label: 'Interior · Kitchen renovation', title: 'A kitchen made for the everyday.', alt: 'Bright kitchen renovation with white cabinets, quartz counters and stainless steel appliances.' },
  { image: falconLivingRoom, width: 1200, height: 900, label: 'Interior · Main living space', title: 'Room to gather, room to live.', alt: 'Open-concept living and dining room with a fireplace, seating and warm wood floors.' },
  { image: falconDeck, width: 1200, height: 900, label: 'Exterior · Deck and backyard', title: 'Outdoor space with a little more purpose.', alt: 'Wood deck with white railings leading into a fenced Calgary backyard.' },
  { image: falconExterior, width: 1200, height: 900, label: 'Exterior · Front entry', title: 'The first impression starts outside.', alt: 'Finished residential front entry with landscaping, stone, siding and a wood garage door.' },
  { image: patioPaversAerial, width: 4032, height: 2268, label: 'Exterior · Patio pavers', title: 'A patio built for long evenings.', alt: 'Newly installed patio pavers beside raised garden beds and a privacy fence in a Calgary backyard.' },
  { image: patioPaversFinished, width: 3024, height: 3024, label: 'Exterior · Patio installation', title: 'A clean base for outdoor living.', alt: 'Patterned patio pavers installed beside a backyard fence and raised garden bed.' },
  { image: patioPaversGarden, width: 4032, height: 2268, label: 'Exterior · Backyard patio', title: 'More room to step outside.', alt: 'Completed backyard patio with pavers, raised garden bed and privacy fencing.' },
  { image: frontLandscaping, width: 4000, height: 1800, label: 'Exterior · Front landscaping', title: 'A low-maintenance first impression.', alt: 'Front yard landscaping with white decorative rock, river stones and shaped evergreen shrubs.' },
  { image: compositeDeck, width: 4000, height: 1800, label: 'Exterior · Deck renovation', title: 'A deck that feels like part of home.', alt: 'Dark composite deck with white railings beside a Calgary home.' },
  { image: cedarFence, width: 4000, height: 1848, label: 'Exterior · Fencing', title: 'A better boundary for the backyard.', alt: 'New cedar privacy fence enclosing a sunny residential backyard.' },
];

const posts = legacyPosts;

const featuredReviews = [
  {
    name: 'Vicente Stefani',
    meta: '2 reviews · 2 photos · 2 days ago',
    service: 'Home renovations',
    quote: 'Shaheen and his team were excellent to deal with. They were always on time, kept us updated on schedule, and always keeping everything organized at the end of each day, which made the entire process much easier. We are very happy with the final result, and will definitely be reaching out to Shaheen again for any future project.',
  },
  {
    name: 'Bernard Egan',
    meta: '6 reviews · 5 photos · 4 weeks ago',
    service: 'Landscaping',
    quote: 'After several discussions, Shaheen offered suggestions that allowed me to reduce my costs, which was especially appreciated after receiving five estimates from other companies. The quality of the work truly stands out— it’s evident that they use top-notch materials you won’t find at the big box stores.',
  },
  {
    name: 'Theresa Calmusky',
    meta: '3 reviews · 2 photos · 5 weeks ago',
    service: 'Landscaping & fencing',
    quote: 'Everything I asked for was completed exactly as discussed, and the quality of the workmanship exceeded my expectation. The team was professional, reliable, and attentive to detail from start to finish. The quote was very reasonable, and there was no surprises throughout the project.',
  },
  {
    name: 'Simon Khong',
    meta: 'Local Guide · 265 reviews · 9 weeks ago',
    service: 'Retaining walls & stairs',
    quote: 'Shaheen was very upfront about his costs and kept the promises he made throughout the project. Anything damaged during the reno was fixed including the grass. I’d be happy to work with Falcon Contracting again in the future for any major yard projects.',
  },
  {
    name: 'Payam Ds',
    meta: '9 reviews · 20 weeks ago',
    service: 'Garage build',
    quote: 'I recently built a garage with Falcon Contracting Inc. Reasonable price and great quality. Shaheen made sure all our expectations has been met. There was few issues that has been fixed in short period of time.',
  },
  {
    name: 'Andy Brar',
    meta: '10 reviews · 6 photos · 51 weeks ago',
    service: 'Deck construction',
    quote: 'Incredible construction of our new deck! Great lines of communication throughout the entire project. My family and I love our new outdoor space.',
  },
  {
    name: 'Lene Stewart',
    meta: '1 review · 42 weeks ago',
    service: 'Fencing',
    quote: 'I had Falcon Contracting Inc do our fence and they did a great job. Everything Shaheen promised us he did. I would highly recommend him.',
  },
  {
    name: 'Madhumita Mitra',
    meta: '5 reviews · 43 weeks ago',
    service: 'Interior painting',
    quote: 'Shaheen and his team did a wonderful job of painting our house (interior). The work was done patiently with a lot of care. He and his team always displayed flexibility and professionalism. The outcome was excellent.',
  },
];

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Calgary Home Renovation Contractor | Falcon Contracting', description: 'Falcon Contracting helps Calgary-area homeowners plan home renovations, kitchens, bathrooms, basements, additions, suites and structural changes.' },
  '/services/basement-development': { title: 'Basement Development Calgary | Falcon Contracting', description: 'Plan and build a more useful Calgary basement with Falcon Contracting, from layout and framing through finishing details and final cleanup.' },
  '/services/secondary-suites': { title: 'Secondary Suites Calgary | Falcon Contracting', description: 'Build a thoughtful secondary suite in Calgary with practical layouts, durable finishes and a clear residential construction process.' },
  '/services/home-renovations': { title: 'Home Renovations Calgary | Falcon Contracting', description: 'Improve the way your Calgary home works with careful renovation planning, direct communication and dependable residential construction.' },
  '/services/kitchens-bathrooms': { title: 'Kitchen & Bathroom Renovations Calgary', description: 'Create more functional Calgary kitchens and bathrooms with considered layouts, durable materials and careful renovation workmanship.' },
  '/services/garages': { title: 'Garage Construction Calgary | Falcon Contracting', description: 'Add useful, durable garage space to your Calgary property with a construction approach shaped around storage, access and everyday use.' },
  '/services/landscaping': { title: 'Landscaping Construction Calgary | Falcon', description: 'Complete your Calgary property with practical landscaping construction, outdoor spaces, hard-working surfaces and details built for local seasons.' },
  '/services/framing': { title: 'Framing Contractor Calgary | Falcon Contracting', description: 'Start your residential construction project with accurate, dependable framing for basements, suites, renovations and additions in Calgary.' },
  '/services/roofing': { title: 'Roofing Contractor Calgary | Falcon Contracting', description: 'Protect your Calgary home with dependable residential roofing work, clear scope and careful installation from Falcon Contracting.' },
  '/blog': { title: 'Calgary Building Advice | Falcon Field Notes', description: 'Read practical Calgary building advice about basements, secondary suites, renovations and the residential construction decisions before work begins.' },
  '/gallery': { title: 'Residential Project Gallery Calgary | Falcon', description: 'Explore interior renovations, outdoor improvements and residential construction details from Falcon Contracting projects in Calgary.' },
  '/contact': { title: 'Contact a Calgary General Contractor | Falcon', description: 'Tell Falcon Contracting about your Calgary residential construction project and get a clear next step for your basement, suite or renovation.' },
  '/about': { title: 'About Falcon Contracting Inc. | Calgary', description: 'Learn about Falcon Contracting Inc., a Calgary contractor serving homeowners with renovations, garages, landscaping and practical construction expertise.' },
};

type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  article?: boolean;
  schemaType?: 'website' | 'service' | 'article';
  serviceName?: string;
  articleDate?: string;
  articleCategory?: string;
  faqs?: { question: string; answer: string }[];
};

function Seo({ title, description, canonical: canonicalOverride, article = false, schemaType = 'website', serviceName, articleDate, articleCategory, faqs }: SeoProps) {
  const [location] = useLocation();
  useEffect(() => {
    const configuredOrigin = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
    const siteOrigin = (configuredOrigin || window.location.origin).replace(/\/+$/, '');
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    const pageUrl = canonicalOverride || `${siteOrigin}${pathname}`;
    const imageUrl = `${siteOrigin}/og-image.svg`;
    const currentArticle = article ? posts.find((post) => pathname.endsWith(post.slug)) : undefined;
    const resolvedSchemaType = article ? 'article' : schemaType;
    const resolvedTitle = currentArticle?.title || title;
    const resolvedDescription = currentArticle?.seoDescription || description;
    const resolvedArticleDate = articleDate || currentArticle?.datePublished;
    const resolvedArticleCategory = articleCategory || currentArticle?.category;
    
    document.title = resolvedTitle;
    
    const setMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(property ? 'property' : 'name', name); document.head.appendChild(tag); }
      tag.content = content;
    };
    
    setMeta('description', resolvedDescription);
    setMeta('robots', 'index, follow, max-image-preview:large');
    setMeta('og:title', resolvedTitle, true);
    setMeta('og:description', resolvedDescription, true);
    setMeta('og:type', resolvedSchemaType === 'article' ? 'article' : 'website', true);
    setMeta('og:url', pageUrl, true);
    setMeta('og:image', imageUrl, true);
    setMeta('og:image:alt', 'Falcon Contracting Inc. — Calgary residential construction', true);
    setMeta('og:site_name', 'Falcon Contracting Inc.', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', resolvedTitle);
    setMeta('twitter:description', resolvedDescription);
    setMeta('twitter:image', imageUrl);
    setMeta('twitter:image:alt', 'Falcon Contracting Inc. — Calgary residential construction');
    
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = pageUrl;
    
    const businessId = `${siteOrigin}/#business`;
    const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` }];
    
    if (pathname.startsWith('/services/')) {
      breadcrumbs.push({ '@type': 'ListItem', position: 2, name: 'Services', item: `${siteOrigin}/#services` });
      breadcrumbs.push({ '@type': 'ListItem', position: 3, name: serviceName || resolvedTitle.split('|')[0].trim(), item: pageUrl });
    } else if (resolvedSchemaType === 'article') {
      breadcrumbs.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteOrigin}/blog` });
      breadcrumbs.push({ '@type': 'ListItem', position: 3, name: resolvedTitle.split('|')[0].trim(), item: pageUrl });
    } else if (pathname !== '/') {
      breadcrumbs.push({ '@type': 'ListItem', position: 2, name: resolvedTitle.split('|')[0].trim(), item: pageUrl });
    }
    
    const business = {
      '@type': 'GeneralContractor',
      '@id': businessId,
      name: 'Falcon Contracting Inc.',
      description: 'General contractor serving Calgary and surrounding communities.',
      url: `${siteOrigin}/`,
      telephone: phone,
      email,
      foundingDate: '2021',
      logo: `${siteOrigin}/favicon.svg`,
      image: imageUrl,
      address: { '@type': 'PostalAddress', streetAddress: '20 Discovery Ridge Close SW #421', addressLocality: 'Calgary', addressRegion: 'AB', postalCode: 'T3H 5X4', addressCountry: 'CA' },
      areaServed: ['Calgary', 'surrounding communities'],
    };
    
    const pageEntity = resolvedSchemaType === 'service'
      ? { '@type': 'Service', '@id': `${pageUrl}#service`, name: serviceName || resolvedTitle.split('|')[0].trim(), description: resolvedDescription, provider: { '@id': businessId }, areaServed: 'Calgary and surrounding communities', mainEntityOfPage: pageUrl }
      : resolvedSchemaType === 'article'
        ? { '@type': 'BlogPosting', '@id': `${pageUrl}#article`, headline: resolvedTitle.split('|')[0].trim(), description: resolvedDescription, datePublished: resolvedArticleDate, articleSection: resolvedArticleCategory, author: { '@id': businessId }, publisher: { '@id': businessId }, mainEntityOfPage: pageUrl }
        : { '@type': 'WebPage', '@id': `${pageUrl}#webpage`, name: resolvedTitle, description: resolvedDescription, isPartOf: { '@id': `${siteOrigin}/#website` } };
        
    const scriptId = 'falcon-jsonld';
    document.getElementById(scriptId)?.remove();
    const script = document.createElement('script');
    script.id = scriptId; script.type = 'application/ld+json';
    const faqEntity = faqs?.length ? { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) } : null;
    script.text = JSON.stringify({ '@context': 'https://schema.org', '@graph': [business, { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Falcon Contracting Inc.', url: `${siteOrigin}/`, publisher: { '@id': businessId } }, pageEntity, { '@type': 'BreadcrumbList', itemListElement: breadcrumbs }, ...(faqEntity ? [faqEntity] : [])] });
    document.head.appendChild(script);
    
    return () => document.getElementById(scriptId)?.remove();
  }, [title, description, canonicalOverride, article, schemaType, serviceName, articleDate, articleCategory, faqs, location]);
  
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeService, setActiveService] = useState(primaryServices[0].slug);
  const [mobileService, setMobileService] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [location] = useLocation();
  
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileService(null);
    setContactOpen(false);
  }, [location]);
  
  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.95)] backdrop-blur-lg">
      <div className="container-wide relative flex h-20 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-90" data-testid="link-header-logo">
          <img src={falconLogo} alt="Falcon Contracting Inc. logo" width="48" height="48" className="h-11 w-11 rounded-full border-2 border-[hsl(var(--primary))] object-cover object-top" data-testid="img-header-logo" />
          <span className="hidden text-xs font-bold uppercase tracking-[.2em] text-[hsl(var(--foreground))] sm:block">Falcon<br /><span className="font-mono-brand font-normal tracking-[.1em] text-[hsl(var(--muted-foreground))]">Contracting Inc.</span></span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full bg-[hsl(var(--card))] px-1 py-1 shadow-sm lg:flex" aria-label="Primary navigation">
          <div className="relative">
            <button type="button" onClick={() => { setServicesOpen(!servicesOpen); setContactOpen(false); }} className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${servicesOpen ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]'}`} aria-expanded={servicesOpen} aria-haspopup="true" data-testid="button-nav-services">Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} /></button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-[calc(100%+1rem)] z-50 flex w-[650px] -translate-x-1/2 overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl" role="menu" data-testid="menu-services-dropdown">
                <div className="w-[255px] shrink-0 border-r border-[hsl(var(--border))]">
                  <div className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-4">
                    <p className="eyebrow text-[hsl(var(--primary))]">Main services</p>
                    <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Choose a category to explore.</p>
                  </div>
                  <div className="grid p-2">
                    {primaryServices.map((service) => (
                      <button
                        key={service.slug}
                        type="button"
                        onMouseEnter={() => setActiveService(service.slug)}
                        onFocus={() => setActiveService(service.slug)}
                        onClick={() => setActiveService(service.slug)}
                        className={`flex items-center justify-between rounded px-4 py-3 text-left text-sm font-semibold transition-colors ${activeService === service.slug ? 'bg-[hsl(var(--muted))] text-[hsl(var(--primary))]' : 'hover:bg-[hsl(var(--muted))]'}`}
                        aria-expanded={activeService === service.slug}
                        aria-haspopup="menu"
                        data-testid={`button-dropdown-${service.slug}`}
                      >
                        <span>{service.title}</span>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="min-h-[320px] flex-1 p-3">
                  {primaryServices.filter((service) => service.slug === activeService).map((service) => (
                    <div key={service.slug}>
                      <div className="mb-2 flex items-center justify-between border-b border-[hsl(var(--border))] px-3 pb-3 pt-1">
                        <div>
                          <p className="font-display text-xl">{service.title}</p>
                          <p className="mt-1 text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">{service.subservices.length} specialized services</p>
                        </div>
                        <Link href={`/services/${service.slug}`} className="text-[10px] font-bold uppercase tracking-[.12em] text-[hsl(var(--primary))] hover:underline">Overview</Link>
                      </div>
                      <div className="grid">
                        {service.subservices.map((subservice) => (
                          <Link key={subservice.slug} href={`/services/${subservice.slug}`} className="group flex items-center justify-between rounded px-3 py-3 text-sm font-medium transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--primary))]" role="menuitem" data-testid={`link-dropdown-${subservice.slug}`}>
                            <span>{subservice.title}</span>
                            <ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/gallery" className="rounded-full px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-gallery">Gallery</Link>
           <Link href="/about" className="rounded-full px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-about">About</Link>
          <Link href="/blog" className="rounded-full px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-blog">Blog</Link>
          <Link href="/contact" className="rounded-full px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-contact">Contact us</Link>
        </nav>
        <div className="flex items-center gap-4">
          <a href={phoneHref} className="hidden items-center gap-2 text-sm font-bold tracking-wider text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--primary))] xl:flex" data-testid="link-header-phone"><Phone size={16} className="text-[hsl(var(--primary))]" /> {phone}</a>
          <button type="button" onClick={() => { setContactOpen(!contactOpen); setServicesOpen(false); }} className={`hidden items-center gap-2 px-6 py-3 text-[11px] font-extrabold uppercase tracking-[.15em] transition-transform hover:-translate-y-0.5 md:flex ${contactOpen ? 'bg-[hsl(var(--card))] text-[hsl(var(--foreground))]' : 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'}`} aria-expanded={contactOpen} aria-haspopup="dialog" data-testid="button-header-quote">{contactOpen ? 'Close form' : 'Quick Quote'} <ArrowUpRight size={14} /></button>
          <button type="button" onClick={() => setOpen(!open)} className="p-2 lg:hidden text-[hsl(var(--primary))]" aria-label={open ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
        {contactOpen && <div className="absolute right-0 top-[calc(100%+.75rem)] z-50 hidden w-[min(410px,calc(100vw-2rem))] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-2xl md:block" role="dialog" aria-label="Quick quote form" data-testid="header-contact-panel"><QuickQuoteForm idPrefix="header" /></div>}
      </div>
      {open && (
        <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-6 lg:hidden">
          <nav className="container-wide grid gap-2" aria-label="Mobile navigation">
            <button type="button" onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-4 pt-2 text-left font-display text-2xl font-medium" aria-expanded={servicesOpen} data-testid="button-mobile-services">Services <ChevronDown size={22} className={`transition-transform text-[hsl(var(--primary))] ${servicesOpen ? 'rotate-180' : ''}`} /></button>
            {servicesOpen && (
              <div className="grid border-b border-[hsl(var(--border))] pb-3 pt-2" data-testid="menu-mobile-services">
                {primaryServices.map((service) => (
                  <div key={service.slug} className="border-b border-[hsl(var(--border)/.65)] last:border-0">
                    <button type="button" onClick={() => setMobileService(mobileService === service.slug ? null : service.slug)} className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-[hsl(var(--foreground)/.9)]" aria-expanded={mobileService === service.slug} data-testid={`button-mobile-service-${service.slug}`}>
                      {service.title}
                      <ChevronDown size={17} className={`text-[hsl(var(--primary))] transition-transform ${mobileService === service.slug ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileService === service.slug && (
                      <div className="mb-3 grid border-l border-[hsl(var(--primary)/.45)] pl-4">
                        <Link href={`/services/${service.slug}`} className="py-2 text-xs font-bold uppercase tracking-[.12em] text-[hsl(var(--primary))]">View {service.title} overview</Link>
                        {service.subservices.map((subservice) => (
                          <Link key={subservice.slug} href={`/services/${subservice.slug}`} className="flex items-center justify-between py-2.5 text-sm text-[hsl(var(--foreground)/.72)] hover:text-[hsl(var(--primary))]" data-testid={`link-mobile-service-${subservice.slug}`}>{subservice.title}<ArrowUpRight size={14} /></Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            <Link href="/gallery" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-gallery">Gallery</Link>
             <Link href="/about" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-about">About</Link>
            <Link href="/blog" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-blog">Blog</Link>
            <Link href="/contact" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-contact">Contact us</Link>
            <button type="button" onClick={() => setContactOpen(!contactOpen)} className="mt-6 flex items-center justify-center bg-[hsl(var(--primary))] py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))]" aria-expanded={contactOpen} data-testid="button-mobile-quote">Request a Quote <ArrowUpRight size={15} className="ml-2" /></button>
            {contactOpen && <div className="mt-4 border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5" data-testid="mobile-contact-panel"><QuickQuoteForm idPrefix="mobile" /></div>}
          </nav>
        </div>
      )}
    </header>
  );
}

function QuickQuoteForm({ idPrefix }: { idPrefix: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const form = new FormData(event.currentTarget);
    const missing = ['name', 'phone', 'projectType'].some((field) => !String(form.get(field) ?? '').trim());
    if (missing) {
      event.preventDefault();
      setError(true);
      setSubmitted(false);
      return;
    }
    setError(false);
  };

  if (submitted) {
    return <div className="py-3" data-testid={`status-${idPrefix}-quick-quote-success`}><Check size={28} className="text-[hsl(var(--primary))]" /><h3 className="mt-5 font-display text-2xl">Thanks — we have the basics.</h3><p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Falcon can take the conversation from here. For anything urgent, call <a href={phoneHref} className="font-semibold text-[hsl(var(--primary))] underline">{phone}</a>.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-[10px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))] underline underline-offset-4" data-testid={`button-${idPrefix}-send-another-quote`}>Send another note</button></div>;
  }

  return <form name="quick-quote" method="POST" action="/" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className="grid gap-3" noValidate>
    <input type="hidden" name="form-name" value="quick-quote" />
    <input type="hidden" name="bot-field" />
    <div className="mb-2"><p className="eyebrow">Start a project conversation</p><p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Tell us the basics and we’ll help you find the next useful step.</p></div>
    <input name="name" placeholder="Your name" required aria-label="Your name" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.7)] focus:border-[hsl(var(--primary))]" data-testid={`input-${idPrefix}-quick-quote-name`} />
    <input name="phone" type="tel" placeholder="Phone number" required aria-label="Phone number" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.7)] focus:border-[hsl(var(--primary))]" data-testid={`input-${idPrefix}-quick-quote-phone`} />
    <select name="projectType" defaultValue="" required aria-label="Project type" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none focus:border-[hsl(var(--primary))]" data-testid={`select-${idPrefix}-quick-quote-project`}><option value="" disabled>What are you planning?</option>{primaryServices.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select>
    {error && <p className="text-xs text-[hsl(var(--destructive))]" data-testid={`status-${idPrefix}-quick-quote-error`}>Please add your name, phone number and project type.</p>}
    <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2 bg-[hsl(var(--primary))] px-4 py-3 text-[11px] font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))]" data-testid={`button-${idPrefix}-submit-quick-quote`}>Send project note <ArrowUpRight size={14} /></button>
    <Link href="/contact" className="text-center text-[10px] font-semibold uppercase tracking-[.1em] text-[hsl(var(--muted-foreground))] underline underline-offset-4" data-testid={`link-${idPrefix}-full-project-form`}>Open the full project form</Link>
  </form>;
}

function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <div className="container-wide grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <img src={falconWordmark} alt="Falcon Contracting Inc. logo" width="1000" height="343" loading="lazy" className="mb-8 h-auto w-56 max-w-full object-contain object-left invert" data-testid="img-footer-logo" />
          <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Compact, capable, and grounded residential construction for Calgary homeowners. A clear conversation from the first call to the final detail.</p>
        </div>
        <div>
          <p className="eyebrow mb-6">Explore</p>
          <div className="grid gap-4 text-sm font-medium">
            {primaryServices.map(service => (
               <Link key={service.slug} href={`/services/${service.slug}`} className="transition-colors hover:text-[hsl(var(--primary))]" data-testid={`link-footer-${service.slug}`}>{service.title}</Link>
            ))}
            <Link href="/gallery" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-gallery">Gallery</Link>
             <Link href="/about" className="transition-colors hover:text-[hsl(var(--primary))]">About Falcon</Link>
            <Link href="/contact" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-contact-page">Contact us</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-6">Talk to Falcon</p>
          <div className="grid gap-5 text-sm font-medium">
            <a href={phoneHref} className="flex items-center gap-3 text-lg transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-phone"><Phone size={18} className="text-[hsl(var(--primary))]" /> {phone}</a>
            <a href={emailHref} className="flex items-center gap-3 transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-email"><Mail size={18} className="shrink-0 text-[hsl(var(--primary))]" /> {email}</a>
            <p className="flex items-start gap-3 leading-relaxed text-[hsl(var(--muted-foreground))]"><MapPin size={18} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />{address}</p>
            <Link href="/contact" className="mt-3 inline-flex w-fit items-center gap-2 border-b-2 border-[hsl(var(--primary))] pb-1 text-sm font-bold uppercase tracking-wider text-[hsl(var(--primary))]" data-testid="link-footer-contact">Start a project <ArrowRight size={15} /></Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[hsl(var(--border))]">
        <div className="container-wide flex flex-col justify-between gap-4 py-6 text-[10px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))] sm:flex-row">
          <span>© {new Date().getFullYear()} Falcon Contracting Inc.</span>
          <span>Calgary & surrounding communities</span>
        </div>
      </div>
    </footer>
  );
}

function PhotoLightbox({ photo, onClose }: { photo: typeof galleryItems[number]; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10" role="dialog" aria-modal="true" aria-label={`Enlarged photo: ${photo.title}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <button type="button" onClick={onClose} className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-8 md:top-8" aria-label="Close photo" data-testid="button-lightbox-close"><X size={24} /></button>
      <div className="relative flex max-h-full max-w-full flex-col">
        <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} className="max-h-[85vh] w-auto max-w-full object-contain" />
        <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <p className="font-display text-xl text-white md:text-2xl">{photo.title}</p>
          <p className="font-mono-brand text-[10px] uppercase tracking-[.15em] text-white/60">{photo.label}</p>
        </div>
      </div>
    </div>
  );
}

function CtaBand() {
  return (
    <section className="border-y border-[hsl(var(--primary)/.2)] bg-[hsl(var(--background))] bg-noise py-20 text-center md:py-28">
      <div className="container-wide max-w-3xl">
        <div className="mx-auto mb-8 h-12 w-12 rounded-full border-2 border-[hsl(var(--primary))] p-3">
          <Hammer className="h-full w-full text-[hsl(var(--primary))]" />
        </div>
        <h2 className="mb-6 font-display text-4xl font-medium tracking-tight md:text-5xl">Ready to talk details?</h2>
        <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-[hsl(var(--muted-foreground))]">Tell us about your home, your ideas, and the space you're looking to change. We’ll help you find a clear, practical next step.</p>
        <Link href="/contact" className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-8 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1">Start the conversation <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="reviews" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] py-20 md:py-24">
      <div className="container-wide">
        <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex gap-1 text-[hsl(var(--primary))]">
          <Star className="fill-current" size={28} />
          <Star className="fill-current" size={28} />
          <Star className="fill-current" size={28} />
          <Star className="fill-current" size={28} />
          <StarHalf className="fill-current text-[hsl(var(--primary))]" size={28} />
        </div>
        <h2 className="mb-4 font-display text-4xl font-medium md:text-5xl">4.5 out of 5 stars</h2>
        <p className="eyebrow mb-8">Based on 51 verified Google Reviews</p>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))] md:text-xl">Read our verified Google Reviews to see what Calgary homeowners say about their experience working with Falcon Contracting.</p>
        <a href="https://www.google.com/search?q=Falcon+Contracting+Inc.+Calgary" target="_blank" rel="noopener noreferrer" className="mt-10 flex items-center gap-2 border-b-2 border-[hsl(var(--primary))] pb-1 text-sm font-bold uppercase tracking-widest text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--primary))]">
          View all Google Reviews <ExternalLink size={15} className="mb-1" />
        </a>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredReviews.map((review) => (
            <article key={review.name} className="flex flex-col border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 text-left transition-colors hover:border-[hsl(var(--primary)/.55)] md:p-7">
              <div className="mb-6 flex items-center justify-between gap-4">
                <Quote size={22} className="text-[hsl(var(--primary))]" />
                <div className="flex gap-0.5 text-[hsl(var(--primary))]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={13} className="fill-current" />)}
                </div>
              </div>
              <p className="flex-1 text-sm leading-7 text-[hsl(var(--foreground)/.82)]">“{review.quote}”</p>
              <div className="mt-7 border-t border-[hsl(var(--border))] pt-5">
                <p className="font-display text-lg">{review.name}</p>
                <p className="mt-1 font-mono-brand text-[9px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">{review.meta}</p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))]">{review.service}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/'].title} description={pageMeta['/'].description} canonical="https://falconcontractinginc.com/" />
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-[hsl(var(--border))] py-16 md:py-20">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-[hsl(var(--primary)/.16)]" />
          <div className="pointer-events-none absolute -right-8 -top-10 h-72 w-72 rounded-full border border-[hsl(var(--primary)/.08)]" />
          <div className="container-wide relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_.75fr]">
            <div className="reveal">
              <p className="eyebrow mb-6">Calgary, Alberta</p>
              <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[5.5rem]">
                Grounded, capable residential <span className="text-[hsl(var(--primary))] italic">construction.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Falcon Contracting specializes in home renovations, basements, landscaping, and garages. We build practical spaces that work for the people living in them.</p>
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <Link href="/contact" className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-8 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1" data-testid="button-home-hero-cta">Request a Calgary quote <ArrowUpRight size={15} /></Link>
                <a href="#services" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[hsl(var(--foreground))]" data-testid="link-hero-services">See what we build <ArrowDownRight size={15} className="text-[hsl(var(--primary))]" /></a>
              </div>
            </div>
            <div className="relative border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-2xl md:p-8 reveal reveal-d2">
              <QuickQuoteForm idPrefix="hero" />
              <div className="mt-6 flex justify-end"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-center text-[9px] font-extrabold uppercase leading-3 tracking-[.1em] text-[hsl(var(--primary-foreground))]">Calgary<br />built</div></div>
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-20 md:py-24">
          <div className="container-wide grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow mb-5">Calgary renovation services</p>
              <h2 className="font-display text-4xl font-medium md:text-5xl">Plan the rooms—and structural changes—that make home work better.</h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[hsl(var(--muted-foreground))]">From a focused kitchen or bathroom to a basement, addition, suite or open-concept change, Falcon helps Calgary-area homeowners connect the existing home, intended use and construction scope.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Home renovations', 'home-renovations'], ['Kitchen renovations', 'kitchen-renovations'], ['Bathroom renovations', 'bathroom-renovations'], ['Basement development', 'basement-development'],
                ['Home additions', 'home-additions'], ['Secondary suites', 'secondary-suites'], ['Load-bearing wall removal', 'load-bearing-wall-removal'],
              ].map(([label, slug]) => <Link key={slug} href={`/services/${slug}`} className="group flex items-center justify-between border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-4 text-sm font-semibold transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]">{label}<ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></Link>)}
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-20 md:py-24">
          <div className="container-wide">
            <p className="eyebrow mb-5">A simple process</p>
            <h2 className="font-display text-4xl font-medium md:text-5xl">From first consultation to final walkthrough.</h2>
            <div className="mt-10 grid gap-px bg-[hsl(var(--border))] md:grid-cols-4">
              {['Consultation: discuss your home, priorities and questions.', 'Scope: review conditions and define the work to plan.', 'Construction: coordinate the work and keep communication direct.', 'Final walkthrough: review the completed space together.'].map((step, index) => <div key={step} className="bg-[hsl(var(--background))] p-7"><p className="font-mono-brand text-xs text-[hsl(var(--primary))]">0{index + 1}</p><p className="mt-5 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{step}</p></div>)}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <div className="mb-16 md:flex md:items-end md:justify-between">
              <div>
                <p className="eyebrow mb-4">Core Focus</p>
                <h2 className="font-display text-4xl font-medium tracking-tight md:text-5xl">What we build.</h2>
              </div>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[hsl(var(--muted-foreground))] md:mt-0 md:text-right">Careful planning, structural integrity, and honest finishes. Our main disciplines of work in Calgary.</p>
            </div>
            <div className="grid gap-px bg-[hsl(var(--border))] sm:grid-cols-2 lg:grid-cols-4">
              {primaryServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link key={service.slug} href={`/services/${service.slug}`} className="group relative bg-[hsl(var(--background))] p-8 transition-colors hover:bg-[hsl(var(--card))]" data-testid={`link-home-service-${service.slug}`}>
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm bg-[hsl(var(--primary)/.1)] text-[hsl(var(--primary))] transition-transform group-hover:scale-110">
                      <Icon size={24} />
                    </div>
                    <p className="font-mono-brand mb-4 text-[10px] font-bold text-[hsl(var(--muted-foreground))]">{service.number}</p>
                    <h3 className="mb-3 font-display text-2xl font-medium">{service.title}</h3>
                    <p className="mb-8 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{service.short}</p>
                    <div className="absolute bottom-8 right-8 text-[hsl(var(--primary))] opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100">
                      <ArrowUpRight size={20} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] py-20 md:py-28">
          <div className="container-wide">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <div>
                <p className="eyebrow mb-5">Why choose Falcon</p>
                <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">Your trusted partner for construction and renovation in Calgary.</h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[hsl(var(--muted-foreground))]">At Falcon Contracting Inc., we specialize in delivering seamless construction and renovation projects throughout Calgary. Our dedicated team manages every detail from start to finish, guaranteeing your project is completed with exceptional quality, on-time, and within your budget.</p>
              </div>
              <div className="grid gap-px bg-[hsl(var(--border))] sm:grid-cols-2">
                {[
                  { title: 'Expert craftsmanship & quality', body: 'Our highly skilled team and network of trusted professionals ensure every detail of your project meets the highest standards of quality. We build to last.' },
                  { title: 'Customer-focused service', body: 'Your satisfaction is our priority. We maintain transparent communication and work closely with you to ensure your vision is realized exactly as you imagined.' },
                  { title: 'On-time, on-budget delivery', body: 'We are known for our meticulous project management. This means we complete your project efficiently, punctually, and without unexpected costs.' },
                  { title: "Calgary's trusted contractor", body: 'We are a licensed and fully insured Calgary-based company. Our reputation is built on reliability, trust, and a long history of successful projects.' },
                ].map((item) => (
                  <div key={item.title} className="bg-[hsl(var(--background))] p-7 md:p-8">
                    <h3 className="font-display text-2xl font-medium">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-10 grid gap-4 border-t border-[hsl(var(--border))] pt-8 sm:grid-cols-3">
              {[
                ['Free consultation', 'We offer a free, no-obligation consultation before starting any project.'],
                ['Custom design', 'We design every project based on your unique needs and style.'],
                ['Professional installation', 'Our team uses proven methods for careful, efficient installation.'],
              ].map(([title, body]) => (
                <div key={title} className="border-l border-[hsl(var(--primary)/.55)] pl-5">
                  <p className="text-sm font-bold uppercase tracking-[.12em]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReviewsSection />

        {/* GALLERY TEASER */}
        <section className="border-t border-[hsl(var(--border))] py-24 md:py-32">
          <div className="container-wide">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-4">Our Work</p>
                <h2 className="font-display text-4xl font-medium tracking-tight md:text-5xl">Recent projects.</h2>
              </div>
              <Link href="/gallery" className="flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 text-xs font-bold uppercase tracking-widest text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--primary))]">View full gallery <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {galleryItems.slice(0, 4).map((item, idx) => (
                <Link key={idx} href="/gallery" className="group relative aspect-[4/5] overflow-hidden bg-[hsl(var(--card))]">
                  <img src={item.image} alt={item.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-display text-lg text-white">{item.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function ServicePage({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound />;
  const content = serviceContent[slug];
  const legacyPageKey: Record<string, 'renovation' | 'landscaping-service' | 'detached-garage-calgary'> = {
    'home-renovations': 'renovation',
    landscaping: 'landscaping-service',
    garages: 'detached-garage-calgary',
  };
  const legacyPageSlug = legacyPageKey[slug];
  const legacyServicePage = legacyPageSlug ? legacyPages[legacyPageSlug] : undefined;
  const parentService = primaryServices.find((item) => item.slug === slug || item.subservices.some((subservice) => subservice.slug === slug));
  const isPrimaryService = parentService?.slug === slug;
  
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={content?.seo?.title || `${service.title} Calgary | Falcon Contracting`} description={content?.seo?.description || service.short} canonical={content?.seo?.canonical} schemaType="service" serviceName={service.title} faqs={content?.faqs} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-16 md:py-24">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{parentService && !isPrimaryService ? `${parentService.title} · ` : ''}{service.number}</p>
            <h1 className="mb-8 font-display text-5xl font-medium tracking-tight md:text-7xl">{service.title}.</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))] md:text-xl">{service.short}</p>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="container-wide grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow mb-5">The Falcon approach</p>
              <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">Clear thinking.<br />Careful building.</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-[hsl(var(--muted-foreground))]">{content?.intro ?? `Falcon brings a careful, disciplined approach to ${service.title.toLowerCase()}, with clear planning and a practical construction scope.`}</p>
            </div>
            <div>
              <div className="grid gap-9">
                {(content?.sections ?? [
                  { title: 'Built for Calgary', body: 'Every structural change, finish and material choice is considered for the way homes are lived in here. We prioritize longevity, function and a clear construction process.' },
                  { title: 'The next useful step', body: 'We start with a direct conversation about the existing conditions, the intended result and the sequence of work required to get there.' },
                ]).map((section) => <div key={section.title} className="border-l border-[hsl(var(--primary)/.55)] pl-6"><h3 className="font-display text-2xl font-medium">{section.title}</h3><p className="mt-3 text-base leading-7 text-[hsl(var(--muted-foreground))]">{section.body}</p></div>)}
              </div>
              {content && <div className="mt-10 border-t border-[hsl(var(--border))] pt-8"><p className="eyebrow mb-5">Project scope can include</p><div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{content.scope.map((item) => <div key={item} className="flex items-start gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-[hsl(var(--primary))]" /><span>{item}</span></div>)}</div></div>}
              <Link href="/contact" className="mt-10 inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))]" data-testid={`link-${slug}-discuss-project`}>Discuss your project <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>
        {(content?.process || content?.checklist) && (
          <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-16 md:py-20">
            <div className="container-wide grid gap-12 lg:grid-cols-2">
              {content.process && <div><p className="eyebrow mb-5">How we approach the work</p><h2 className="font-display text-3xl font-medium">A clear project path.</h2><ol className="mt-7 grid gap-4">{content.process.map((step, index) => <li key={step} className="flex gap-4 border-l border-[hsl(var(--primary)/.55)] pl-4 text-sm leading-6 text-[hsl(var(--muted-foreground))]"><span className="font-mono-brand text-xs text-[hsl(var(--primary))]">{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div>}
              {content.checklist && <div><p className="eyebrow mb-5">Planning checklist</p><h2 className="font-display text-3xl font-medium">Useful items to consider.</h2><ul className="mt-7 grid gap-4">{content.checklist.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]"><Check size={16} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />{item}</li>)}</ul></div>}
            </div>
          </section>
        )}
        {content?.gallery?.length ? <section className="border-t border-[hsl(var(--border))] py-16 md:py-20"><div className="container-wide"><p className="eyebrow mb-5">Related work</p><h2 className="font-display text-3xl font-medium">A look at the details.</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{content.gallery.map((item) => <figure key={item.alt} className="overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))]"><img src={item.image} alt={item.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" /><figcaption className="p-4 font-mono-brand text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">{item.label}</figcaption></figure>)}</div></div></section> : null}
        {content?.faqs && <section className="border-t border-[hsl(var(--border))] py-16 md:py-20"><div className="container-wide max-w-4xl"><p className="eyebrow mb-5">Questions Calgary homeowners ask</p><h2 className="font-display text-3xl font-medium md:text-4xl">Frequently asked questions.</h2><div className="mt-8 grid gap-4">{content.faqs.map((faq) => <article key={faq.question} className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"><h3 className="font-display text-xl">{faq.question}</h3><p className="mt-3 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{faq.answer}</p></article>)}</div></div></section>}
        <section className="border-t border-[hsl(var(--border))] py-16 md:py-20">
          <div className="container-wide grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div><p className="eyebrow mb-5">Request a quote</p><h2 className="font-display text-4xl font-medium">Tell us about your Calgary project.</h2><p className="mt-5 max-w-xl leading-7 text-[hsl(var(--muted-foreground))]">Share the basics of your project and a way to reach you. Falcon can help identify a practical next step.</p></div>
            <div className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"><QuickQuoteForm idPrefix={`${slug}-service`} /></div>
          </div>
        </section>
        {legacyServicePage && (
          <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.5)] py-16 md:py-20">
            <div className="container-wide max-w-3xl">
              <p className="eyebrow mb-6">More from Falcon</p>
              <div className="prose prose-invert prose-p:text-[hsl(var(--muted-foreground))] prose-headings:font-display prose-headings:text-[hsl(var(--foreground))] prose-a:text-[hsl(var(--primary))] max-w-none" dangerouslySetInnerHTML={{ __html: legacyServicePage.html }} />
            </div>
          </section>
        )}
        {parentService && (
          <section className="border-t border-[hsl(var(--border))] py-16 md:py-20">
            <div className="container-wide">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="eyebrow mb-4">{isPrimaryService ? 'Specialized services' : `More ${parentService.title.toLowerCase()} services`}</p>
                  <h2 className="font-display text-3xl font-medium md:text-4xl">{isPrimaryService ? `Explore ${parentService.title.toLowerCase()}.` : 'Continue exploring.'}</h2>
                </div>
                {!isPrimaryService && <Link href={`/services/${parentService.slug}`} className="border-b border-[hsl(var(--primary))] pb-1 text-xs font-bold uppercase tracking-widest hover:text-[hsl(var(--primary))]">View category overview</Link>}
              </div>
              <div className="grid gap-px bg-[hsl(var(--border))] sm:grid-cols-2 lg:grid-cols-4">
                {parentService.subservices.filter((subservice) => subservice.slug !== slug).map((subservice) => (
                  <Link key={subservice.slug} href={`/services/${subservice.slug}`} className="group flex min-h-40 flex-col justify-between bg-[hsl(var(--background))] p-6 transition-colors hover:bg-[hsl(var(--card))]" data-testid={`link-related-${subservice.slug}`}>
                    <p className="font-mono-brand text-[9px] uppercase tracking-[.12em] text-[hsl(var(--primary))]">{subservice.number}</p>
                    <div className="mt-8 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl">{subservice.title}</h3>
                        <p className="mt-2 text-xs leading-5 text-[hsl(var(--muted-foreground))]">{subservice.short}</p>
                      </div>
                      <ArrowUpRight size={17} className="shrink-0 text-[hsl(var(--primary))] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function Blog() {
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/blog'].title} description={pageMeta['/blog'].description} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">Field Notes</p>
            <h1 className="mb-6 font-display text-5xl font-medium tracking-tight md:text-7xl">Calgary building advice.</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Practical insights on basements, renovations, suites, and the construction decisions that happen before work begins.</p>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link key={post.slug} href={`/${post.slug}`} className="group flex h-full flex-col border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 transition-colors hover:border-[hsl(var(--primary)/.5)]">
                  <p className="font-mono-brand mb-4 text-[10px] uppercase tracking-[.15em] text-[hsl(var(--primary))]">{post.category} · {post.date}</p>
                  <h2 className="mb-4 font-display text-2xl font-medium transition-colors group-hover:text-[hsl(var(--primary))]">{post.title}</h2>
                  <p className="mb-8 flex-1 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{post.excerpt}</p>
                  <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Article() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((item) => item.slug === slug);
  const [html, setHtml] = useState<string | null>(null);
  const [bodyError, setBodyError] = useState(false);

  useEffect(() => {
    let active = true;
    setHtml(null);
    setBodyError(false);
    void import('@/data/legacyArticleBodies')
      .then(({ legacyArticleBodies }) => {
        if (active) setHtml(legacyArticleBodies[slug] ?? '');
      })
      .catch(() => {
        if (active) setBodyError(true);
      });
    return () => { active = false; };
  }, [slug]);

  if (!post) return <NotFound />;
  
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={`${post.title} | Falcon Field Notes`} description={post.excerpt} article />
      <Header />
      <main>
        <article>
          <section className="border-b border-[hsl(var(--border))] py-20 md:py-32">
            <div className="container-wide max-w-4xl text-center">
              <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{post.category} <span className="mx-2 text-[hsl(var(--muted-foreground))]">/</span> {post.date}</p>
              <h1 className="mx-auto mb-8 max-w-3xl font-display text-4xl font-medium tracking-tight md:text-6xl">{post.title}</h1>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">{post.excerpt}</p>
            </div>
          </section>
          <section className="py-20 md:py-28">
            <div className="container-wide max-w-3xl">
              <div className="prose prose-invert prose-p:text-[hsl(var(--muted-foreground))] prose-headings:font-display prose-a:text-[hsl(var(--primary))] max-w-none">
                {bodyError ? (
                  <p>We could not load this article. Please refresh the page or contact Falcon Contracting for help.</p>
                ) : html === null ? (
                  <p aria-live="polite">Loading article…</p>
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: html }} />
                )}
              </div>
            </div>
          </section>
        </article>
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function About() {
  const about = legacyPages['about-us'];
  const home = legacyPages.home;
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/about'].title} description={pageMeta['/about'].description} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6">About Falcon</p>
            <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">A practical partner for Calgary homes.</h1>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide max-w-3xl">
            <div className="prose prose-invert prose-p:text-[hsl(var(--muted-foreground))] prose-headings:font-display prose-headings:text-[hsl(var(--foreground))] prose-a:text-[hsl(var(--primary))] max-w-none" dangerouslySetInnerHTML={{ __html: about?.html || home?.html || '' }} />
          </div>
        </section>
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<typeof galleryItems[number] | null>(null);
  const closeLightbox = () => setSelectedPhoto(null);

  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/gallery'].title} description={pageMeta['/gallery'].description} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide grid gap-10 md:grid-cols-[1fr_.8fr] md:items-end">
            <div>
              <p className="eyebrow mb-4 text-[hsl(var(--primary))]">The Falcon gallery</p>
              <h1 className="max-w-4xl font-display text-5xl font-medium tracking-tight md:text-7xl">Built to be lived in.</h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">A growing look at the spaces, details and construction conversations behind Falcon Contracting’s work in Calgary.</p>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item, index) => (
                <div key={item.label} className={index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}>
                  <button type="button" onClick={() => setSelectedPhoto(item)} className={`group relative block w-full overflow-hidden bg-[hsl(var(--card))] text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[hsl(var(--primary))] ${index === 0 ? 'min-h-[400px]' : 'min-h-[300px]'}`} aria-label={`View ${item.title} larger`} data-testid={`button-gallery-photo-${index}`}>
                    <img src={item.image} alt={item.alt} width={item.width} height={item.height} loading={index === 0 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <p className="absolute bottom-5 left-6 font-mono-brand text-[10px] font-bold uppercase tracking-[.15em] text-white/80">{item.label}</p>
                    <div className="absolute right-6 top-6 rounded-full bg-black/40 p-2 text-white/80 backdrop-blur-md transition-transform group-hover:scale-110">
                      <ArrowUpRight size={18} />
                    </div>
                  </button>
                  <div className="border-x border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-6 py-5">
                    <p className="font-display text-xl">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
      <Footer />
      {selectedPhoto && <PhotoLightbox photo={selectedPhoto} onClose={closeLightbox} />}
    </div>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const form = new FormData(event.currentTarget);
    const required = ['name', 'email', 'phone', 'projectType', 'message'];
    const missing = required.filter((field) => !String(form.get(field) ?? '').trim());
    if (missing.length > 0) {
      event.preventDefault();
      setErrors(missing);
      setSubmitted(false);
      return;
    }
    setErrors([]);
  };

  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/contact'].title} description={pageMeta['/contact'].description} />
      <Header />
      <main>
        <section className="py-20 md:py-32">
          <div className="container-wide grid gap-16 lg:grid-cols-[.8fr_1fr]">
            <div>
              <p className="eyebrow mb-4">Contact Falcon</p>
              <h1 className="mb-6 font-display text-5xl font-medium tracking-tight md:text-6xl">Start a project conversation.</h1>
              <p className="mb-12 max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Tell us the shape of your project and we’ll outline the logical next step. Good construction starts with a clear plan.</p>
              <div className="grid gap-6 border-l-2 border-[hsl(var(--primary))] pl-6">
                <div>
                  <p className="mb-1 font-mono-brand text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Phone</p>
                  <a href={phoneHref} className="text-xl font-medium transition-colors hover:text-[hsl(var(--primary))]">{phone}</a>
                </div>
                <div>
                  <p className="mb-1 font-mono-brand text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Email</p>
                  <a href={emailHref} className="text-base font-medium transition-colors hover:text-[hsl(var(--primary))]">{email}</a>
                </div>
                <div>
                  <p className="mb-1 font-mono-brand text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Office (By appointment)</p>
                  <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[200px]">{address}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-[hsl(var(--card))] p-8 md:p-12 border border-[hsl(var(--border))]">
              {submitted ? (
                <div className="flex h-full flex-col justify-center text-center py-10" data-testid="status-form-success">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary)/.1)] text-[hsl(var(--primary))]">
                    <Check size={32} />
                  </div>
                  <h2 className="mb-4 font-display text-3xl font-medium">Message received.</h2>
                  <p className="mx-auto max-w-sm text-base leading-relaxed text-[hsl(var(--muted-foreground))]">Thanks for reaching out. We will review the details and respond shortly to discuss the next step.</p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-8 text-xs font-bold uppercase tracking-widest text-[hsl(var(--primary))] underline underline-offset-4">Send another note</button>
                </div>
              ) : (
                <form name="project-inquiry" method="POST" action="/" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className="grid gap-6" noValidate>
                  <input type="hidden" name="form-name" value="project-inquiry" />
                  <input type="hidden" name="bot-field" />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field name="name" label="Full name" placeholder="First Last" required errors={errors} />
                    <Field name="phone" label="Phone number" placeholder="587-000-0000" type="tel" required errors={errors} />
                  </div>
                  <Field name="email" label="Email address" placeholder="name@example.com" type="email" required errors={errors} />
                  
                  <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    Project type <span className="text-[hsl(var(--primary))]">*</span>
                    <select name="projectType" defaultValue="" className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('projectType') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="select-project-type">
                      <option value="" disabled>Select a service</option>
                      {primaryServices.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}
                    </select>
                  </label>
                  
                  <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    Tell us about the project <span className="text-[hsl(var(--primary))]">*</span>
                    <textarea name="message" rows={5} placeholder="What are you hoping to change?" className={`resize-y border bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('message') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="textarea-project-message" />
                  </label>
                  
                  {errors.length > 0 && <p className="text-sm text-[hsl(var(--destructive))]" data-testid="status-form-error">Please fill in all required fields before sending.</p>}
                  
                  <button type="submit" className="group mt-2 inline-flex w-full items-center justify-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-0.5 sm:w-auto sm:justify-start" data-testid="button-submit-quote">
                    Send project note <ArrowUpRight size={15} />
                  </button>
                  <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Your message will be sent securely to Falcon Contracting. We’ll be in touch to discuss the next step.</p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Field({ name, label, placeholder, type = 'text', required = false, errors }: { name: string; label: string; placeholder: string; type?: string; required?: boolean; errors: string[] }) {
  return (
    <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
      {label}{required && <span className="text-[hsl(var(--primary))]">*</span>}
      <input name={name} type={type} placeholder={placeholder} required={required} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.5)] focus:border-[hsl(var(--primary))] ${errors.includes(name) ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid={`input-${name}`} />
    </label>
  );
}

function Router() {
  const [location] = useLocation();
  const serviceSlug = location.replace('/services/', '');
  return (
    <ErrorBoundary resetKey={location}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services/basement-development"><ServicePage slug="basement-development" /></Route>
        <Route path="/services/secondary-suites"><ServicePage slug="secondary-suites" /></Route>
        <Route path="/services/home-renovations"><ServicePage slug="home-renovations" /></Route>
        <Route path="/services/kitchens-bathrooms"><ServicePage slug="kitchens-bathrooms" /></Route>
        <Route path="/services/garages"><ServicePage slug="garages" /></Route>
        <Route path="/services/landscaping"><ServicePage slug="landscaping" /></Route>
        <Route path="/services/framing"><ServicePage slug="framing" /></Route>
        <Route path="/services/roofing"><ServicePage slug="roofing" /></Route>
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={Article} />
        <Route path="/about" component={About} />
        <Route path="/about-us" component={About} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/renovation"><ServicePage slug="home-renovations" /></Route>
        <Route path="/landscaping-service"><ServicePage slug="landscaping" /></Route>
        <Route path="/detached-garage-calgary"><ServicePage slug="garages" /></Route>
        <Route path="/contact-us" component={Contact} />
        <Route path="/projects" component={Gallery} />
        <Route path="/portfolio/kitchen-renovation"><ServicePage slug="kitchen-renovations" /></Route>
        <Route path="/portfolio/house-addition"><ServicePage slug="home-additions" /></Route>
        <Route path="/portfolio/basement-development"><ServicePage slug="basement-development" /></Route>
        <Route path="/portfolio/load-bearing-wall-removal"><ServicePage slug="load-bearing-wall-removal" /></Route>
        <Route path="/portfolio/bathroom-renovation"><ServicePage slug="bathroom-renovations" /></Route>
        <Route path="/portfolio/paving-stone"><ServicePage slug="paving-stones" /></Route>
        <Route path="/portfolio/fence"><ServicePage slug="fence-installations" /></Route>
        <Route path="/portfolio/deck"><ServicePage slug="deck-building" /></Route>
        <Route path="/portfolio/pergola"><ServicePage slug="custom-pergolas" /></Route>
        <Route path="/portfolio/concrete"><ServicePage slug="concrete-services" /></Route>
        <Route path="/portfolio/retaining-wall"><ServicePage slug="retaining-walls" /></Route>
        <Route path="/portfolio/accessory-residential-building"><ServicePage slug="accessory-residential-buildings" /></Route>
        <Route path="/portfolio/detached-garage-portfolio"><ServicePage slug="detached-garage-builds" /></Route>
        <Route path="/services/:slug"><ServicePage slug={serviceSlug} /></Route>
        <Route path="/:slug" component={Article} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
