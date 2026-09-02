import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, Clock3, Hammer, House, Mail, MapPin, Menu, Phone, Quote, Ruler, ShieldCheck, Star, StarHalf, X, ExternalLink } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';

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
const address = '20 Discovery Ridge Close SW #421, Calgary, AB T3H 5X4';

const primaryServices = [
  { slug: 'home-renovations', title: 'Home renovations', short: 'Careful improvements, load-bearing walls, kitchens, bathrooms, and additions.', number: '01', icon: Hammer },
  { slug: 'basement-development', title: 'Basement development', short: 'Turn the lower level into the room your household is missing.', number: '02', icon: House },
  { slug: 'garages', title: 'Garages', short: 'Useful, durable detached structures with a clean architectural line.', number: '03', icon: House },
  { slug: 'landscaping', title: 'Landscaping', short: 'Concrete work, fences, decks, retaining walls, and paving stones.', number: '04', icon: Ruler },
];

const legacyServices = [
  { slug: 'secondary-suites', title: 'Secondary suites', short: 'Thoughtful, code-conscious spaces that work for family or tenants.', number: '05', icon: ShieldCheck },
  { slug: 'kitchens-bathrooms', title: 'Kitchens & bathrooms', short: 'Hard-working rooms, resolved down to the last finish.', number: '06', icon: Ruler },
  { slug: 'framing', title: 'Framing', short: 'A straight, considered structure for the work that follows.', number: '07', icon: Hammer },
  { slug: 'roofing', title: 'Roofing', short: 'Dependable protection, installed with an eye for the details.', number: '08', icon: ShieldCheck },
];

const services = [...primaryServices, ...legacyServices];

const serviceContent: Record<string, {
  intro: string;
  sections: { title: string; body: string }[];
  scope: string[];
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
};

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

const posts = [
  { slug: 'what-to-know-before-finishing-your-calgary-basement', category: 'Basement development', title: 'What to know before finishing your Calgary basement', excerpt: 'A practical starting point for turning unfinished square footage into a useful part of home.', seoDescription: 'Plan your Calgary basement development with practical guidance on intended use, layout, existing conditions, project scope and contractor conversations.', date: 'May 22, 2024', datePublished: '2024-05-22', read: '5 min read' },
  { slug: 'secondary-suite-planning-in-calgary', category: 'Secondary suites', title: 'Planning a secondary suite in Calgary: the early questions', excerpt: 'Before drawings and demolition, a few decisions shape the whole project.', seoDescription: 'Explore the early questions behind a Calgary secondary suite, including intended use, privacy, layout, storage, finishes and a practical construction scope.', date: 'April 18, 2024', datePublished: '2024-04-18', read: '6 min read' },
  { slug: 'a-better-way-to-plan-a-home-renovation', category: 'Renovation', title: 'A better way to plan a home renovation', excerpt: 'How a clear scope and a steady conversation can make a renovation feel less overwhelming.', seoDescription: 'Plan a Calgary home renovation with a clearer scope, practical priorities, careful sequencing and a direct contractor conversation before work begins.', date: 'March 12, 2024', datePublished: '2024-03-12', read: '4 min read' },
];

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
  '/': { title: 'Calgary General Contractor | Falcon Contracting Inc.', description: 'Falcon Contracting builds basements, secondary suites, renovations, kitchens, bathrooms and more for Calgary homeowners and surrounding communities.' },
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
};

type SeoProps = {
  title: string;
  description: string;
  article?: boolean;
  schemaType?: 'website' | 'service' | 'article';
  serviceName?: string;
  articleDate?: string;
  articleCategory?: string;
};

