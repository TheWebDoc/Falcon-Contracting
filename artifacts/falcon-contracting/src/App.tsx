import { useEffect, useState, type ReactNode } from 'react';
import { useForm, useFormContext } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter, type BaseLocationHook } from 'wouter';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, Clock3, Hammer, House, Mail, MapPin, Menu, Phone, Ruler, ShieldCheck, Star, X, ExternalLink } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { GoogleReviewsWidget } from '@/components/google-reviews-widget';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { legacyPages } from '@/data/legacyPages';
import { legacyPosts } from '@/data/legacyPostMetadata';
import { featuredArticle, featuredArticleBody } from '@/data/featuredArticle';
import { calgaryBasementArticle, calgaryBasementArticleBody } from '@/data/calgaryBasementArticle';
import { bathroomPlanningArticle, bathroomPlanningArticleBody } from '@/data/bathroomPlanningArticle';
import { kitchenPlanningArticle, kitchenPlanningArticleBody } from '@/data/kitchenPlanningArticle';
import { basementFinishingArticle, basementFinishingArticleBody } from '@/data/basementFinishingArticle';
import { articleSeoTitles } from '@/data/articleSeoTitles';
import { homeAdditionPlanningArticle, homeAdditionPlanningArticleBody } from '@/data/homeAdditionPlanningArticle';
import { accessibleBasementArticle, accessibleBasementArticleBody } from '@/data/accessibleBasementArticle';
import { renovationProjectPhotos } from '@/data/renovationProjectPhotos';
import { garageProjectPhotos } from '@/data/garageProjectPhotos';
import { wallRemovalProjectPhotos } from '@/data/wallRemovalProjectPhotos';
import { kitchenProjectPhotos } from '@/data/kitchenProjectPhotos';
import { homeAdditionProjectPhotos } from '@/data/homeAdditionProjectPhotos';
import { basementProjectPhotos } from '@/data/basementProjectPhotos';
import { ServiceHeroPhoto, ServiceApproachPhoto, getServicePhotos } from '@/components/service-photos';
import { ServiceProjectCarousel, type ProjectSlide } from '@/components/service-project-carousel';
import { GalleryLightbox } from '@/components/gallery-lightbox';
import { bathroomProjectPhotos } from '@/data/bathroomProjectPhotos';

// Asset Imports
import falconLogo from '@assets/falcon-header-logo.png';
import falconWordmark from '@assets/falcon-contracting-full-wordmark.webp';
import falconKitchen from '@assets/falcon2_1787964570371.webp';
import falconLivingRoom from '@assets/Falcon3_1787964656305.webp';
import heroLivingRoom from '@assets/unnamed_89_hero_sharp.png';
import falconDeck from '@assets/falcon4_1787964676730.webp';
import falconExterior from '@assets/falcon6_1787964708171.webp';
import patioPaversAerial from '@assets/PXL_20250609_221959473_1788206953307.webp';
import patioPaversFinished from '@assets/20250605_200900_1788206982005.webp';
import patioPaversGarden from '@assets/PXL_20250609_221615345_1788206995349.webp';
import frontLandscaping from '@assets/20250725_144702_1788207036749.webp';
import compositeDeck from '@assets/20250928_170229_1788207115440.webp';
import cedarFence from '@assets/20251003_104810_1788207160724.webp';
import homeCardBasements from '@assets/falcon-home-card-basements.webp';
import homeCardGarages from '@assets/falcon-home-card-garages.webp';
import homeCardLandscaping from '@assets/falcon-home-card-landscaping.webp';
import processSitePhoto from '@assets/falcon-detached-garage-siding-progress.webp';
import processConstructionPhoto from '@assets/falcon-house-interior-framing.webp';
import processWalkthroughPhoto from '@assets/falcon-bathroom-backlit-vanity.webp';

const homeServiceImages: Record<string, string> = {
  'home-renovations': falconLivingRoom,
  'basement-development': homeCardBasements,
  garages: homeCardGarages,
  landscaping: homeCardLandscaping,
};

const queryClient = new QueryClient();
const phone = '587-435-7321';
const phoneHref = 'tel:+15874357321';
const email = 'info@falconcontractinginc.com';
const emailHref = `mailto:${email}`;
const reviewSearchUrl = 'https://www.google.com/search?q=Falcon+Contracting+Inc.+Calgary+reviews';

type FalconEventDetails = Record<string, string | undefined>;

function trackFalconEvent(name: string, details: FalconEventDetails = {}) {
  if (typeof window === 'undefined') return;
  const payload = { event: `falcon_${name}`, ...details };
  const dataLayer = (window as Window & { dataLayer?: Record<string, string | undefined>[] }).dataLayer;
  dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent('falcon:conversion', { detail: payload }));
}

const primaryServices = [
  {
    slug: 'home-renovations', title: 'Home renovations', short: 'Careful improvements, load-bearing walls, kitchens, bathrooms, and additions.', number: '01', icon: Hammer,
    subservices: [
      { slug: 'kitchen-renovations', title: 'Kitchen renovations', short: 'Functional kitchen transformations planned around daily life.', number: '01.1' },
      { slug: 'bathroom-renovations', title: 'Bathroom renovations', short: 'Durable, carefully finished bathrooms built for everyday use.', number: '01.2' },
      { slug: 'load-bearing-wall-removal', title: 'Load-bearing wall removal', short: 'Structural openings coordinated from planning through finishing.', number: '01.3' },
      { slug: 'home-additions', title: 'Home additions', short: 'Thoughtful additions that expand the way your home works.', number: '01.4' },
      { slug: 'accessory-residential-buildings', title: 'Accessory residential buildings', short: 'Backyard, garden and garage suites considered alongside the home and property.', number: '01.5' },
    ],
  },
  {
    slug: 'basement-development', title: 'Basements', short: 'Turn the lower level into the room your household is missing.', number: '02', icon: House,
    subservices: [
      { slug: 'secondary-suites', title: 'Secondary suites', short: 'Practical, code-conscious spaces designed for family or tenants.', number: '02.2' },
      { slug: 'basement-finishing', title: 'Basement finishing', short: 'Complete unfinished square footage with a coordinated construction plan.', number: '02.1' },
      { slug: 'basement-renovations', title: 'Basement renovations', short: 'Rework an existing basement for better function, comfort, and flow.', number: '02.3' },
    ],
  },
  {
    slug: 'garages', title: 'Garages', short: 'Useful, durable detached structures with a clean architectural line.', number: '03', icon: House,
    subservices: [
      { slug: 'detached-garage-builds', title: 'Detached garage builds', short: 'Complete detached garages planned for vehicles, storage, and access.', number: '03.1' },
      { slug: 'garage-renovations', title: 'Garage renovations', short: 'Upgrade existing garage space for better performance and usability.', number: '03.2' },
      { slug: 'garage-flooring', title: 'Epoxy garage flooring', short: 'A practical garage floor coating planned around preparation, use and upkeep.', number: '03.3' },
    ],
  },
  {
    slug: 'landscaping', title: 'Landscaping', short: 'Retaining walls, paving stones, fences, and decks.', number: '04', icon: Ruler,
    subservices: [
      { slug: 'retaining-walls', title: 'Retaining walls', short: 'Well-planned walls that manage grade changes and shape the yard.', number: '04.1' },
      { slug: 'paving-stones', title: 'Paving stones', short: 'Carefully prepared patios and walkways with a clean, lasting finish.', number: '04.2' },
      { slug: 'fence-installations', title: 'Fence installations', short: 'Straight, durable fencing that improves privacy and defines the property.', number: '04.3' },
      { slug: 'deck-building', title: 'Deck building', short: 'Outdoor living spaces built for gathering, access, and long-term use.', number: '04.4' },
    ],
  },
].sort((a, b) => {
  const order = ['basement-development', 'home-renovations', 'garages', 'landscaping'];
  return order.indexOf(a.slug) - order.indexOf(b.slug);
}).map((service, index) => ({
  ...service,
  number: String(index + 1).padStart(2, '0'),
  subservices: service.subservices.map((subservice, subIndex) => ({ ...subservice, number: `${String(index + 1).padStart(2, '0')}.${subIndex + 1}` })),
}));

const legacyServices = [
  { slug: 'kitchens-bathrooms', title: 'Kitchens & bathrooms', short: 'Hard-working rooms, resolved down to the last finish.', number: '05', icon: Ruler },
  { slug: 'framing', title: 'Framing', short: 'A straight, considered structure for the work that follows.', number: '06', icon: Hammer },
  { slug: 'roofing', title: 'Roofing', short: 'Dependable protection, installed with an eye for the details.', number: '07', icon: ShieldCheck },
];

const subservices = primaryServices.flatMap((service) => service.subservices.map((subservice) => ({ ...subservice, icon: service.icon, parentSlug: service.slug, parentTitle: service.title })));
export const services = [...primaryServices, ...subservices, ...legacyServices];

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
    intro: 'A home renovation should make everyday life work better, not just make a room look different. Falcon Contracting Inc. helps Calgary homeowners plan whole-home and focused renovations around how they live, the condition of the existing home, and the result they want to achieve.',
    sections: [
      { title: 'Start with the home you have', body: 'We discuss the existing layout, what is working, what is not, and which details you hope to keep. Site conditions, access, utilities, structural questions and daily routines help shape a scope that responds to the actual home rather than a generic renovation checklist.' },
      { title: 'Coordinate the big decisions early', body: 'Changes to walls, room layouts, services and finishes affect one another. Planning the sequence and decisions together helps clarify where engineering, permits, trade coordination or selections need to happen before construction moves ahead.' },
      { title: 'Choose a renovation scope that fits', body: 'Some homeowners are updating a few connected rooms; others are reworking a main floor or planning work across the whole house. We can discuss priorities, phasing, access and how the work may affect living at home, then define a practical next step.' },
      { title: 'Connect the rooms and the details', body: 'Floor levels, trim, lighting, paint, cabinetry and transitions between old and new work all contribute to a cohesive result. We consider those connections as part of the project scope and finish plan.' },
      { title: 'Calgary home renovation planning', body: 'Every property is different. Older homes, condos and additions can involve distinct access, existing-condition and approval considerations. Requirements are reviewed for the specific home and project; timelines and scope are confirmed after those details are understood.' },
    ],
    scope: ['Whole-home and main-floor renovations', 'Room and layout updates', 'Kitchen and bathroom renovations', 'Load-bearing wall changes, with required coordination', 'Repairs and finish updates', 'Additions and accessory residential buildings'],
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
      { title: 'A complete property, beyond the front door', body: 'Fences, decks, retaining walls and paving stones can define how a property functions. Falcon brings these pieces into a practical scope so paths, boundaries, gathering areas and grade changes feel intentional together.' },
    ],
    scope: ['Fences and privacy structures', 'Deck construction', 'Retaining walls', 'Paving stones and patios', 'Construction-focused landscaping'],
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
  'garage-flooring': {
    intro: 'Epoxy garage flooring that makes an existing garage easier to clean and use, with the coating approach selected for the condition of the concrete.',
    sections: [
      { title: 'Start with the slab', body: 'The condition of the existing concrete, moisture, cracks and previous coatings should be assessed before recommending a floor system. Surface preparation matters as much as the final colour or finish.' },
      { title: 'A floor matched to the garage', body: 'Traffic, seasonal moisture and the way the space is used guide coating and finish decisions. Discuss your garage with us to determine an appropriate scope and maintenance expectations.' },
    ],
    scope: ['Existing concrete assessment', 'Surface preparation', 'Crack and coating review', 'Epoxy coating options', 'Finish and upkeep planning'],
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
  'kitchens-bathrooms': {
    intro: 'Kitchen and bathroom renovations planned around layouts, cabinetry, durable surfaces, fixtures, lighting and the way Calgary homes are used every day.',
    sections: [
      { title: 'Kitchen renovations', body: 'We plan galley, L-shaped, U-shaped and open kitchens around circulation, appliance clearances, cabinetry, countertops, storage, plumbing fixtures, lighting and the relationship to adjoining rooms. Layout decisions come before finish selections so the room works as well as it looks.' },
      { title: 'Bathroom renovations', body: 'Ensuites, main bathrooms and powder rooms are coordinated around waterproofing, tile, plumbing fixtures, vanities, recessed storage, ventilation, layered lighting and practical clearances. Materials and service locations are reviewed before visible finishes are installed.' },
      { title: 'A renovation timeline homeowners can understand', body: 'A typical project moves from consultation and existing-condition review to layout and material planning, demolition and preparation, rough-in coordination, cabinetry or fixture installation, surface and finish work, then a final walkthrough. The exact sequence depends on the room, selections and construction scope.' },
    ],
    scope: ['Kitchen and bathroom layouts', 'Cabinetry and storage', 'Countertops and tile', 'Plumbing fixtures and rough-ins', 'Lighting and ventilation', 'Final finish coordination'],
    process: ['Discuss layout, storage and design goals', 'Confirm cabinetry, surfaces, fixtures and service locations', 'Coordinate demolition, preparation and rough-ins', 'Install cabinetry, tile, fixtures, lighting and finishes', 'Complete the final walkthrough'],
    checklist: ['How the kitchen or bathroom needs to function', 'Cabinetry, storage and countertop priorities', 'Tile, flooring and finish selections', 'Plumbing fixtures, lighting and ventilation', 'Budget direction and target timeline'],
    faqs: [{ question: 'Can Falcon coordinate both a kitchen and bathroom renovation?', answer: 'Yes. We can discuss a single-room project or a coordinated kitchen and bathroom scope, then define the sequence around the home and the selected finishes.' }],
    gallery: [{ image: falconKitchen, label: 'Kitchens · Calgary-area interior', alt: 'Completed Calgary-area kitchen renovation with white cabinetry, countertops and stainless steel appliances.' }],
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

export const serviceSeo: Record<string, { title: string; canonical: string; description?: string }> = {
  'home-renovations': { title: 'Home Renovations Calgary | Falcon Contracting Inc.', canonical: 'https://falconcontractinginc.com/services/home-renovations', description: 'Plan whole-home, main-floor and focused renovations in Calgary with Falcon Contracting Inc. Explore the process, project scope and related services.' },
  'kitchen-renovations': { title: 'Kitchen Renovation Services Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/kitchen-renovations' },
  'load-bearing-wall-removal': { title: 'Load-Bearing Wall Removal Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/load-bearing-wall-removal' },
  'bathroom-renovations': { title: 'Bathroom Renovation Services Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/bathroom-renovations' },
  'home-additions': { title: 'Home Addition Services Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/home-additions' },
  'basement-development': { title: 'Basement Development Services Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-development' },
  'basement-finishing': { title: 'Calgary Basement Finishing Contractor | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-finishing' },
  'secondary-suites': { title: 'Secondary Suite Builders in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/secondary-suites' },
  'basement-renovations': { title: 'Basement Renovations in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/basement-renovations' },
  garages: { title: 'Garage Construction in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/garages' },
  'detached-garage-builds': { title: 'Detached Garage Builds Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/detached-garage-builds' },
  'garage-renovations': { title: 'Custom Garage Renovations in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/garage-renovations' },
  'garage-flooring': { title: 'Epoxy Garage Flooring Calgary | Falcon Contracting Inc.', canonical: 'https://falconcontractinginc.com/services/garage-flooring' },
  'accessory-residential-buildings': { title: 'Accessory Residential Buildings Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/accessory-residential-buildings' },
  'kitchens-bathrooms': { title: 'Kitchen & Bathroom Renovations Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/kitchens-bathrooms' },
  landscaping: { title: 'Landscaping Construction in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/landscaping' },
  'retaining-walls': { title: 'Retaining Wall Builders Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/retaining-walls' },
  'paving-stones': { title: 'Paving Stone Installation Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/paving-stones' },
  'fence-installations': { title: 'Fence Installation in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/fence-installations' },
  'deck-building': { title: 'Custom Deck Builders in Calgary | Falcon Contracting', canonical: 'https://falconcontractinginc.com/services/deck-building' },
};

const extendService = (slug: string, details: Omit<typeof serviceContent[string], 'intro' | 'sections' | 'scope'> & { sections?: { title: string; body: string }[] }) => {
  const current = serviceContent[slug];
  serviceContent[slug] = { ...current, ...details, seo: serviceSeo[slug], sections: [...current.sections, ...(details.sections ?? [])] };
};

extendService('home-renovations', {
  process: ['Share your goals, property location and the parts of the home you want to change', 'Review existing conditions, access and how the household uses the space', 'Define priorities, scope, finish direction and project sequence', 'Identify property-specific permit, engineering and trade-coordination needs', 'Schedule construction, communicate through the work and review the completed scope together'],
  checklist: ['Rooms, routines and priorities for the renovation', 'Existing details or materials to keep, repair or match', 'Layout changes and structural questions', 'Finish selections and decisions that affect the sequence', 'Access, parking, pets and day-to-day living arrangements', 'Budget direction and timing expectations', 'Permit, engineering or condo approval questions'],
  faqs: [
    { question: 'What types of home renovations can Falcon discuss?', answer: 'We can discuss focused room updates, main-floor changes and whole-home renovation scopes, as well as related kitchen, bathroom and structural work. The right scope depends on your home and priorities.' },
    { question: 'Can Falcon help plan a whole-home renovation?', answer: 'Yes. We can review how the rooms connect, identify priorities and discuss sequencing. A project-specific scope follows a conversation about the home, access, selections and existing conditions.' },
    { question: 'Can I renovate in phases?', answer: 'Phasing may be possible, depending on how the work, utilities and finish transitions connect. We can discuss priorities and sequencing during planning.' },
    { question: 'Will I be able to live at home during construction?', answer: 'It depends on which areas are affected, the project sequence and access to essential rooms. We can discuss expected disruption and practical arrangements for your specific scope.' },
    { question: 'Do renovations require permits or engineering?', answer: 'Requirements depend on the work and property. Structural changes, additions and other regulated work are reviewed for applicable approvals and professional coordination before construction proceeds.' },
    { question: 'How is the renovation budget and timeline determined?', answer: 'Cost and duration depend on existing conditions, project scope, selected materials, approvals and construction sequence. We discuss those factors before confirming a project-specific estimate and schedule.' },
  ],
  gallery: [
    { image: falconLivingRoom, label: 'Main living space · Calgary area', alt: 'Completed Calgary-area living and dining room renovation with a fireplace and warm wood flooring.' },
    { image: falconKitchen, label: 'Kitchen · Calgary area', alt: 'Completed Calgary-area kitchen renovation with white cabinetry, light counters and stainless steel appliances.' },
  ],
});
extendService('kitchen-renovations', {
  sections: [{ title: 'A kitchen that supports the way you cook and gather', body: 'Galley, L-shaped, U-shaped and open kitchen layouts each need thoughtful circulation. We coordinate cabinetry, islands, countertops, lighting, flooring, plumbing and electrical with the planned appliances and adjacent rooms.' }],
  process: ['Discuss cooking, storage and gathering needs', 'Confirm layout, cabinetry and service locations', 'Coordinate demolition and construction sequence', 'Install finishes and complete final details'],
  checklist: ['Work zones and appliance clearances', 'Cabinet storage and island needs', 'Countertop, flooring and lighting selections', 'Plumbing and electrical changes', 'A plan for living at home during construction'],
  faqs: [{ question: 'How long does a kitchen renovation take?', answer: 'Duration depends on the existing room, scope, selections, services and coordination required. We review the sequence for your specific kitchen before construction begins.' }, { question: 'Can we live at home during a kitchen renovation?', answer: 'Often homeowners remain at home, but the practical setup depends on the project. We can discuss access, temporary meal arrangements and how work areas will be managed.' }],
  // The finished overview is already the hero; selected project details are added below.
  gallery: [],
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

for (const photo of [...renovationProjectPhotos, ...bathroomProjectPhotos, ...garageProjectPhotos, ...wallRemovalProjectPhotos, ...kitchenProjectPhotos, ...homeAdditionProjectPhotos, ...basementProjectPhotos]) {
  for (const slug of photo.serviceSlugs) {
    const content = serviceContent[slug];
    if (!content) continue;
    content.gallery = [...(content.gallery ?? []), { image: photo.image, label: photo.label, alt: photo.alt }];
  }
}

const galleryServicePaths: Record<string, string> = {
  Kitchens: '/services/kitchen-renovations',
  Bathrooms: '/services/bathroom-renovations',
  Basements: '/services/basement-development',
  'Secondary suites': '/services/secondary-suites',
  Roofing: '/services/roofing',
  'Framing & renovations': '/services/home-renovations',
  Landscaping: '/services/landscaping',
  'Garages & exteriors': '/services/garages',
};

const galleryItems = [
  { image: falconKitchen, width: 1360, height: 612, category: 'Kitchens', label: 'Kitchens · Calgary area', title: 'A kitchen made for the everyday.', caption: 'Scope: kitchen renovation. Design challenge: coordinate an inviting work zone with storage and durable finishes. Materials shown: white cabinetry, light counters and stainless appliances. Location: Calgary area.', alt: 'Completed Calgary-area kitchen renovation with white cabinets, counters and stainless steel appliances.' },
  { image: falconLivingRoom, width: 768, height: 1020, category: 'Framing & renovations', label: 'Framing & renovations · Calgary area', title: 'Room to gather, room to live.', caption: 'Scope: main living-space renovation. Design challenge: connect living and dining areas while keeping the room comfortable for daily use. Finishes shown: fireplace surround, warm flooring and neutral surfaces. Location: Calgary area.', alt: 'Open-concept living and dining room renovation with a fireplace, seating and warm wood floors.' },
  { image: falconDeck, width: 765, height: 1020, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'Outdoor space with a little more purpose.', caption: 'Scope: deck and backyard improvement. Design challenge: create a durable transition between the home and yard. Materials shown: wood deck boards and white railing. Location: Calgary area.', alt: 'Completed wood deck with white railings leading into a fenced Calgary backyard.' },
  { image: falconExterior, width: 765, height: 1020, category: 'Garages & exteriors', label: 'Garages & exteriors · Calgary area', title: 'The first impression starts outside.', caption: 'Scope: residential exterior and entry work. Design challenge: coordinate the front approach, landscaping and garage-facing details. Finishes shown: stone, siding, planting and a wood garage door. Location: Calgary area.', alt: 'Finished Calgary-area residential front entry with landscaping, stone, siding and a wood garage door.' },
  { image: patioPaversAerial, width: 2000, height: 1125, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'A patio built for long evenings.', caption: 'Scope: patio paving and backyard construction. Design challenge: establish a useful outdoor surface beside garden beds and fencing. Materials shown: patterned paving stones and raised planting areas. Location: Calgary area.', alt: 'Newly installed patio pavers beside raised garden beds and a privacy fence in a Calgary backyard.' },
  { image: patioPaversFinished, width: 2000, height: 2000, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'A clean base for outdoor living.', caption: 'Scope: patio installation. Design challenge: create a clean connection between the paved area, fence and garden. Finish shown: patterned patio pavers. Location: Calgary area.', alt: 'Patterned patio pavers installed beside a backyard fence and raised garden bed in Calgary.' },
  { image: patioPaversGarden, width: 2000, height: 1125, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'More room to step outside.', caption: 'Scope: backyard patio and garden-edge work. Design challenge: make outdoor circulation feel intentional around planting areas. Materials shown: patio pavers, raised garden beds and privacy fencing. Location: Calgary area.', alt: 'Completed Calgary-area backyard patio with pavers, raised garden bed and privacy fencing.' },
  { image: frontLandscaping, width: 2000, height: 900, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'A low-maintenance first impression.', caption: 'Scope: front-yard landscaping. Design challenge: create a tidy, durable entry landscape with simple maintenance. Materials shown: decorative rock, river stones and evergreen shrubs. Location: Calgary area.', alt: 'Front-yard landscaping in Calgary with white decorative rock, river stones and shaped evergreen shrubs.' },
  { image: compositeDeck, width: 2000, height: 900, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'A deck that feels like part of home.', caption: 'Scope: deck renovation. Design challenge: add a durable outdoor living surface that relates to the home. Materials shown: dark composite decking and white railings. Location: Calgary area.', alt: 'Dark composite deck with white railings beside a Calgary home.' },
  { image: cedarFence, width: 2000, height: 924, category: 'Landscaping', label: 'Landscaping · Calgary area', title: 'A better boundary for the backyard.', caption: 'Scope: cedar privacy fence. Design challenge: establish a clean, useful backyard boundary. Material shown: cedar fencing. Location: Calgary area.', alt: 'New cedar privacy fence enclosing a sunny Calgary-area residential backyard.' },
  ...renovationProjectPhotos,
  ...bathroomProjectPhotos,
  ...garageProjectPhotos,
  ...wallRemovalProjectPhotos,
  ...kitchenProjectPhotos,
  ...homeAdditionProjectPhotos,
  ...basementProjectPhotos,
];

function getImageDimensions(image: string) {
  const item = galleryItems.find((galleryItem) => galleryItem.image === image);
  return item ? { width: item.width, height: item.height } : { width: 1200, height: 900 };
}

function getServiceProjectSlides(slug: string): ProjectSlide[] {
  if (slug === 'garage-flooring') return [];
  const extras: Record<string, ProjectSlide[]> = {
    'home-renovations': [...renovationProjectPhotos, ...kitchenProjectPhotos, ...bathroomProjectPhotos],
    'kitchen-renovations': kitchenProjectPhotos,
    'bathroom-renovations': bathroomProjectPhotos,
    'kitchens-bathrooms': [...kitchenProjectPhotos, ...bathroomProjectPhotos],
    'load-bearing-wall-removal': wallRemovalProjectPhotos,
    'home-additions': homeAdditionProjectPhotos,
    'basement-development': basementProjectPhotos,
    'basement-finishing': basementProjectPhotos,
    'basement-renovations': basementProjectPhotos,
    'basement-framing': basementProjectPhotos.filter((photo) => /framing/i.test(photo.label)),
    garages: garageProjectPhotos,
    'detached-garage-builds': garageProjectPhotos,
    'garage-framing': garageProjectPhotos.filter((photo) => /framing|sheathing/i.test(photo.label)),
    'accessory-residential-buildings': garageProjectPhotos.filter((photo) => /completed exterior|finished exterior/i.test(photo.label)),
    framing: [...renovationProjectPhotos, ...garageProjectPhotos, ...wallRemovalProjectPhotos, ...basementProjectPhotos, ...homeAdditionProjectPhotos].filter((photo) => /framing|sheathing|exposed beam/i.test(photo.label)),
    roofing: garageProjectPhotos.filter((photo) => /roofing/i.test(photo.label)),
    landscaping: galleryItems.filter((photo) => photo.category === 'Landscaping'),
    'paving-stones': galleryItems.filter((photo) => [patioPaversAerial, patioPaversFinished, patioPaversGarden].includes(photo.image)),
    'fence-installations': galleryItems.filter((photo) => [cedarFence, patioPaversGarden].includes(photo.image)),
  };
  const baseSlug = slug === 'garages' || slug === 'garage-framing' ? 'detached-garage-builds' : slug === 'roofing' ? 'garage-renovations' : slug;
  const base = getServicePhotos(baseSlug)
    .filter((photo) => slug === 'roofing' ? /roof/i.test(photo.caption) : slug === 'framing' || slug === 'garage-framing' ? /framing/i.test(photo.caption) : slug === 'fence-installations' ? /fence/i.test(photo.caption) : true)
    .map((photo) => ({ image: photo.src, alt: photo.alt, label: photo.caption, width: photo.w, height: photo.h }));
  const existing = (serviceContent[slug]?.gallery ?? []).map((photo) => ({ ...photo, ...getImageDimensions(photo.image) }));
  const seen = new Set<string>();
  return [...base, ...existing, ...(extras[slug] ?? [])].filter((photo) => {
    if (seen.has(photo.image)) return false;
    seen.add(photo.image);
    return true;
  });
}

const authoredArticleBodies: Record<string, string> = {
  [accessibleBasementArticle.slug]: accessibleBasementArticleBody,
  [basementFinishingArticle.slug]: basementFinishingArticleBody,
  [kitchenPlanningArticle.slug]: kitchenPlanningArticleBody,
  [homeAdditionPlanningArticle.slug]: homeAdditionPlanningArticleBody,
  [bathroomPlanningArticle.slug]: bathroomPlanningArticleBody,
  [featuredArticle.slug]: featuredArticleBody,
  [calgaryBasementArticle.slug]: calgaryBasementArticleBody,
};

export const posts = [accessibleBasementArticle, homeAdditionPlanningArticle, basementFinishingArticle, kitchenPlanningArticle, bathroomPlanningArticle, featuredArticle, calgaryBasementArticle, ...legacyPosts];

export const pageMeta: Record<string, { title: string; description: string; canonical?: string }> = {
  '/': { title: 'Calgary Home Renovation Contractor | Falcon Contracting', description: 'Falcon Contracting helps Calgary-area homeowners plan home renovations, kitchens, bathrooms, basements, additions, suites and structural changes.', canonical: 'https://falconcontractinginc.com/' },
  '/services/basement-development': { title: 'Basement Development Services Calgary | Falcon Contracting', description: 'Plan and build a more useful Calgary basement with Falcon Contracting, from layout and framing through finishing details and final cleanup.', canonical: 'https://falconcontractinginc.com/services/basement-development' },
  '/services/secondary-suites': { title: 'Secondary Suites Calgary | Falcon Contracting', description: 'Build a thoughtful secondary suite in Calgary with practical layouts, durable finishes and a clear residential construction process.', canonical: 'https://falconcontractinginc.com/services/secondary-suites' },
  '/services/home-renovations': { title: 'Home Renovations Calgary | Falcon Contracting Inc.', description: 'Plan whole-home, main-floor and focused renovations in Calgary with Falcon Contracting Inc. Explore the process, project scope and related services.', canonical: 'https://falconcontractinginc.com/services/home-renovations' },
  '/services/kitchens-bathrooms': { title: 'Kitchen & Bathroom Renovations Calgary | Falcon Contracting', description: 'Plan Calgary kitchen and bathroom renovations around layouts, cabinetry, countertops, tile, fixtures, lighting and practical storage upgrades.', canonical: 'https://falconcontractinginc.com/services/kitchens-bathrooms' },
  '/services/garages': { title: 'Garage Construction in Calgary | Falcon Contracting', description: 'Add useful, durable garage space to your Calgary property with a construction approach shaped around storage, access and everyday use.', canonical: 'https://falconcontractinginc.com/services/garages' },
  '/services/landscaping': { title: 'Landscaping Construction in Calgary | Falcon Contracting', description: 'Complete your Calgary property with practical landscaping construction, outdoor spaces, hard-working surfaces and details built for local seasons.', canonical: 'https://falconcontractinginc.com/services/landscaping' },
  '/services/framing': { title: 'Framing Contractor Calgary | Falcon Contracting', description: 'Start your residential construction project with accurate, dependable framing for basements, suites, renovations and additions in Calgary.', canonical: 'https://falconcontractinginc.com/services/framing' },
  '/services/roofing': { title: 'Roofing Contractor Calgary | Falcon Contracting', description: 'Protect your Calgary home with dependable residential roofing work, clear scope and careful installation from Falcon Contracting.', canonical: 'https://falconcontractinginc.com/services/roofing' },
  '/blog': { title: 'Calgary Home Renovation Ideas Blog | Falcon Contracting', description: 'Read practical Calgary renovation advice about basement costs, secondary suites, structural walls, kitchens and roof damage after hail.', canonical: 'https://falconcontractinginc.com/blog' },
  '/gallery': { title: 'Calgary Renovation Project Gallery | Falcon Contracting', description: 'Explore labelled Falcon Contracting renovation and landscaping project photography from Calgary-area residential work, with scope and finish details.', canonical: 'https://falconcontractinginc.com/gallery' },
  '/contact': { title: 'Contact Calgary Renovation Contractors | Falcon Contracting', description: 'Contact Falcon Contracting about your Calgary renovation, basement, suite, garage or residential construction project and request a consultation.', canonical: 'https://falconcontractinginc.com/contact' },
  '/about': { title: 'About Falcon Contracting | Calgary Renovation Contractors', description: 'Learn how Falcon Contracting serves Calgary homeowners with residential renovations, basements, suites, garages, landscaping and careful project planning.', canonical: 'https://falconcontractinginc.com/about' },
  '/service-areas': { title: 'Calgary Service Areas | Falcon Contracting Inc.', description: 'Discuss your Calgary home renovation, basement, garage or landscaping project with Falcon Contracting Inc. Ask about service in your community.', canonical: 'https://falconcontractinginc.com/service-areas' },
};

export const businessName = (text: string) => text.replace(/Falcon Contracting(?!\s*(?:Inc\.?|INC\.?))/gi, 'Falcon Contracting Inc.').replace(/Falcon Contracting\s+INC\.?/gi, 'Falcon Contracting Inc.');

type GuideSection = { title: string; body: string };
type GuideContent = {
  title: string;
  canonical: string;
  description: string;
  category: string;
  datePublished: string;
  dateLabel: string;
  intro: string;
  sections: GuideSection[];
  checklist?: string[];
  faqs?: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string }[];
};

export const guideContent: Record<string, GuideContent> = {
  'cost-of-load-bearing-wall-removal-in-calgary': {
    title: 'Load-Bearing Wall Costs Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/cost-of-load-bearing-wall-removal-in-calgary',
    description: 'Understand Calgary load-bearing wall removal costs, including engineering, permits, shoring, beams, service relocation and finishing factors.',
    category: 'Structural renovation guide',
    datePublished: '2026-05-13',
    dateLabel: 'Updated May 13, 2026',
    intro: 'The cost of removing a load-bearing wall in Calgary depends on the full structural and finishing scope—not just the demolition itself. A site-specific assessment is the reliable starting point.',
    sections: [
      { title: 'What a Calgary cost breakdown can include', body: 'A project estimate may account for engineering, permit coordination, temporary support or shoring, beam and post installation, demolition, electrical or HVAC relocation, drywall repair, flooring transitions, painting and final finishing. The exact scope depends on the wall, the home and the desired opening.' },
      { title: 'The factors that change the range', body: 'Wall length, the number of storeys, access for materials, whether the wall supports roof or upper-floor loads, the required beam type, post locations and services inside the wall all influence the construction plan. Existing ceiling, flooring and finish conditions also affect the final work.' },
      { title: 'Why a detailed quote follows an assessment', body: 'A responsible quote should reflect the existing load path and the finish work around the opening. Falcon can discuss the intended layout change, coordinate the next structural step and prepare a clearer scope rather than applying an unsupported generic price.' },
    ],
    checklist: ['Wall length and desired opening', 'Storeys or roof loads above', 'Beams, posts or support below', 'Electrical, plumbing or HVAC in the wall', 'Access for temporary support and materials', 'Ceiling, flooring and drywall finishing needs'],
    faqs: [{ question: 'Can you provide a price range before an assessment?', answer: 'We can discuss the main cost drivers, but an accurate range depends on the home, wall, structural requirements, services and finish scope.' }],
    relatedLinks: [{ label: 'Load-bearing wall removal service', href: '/services/load-bearing-wall-removal' }, { label: 'Calgary wall-removal guide', href: '/load-bearing-wall-removal-calgary-guide' }, { label: 'Request an on-site assessment', href: '/contact' }],
  },
  'how-to-tell-if-a-wall-is-load-bearing': {
    title: 'How to Tell if a Wall Is Load-Bearing | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/how-to-tell-if-a-wall-is-load-bearing',
    description: 'Learn the visual clues Calgary homeowners can review before a renovation, why they do not confirm structure, and when to arrange a professional assessment.',
    category: 'Structural renovation guide',
    datePublished: '2026-05-08',
    dateLabel: 'Updated May 8, 2026',
    intro: 'You can look for useful clues before a renovation, but visual inspection alone cannot confirm whether a wall is load-bearing. Structural assessment should come before demolition.',
    sections: [
      { title: 'A practical checklist of clues', body: 'Review the wall’s location, the direction of floor joists, beams or posts below, roof trusses or framing above, and whether walls appear stacked on upper levels. Plans, attic conditions, basement support and the way loads travel through the home all matter.' },
      { title: 'Why clues are not confirmation', body: 'Homes are framed differently, renovations may have changed the original structure, and loads can transfer through beams, posts or foundations that are not visible from one room. A wall that looks ordinary may still carry roof or floor loads.' },
      { title: 'The risks of DIY removal', body: 'Removing structural support without a complete plan can create movement, damage, unsafe conditions and expensive repairs. Temporary support, engineering, permits and service coordination should be resolved before demolition.' },
    ],
    checklist: ['Wall location relative to the home’s layout', 'Floor-joist direction', 'Beams or posts in the basement or level below', 'Roof trusses and attic framing', 'Stacked walls above or below', 'Electrical, plumbing and HVAC routes'],
    faqs: [{ question: 'Can a homeowner confirm a wall is non-structural by looking at it?', answer: 'No. Visual clues can guide questions, but they are not confirmation. A professional structural assessment is the safer next step before removal.' }],
    relatedLinks: [{ label: 'Load-bearing wall removal service', href: '/services/load-bearing-wall-removal' }, { label: 'Wall-removal cost factors', href: '/cost-of-load-bearing-wall-removal-in-calgary' }, { label: 'Request a structural assessment', href: '/contact' }],
  },
  'load-bearing-wall-removal-calgary-guide': {
    title: 'Calgary Load-Bearing Wall Removal Guide | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/load-bearing-wall-removal-calgary-guide',
    description: 'Follow a Calgary load-bearing wall removal process from inspection and engineering through permits, shoring, beam installation and final finishing.',
    category: 'Structural renovation guide',
    datePublished: '2026-05-04',
    dateLabel: 'Updated May 4, 2026',
    intro: 'A structural wall removal can open up a Calgary home, but it needs a deliberate sequence that protects the existing structure and the finished space.',
    sections: [
      { title: '1. Inspect the existing conditions', body: 'Start with the desired opening, the wall’s location, floor and roof loads, supports below, service routes and the finish conditions around the work.' },
      { title: '2. Coordinate engineering and permits', body: 'The required beam, posts, connections and approvals depend on the property and the proposed opening. Engineering and permit requirements should be confirmed before construction.' },
      { title: '3. Prepare temporary shoring', body: 'Temporary support protects the structure while the wall is opened and the permanent beam or posts are installed. Access, dust control and protection of adjacent rooms are part of the setup.' },
      { title: '4. Install the permanent structure', body: 'Demolition, beam placement, posts, connections and framing repairs are coordinated with electrical, plumbing and HVAC lines that may need relocation.' },
      { title: '5. Complete the final finishing', body: 'The project is not complete when the beam is in place. Ceiling and wall repairs, flooring transitions, drywall, trim, paint and the final walkthrough bring the opening into the room.' },
    ],
    faqs: [{ question: 'How long does load-bearing wall removal take?', answer: 'The timeline depends on engineering, permits, access, the beam and post arrangement, service relocation and finish work. Falcon can discuss the sequence after reviewing the property.' }, { question: 'Can homeowners stay in the home?', answer: 'Sometimes, but it depends on the location, temporary support, dust, noise, access and service interruptions. We discuss the practical setup during planning.' }, { question: 'What happens to electrical, plumbing and HVAC lines?', answer: 'Services in or near the wall are identified during planning and coordinated with the structural work so they can be relocated or protected as required.' }],
    relatedLinks: [{ label: 'Load-bearing wall removal service', href: '/services/load-bearing-wall-removal' }, { label: 'Load-bearing wall cost factors', href: '/cost-of-load-bearing-wall-removal-in-calgary' }, { label: 'Book a Calgary consultation', href: '/contact' }],
  },
  'best-basement-renovation-contractors-in-calgary': {
    title: 'Top Basement Renovation Contractors Calgary | Falcon',
    canonical: 'https://falconcontractinginc.com/best-basement-renovation-contractors-in-calgary',
    description: 'Use a practical Calgary basement contractor checklist covering insurance, written scopes, permits, trade coordination, warranties, references and planning.',
    category: 'Basement renovation guide',
    datePublished: '2026-05-02',
    dateLabel: 'Updated May 2, 2026',
    intro: 'The right basement contractor should make the scope easier to understand, not harder. Compare the process, documentation and communication—not just the headline number.',
    sections: [
      { title: 'A homeowner-focused selection checklist', body: 'Ask about licensing and insurance documentation, written scopes, permit experience, trade coordination, warranties, references, change-order handling, site protection, communication and who manages the project day to day.' },
      { title: 'Look for a scope that matches the basement', body: 'A credible plan should address ceiling height, moisture, insulation, mechanical rooms, egress, plumbing, electrical, framing, drywall, flooring, storage and the intended rooms. Generic allowances can hide important work.' },
      { title: 'What to ask Falcon', body: 'Falcon Contracting Inc. can discuss Calgary basement development, finishing, renovations and suite-ready planning. Review the available project photography and current customer reviews on Google, then request a consultation around your actual home and priorities.' },
    ],
    checklist: ['Licensing and insurance documentation', 'Written scope and allowance clarity', 'Permit and inspection experience', 'Trade and schedule coordination', 'Warranty and deficiency process', 'References or verifiable reviews', 'A realistic renovation timeline'],
    relatedLinks: [{ label: 'Basement development service', href: '/services/basement-development' }, { label: 'Basement renovations service', href: '/services/basement-renovations' }, { label: 'View project gallery', href: '/gallery' }, { label: 'Read customer reviews', href: '/#reviews' }, { label: 'Request a basement consultation', href: '/contact' }],
  },
  'basement-bar-renovation-calgary': {
    title: 'Basement Bar Renovation Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/basement-bar-renovation-calgary',
    description: 'Plan a Calgary basement bar with the right wet or dry layout, plumbing, electrical, ventilation, countertops, storage and lighting.',
    category: 'Basement renovation guide',
    datePublished: '2026-04-30',
    dateLabel: 'Updated April 30, 2026',
    intro: 'A basement bar should support the way you entertain without creating a layout or service problem. Start with the use, then coordinate the infrastructure and finishes.',
    sections: [
      { title: 'Wet bars versus dry bars', body: 'A wet bar includes plumbing and drainage for a sink, while a dry bar focuses on cabinetry, serving space and storage without a dedicated water connection. The right choice depends on the location, existing services and how the room will be used.' },
      { title: 'Layout, plumbing and electrical', body: 'Counter depth, seating, circulation, appliance clearances, sink location, water and drain routes, receptacles, task lighting and service access should be considered together. Ventilation and moisture management remain important in below-grade spaces.' },
      { title: 'Countertops, storage and lighting', body: 'Durable countertop choices, upper or lower cabinetry, glassware storage, pantry space, under-cabinet lighting and ambient fixtures can make the bar useful and easier to maintain. Finishes should relate to the surrounding basement.' },
    ],
    checklist: ['Wet-bar or dry-bar goal', 'Available plumbing and drain routes', 'Countertop and cabinetry priorities', 'Appliance and electrical needs', 'Storage, seating and circulation', 'Task, ambient and accent lighting'],
    relatedLinks: [{ label: 'Basement renovations service', href: '/services/basement-renovations' }, { label: 'Basement finishing service', href: '/services/basement-finishing' }, { label: 'Discuss your entertaining space', href: '/contact' }],
  },
  'luxury-basement-renovation-calgary': {
    title: 'Luxury Basement Renovation Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/luxury-basement-renovation-calgary',
    description: 'Explore Calgary luxury basement planning for custom millwork, theatres, wine displays, heated floors, spa bathrooms, lighting and sound control.',
    category: 'Basement renovation guide',
    datePublished: '2026-04-29',
    dateLabel: 'Updated April 29, 2026',
    intro: 'A premium basement renovation is defined by coordination: custom details, materials, acoustics, lighting and services should work together from the beginning.',
    sections: [
      { title: 'Premium features that need early planning', body: 'Custom millwork, home theatres, wine displays, heated floors, spa-style bathrooms, integrated lighting and sound control can all be considered. Their service routes, clearances and finish interfaces should be understood before walls and ceilings are closed.' },
      { title: 'A luxury renovation process', body: 'The process moves through design priorities, material selection, layout and service coordination, construction sequencing, finish installation and project management. Clear decisions early help protect the quality of the finished result.' },
      { title: 'Photography should show the real scope', body: 'Falcon can review the available project gallery and discuss what you want to achieve. Where a matching luxury feature is not shown in the supplied photography, the consultation—not an invented project claim—is the honest next step.' },
    ],
    checklist: ['Feature priorities and intended use', 'Custom millwork and material selections', 'Theatre, sound and lighting needs', 'Bathroom, wet-bar or wine-display services', 'Heated-floor and flooring considerations', 'Finish coordination and project management'],
    relatedLinks: [{ label: 'Basement renovations service', href: '/services/basement-renovations' }, { label: 'Basement development service', href: '/services/basement-development' }, { label: 'Explore the project gallery', href: '/gallery' }, { label: 'Request a design consultation', href: '/contact' }],
  },
  'small-bathroom-renovation-in-calgary': {
    title: 'Small Bathroom Renovation Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/small-bathroom-renovation-in-calgary',
    description: 'Make a compact Calgary bathroom work harder with floating vanities, walk-in showers, recessed storage, large-format tile and layered lighting.',
    category: 'Bathroom renovation guide',
    datePublished: '2026-03-04',
    dateLabel: 'Updated March 4, 2026',
    intro: 'Small bathrooms benefit from disciplined planning. The goal is not to force more into the room, but to improve circulation, storage, accessibility and everyday function.',
    sections: [
      { title: 'Space-saving design choices', body: 'Floating vanities, walk-in showers, recessed storage, large-format tile, wall-mounted fixtures and a clear door swing can help a compact room feel more open. Layout should be tested against the actual dimensions and service locations.' },
      { title: 'Lighting and ventilation matter', body: 'Layered lighting can combine ambient, task and mirror lighting without crowding the ceiling. Ventilation, waterproofing and moisture management are equally important to a durable Calgary bathroom renovation.' },
      { title: 'Use real measurements, not generic promises', body: 'Before-and-after examples are most useful when the dimensions, layout and scope are verified. Falcon can review the existing room and discuss a plan for better storage, access and function without claiming a specific unverified transformation.' },
    ],
    checklist: ['Existing room dimensions and door swing', 'Floating vanity or recessed storage goals', 'Walk-in shower and accessibility needs', 'Large-format tile and finish choices', 'Layered lighting and ventilation upgrades'],
    relatedLinks: [{ label: 'Bathroom renovations service', href: '/services/bathroom-renovations' }, { label: 'Kitchen and bathroom renovations', href: '/services/kitchens-bathrooms' }, { label: 'Request a bathroom consultation', href: '/contact' }],
  },
  'small-basement-renovation-in-calgary': {
    title: 'Small Basement Renovation Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/small-basement-renovation-in-calgary',
    description: 'Plan a small Calgary basement with open layouts, built-in storage, multi-use rooms, egress, low-profile lighting and moisture-resistant finishes.',
    category: 'Basement renovation guide',
    datePublished: '2026-02-25',
    dateLabel: 'Updated February 25, 2026',
    intro: 'A small basement can still become useful when the plan respects ceiling height, mechanical access, light, storage and the way the household will use the room.',
    sections: [
      { title: 'Make one room do more', body: 'Open layouts, built-in storage and multi-use rooms can help a compact basement serve as a family room, office, guest space or exercise area without over-dividing the floor plan.' },
      { title: 'Assess the constraints first', body: 'Falcon reviews ceiling height, mechanical-room constraints, insulation, moisture, egress and permit questions before creating a construction scope. Low-profile lighting and moisture-resistant finishes can then be selected with the conditions in mind.' },
    ],
    checklist: ['Open versus divided layout', 'Built-in storage and multi-use room goals', 'Ceiling height and mechanical access', 'Egress and permit considerations', 'Low-profile lighting and durable finishes'],
    relatedLinks: [{ label: 'Basement renovations service', href: '/services/basement-renovations' }, { label: 'Basement finishing service', href: '/services/basement-finishing' }, { label: 'Discuss a small basement plan', href: '/contact' }],
  },
  'basement-renovation-design-ideas-calgary': {
    title: 'Basement Renovation Ideas Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/basement-renovation-design-ideas-calgary',
    description: 'Explore Calgary basement renovation ideas for family rooms, offices, guest suites, gyms and entertainment spaces with practical planning guidance.',
    category: 'Basement renovation guide',
    datePublished: '2026-02-22',
    dateLabel: 'Updated February 22, 2026',
    intro: 'The best basement ideas start with the job the room needs to do. Use the gallery and planning questions below to shape a practical Calgary renovation brief.',
    sections: [
      { title: 'Ideas for different ways to use the basement', body: 'Family rooms can prioritize durable seating and storage; home offices need privacy, outlets and task lighting; guest suites need access and comfort; gyms need resilient flooring and clear circulation; entertainment spaces benefit from sound, lighting and flexible seating.' },
      { title: 'Planning details that affect the result', body: 'Ceiling height, natural light, storage, egress windows, mechanical rooms, insulation, moisture and permit considerations should be reviewed before a layout is finalized. The finish plan should respond to those real conditions.' },
      { title: 'Use the gallery as a starting point', body: 'The Falcon gallery shows available Calgary-area renovation and exterior work with descriptive captions. Where a specific basement room type is not represented by supplied photography, treat the examples as planning directions rather than completed-project claims.' },
    ],
    relatedLinks: [{ label: 'Basement development service', href: '/services/basement-development' }, { label: 'Basement renovations service', href: '/services/basement-renovations' }, { label: 'View the project gallery', href: '/gallery' }, { label: 'Request a custom basement consultation', href: '/contact' }],
  },
  'basement-development-cost-in-calgary': {
    title: 'Basement Development Cost Calgary | Falcon Contracting',
    canonical: 'https://falconcontractinginc.com/basement-development-cost-in-calgary',
    description: 'Understand Calgary basement development cost variables by scope, including living areas, bathrooms, wet bars, bedrooms, suites, permits and finishes.',
    category: 'Basement renovation guide',
    datePublished: '2026-02-14',
    dateLabel: 'Updated February 14, 2026',
    intro: 'Basement development cost in Calgary is shaped by the current condition, intended rooms and services—not by square footage alone. A detailed estimate should show what the project actually includes.',
    sections: [
      { title: 'Scope categories that change the budget', body: 'An open-concept living area, bathroom addition, wet bar, bedroom, home office, recreation room and legal secondary suite each carry different layout, service and approval needs. Combining several of these scopes changes the sequence and coordination.' },
      { title: 'Major pricing variables', body: 'Plumbing, electrical, insulation, framing, drywall, ceilings, flooring, lighting, mechanical access, egress, permits, moisture conditions and finish selections all affect the estimate. Existing conditions can add preparation or repair work before finishes begin.' },
      { title: 'Request an itemized estimate', body: 'Falcon can review the basement, intended use and finish direction before preparing a clearer construction scope. An itemized estimate is more useful than a broad online number because it shows which conditions and selections are driving the work.' },
    ],
    checklist: ['Open living or recreation space', 'Bathroom or wet-bar additions', 'Bedrooms and egress needs', 'Secondary-suite requirements', 'Plumbing, electrical and insulation scope', 'Permit and finish selections'],
    faqs: [{ question: 'Can you give a basement development price online?', answer: 'Online ranges can be misleading. We can discuss cost factors, but a detailed estimate should reflect the existing basement, intended rooms, services, approvals and selected finishes.' }],
    relatedLinks: [{ label: 'Basement development service', href: '/services/basement-development' }, { label: 'Secondary suites service', href: '/services/secondary-suites' }, { label: 'Request an itemized estimate', href: '/contact' }],
  },
};

const topicClusters = [
  { category: 'Basement development costs', title: 'What does a Calgary basement development cost?', body: 'Understand how scope, plumbing, electrical, permits, bedrooms, bathrooms, wet bars and finish selections shape an itemized estimate.', href: '/basement-development-cost-in-calgary', related: '/services/basement-development' },
  { category: 'Secondary-suite planning', title: 'What should Calgary homeowners plan for a secondary suite?', body: 'Review access, privacy, sound control, utilities, egress and property-specific permit questions before construction.', href: '/services/secondary-suites', related: '/services/secondary-suites' },
  { category: 'Open-concept structural work', title: 'How do Calgary homeowners plan an open-concept wall removal?', body: 'Start with load paths, engineering, permits, temporary support, beam installation and the finishing work around the opening.', href: '/load-bearing-wall-removal-calgary-guide', related: '/services/load-bearing-wall-removal' },
  { category: 'Kitchen renovations', title: 'How should a Calgary kitchen renovation be planned?', body: 'Connect layout, cabinetry, countertops, appliances, plumbing, lighting, storage and the timeline for living through the work.', href: '/services/kitchens-bathrooms', related: '/services/kitchen-renovations' },
  { category: 'Roof damage after hail', title: 'What should you do after hail damages a Calgary roof?', body: 'Document visible damage, protect the home from further exposure and arrange a careful roofing assessment before authorizing repairs.', href: '/services/roofing', related: '/contact' },
];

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
    const resolvedTitle = (currentArticle && articleSeoTitles[currentArticle.slug]) || businessName(currentArticle?.title || title);
    const resolvedDescription = businessName(currentArticle?.seoDescription || description);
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
  const [location] = useLocation();
  
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileService(null);
  }, [location]);
  
  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.95)] backdrop-blur-lg">
      <div className="container-wide relative flex h-24 items-center justify-between gap-4 lg:h-28">
        <Link href="/" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })} className="flex items-center gap-3 transition-opacity hover:opacity-90" data-testid="link-header-logo" aria-label="Go to Falcon Contracting homepage">
          <img src={falconLogo} alt="Falcon Contracting Inc. logo" width="369" height="480" className="h-20 w-auto shrink-0 object-contain lg:h-24" data-testid="img-header-logo" />
        </Link>
        <nav className="hidden items-center gap-1 bg-[hsl(var(--card))] px-1 py-1 shadow-sm xl:flex [&>a]:px-3" aria-label="Primary navigation">
          <Link href="/services/secondary-suites" className="px-3 py-2 text-sm font-semibold hover:bg-[hsl(var(--muted))]" data-testid="link-nav-secondary-suites">Secondary suites</Link>
          <Link href="/services/basement-development" className="px-3 py-2 text-sm font-semibold hover:bg-[hsl(var(--muted))]" data-testid="link-nav-basements">Basements</Link>
          <div className="relative">
            <button type="button" onClick={() => setServicesOpen(!servicesOpen)} className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold transition-colors ${servicesOpen ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]'}`} aria-expanded={servicesOpen} aria-haspopup="true" data-testid="button-nav-services">All services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} /></button>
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
                    <div className="mt-2 grid gap-1 border-t border-[hsl(var(--border))] pt-3">
                      {legacyServices.filter((service) => service.slug !== 'kitchens-bathrooms').map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="px-4 py-2 text-sm hover:text-[hsl(var(--primary))]" data-testid={`link-dropdown-${service.slug}`}>{service.title}</Link>)}
                      <Link href="/service-areas" className="px-4 py-2 text-sm hover:text-[hsl(var(--primary))]" data-testid="link-dropdown-service-areas">Service areas</Link>
                    </div>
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
          <Link href="/gallery" className="px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-gallery">Gallery</Link>
           <Link href="/about" className="px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-about">About</Link>
          <Link href="/blog" className="px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-blog">Blog</Link>
          <Link href="/contact" className="px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-contact">Contact us</Link>
        </nav>
        <div className="flex items-center gap-4">
          <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'header' })} className="hidden items-center gap-2 text-sm font-bold tracking-wider text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--primary))] 2xl:flex" data-testid="link-header-phone"><Phone size={16} className="text-[hsl(var(--primary))]" /> {phone}</a>
          <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location: 'header' })} className="hidden items-center gap-2 bg-[hsl(var(--primary))] px-6 py-3 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] md:flex" data-testid="button-header-quote">Request a quote <ArrowUpRight size={14} /></Link>
          <button type="button" onClick={() => setOpen(!open)} className="p-2 xl:hidden text-[hsl(var(--primary))]" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} data-testid="button-mobile-menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>
      {open && (
        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-6 xl:hidden">
          <nav className="container-wide grid gap-2" aria-label="Mobile navigation">
            <Link href="/services/secondary-suites" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl" data-testid="link-mobile-secondary-suites">Secondary suites</Link>
            <Link href="/services/basement-development" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl" data-testid="link-mobile-basements">Basements</Link>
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
                {legacyServices.filter((service) => service.slug !== 'kitchens-bathrooms').map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="py-3 font-semibold" data-testid={`link-mobile-service-${service.slug}`}>{service.title}</Link>)}
              </div>
            )}
            <Link href="/service-areas" className="border-b border-[hsl(var(--border))] py-3 font-display text-2xl">Service areas</Link>
            <Link href="/gallery" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-gallery">Gallery</Link>
             <Link href="/about" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-about">About</Link>
            <Link href="/blog" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-blog">Blog</Link>
            <Link href="/contact" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-contact">Contact us</Link>
            <Link href="/contact" className="mt-6 flex items-center justify-center bg-[hsl(var(--primary))] py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))]" data-testid="button-mobile-quote">Request a quote <ArrowUpRight size={15} className="ml-2" /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function ProjectInquiryLink({ location }: { location: string }) {
  return <div className="grid gap-5">
    <p className="eyebrow">One place to start</p>
    <h2 className="font-display text-3xl">Tell us about your project.</h2>
    <p className="text-sm leading-7 text-[hsl(var(--muted-foreground))]">Use our project inquiry form to share your plans, property location and optional photos. No need to fill out several different forms.</p>
    <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location })} className="inline-flex items-center justify-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))]" data-testid={`link-${location}-project-inquiry`}>Request a quote <ArrowUpRight size={15} /></Link>
  </div>;
}