function Seo({ title, description, article = false, schemaType = 'website', serviceName, articleDate, articleCategory }: SeoProps) {
  const [location] = useLocation();
  useEffect(() => {
    const configuredOrigin = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
    const siteOrigin = (configuredOrigin || window.location.origin).replace(/\/+$/, '');
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    const pageUrl = `${siteOrigin}${pathname}`;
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
    } else if (pathname.startsWith('/blog/')) {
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
    script.text = JSON.stringify({ '@context': 'https://schema.org', '@graph': [business, { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Falcon Contracting Inc.', url: `${siteOrigin}/`, publisher: { '@id': businessId } }, pageEntity, { '@type': 'BreadcrumbList', itemListElement: breadcrumbs }] });
    document.head.appendChild(script);
    
    return () => document.getElementById(scriptId)?.remove();
  }, [title, description, article, schemaType, serviceName, articleDate, articleCategory, location]);
  
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [location] = useLocation();
  
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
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
              <div className="absolute left-1/2 top-[calc(100%+1rem)] z-50 w-[360px] -translate-x-1/2 border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl" role="menu" data-testid="menu-services-dropdown">
                <div className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3">
                  <p className="eyebrow text-[hsl(var(--primary))]">What we build</p>
                  <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Residential construction for Calgary homes.</p>
                </div>
                <div className="grid p-2">
                  {primaryServices.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="group flex items-center justify-between rounded px-4 py-3 text-sm font-medium transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--primary))]" role="menuitem" data-testid={`link-dropdown-${service.slug}`}>
                      <span>{service.title}</span>
                      <ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/gallery" className="rounded-full px-5 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))]" data-testid="link-nav-gallery">Gallery</Link>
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
              <div className="grid border-b border-[hsl(var(--border))] pb-3 pt-2 pl-4" data-testid="menu-mobile-services">
                {primaryServices.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} className="flex items-center justify-between py-3 text-base text-[hsl(var(--foreground)/.8)] hover:text-[hsl(var(--primary))]" data-testid={`link-mobile-service-${service.slug}`}>{service.title}<ArrowUpRight size={16} /></Link>
                ))}
              </div>
            )}
            <Link href="/gallery" className="border-b border-[hsl(var(--border))] py-4 font-display text-2xl font-medium" data-testid="link-mobile-gallery">Gallery</Link>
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
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const missing = ['name', 'phone', 'projectType'].some((field) => !String(form.get(field) ?? '').trim());
    if (missing) {
      setError(true);
      setSubmitted(false);
      return;
    }
    setError(false);
    setSubmitted(true);
    event.currentTarget.reset();
  };

  if (submitted) {
    return <div className="py-3" data-testid={`status-${idPrefix}-quick-quote-success`}><Check size={28} className="text-[hsl(var(--primary))]" /><h3 className="mt-5 font-display text-2xl">Thanks — we have the basics.</h3><p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Falcon can take the conversation from here. For anything urgent, call <a href={phoneHref} className="font-semibold text-[hsl(var(--primary))] underline">{phone}</a>.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-[10px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))] underline underline-offset-4" data-testid={`button-${idPrefix}-send-another-quote`}>Send another note</button></div>;
  }

  return <form onSubmit={submit} className="grid gap-3" noValidate>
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
            <Link href="/contact" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-contact-page">Contact us</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-6">Talk to Falcon</p>
          <div className="grid gap-5 text-sm font-medium">
            <a href={phoneHref} className="flex items-center gap-3 text-lg transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-phone"><Phone size={18} className="text-[hsl(var(--primary))]" /> {phone}</a>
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
      <Seo title={pageMeta['/'].title} description={pageMeta['/'].description} />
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
                <Link href="/contact" className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-8 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1" data-testid="button-home-hero-cta">Talk to us about your project <ArrowUpRight size={15} /></Link>
                <a href="#services" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[hsl(var(--foreground))]" data-testid="link-hero-services">See what we build <ArrowDownRight size={15} className="text-[hsl(var(--primary))]" /></a>
              </div>
            </div>
            <div className="relative border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-2xl md:p-8 reveal reveal-d2">
              <QuickQuoteForm idPrefix="hero" />
              <div className="mt-6 flex justify-end"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-center text-[9px] font-extrabold uppercase leading-3 tracking-[.1em] text-[hsl(var(--primary-foreground))]">Calgary<br />built</div></div>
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
  
  return (
    <div className="bg-noise min-h-screen">
      <Seo title={`${service.title} Calgary | Falcon Contracting`} description={service.short} schemaType="service" serviceName={service.title} />
      <Header />
      <main>
        <section className="border-b border-[hsl(var(--border))] py-16 md:py-24">
          <div className="container-wide max-w-4xl text-center">
            <p className="eyebrow mx-auto mb-6 text-[hsl(var(--primary))]">{service.number}</p>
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
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex h-full flex-col border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 transition-colors hover:border-[hsl(var(--primary)/.5)]">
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
                <p>This is a placeholder for the full article content. The information presented here will expand on {post.title.toLowerCase()}, covering local building code considerations, structural requirements, and practical planning steps.</p>
                <p>When planning a major change to your home, a clear scope of work protects the budget and the timeline. By addressing material choices, permits, and structural modifications early, the construction phase becomes an execution of the plan rather than a series of reactions to unexpected variables.</p>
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
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const required = ['name', 'email', 'phone', 'projectType', 'message'];
    const missing = required.filter((field) => !String(form.get(field) ?? '').trim());
    if (missing.length > 0) {
      setErrors(missing);
      setSubmitted(false);
      return;
    }
    setErrors([]);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
                <form onSubmit={submit} className="grid gap-6" noValidate>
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
                  <p className="text-[10px] text-[hsl(var(--muted-foreground))]">This is a frontend build. Your submission will reset the form successfully.</p>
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
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/services/:slug"><ServicePage slug={serviceSlug} /></Route>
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