function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <div className="container-wide grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <img src={falconWordmark} alt="Falcon Contracting Inc. logo" width="1000" height="343" loading="lazy" className="mb-8 h-auto w-56 max-w-full object-contain object-left" data-testid="img-footer-logo" />
          <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Compact, capable, and grounded residential construction for Calgary homeowners. A clear conversation from the first call to the final detail.</p>
        </div>
        <div>
          <p className="eyebrow mb-6">Explore</p>
          <div className="grid gap-4 text-sm font-medium">
            {primaryServices.map(service => (
               <Link key={service.slug} href={`/services/${service.slug}`} className="transition-colors hover:text-[hsl(var(--primary))]" data-testid={`link-footer-${service.slug}`}>{service.title}</Link>
            ))}
            <Link href="/services/kitchen-renovations" className="transition-colors hover:text-[hsl(var(--primary))]">Kitchen renovations</Link>
            <Link href="/services/bathroom-renovations" className="transition-colors hover:text-[hsl(var(--primary))]">Bathroom renovations</Link>
            <Link href="/gallery" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-gallery">Gallery</Link>
            <Link href="/service-areas" className="transition-colors hover:text-[hsl(var(--primary))]">Service areas</Link>
             <Link href="/about" className="transition-colors hover:text-[hsl(var(--primary))]">About Falcon</Link>
            <Link href="/contact" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-contact-page">Contact us</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-6">Talk to Falcon</p>
          <div className="grid gap-5 text-sm font-medium">
            <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'footer' })} className="flex items-center gap-3 text-lg transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-phone"><Phone size={18} className="text-[hsl(var(--primary))]" /> {phone}</a>
            <a href={emailHref} onClick={() => trackFalconEvent('email_click', { location: 'footer' })} className="flex items-center gap-3 transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-email"><Mail size={18} className="shrink-0 text-[hsl(var(--primary))]" /> {email}</a>
            <p className="flex items-start gap-3 leading-relaxed text-[hsl(var(--muted-foreground))]"><MapPin size={18} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />Serving Calgary and surrounding communities. Please contact us to discuss your project location.</p>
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

function CtaBand() {
  return (
    <section className="border-y border-[hsl(var(--primary)/.2)] bg-[hsl(var(--background))] bg-noise py-20 text-center md:py-28">
      <div className="container-wide max-w-3xl">
        <div className="mx-auto mb-8 h-12 w-12 rounded-full border-2 border-[hsl(var(--primary))] p-3">
          <Hammer className="h-full w-full text-[hsl(var(--primary))]" />
        </div>
        <h2 className="mb-6 font-display text-4xl font-medium tracking-tight md:text-5xl">Ready to talk details?</h2>
        <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-[hsl(var(--muted-foreground))]">Tell us about your home, your ideas, and the space you're looking to change. We’ll help you find a clear, practical next step.</p>
         <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location: 'cta_band' })} className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-8 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1">Start the conversation <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="reviews" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] pt-16 md:pt-20">
      <div className="container-wide">
        <div className="mb-6">
          <p className="eyebrow mb-4">Customer experiences</p>
          <h2 className="font-display text-4xl font-medium md:text-5xl">Hear directly from our customers.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Read what customers say about working with Falcon Contracting Inc.</p>
        </div>
        <GoogleReviewsWidget />
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="home-page bg-noise min-h-screen">
      <Seo title={pageMeta['/'].title} description={pageMeta['/'].description} canonical={pageMeta['/'].canonical} />
      <Header />
      <main>
        {/* HERO */}
        <section className="relative min-h-[720px] overflow-hidden border-b border-[hsl(var(--border))] py-16 md:min-h-[790px] md:py-20">
          <div className="pointer-events-none absolute inset-0">
            <img src={heroLivingRoom} alt="Calgary home renovation living room with a fireplace and warm wood flooring." width="768" height="1020" loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-[center_58%]" data-testid="img-home-hero" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--background)/.98)_0%,hsl(var(--background)/.91)_34%,hsl(var(--background)/.62)_68%,hsl(var(--background)/.48)_100%)] opacity-50" />
            <div className="absolute inset-0 bg-[hsl(var(--background)/.16)]" />
          </div>
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-[hsl(var(--primary)/.16)]" />
          <div className="pointer-events-none absolute -right-8 -top-10 h-72 w-72 rounded-full border border-[hsl(var(--primary)/.08)]" />
          <div className="container-wide relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_.75fr]">
            <div className="reveal">
              <p className="eyebrow mb-6">Calgary, Alberta</p>
              <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[5.5rem]">
                Calgary general contractor for <span className="text-[hsl(var(--primary))] italic">home renovations.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Falcon Contracting Inc. specializes in home renovations, basements, landscaping, and garages. We build practical spaces that work for the people living in them.</p>
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location: 'home_hero' })} className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-8 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1" data-testid="button-home-hero-cta">Request a Calgary quote <ArrowUpRight size={15} /></Link>
                <a href="#services" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[hsl(var(--foreground))]" data-testid="link-hero-services">See what we build <ArrowDownRight size={15} className="text-[hsl(var(--primary))]" /></a>
              </div>
            </div>
            <div className="relative border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-2xl md:p-8 reveal reveal-d2">
              <p className="eyebrow mb-5">Explore our main services</p>
              <h2 className="font-display text-3xl">Start with your space.</h2>
              <div className="mt-6 grid gap-3">
                {[['Secondary suites', 'secondary-suites'], ['Basement development', 'basement-development'], ['Home renovations', 'home-renovations']].map(([title, slug]) => <Link key={slug} href={`/services/${slug}`} className="flex items-center justify-between border-b border-[hsl(var(--border))] py-4 font-semibold hover:text-[hsl(var(--primary))]" data-testid={`link-hero-${slug}`}>{title}<ArrowUpRight size={17} /></Link>)}
              </div>
              <div className="mt-6 flex justify-end"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-center text-[9px] font-extrabold uppercase leading-3 tracking-[.1em] text-[hsl(var(--primary-foreground))]">Calgary<br />built</div></div>
            </div>
          </div>
        </section>
        <ReviewsSection />

        <section id="service-area" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-16 md:py-20">
          <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">Calgary service area</p>
              <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">Residential projects planned around Calgary homes.</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="border-l border-[hsl(var(--primary)/.55)] pl-5">
                <h3 className="font-display text-xl">Calgary homeowners</h3>
                <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Renovations, basements, suites and exterior work shaped around the existing property.</p>
              </div>
              <div className="border-l border-[hsl(var(--primary)/.55)] pl-5">
                <h3 className="font-display text-xl">Across Calgary</h3>
                <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Tell us your community and your project needs so we can discuss the right next step.</p>
              </div>
              <div className="border-l border-[hsl(var(--primary)/.55)] pl-5">
                <h3 className="font-display text-xl">Surrounding communities</h3>
                <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Ask about your property location, access conditions and the right next step for the scope.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="our-process" className="scroll-mt-24 border-t border-[hsl(var(--border))] pt-20 pb-8 md:pt-24 md:pb-10 lg:scroll-mt-28">
          <div className="container-wide">
            <p className="eyebrow mb-5">Our process</p>
            <h2 className="font-display text-4xl font-medium md:text-5xl">From first consultation to final walkthrough.</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[hsl(var(--muted-foreground))]">The details vary by property and scope. These four stages show how we turn an initial idea into a workable plan and a finished space.</p>
            <ol className="mt-10 grid gap-px bg-[hsl(var(--border))] md:grid-cols-4">
              {[
                { title: 'Consultation', body: 'We discuss what you want to change, how you use the space, your priorities and the questions that need answering before a scope can be set.', Icon: Phone, image: falconLivingRoom },
                { title: 'Site & scope', body: 'Existing conditions, access, services, materials and any structural or permit considerations inform a realistic sequence and project scope.', Icon: Ruler, image: processSitePhoto },
                { title: 'Construction', body: 'Work proceeds in a coordinated order, with practical communication about progress, decisions and any conditions uncovered along the way.', Icon: Hammer, image: processConstructionPhoto },
                { title: 'Walkthrough', body: 'We review the completed work together, discuss finishing details and confirm the next steps before closing out the project.', Icon: Check, image: processWalkthroughPhoto },
              ].map((step, index) => (
                <li key={step.title} className="relative isolate min-h-[340px] overflow-hidden bg-[hsl(var(--background))] p-7 text-white">
                  <img src={step.image} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/55 to-black/80" />
                  <div className="flex items-center justify-between text-[hsl(var(--primary))]"><span className="font-mono-brand text-xs">0{index + 1}</span><step.Icon size={28} aria-hidden="true" /></div>
                  <h3 className="mt-7 font-display text-xl">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/90">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-28 pt-8 pb-24 md:pt-10 md:pb-32">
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
                  <Link key={service.slug} href={`/services/${service.slug}`} className="group relative isolate min-h-[340px] overflow-hidden bg-[hsl(var(--background))] p-8 text-white" data-testid={`link-home-service-${service.slug}`}>
                    <img src={homeServiceImages[service.slug]} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/55 to-black/80" />
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm bg-black/50 text-[hsl(var(--primary))] transition-transform group-hover:scale-110">
                      <Icon size={24} />
                    </div>
                    <p className="font-mono-brand mb-4 text-[10px] font-bold text-white/80">{service.number}</p>
                    <h3 className="mb-3 font-display text-2xl font-medium">{service.title}</h3>
                    <p className="mb-8 text-sm leading-relaxed text-white/90">{service.short}</p>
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
                  { title: 'Calgary project planning', body: 'Falcon Contracting Inc. is a Calgary-based company founded in 2021. Ask about current insurance, licensing, warranty and trade-partner documentation for the specific project scope.' },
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
                  <img src={item.image} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
  const articleTopics: Record<string, string[]> = {
    'basement-development': ['Basement renovations', 'Basement finishing'],
    'basement-renovations': ['Basement renovations', 'Basement finishing'],
    'basement-finishing': ['Basement finishing', 'Basement renovations'],
    'secondary-suites': ['Basement renovations', 'Basement finishing'],
    'home-renovations': ['Home renovations', 'Kitchen renovations', 'Bathroom renovations'],
    'home-additions': ['Home renovations'],
    'kitchen-renovations': ['Kitchen renovations'],
    'bathroom-renovations': ['Bathroom renovations'],
    'kitchens-bathrooms': ['Kitchen renovations', 'Bathroom renovations'],
  };
  const relatedArticles = posts.filter((post) => (articleTopics[slug] ?? [service.title]).includes(post.category)).slice(0, 3);
  const isHomeRenovations = slug === 'home-renovations';
  const hasServicePhotos = slug !== 'garage-flooring';
  const displayTitle = ({
    'basement-development': 'Calgary basement development',
    garages: 'Calgary garage construction',
    landscaping: 'Calgary landscaping construction',
    framing: 'Calgary framing contractor',
    roofing: 'Calgary roofing contractor',
    'kitchens-bathrooms': 'Kitchen & bathroom renovations Calgary',
  } as Record<string, string>)[slug] || `Calgary ${service.title.toLowerCase()}`;
  const parentService = primaryServices.find((item) => item.slug === slug || item.subservices.some((subservice) => subservice.slug === slug));
  const isPrimaryService = parentService?.slug === slug;
  
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={content?.seo?.title || `${service.title} Calgary | Falcon Contracting Inc.`} description={content?.seo?.description || service.short} canonical={content?.seo?.canonical} schemaType="service" serviceName={service.title} faqs={content?.faqs} />
      <Header />
      <main>
        {isHomeRenovations ? (
          <section className="relative isolate overflow-hidden border-b border-[hsl(var(--border))] py-20 text-white md:py-28">
            <ServiceHeroPhoto slug={slug} />
            <div className="container-wide">
              <div>
                <p className="eyebrow mb-6 text-[hsl(var(--primary))]">Home renovations · Calgary, AB</p>
                <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.08] tracking-tight md:text-6xl xl:text-7xl">Calgary home renovations, planned around you.</h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85">From one connected room to a whole-home transformation, Falcon Contracting Inc. helps Calgary homeowners make thoughtful changes with a clear plan for the existing space, the construction work and the finished result.</p>
                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location: 'home_renovations_hero' })} className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))]">Plan your renovation <ArrowUpRight size={16} /></Link>
                  <a href="#home-renovation-options" className="inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-2 text-xs font-bold uppercase tracking-[.12em]">Explore the possibilities <ArrowDownRight size={16} /></a>
                </div>
                <p className="mt-9 border-l border-[hsl(var(--primary)/.7)] pl-4 text-sm leading-6 text-white/85">Whole-home & main-floor work · Kitchens & bathrooms · Structural changes · Additions</p>
              </div>
            </div>
          </section>
        ) : <section className="relative isolate flex min-h-[440px] items-center overflow-hidden border-b border-[hsl(var(--border))] py-20 text-white md:min-h-[520px] md:py-28">
          {hasServicePhotos && <ServiceHeroPhoto slug={slug} />}
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{parentService && !isPrimaryService ? `${parentService.title} · ` : ''}{service.number}</p>
            <h1 className="mb-8 font-display text-5xl font-medium tracking-tight md:text-7xl">{displayTitle}.</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{service.short}</p>
          </div>
        </section>}
        <section className="py-16 md:py-20">
          <div className="container-wide grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow mb-5">The Falcon approach</p>
              <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">Clear thinking.<br />Careful building.</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-[hsl(var(--muted-foreground))]">{content?.intro ?? `Falcon brings a careful, disciplined approach to ${service.title.toLowerCase()}, with clear planning and a practical construction scope.`}</p>
              {hasServicePhotos && <ServiceApproachPhoto slug={slug} />}
            </div>
            <div>
              <div className="grid gap-9">
                {(content?.sections ?? [
                  { title: 'Built for Calgary', body: 'Every structural change, finish and material choice is considered for the way homes are lived in here. We prioritize longevity, function and a clear construction process.' },
                  { title: 'The next useful step', body: 'We start with a direct conversation about the existing conditions, the intended result and the sequence of work required to get there.' },
                ]).map((section) => <div key={section.title} className="border-l border-[hsl(var(--primary)/.55)] pl-6"><h3 className="font-display text-2xl font-medium">{section.title}</h3><p className="mt-3 text-base leading-7 text-[hsl(var(--muted-foreground))]">{section.body}</p></div>)}
              </div>
              {content && <div className="mt-10 border-t border-[hsl(var(--border))] pt-8"><p className="eyebrow mb-5">Project scope can include</p><div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{content.scope.map((item) => <div key={item} className="flex items-start gap-3 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-[hsl(var(--primary))]" /><span>{item}</span></div>)}</div></div>}
              <Link href="/contact" onClick={() => trackFalconEvent('quote_cta_click', { location: `service_${slug}` })} className="mt-10 inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))]" data-testid={`link-${slug}-discuss-project`}>Discuss your project <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>
        {isHomeRenovations && (
          <section id="home-renovation-options" className="scroll-mt-24 border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-16 md:py-20 lg:scroll-mt-28">
            <div className="container-wide">
              <p className="eyebrow mb-5">Where to start</p>
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-2xl font-display text-4xl font-medium md:text-5xl">A renovation shaped around your priorities.</h2>
                <p className="max-w-md text-sm leading-7 text-[hsl(var(--muted-foreground))]">These are common starting points, not preset packages. We discuss the home and your goals before recommending a project scope.</p>
              </div>
              <div className="grid gap-px bg-[hsl(var(--border))] md:grid-cols-3">
                {[
                  { number: '01', title: 'Whole-home & main-floor', body: 'Bring connected rooms, circulation and finishes into a coherent plan, whether the changes span one level or the whole house.', href: '/contact', link: 'Discuss your home' },
                  { number: '02', title: 'Kitchens & bathrooms', body: 'Improve the spaces you use every day with thoughtful layouts, durable finishes and coordinated services.', href: '/services/kitchen-renovations', link: 'Explore kitchens' },
                  { number: '03', title: 'Layout & structure', body: 'Consider a more open or functional layout with the assessment, engineering and permit coordination the work requires.', href: '/services/load-bearing-wall-removal', link: 'Explore wall changes' },
                ].map((option) => <article key={option.title} className="flex flex-col bg-[hsl(var(--background))] p-7 md:p-8">
                  <span className="font-mono-brand text-xs text-[hsl(var(--primary))]">{option.number}</span>
                  <h3 className="mt-8 font-display text-2xl">{option.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{option.body}</p>
                  <Link href={option.href} className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[hsl(var(--primary))] pb-2 text-xs font-bold uppercase tracking-[.1em]">{option.link} <ArrowUpRight size={15} /></Link>
                </article>)}
              </div>
              <p className="mt-8 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Considering a bathroom, addition or accessory residential building? Explore all the specialized services below.</p>
            </div>
          </section>
        )}
        {(content?.process || content?.checklist) && (
          <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-16 md:py-20">
            <div className="container-wide grid gap-12 lg:grid-cols-2">
              {content.process && <div><p className="eyebrow mb-5">How we approach the work</p><h2 className="font-display text-3xl font-medium">A clear project path.</h2><ol className="mt-7 grid gap-4">{content.process.map((step, index) => <li key={step} className="flex gap-4 border-l border-[hsl(var(--primary)/.55)] pl-4 text-sm leading-6 text-[hsl(var(--muted-foreground))]"><span className="font-mono-brand text-xs text-[hsl(var(--primary))]">{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div>}
              {content.checklist && <div><p className="eyebrow mb-5">Planning checklist</p><h2 className="font-display text-3xl font-medium">Useful items to consider.</h2><ul className="mt-7 grid gap-4">{content.checklist.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]"><Check size={16} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />{item}</li>)}</ul></div>}
            </div>
          </section>
        )}
        {hasServicePhotos && <ServiceProjectCarousel key={slug} photos={getServiceProjectSlides(slug)} serviceName={service.title} />}
        {relatedArticles.length > 0 && <section className="border-t border-[hsl(var(--border))] py-16 md:py-20">
          <div className="container-wide">
            <p className="eyebrow mb-4">Planning resources</p>
            <h2 className="font-display text-3xl font-medium md:text-4xl">Read before you renovate.</h2>
            <p className="mt-4 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Explore practical articles related to {service.title.toLowerCase()}.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedArticles.map((post) => <article key={post.slug} className="flex flex-col border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
                <p className="eyebrow">{post.category}</p>
                <h3 className="mt-4 font-display text-2xl">{post.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))]" data-testid={`link-service-article-${post.slug}`}>Read the article <ArrowUpRight size={15} /></Link>
              </article>)}
            </div>
          </div>
        </section>}
        {content?.faqs && <section className="border-t border-[hsl(var(--border))] py-16 md:py-20"><div className="container-wide max-w-4xl"><p className="eyebrow mb-5">Questions Calgary homeowners ask</p><h2 className="font-display text-3xl font-medium md:text-4xl">Frequently asked questions.</h2><div className="mt-8 grid gap-4">{content.faqs.map((faq) => <article key={faq.question} className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"><h3 className="font-display text-xl">{faq.question}</h3><p className="mt-3 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{faq.answer}</p></article>)}</div></div></section>}
        <section className="border-t border-[hsl(var(--border))] py-16 md:py-20">
          <div className="container-wide grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div><p className="eyebrow mb-5">Request a quote</p><h2 className="font-display text-4xl font-medium">Tell us about your Calgary project.</h2><p className="mt-5 max-w-xl leading-7 text-[hsl(var(--muted-foreground))]">Share your budget direction, design goals and project basics. Falcon can help identify a practical next step.</p></div>
            <div className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"><ProjectInquiryLink location={`${slug}-service`} /></div>
          </div>
        </section>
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
              <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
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
        <section className="border-t border-[hsl(var(--border))] py-10"><div className="container-wide"><Link href="/gallery" className="inline-flex items-center gap-2 font-semibold text-[hsl(var(--primary))]" data-testid="link-service-full-gallery">Explore the full project gallery <ArrowRight size={16} /></Link></div></section>
      </main>
      <Footer />
    </div>
  );
}

function Blog() {
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/blog'].title} description={pageMeta['/blog'].description} canonical={pageMeta['/blog'].canonical} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">Field Notes</p>
            <h1 className="mb-6 font-display text-5xl font-medium tracking-tight md:text-7xl">Calgary home renovation ideas.</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Practical insights on basements, renovations, suites, structural work and the construction decisions that happen before work begins.</p>
          </div>
        </section>
        <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card)/.45)] py-16 md:py-20">
          <div className="container-wide">
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow mb-4">High-intent topic clusters</p>
              <h2 className="font-display text-3xl font-medium md:text-4xl">Answers for Calgary homeowners planning the next step.</h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-5">
              {topicClusters.map((topic) => (
                <article key={topic.title} className="flex flex-col border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6">
                  <p className="font-mono-brand text-[10px] uppercase tracking-[.13em] text-[hsl(var(--primary))]">{topic.category}</p>
                  <h3 className="mt-4 font-display text-xl">{topic.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{topic.body}</p>
                  <div className="mt-6 grid gap-2 text-[10px] font-bold uppercase tracking-[.12em]">
                    <Link href={topic.href} className="text-[hsl(var(--primary))] hover:underline">Read the guide <ArrowUpRight size={13} className="ml-1 inline" /></Link>
                    <Link href={topic.related} className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">Related service <ArrowUpRight size={13} className="ml-1 inline" /></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow mb-3">Falcon Contracting Inc.</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">Written by the Falcon Contracting Inc. team · Calgary renovation planning and construction.</p>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 text-[10px] font-bold uppercase tracking-[.13em] text-[hsl(var(--primary))]">Request a project estimate <ArrowUpRight size={13} /></Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link key={post.slug} href={`/${post.slug}`} className="group flex h-full flex-col border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 transition-colors hover:border-[hsl(var(--primary)/.5)]">
                  <p className="font-mono-brand mb-4 text-[10px] uppercase tracking-[.15em] text-[hsl(var(--primary))]">{post.category} · {post.date}</p>
                  <h2 className="mb-4 font-display text-2xl font-medium transition-colors group-hover:text-[hsl(var(--primary))]">{post.title}</h2>
                  <p className="mb-8 flex-1 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{post.excerpt}</p>
                  <div className="mt-auto grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    <span>By Falcon Contracting Inc.</span>
                    <span className="flex items-center gap-2 text-[hsl(var(--primary))]">Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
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

function Article({ staticArticleBody }: { staticArticleBody?: string } = {}) {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((item) => item.slug === slug);
  const initialHtml = staticArticleBody ?? (slug ? authoredArticleBodies[slug] : null) ?? null;
  const [html, setHtml] = useState<string | null>(initialHtml);
  const [bodyError, setBodyError] = useState(false);

  useEffect(() => {
    let active = true;
    if (staticArticleBody !== undefined || initialHtml !== null) {
      setHtml(initialHtml);
      return () => { active = false; };
    }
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
  }, [initialHtml, slug, staticArticleBody]);

  if (!post) return <NotFound />;
  
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={articleSeoTitles[post.slug] || `${post.title} | Falcon Field Notes`} description={post.excerpt} article canonical={`https://falconcontractinginc.com/${post.slug}`} articleDate={post.datePublished} articleCategory={post.category} />
      <Header />
      <main>
        <article>
          <section className="border-b border-[hsl(var(--border))] py-20 md:py-32">
            <div className="container-wide max-w-4xl text-center">
              <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{post.category} <span className="mx-2 text-[hsl(var(--muted-foreground))]">/</span> {post.date}</p>
              <h1 className="mx-auto mb-8 max-w-3xl font-display text-4xl font-medium tracking-tight md:text-6xl">{businessName(post.title)}</h1>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">{businessName(post.excerpt)}</p>
              <p className="mt-6 text-xs uppercase tracking-[.13em] text-[hsl(var(--muted-foreground))]">By Falcon Contracting Inc. · Published {post.date}</p>
            </div>
          </section>
          <section className="py-20 md:py-28">
            <div className="container-wide max-w-3xl">
              <div className="prose prose-invert prose-p:text-[hsl(var(--muted-foreground))] prose-headings:font-display prose-a:text-[hsl(var(--primary))] max-w-none">
                {bodyError ? (
                  <p>We could not load this article. Please refresh the page or contact Falcon Contracting Inc. for help.</p>
                ) : html === null ? (
                  <p aria-live="polite">Loading article…</p>
                ) : (
                  <div dangerouslySetInnerHTML={{ __html: businessName(html) }} />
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

function GuidePage({ slug }: { slug: string }) {
  const guide = guideContent[slug];
  if (!guide) return <NotFound />;

  return (
    <div className="bg-noise min-h-screen">
      <Seo title={guide.title} description={guide.description} canonical={guide.canonical} schemaType="article" articleDate={guide.datePublished} articleCategory={guide.category} faqs={guide.faqs} />
      <Header />
      <main>
        <article>
          <section className="border-b border-[hsl(var(--border))] py-20 md:py-32">
            <div className="container-wide max-w-4xl text-center">
              <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{guide.category} <span className="mx-2 text-[hsl(var(--muted-foreground))]">/</span> {guide.dateLabel}</p>
              <h1 className="mx-auto mb-8 max-w-4xl font-display text-4xl font-medium tracking-tight md:text-6xl">{guide.title.replace(' | Falcon Contracting', '')}</h1>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">{businessName(guide.intro)}</p>
              <p className="mt-6 text-xs uppercase tracking-[.13em] text-[hsl(var(--muted-foreground))]">By Falcon Contracting Inc.</p>
            </div>
          </section>
          <section className="py-20 md:py-28">
            <div className="container-wide max-w-3xl">
              <div className="grid gap-10">
                {guide.sections.map((section, index) => (
                  <section key={section.title} className="border-l border-[hsl(var(--primary)/.55)] pl-6">
                    <p className="font-mono-brand text-xs text-[hsl(var(--primary))]">0{index + 1}</p>
                    <h2 className="mt-3 font-display text-3xl font-medium">{section.title}</h2>
                    <p className="mt-4 text-base leading-8 text-[hsl(var(--muted-foreground))]">{businessName(section.body)}</p>
                  </section>
                ))}
              </div>
              {guide.checklist && (
                <section className="mt-16 border-t border-[hsl(var(--border))] pt-10">
                  <p className="eyebrow mb-4">Planning checklist</p>
                  <h2 className="font-display text-3xl font-medium">Useful questions to bring to a consultation.</h2>
                  <ul className="mt-7 grid gap-4">{guide.checklist.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]"><Check size={16} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />{item}</li>)}</ul>
                </section>
              )}
              <section className="mt-16 border-t border-[hsl(var(--border))] pt-10">
                <p className="eyebrow mb-4">Continue planning</p>
                <h2 className="font-display text-3xl font-medium">Related Falcon services and guides.</h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {guide.relatedLinks.map((link) => <Link key={link.href + link.label} href={link.href} className="flex items-center justify-between border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-4 text-sm font-semibold transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]">{link.label}<ArrowUpRight size={15} /></Link>)}
                </div>
              </section>
            </div>
          </section>
          {guide.faqs && <section className="border-t border-[hsl(var(--border))] py-16 md:py-20"><div className="container-wide max-w-3xl"><p className="eyebrow mb-5">Questions Calgary homeowners ask</p><h2 className="font-display text-3xl font-medium">Frequently asked questions.</h2><div className="mt-8 grid gap-4">{guide.faqs.map((faq) => <article key={faq.question} className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6"><h3 className="font-display text-xl">{faq.question}</h3><p className="mt-3 text-sm leading-7 text-[hsl(var(--muted-foreground))]">{faq.answer}</p></article>)}</div></div></section>}
          <CtaBand />
        </article>
      </main>
      <Footer />
    </div>
  );
}

function About() {
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/about'].title} description={pageMeta['/about'].description} canonical={pageMeta['/about'].canonical} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6">About Falcon</p>
            <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">Calgary renovation contractors with a practical plan.</h1>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide max-w-3xl">
            <div className="grid gap-10">
              <section className="border-l-2 border-[hsl(var(--primary))] pl-6">
                <p className="eyebrow mb-5">Meet the person behind Falcon</p>
                <h2 className="font-display text-3xl font-medium md:text-4xl">Shaheen Manouchehr</h2>
                <p className="mt-5 text-base leading-8 text-[hsl(var(--muted-foreground))]">For a conversation about your project, connect directly with Shaheen and the Falcon Contracting Inc. team. We’ll discuss your home, the work you have in mind and the next steps before making assumptions about the scope.</p>
              </section>
              <section>
                <p className="eyebrow mb-5">Our Calgary focus</p>
                <h2 className="font-display text-3xl font-medium md:text-4xl">Residential construction shaped around real homes.</h2>
                <p className="mt-5 text-base leading-8 text-[hsl(var(--muted-foreground))]">Founded in 2021, Falcon Contracting Inc. helps Calgary-area homeowners plan and build practical residential improvements. Our work includes home renovations, kitchens, bathrooms, basements, secondary suites, garages, landscaping, framing and roofing conversations.</p>
              </section>
              <section className="border-l border-[hsl(var(--primary)/.55)] pl-6">
                <h2 className="font-display text-3xl font-medium">Planning, communication and workmanship.</h2>
                <p className="mt-4 text-base leading-8 text-[hsl(var(--muted-foreground))]">The approach is straightforward: understand the existing conditions, define the intended result, coordinate the construction scope and keep the conversation clear from consultation through final walkthrough. The goal is work that functions well, fits the property and is easier for homeowners to make decisions around.</p>
              </section>
              <section className="border-t border-[hsl(var(--border))] pt-8">
                <p className="eyebrow mb-5">Trust signals</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5"><p className="font-display text-2xl">2021</p><p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Founded and serving Calgary homeowners.</p></div>
                  <a href={reviewSearchUrl} target="_blank" rel="noopener noreferrer" className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 hover:border-[hsl(var(--primary))]"><p className="font-display text-2xl">Reviews</p><p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Read current customer comments on Google.</p></a>
                  <div className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5"><p className="font-display text-2xl">Calgary</p><p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Serving Calgary and surrounding communities.</p></div>
                </div>
                <p className="mt-5 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Questions about licensing, insurance, warranties or trade qualifications should be confirmed directly for the specific project scope. We do not publish credentials that have not been verified in the supplied business information.</p>
              </section>
              <div className="flex flex-wrap gap-4">
                <Link href="/gallery" className="inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 text-xs font-bold uppercase tracking-[.13em] text-[hsl(var(--primary))]">View completed work <ArrowUpRight size={14} /></Link>
                <Link href="/contact" className="inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 text-xs font-bold uppercase tracking-[.13em] text-[hsl(var(--primary))]">Contact Falcon <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function ServiceAreas() {
  return (
    <div className="bg-noise min-h-screen">
      <Seo {...pageMeta['/service-areas']} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide max-w-4xl">
            <p className="eyebrow mb-6">Service areas</p>
            <h1 className="font-display text-5xl font-medium md:text-7xl">Residential construction in Calgary.</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[hsl(var(--muted-foreground))]">Falcon Contracting Inc. serves homeowners in Calgary and surrounding communities. The location, scope and timing of each project are discussed individually.</p>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="container-wide grid gap-10 md:grid-cols-2">
            <div><MapPin size={32} className="text-[hsl(var(--primary))]" aria-hidden="true" /><h2 className="mt-6 font-display text-3xl">Tell us where you are.</h2><p className="mt-4 leading-8 text-[hsl(var(--muted-foreground))]">Share your community or property location in the project form. We’ll confirm availability and discuss access, local requirements and the right next step. We don’t publish an office or mailing address as a customer visit location.</p></div>
            <div><House size={32} className="text-[hsl(var(--primary))]" aria-hidden="true" /><h2 className="mt-6 font-display text-3xl">Tell us what you’re planning.</h2><p className="mt-4 leading-8 text-[hsl(var(--muted-foreground))]">We discuss renovations, kitchens and bathrooms, basement development, detached garages and landscaping construction. Explore the services or send us a note about your project.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-2 text-sm font-bold">Discuss a project <ArrowUpRight size={16} /></Link></div>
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
  const categories = ['All', 'Secondary suites', 'Basements', 'Kitchens', 'Bathrooms', 'Roofing', 'Framing & renovations', 'Landscaping', 'Garages & exteriors'].filter((category) => category === 'All' || galleryItems.some((item) => item.category === category));
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleItems = activeCategory === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/gallery'].title} description={pageMeta['/gallery'].description} canonical={pageMeta['/gallery'].canonical} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-20 md:py-28">
          <div className="container-wide grid gap-10 md:grid-cols-[1fr_.8fr] md:items-end">
            <div>
              <p className="eyebrow mb-4 text-[hsl(var(--primary))]">The Falcon gallery</p>
              <h1 className="max-w-4xl font-display text-5xl font-medium tracking-tight md:text-7xl">Calgary renovation project gallery.</h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">Browse our renovation and construction photography by service. Open any photo, then use the arrows or swipe to explore the selected category, from construction details to finished spaces.</p>
          </div>
        </section>
        <section className="py-20 md:py-28">
          <div className="container-wide">
            <div className="mb-10 flex flex-wrap gap-2" aria-label="Project categories">
              {categories.map((category) => <button key={category} type="button" onClick={() => { setSelectedPhoto(null); setActiveCategory(category); }} aria-pressed={activeCategory === category} data-testid={`button-gallery-category-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`} className={`border px-4 py-2 text-[10px] font-bold uppercase tracking-[.12em] transition-colors ${activeCategory === category ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]'}`}>{category}</button>)}
            </div>
            <div className="mb-10 border-l border-[hsl(var(--primary)/.55)] pl-5 text-sm leading-7 text-[hsl(var(--muted-foreground))]">
              <p data-testid="text-gallery-category-count"><strong className="text-[hsl(var(--foreground))]">{activeCategory === 'All' ? 'All project photography' : activeCategory}</strong> · {visibleItems.length} photos. Open a photo to browse the collection with previous and next controls.</p>
            </div>
            {visibleItems.length > 0 ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, index) => (
                 <div key={`${item.label}-${index}`} className={index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}>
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
                    <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{item.caption}</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-[.12em]">
                       <Link href={galleryServicePaths[item.category] ?? '/services/home-renovations'} className="text-[hsl(var(--primary))] hover:underline">Related service <ArrowUpRight size={13} className="ml-1 inline" /></Link>
                      <Link href="/contact" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">Discuss a project <ArrowUpRight size={13} className="ml-1 inline" /></Link>
                    </div>
                  </div>
                </div>
              ))}
            </div> : <div className="border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8"><h2 className="font-display text-2xl">Verified {activeCategory.toLowerCase()} photography is coming next.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-[hsl(var(--muted-foreground))]">No matching source photograph was supplied for this category yet. Contact Falcon to discuss the service or add approved project images to the gallery.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 text-xs font-bold uppercase tracking-[.12em] text-[hsl(var(--primary))]">Request a consultation <ArrowUpRight size={14} /></Link></div>}
          </div>
        </section>
        <CtaBand />
      </main>
      <Footer />
      {selectedPhoto && <GalleryLightbox photos={visibleItems} initialIndex={visibleItems.indexOf(selectedPhoto)} onClose={closeLightbox} />}
    </div>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [deliveryError, setDeliveryError] = useState('');
  const inquiry = useForm({
    defaultValues: { name: '', email: '', phone: '', projectType: '', propertyLocation: '', budgetRange: '', targetTimeline: '', message: '' },
  });
  const errors = Object.keys(inquiry.formState.errors);

  const submit = inquiry.handleSubmit(async (values, event) => {
    setDeliveryError('');
    const formElement = event?.target as HTMLFormElement;
    const form = new FormData(formElement);
    const files = form.getAll('photoUpload').filter((file): file is File => file instanceof File && file.size > 0);
    if (files.reduce((total, file) => total + file.size, 0) > 5 * 1024 * 1024) {
      setDeliveryError('Please keep the combined attachment size under 5 MB. Your details have not been sent.');
      return;
    }
    if (files.some((file) => !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type))) {
      setDeliveryError('Please attach JPG, PNG, WebP or PDF files only. Your details have not been sent.');
      return;
    }
    // Netlify handles this existing form in production; Vite does not collect leads.
    if (import.meta.env.DEV) {
      setDeliveryError('This preview cannot deliver inquiries. Your details have not been sent. Please use the live website, call or email Falcon.');
      return;
    }
    try {
      const response = await fetch(import.meta.env.BASE_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error('Inquiry was not accepted');
      trackFalconEvent('project_inquiry_submit', { projectType: values.projectType, propertyLocation: values.propertyLocation });
      setSubmitted(true);
    } catch {
      setDeliveryError('We could not confirm that your inquiry was received. Your details are still here. Please try again, or call or email Falcon before resending if you are unsure.');
    }
  });

  return (
    <div className="bg-noise min-h-screen">
      <Seo title={pageMeta['/contact'].title} description={pageMeta['/contact'].description} canonical={pageMeta['/contact'].canonical} />
      <Header />
      <main>
        <section className="py-20 md:py-32">
          <div className="container-wide grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
            <div className="min-w-0 [overflow-wrap:anywhere]">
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
                  <p className="mb-1 font-mono-brand text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Service area</p>
                  <p className="max-w-full text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Calgary and surrounding communities. Preferred contact: phone or email. Falcon aims to respond to project inquiries within two business days.</p>
                </div>
              </div>
              <p className="mt-10 max-w-md text-sm leading-7 text-[hsl(var(--muted-foreground))]">One inquiry form for every service. Share the project details once, and Falcon can follow up with the right next step.</p>
            </div>
            
            <div id="project-inquiry" className="min-w-0 scroll-mt-32 bg-[hsl(var(--card))] p-6 sm:p-8 md:p-12 border border-[hsl(var(--border))]">
              {submitted ? (
                <div className="flex h-full flex-col justify-center text-center py-10" data-testid="status-form-success">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary)/.1)] text-[hsl(var(--primary))]">
                    <Check size={32} />
                  </div>
                  <h2 className="mb-4 font-display text-3xl font-medium" tabIndex={-1} ref={(element) => element?.focus()}>Inquiry submitted.</h2>
                  <p role="status" className="mx-auto max-w-sm text-base leading-relaxed text-[hsl(var(--muted-foreground))]">Thanks for reaching out. Your inquiry was accepted by our website. Falcon will review the details and follow up.</p>
                  <button type="button" onClick={() => { inquiry.reset(); setDeliveryError(''); setSubmitted(false); }} className="mt-8 text-xs font-bold uppercase tracking-widest text-[hsl(var(--primary))] underline underline-offset-4" data-testid="button-send-another-inquiry">Send another note</button>
                </div>
              ) : (
                <Form {...inquiry}>
                <form name="project-inquiry" method="POST" action={import.meta.env.BASE_URL} encType="multipart/form-data" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className="grid min-w-0 gap-6 [&_input]:min-w-0 [&_input]:w-full [&_select]:min-w-0 [&_select]:w-full [&_textarea]:min-w-0" noValidate aria-busy={inquiry.formState.isSubmitting}>
                  <h2 className="font-display text-2xl">Request a project quote</h2>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">Fields marked * are required.</p>
                  <input type="hidden" name="form-name" value="project-inquiry" />
                  <input type="hidden" name="bot-field" />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field name="name" label="Full name" placeholder="First Last" required errors={errors} />
                    <Field name="phone" label="Phone number" placeholder="587-000-0000" type="tel" required errors={errors} />
                  </div>
                  <Field name="email" label="Email address" placeholder="name@example.com" type="email" required errors={errors} />
                  <Field name="propertyLocation" label="Property location" placeholder="Calgary community or postal code" required errors={errors} />
                  
                  <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    Project type <span className="text-[hsl(var(--primary))]">*</span>
                    <select {...inquiry.register('projectType', { required: true })} required aria-invalid={errors.includes('projectType')} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('projectType') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="select-project-type">
                      <option value="" disabled>Select a service</option>
                      <option value="Secondary suites">Secondary suites</option>
                      {primaryServices.map((service) => <optgroup key={service.slug} label={service.title}><option value={service.title}>{service.title} — overview</option>{service.subservices.filter((item) => item.slug !== 'secondary-suites').map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}</optgroup>)}
                      {legacyServices.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}
                      <option value="Other / not sure">Other / not sure</option>
                    </select>
                  </label>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                      Budget range <span className="text-[hsl(var(--primary))]">*</span>
                      <select {...inquiry.register('budgetRange', { required: true })} required aria-invalid={errors.includes('budgetRange')} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('budgetRange') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="select-budget-range">
                        <option value="" disabled>Select a range</option>
                        <option value="under-25000">Under $25,000</option>
                        <option value="25000-50000">$25,000–$50,000</option>
                        <option value="50000-100000">$50,000–$100,000</option>
                        <option value="100000-200000">$100,000–$200,000</option>
                        <option value="over-200000">Over $200,000</option>
                        <option value="unsure">Not sure yet</option>
                      </select>
                    </label>
                    <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                      Target timeline <span className="text-[hsl(var(--primary))]">*</span>
                      <select {...inquiry.register('targetTimeline', { required: true })} required aria-invalid={errors.includes('targetTimeline')} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('targetTimeline') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="select-target-timeline">
                        <option value="" disabled>Select a timeline</option>
                        <option value="as-soon-as-possible">As soon as possible</option>
                        <option value="within-3-months">Within 3 months</option>
                        <option value="3-6-months">3–6 months</option>
                        <option value="6-12-months">6–12 months</option>
                        <option value="planning-only">Planning only</option>
                      </select>
                    </label>
                  </div>
                  
                  <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    Tell us about the project <span className="text-[hsl(var(--primary))]">*</span>
                    <textarea {...inquiry.register('message', { required: true, validate: (value) => Boolean(value.trim()) })} rows={5} required aria-invalid={errors.includes('message')} placeholder="What are you hoping to change?" className={`resize-y border bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes('message') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="textarea-project-message" />
                  </label>
                  <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
                    Project photos <span className="font-normal normal-case tracking-normal text-[hsl(var(--muted-foreground))]">(optional)</span>
                    <input name="photoUpload" type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" className="border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-4 py-3 text-sm file:mr-4 file:border-0 file:bg-[hsl(var(--primary))] file:px-3 file:py-2 file:text-[10px] file:font-bold file:uppercase file:text-[hsl(var(--primary-foreground))]" data-testid="input-project-photos" />
                    <span className="text-[10px] font-normal normal-case tracking-normal text-[hsl(var(--muted-foreground))]">JPG, PNG, WebP or PDF. Maximum combined size: 5 MB.</span>
                  </label>
                  
                  {errors.length > 0 && <p role="alert" className="text-sm text-[hsl(var(--destructive))]" data-testid="status-form-error">Please complete the highlighted fields with valid details, including a valid email address.</p>}
                  {deliveryError && <p role="alert" className="text-sm leading-6 text-[hsl(var(--destructive))]" data-testid="status-form-delivery-error">{deliveryError}</p>}
                  
                  <button type="submit" disabled={inquiry.formState.isSubmitting} className="group mt-2 inline-flex w-full items-center justify-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto sm:justify-start" data-testid="button-submit-quote">
                    {inquiry.formState.isSubmitting ? 'Sending…' : 'Send project note'} <ArrowUpRight size={15} />
                  </button>
                  <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Your message and optional photos will be sent securely to Falcon Contracting Inc. We aim to respond within two business days.</p>
                </form>
                </Form>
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
  const { register } = useFormContext();
  return (
    <label className="grid gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
      {label}{required && <span className="text-[hsl(var(--primary))]">*</span>}
      <input {...register(name, { required, validate: (value: string) => !required || Boolean(value.trim()), ...(type === 'email' ? { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ } : {}), ...(type === 'tel' ? { validate: (value: string) => value.replace(/\D/g, '').length >= 10 } : {}) })} type={type} placeholder={placeholder} required={required} aria-invalid={errors.includes(name)} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.5)] focus:border-[hsl(var(--primary))] ${errors.includes(name) ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid={`input-${name}`} />
    </label>
  );
}

function LegacyRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return <main className="min-h-screen bg-[hsl(var(--background))] p-10 text-center text-sm text-[hsl(var(--muted-foreground))]">Redirecting to Falcon Contracting Inc.…</main>;
}

function Router({ staticArticleBody }: { staticArticleBody?: string } = {}) {
  const [location] = useLocation();
  const serviceSlug = location.replace('/services/', '');
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location]);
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
        <Route path="/blog/:slug"><Article staticArticleBody={staticArticleBody} /></Route>
        <Route path="/about" component={About} />
        <Route path="/service-areas" component={ServiceAreas} />
        <Route path="/about-us"><LegacyRedirect to="/about" /></Route>
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/cost-of-load-bearing-wall-removal-in-calgary"><GuidePage slug="cost-of-load-bearing-wall-removal-in-calgary" /></Route>
        <Route path="/how-to-tell-if-a-wall-is-load-bearing"><GuidePage slug="how-to-tell-if-a-wall-is-load-bearing" /></Route>
        <Route path="/load-bearing-wall-removal-calgary-guide"><GuidePage slug="load-bearing-wall-removal-calgary-guide" /></Route>
        <Route path="/best-basement-renovation-contractors-in-calgary"><GuidePage slug="best-basement-renovation-contractors-in-calgary" /></Route>
        <Route path="/basement-bar-renovation-calgary"><GuidePage slug="basement-bar-renovation-calgary" /></Route>
        <Route path="/luxury-basement-renovation-calgary"><GuidePage slug="luxury-basement-renovation-calgary" /></Route>
        <Route path="/small-bathroom-renovation-in-calgary"><GuidePage slug="small-bathroom-renovation-in-calgary" /></Route>
        <Route path="/small-basement-renovation-in-calgary"><GuidePage slug="small-basement-renovation-in-calgary" /></Route>
        <Route path="/basement-renovation-design-ideas-calgary"><GuidePage slug="basement-renovation-design-ideas-calgary" /></Route>
        <Route path="/basement-development-cost-in-calgary"><GuidePage slug="basement-development-cost-in-calgary" /></Route>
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
        <Route path="/portfolio/pergola"><LegacyRedirect to="/services/landscaping" /></Route>
        <Route path="/portfolio/concrete"><LegacyRedirect to="/services/landscaping" /></Route>
        <Route path="/services/custom-pergolas"><LegacyRedirect to="/services/landscaping" /></Route>
        <Route path="/services/concrete-services"><LegacyRedirect to="/services/landscaping" /></Route>
        <Route path="/services/basement-framing"><LegacyRedirect to="/services/basement-development" /></Route>
        <Route path="/services/garage-framing"><LegacyRedirect to="/services/garages" /></Route>
        <Route path="/portfolio/retaining-wall"><ServicePage slug="retaining-walls" /></Route>
        <Route path="/portfolio/accessory-residential-building"><ServicePage slug="accessory-residential-buildings" /></Route>
        <Route path="/portfolio/detached-garage-portfolio"><ServicePage slug="detached-garage-builds" /></Route>
        <Route path="/services/:slug"><ServicePage slug={serviceSlug} /></Route>
        <Route path="/:slug"><Article staticArticleBody={staticArticleBody} /></Route>
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

function App({ staticLocation, staticArticleBody }: { staticLocation?: string; staticArticleBody?: string } = {}) {
  const staticLocationHook: BaseLocationHook | undefined = staticLocation
    ? () => [staticLocation, () => undefined]
    : undefined;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} hook={staticLocationHook}>
          <Router staticArticleBody={staticArticleBody} />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
