import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, Clock3, Hammer, House, Mail, MapPin, Menu, Phone, Quote, Ruler, ShieldCheck, Star, X } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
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
const services = [
  { slug: 'basement-development', title: 'Basement development', short: 'Turn the lower level into the room your household is missing.', number: '01', icon: House },
  { slug: 'secondary-suites', title: 'Secondary suites', short: 'Thoughtful, code-conscious spaces that work for family or tenants.', number: '02', icon: ShieldCheck },
  { slug: 'home-renovations', title: 'Home renovations', short: 'Careful improvements to the way your Calgary home lives.', number: '03', icon: Hammer },
  { slug: 'kitchens-bathrooms', title: 'Kitchens & bathrooms', short: 'Hard-working rooms, resolved down to the last finish.', number: '04', icon: Ruler },
  { slug: 'garages', title: 'Garages', short: 'Useful, durable additions with a clean architectural line.', number: '05', icon: House },
  { slug: 'landscaping', title: 'Landscaping', short: 'Outdoor construction that makes the whole property feel finished.', number: '06', icon: Ruler },
  { slug: 'framing', title: 'Framing', short: 'A straight, considered structure for the work that follows.', number: '07', icon: Hammer },
  { slug: 'roofing', title: 'Roofing', short: 'Dependable protection, installed with an eye for the details.', number: '08', icon: ShieldCheck },
];

const posts = [
  { slug: 'what-to-know-before-finishing-your-calgary-basement', category: 'Basement development', title: 'What to know before finishing your Calgary basement', excerpt: 'A practical starting point for turning unfinished square footage into a useful part of home.', seoDescription: 'Plan your Calgary basement development with practical guidance on intended use, layout, existing conditions, project scope and contractor conversations.', date: 'May 22, 2024', datePublished: '2024-05-22', read: '5 min read' },
  { slug: 'secondary-suite-planning-in-calgary', category: 'Secondary suites', title: 'Planning a secondary suite in Calgary: the early questions', excerpt: 'Before drawings and demolition, a few decisions shape the whole project.', seoDescription: 'Explore the early questions behind a Calgary secondary suite, including intended use, privacy, layout, storage, finishes and a practical construction scope.', date: 'April 18, 2024', datePublished: '2024-04-18', read: '6 min read' },
  { slug: 'a-better-way-to-plan-a-home-renovation', category: 'Renovation', title: 'A better way to plan a home renovation', excerpt: 'How a clear scope and a steady conversation can make a renovation feel less overwhelming.', seoDescription: 'Plan a Calgary home renovation with a clearer scope, practical priorities, careful sequencing and a direct contractor conversation before work begins.', date: 'March 12, 2024', datePublished: '2024-03-12', read: '4 min read' },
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
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.94)] backdrop-blur-md">
      <div className="container-wide relative flex h-[82px] items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" data-testid="link-header-logo">
          <img src={falconLogo} alt="Falcon Contracting Inc. logo" width="48" height="48" className="h-12 w-12 rounded-full object-cover object-top" data-testid="img-header-logo" />
          <span className="hidden text-[11px] font-bold uppercase tracking-[.22em] text-[hsl(var(--foreground))] sm:block">Falcon<br /><span className="font-mono-brand font-normal tracking-[.12em] text-[hsl(var(--muted-foreground))]">Contracting Inc.</span></span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted)/.32)] p-1 lg:flex" aria-label="Primary navigation">
          <div className="relative">
            <button type="button" onClick={() => { setServicesOpen(!servicesOpen); setContactOpen(false); }} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${servicesOpen ? 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]' : 'text-[hsl(var(--foreground)/.8)] hover:text-[hsl(var(--primary))]'}`} aria-expanded={servicesOpen} aria-haspopup="true" data-testid="button-nav-services">Services <ChevronDown size={15} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} /></button>
            {servicesOpen && <div className="absolute left-1/2 top-[calc(100%+1rem)] z-50 w-[340px] -translate-x-1/2 border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-3 shadow-xl" role="menu" data-testid="menu-services-dropdown">
              <div className="border-b border-[hsl(var(--border))] px-3 pb-3">
                <p className="eyebrow text-[hsl(var(--muted-foreground))]">What we build</p>
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">Residential construction for Calgary homes.</p>
              </div>
              <div className="grid gap-1 pt-2">
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="group flex items-center justify-between px-3 py-2.5 text-sm transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--primary))]" role="menuitem" data-testid={`link-dropdown-${service.slug}`}><span>{service.title}</span><ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" /></Link>)}
              </div>
            </div>}
          </div>
          <Link href="/blog" className="rounded-full px-4 py-2.5 text-sm font-medium text-[hsl(var(--foreground)/.8)] transition-colors hover:bg-[hsl(var(--background))] hover:text-[hsl(var(--primary))]" data-testid="link-nav-blog">Blog</Link>
          <Link href="/gallery" className="rounded-full px-4 py-2.5 text-sm font-medium text-[hsl(var(--foreground)/.8)] transition-colors hover:bg-[hsl(var(--background))] hover:text-[hsl(var(--primary))]" data-testid="link-nav-gallery">Gallery</Link>
          <Link href="/contact" className="rounded-full px-4 py-2.5 text-sm font-medium text-[hsl(var(--foreground)/.8)] transition-colors hover:bg-[hsl(var(--background))] hover:text-[hsl(var(--primary))]" data-testid="link-nav-contact">Contact us</Link>
        </nav>
        <div className="flex items-center gap-3">
          <a href={phoneHref} className="hidden items-center gap-2 text-sm font-semibold xl:flex" data-testid="link-header-phone"><Phone size={15} className="text-[hsl(var(--primary))]" /> {phone}</a>
          <button type="button" onClick={() => { setContactOpen(!contactOpen); setServicesOpen(false); }} className={`hidden items-center gap-2 rounded-full px-4 py-3 text-xs font-bold uppercase tracking-[.12em] transition-all hover:-translate-y-0.5 md:flex ${contactOpen ? 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]' : 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'}`} aria-expanded={contactOpen} aria-haspopup="dialog" data-testid="button-header-contact">{contactOpen ? 'Close form' : 'Quick quote'} <ArrowUpRight size={14} /></button>
          <button type="button" onClick={() => setOpen(!open)} className="rounded-sm border border-[hsl(var(--border))] p-2.5 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
        {contactOpen && <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(390px,calc(100vw-2rem))] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-5 shadow-xl md:p-6" role="dialog" aria-label="Quick quote contact form" data-testid="header-contact-panel"><HeaderContactForm /></div>}
      </div>
      {open && <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-5 lg:hidden">
        <nav className="container-wide grid gap-1" aria-label="Mobile navigation">
          <button type="button" onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between border-b border-[hsl(var(--border))] py-3 text-left font-display text-xl" aria-expanded={servicesOpen} data-testid="button-mobile-services">Services <ChevronDown size={20} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} /></button>
          {servicesOpen && <div className="grid border-b border-[hsl(var(--border))] pb-2 pt-1" data-testid="menu-mobile-services">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="flex items-center justify-between py-2.5 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]" data-testid={`link-mobile-service-${service.slug}`}>{service.title}<ArrowUpRight size={14} /></Link>)}</div>}
          <Link href="/blog" className="border-b border-[hsl(var(--border))] py-3 font-display text-xl" data-testid="link-mobile-blog">Blog</Link>
          <Link href="/gallery" className="border-b border-[hsl(var(--border))] py-3 font-display text-xl" data-testid="link-mobile-gallery">Gallery</Link>
          <Link href="/contact" className="border-b border-[hsl(var(--border))] py-3 font-display text-xl" data-testid="link-mobile-contact">Contact us</Link>
          <button type="button" onClick={() => setContactOpen(!contactOpen)} className="mt-4 flex items-center justify-center bg-[hsl(var(--primary))] py-3 text-xs font-bold uppercase tracking-[.14em]" aria-expanded={contactOpen} data-testid="button-mobile-contact">Request a quote <ArrowUpRight size={14} className="ml-2" /></button>
          {contactOpen && <div className="mt-4 border border-[hsl(var(--border))] p-4" data-testid="mobile-contact-panel"><HeaderContactForm /></div>}
        </nav>
      </div>}
    </header>
  );
}

function HeaderContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const missing = ['name', 'phone', 'projectType'].some((field) => !String(form.get(field) ?? '').trim());
    if (missing) { setError(true); setSubmitted(false); return; }
    setError(false);
    setSubmitted(true);
    event.currentTarget.reset();
  };
  if (submitted) return <div data-testid="status-header-form-success"><p className="eyebrow text-[hsl(var(--primary))]">Message received</p><p className="mt-3 font-display text-2xl leading-tight">Thanks — we’ll talk through the next step.</p><p className="mt-3 text-xs leading-5 text-[hsl(var(--muted-foreground))]">For anything urgent, call <a href={phoneHref} className="font-semibold underline">{phone}</a>.</p></div>;
  return <form onSubmit={submit} className="grid gap-3" noValidate>
    <div className="mb-1"><p className="eyebrow text-[hsl(var(--primary))]">Start a project conversation</p><p className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">Tell us the basics and Falcon will help you find the next useful step.</p></div>
    <input name="name" placeholder="Your name" required aria-label="Your name" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.7)] focus:border-[hsl(var(--primary))]" data-testid="header-input-name" />
    <input name="phone" placeholder="Phone number" required aria-label="Phone number" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground)/.7)] focus:border-[hsl(var(--primary))]" data-testid="header-input-phone" />
    <select name="projectType" defaultValue="" required aria-label="Project type" className="h-11 border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm outline-none focus:border-[hsl(var(--primary))]" data-testid="header-select-project"><option value="" disabled>What are you planning?</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select>
    {error && <p className="text-xs text-[hsl(var(--destructive))]" data-testid="status-header-form-error">Please add your name, phone number and project type.</p>}
    <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2 bg-[hsl(var(--primary))] px-4 py-3 text-xs font-bold uppercase tracking-[.12em]" data-testid="button-header-submit">Send request <ArrowUpRight size={14} /></button>
    <p className="text-[10px] leading-4 text-[hsl(var(--muted-foreground))]">Prefer a full project brief? <Link href="/contact" className="font-semibold underline underline-offset-2">Open the full form</Link>.</p>
  </form>;
}

function HeroContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const requiredFields = ['name', 'phone', 'projectType', 'message'];
    if (requiredFields.some((field) => !String(form.get(field) ?? '').trim())) {
      setError(true);
      setSubmitted(false);
      return;
    }
    setError(false);
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return <div className="relative min-h-[560px] overflow-hidden bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]">
    <div className="absolute inset-0 soft-grid opacity-20" />
    <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-[hsl(var(--primary)/.45)]" />
    <div className="absolute -right-2 -top-8 h-48 w-48 rounded-full border border-[hsl(var(--primary)/.2)]" />
    <span className="absolute right-7 top-7 font-mono-brand text-5xl text-[hsl(var(--primary)/.22)]">F</span>
    <div className="relative z-10 flex min-h-[560px] flex-col justify-end p-7 pb-28 pt-28 md:p-9 md:pb-28 md:pt-32">
      {submitted ? <div className="border-l-2 border-[hsl(var(--primary))] pl-5" data-testid="status-hero-form-success"><p className="eyebrow text-[hsl(var(--primary))]">Message received</p><h2 className="mt-4 max-w-sm font-display text-4xl leading-tight">We have the shape of it.</h2><p className="mt-4 max-w-sm text-sm leading-6 text-[hsl(var(--secondary-foreground)/.68)]">Thanks for reaching out. For anything urgent, call Falcon directly at <a href={phoneHref} className="font-semibold underline">{phone}</a>.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-7 text-xs font-bold uppercase tracking-[.12em] underline underline-offset-4" data-testid="button-hero-submit-another">Send another request</button></div> : <form onSubmit={submit} className="grid gap-3" noValidate>
        <div className="mb-3 border-l-2 border-[hsl(var(--primary))] pl-4"><p className="eyebrow text-[hsl(var(--primary))]">Start a project conversation</p><h2 className="mt-3 max-w-sm font-display text-3xl leading-tight md:text-4xl">Tell us about the space you have in mind.</h2></div>
        <div className="grid gap-3 sm:grid-cols-2"><input name="name" required placeholder="Your name" aria-label="Your name" className="h-11 border border-[hsl(var(--secondary-foreground)/.2)] bg-[hsl(var(--secondary-foreground)/.08)] px-3 text-sm text-[hsl(var(--secondary-foreground))] outline-none placeholder:text-[hsl(var(--secondary-foreground)/.55)] focus:border-[hsl(var(--primary))]" data-testid="hero-input-name" /><input name="phone" required placeholder="Phone number" aria-label="Phone number" className="h-11 border border-[hsl(var(--secondary-foreground)/.2)] bg-[hsl(var(--secondary-foreground)/.08)] px-3 text-sm text-[hsl(var(--secondary-foreground))] outline-none placeholder:text-[hsl(var(--secondary-foreground)/.55)] focus:border-[hsl(var(--primary))]" data-testid="hero-input-phone" /></div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr]"><select name="projectType" defaultValue="" required aria-label="Project type" className="h-11 min-w-0 border border-[hsl(var(--secondary-foreground)/.2)] bg-[hsl(var(--secondary-foreground)/.08)] px-3 text-sm text-[hsl(var(--secondary-foreground))] outline-none focus:border-[hsl(var(--primary))]" data-testid="hero-select-project"><option value="" disabled className="text-[hsl(var(--foreground))]">Project type</option>{services.map((service) => <option key={service.slug} value={service.title} className="text-[hsl(var(--foreground))]">{service.title}</option>)}</select><input name="message" required placeholder="What are you hoping to change?" aria-label="Project details" className="h-11 min-w-0 border border-[hsl(var(--secondary-foreground)/.2)] bg-[hsl(var(--secondary-foreground)/.08)] px-3 text-sm text-[hsl(var(--secondary-foreground))] outline-none placeholder:text-[hsl(var(--secondary-foreground)/.55)] focus:border-[hsl(var(--primary))]" data-testid="hero-input-message" /></div>
        {error && <p className="text-xs text-[hsl(var(--primary))]" data-testid="status-hero-form-error">Please add your name, phone, project type and a short project note.</p>}
         <div className="mt-2 flex flex-wrap items-center gap-4"><button type="submit" className="inline-flex items-center gap-2 bg-[hsl(var(--primary))] px-4 py-3 text-xs font-bold uppercase tracking-[.12em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-0.5" data-testid="button-hero-submit">Send project note <ArrowUpRight size={14} /></button></div>
      </form>}
    </div>
  </div>;
}

function Footer() {
  return <footer className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]">
    <div className="container-wide grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-20">
      <div>
        <img src={falconWordmark} alt="Falcon Contracting Inc. logo" width="1000" height="343" loading="lazy" className="mb-7 h-auto w-64 max-w-full object-contain object-left" data-testid="img-footer-logo" />
        <p className="max-w-xs text-sm leading-7 text-[hsl(var(--secondary-foreground)/.68)]">Dependable residential construction for Calgary homes, with a clear conversation from first call to final detail.</p>
      </div>
      <div><p className="eyebrow mb-5 text-[hsl(var(--secondary-foreground)/.55)]">Explore</p><div className="grid gap-3 text-sm"><Link href="/services/basement-development" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-basements">Basement development</Link><Link href="/services/secondary-suites" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-suites">Secondary suites</Link><Link href="/services/home-renovations" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-renovations">Home renovations</Link><Link href="/services/kitchens-bathrooms" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-kitchens">Kitchens & bathrooms</Link><Link href="/blog" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-blog">Blog</Link><Link href="/gallery" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-gallery">Gallery</Link><Link href="/contact" className="transition-colors hover:text-[hsl(var(--primary))]" data-testid="link-footer-contact-page">Contact us</Link></div></div>
      <div><p className="eyebrow mb-5 text-[hsl(var(--secondary-foreground)/.55)]">Talk to Falcon</p><div className="grid gap-4 text-sm"><a href={phoneHref} className="flex items-center gap-3 hover:text-[hsl(var(--primary))]" data-testid="link-footer-phone"><Phone size={16} className="text-[hsl(var(--primary))]" /> {phone}</a><p className="flex items-start gap-3 leading-6 text-[hsl(var(--secondary-foreground)/.72)]"><MapPin size={16} className="mt-1 shrink-0 text-[hsl(var(--primary))]" />{address}</p><Link href="/contact" className="mt-2 inline-flex w-fit items-center gap-2 border-b border-[hsl(var(--primary))] pb-1 font-bold" data-testid="link-footer-contact">Start a conversation <ArrowRight size={15} /></Link></div></div>
    </div>
    <div className="border-t border-[hsl(var(--secondary-foreground)/.14)]"><div className="container-wide flex flex-col justify-between gap-2 py-5 text-[10px] uppercase tracking-[.13em] text-[hsl(var(--secondary-foreground)/.45)] sm:flex-row"><span>© 2026 Falcon Contracting Inc.</span><span>Calgary & surrounding communities</span></div></div>
  </footer>;
}

function ButtonLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return <Link href={href} className={`group inline-flex items-center gap-3 px-5 py-3.5 text-xs font-bold uppercase tracking-[.13em] transition-all hover:-translate-y-0.5 ${dark ? 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]' : 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'}`} data-testid={`link-cta-${href.replaceAll('/', '-').replace(/^-/, '')}`}>{children}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>;
}

function PhotoReady({ label = 'Project photography coming soon', className = '' }: { label?: string; className?: string }) {
  return <div className={`relative min-h-[290px] overflow-hidden bg-[hsl(var(--secondary))] ${className}`}><div className="absolute inset-0 soft-grid opacity-20" /><div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border border-[hsl(var(--primary)/.45)]" /><div className="absolute -right-2 -top-8 h-48 w-48 rounded-full border border-[hsl(var(--primary)/.2)]" /><div className="absolute bottom-8 left-8 border-l-2 border-[hsl(var(--primary))] pl-3"><p className="eyebrow text-[hsl(var(--secondary-foreground)/.6)]">{label}</p><p className="mt-2 max-w-[180px] font-display text-xl leading-tight text-[hsl(var(--secondary-foreground))]">The work will speak for itself.</p></div><span className="absolute right-7 top-7 font-mono-brand text-5xl text-[hsl(var(--primary)/.22)]">F</span></div>;
}

function SectionIntro({ kicker, title, body, light = false }: { kicker: string; title: string; body?: string; light?: boolean }) {
  return <div className={light ? 'text-[hsl(var(--secondary-foreground))]' : ''}><p className={`eyebrow mb-5 ${light ? 'text-[hsl(var(--primary))]' : ''}`}>{kicker}</p><h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-.04em] md:text-6xl">{title}</h2>{body && <p className={`mt-6 max-w-xl text-base leading-7 ${light ? 'text-[hsl(var(--secondary-foreground)/.68)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{body}</p>}</div>;
}

function Home() {
  return <div className="grain"><Seo title={pageMeta['/'].title} description={pageMeta['/'].description} /><Header /><main>
    <section className="relative overflow-hidden border-b border-[hsl(var(--border))]">
      <div className="container-wide grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div className="relative z-10 reveal"><p className="eyebrow mb-7 flex items-center gap-3"><span className="gold-rule" /> Calgary, Alberta · Since 2021</p><h1 className="max-w-3xl font-display text-[clamp(3.5rem,8vw,7.8rem)] font-semibold leading-[.86] tracking-[-.075em]">Build the<br /><span className="text-[hsl(var(--primary))]">next</span> chapter.</h1><p className="mt-8 max-w-md text-lg leading-8 text-[hsl(var(--muted-foreground))]">Basements, suites, renovations and the residential work in between — built with a steady hand in Calgary.</p><div className="mt-10 flex flex-wrap items-center gap-5"><ButtonLink href="/contact">Request a quote</ButtonLink><a href="#services" className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em]" data-testid="link-hero-services">See what we build <ArrowDownRight size={16} className="text-[hsl(var(--primary))] transition-transform group-hover:translate-y-1" /></a></div></div>
        <div className="relative reveal reveal-d2"><div className="absolute -left-5 top-12 z-10 hidden border border-[hsl(var(--primary)/.5)] bg-[hsl(var(--background))] px-4 py-3 sm:block"><p className="font-mono-brand text-[10px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))]">Google Business Profile</p><div className="mt-2 flex items-center gap-2"><span className="font-display text-2xl">4.5</span><span className="flex gap-0.5 text-[hsl(var(--primary))]">{[1,2,3,4,5].map((n) => <Star key={n} size={13} fill="currentColor" />)}</span><span className="text-xs text-[hsl(var(--muted-foreground))]">51 reviews</span></div></div><HeroContactForm /><div className="absolute bottom-6 right-6 flex h-20 w-20 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-center text-[10px] font-bold uppercase leading-3 tracking-[.1em] text-[hsl(var(--primary-foreground))]">Calgary<br />built</div></div>
      </div>
      <div className="pointer-events-none absolute -bottom-16 -right-20 font-display text-[18rem] font-bold leading-none text-[hsl(var(--foreground)/.025)]">F</div>
    </section>
    <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/.48)]"><div className="container-wide grid gap-8 py-12 md:grid-cols-[1.1fr_1fr_1fr] md:items-center md:py-14"><p className="font-display text-2xl leading-tight md:text-3xl">A capable crew for homes that deserve more thought.</p><div className="flex gap-4"><span className="font-display text-5xl text-[hsl(var(--primary))]">4.5</span><div><div className="flex gap-0.5 text-[hsl(var(--primary))]">{[1,2,3,4,5].map((n) => <Star key={n} size={15} fill="currentColor" />)}</div><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">51 Google reviews</p></div></div><p className="border-l border-[hsl(var(--border))] pl-5 text-sm leading-6 text-[hsl(var(--muted-foreground))]">A local general contractor serving Calgary and surrounding communities.</p></div></section>
    <section id="services" className="container-wide py-20 md:py-28"><div className="grid gap-12 md:grid-cols-[.75fr_1.25fr]"><SectionIntro kicker="01 / What we do" title="The right work, done properly." body="Our focus is residential construction that improves how your home works — and holds up to living in." /><div className="grid gap-x-8 sm:grid-cols-2">{services.slice(0, 6).map((service) => <ServiceRow key={service.slug} service={service} />)}</div></div></section>
    <section className="bg-[hsl(var(--secondary))] py-20 md:py-28"><div className="container-wide grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-end"><SectionIntro light kicker="02 / How we work" title="No disappearing act. No guessing game." body="Good construction is a clear process. We keep the conversation direct, the site considered and the details accounted for." /><div className="grid gap-8 sm:grid-cols-3">{[['01','Listen','We start with the way you want to live in the space.'],['02','Plan','The scope gets clearer before the work gets louder.'],['03','Build','A steady crew, careful execution, honest updates.']].map(([n,t,b]) => <div key={n} className="border-t border-[hsl(var(--secondary-foreground)/.2)] pt-5"><span className="font-mono-brand text-xs text-[hsl(var(--primary))]">{n}</span><h3 className="mt-8 font-display text-2xl text-[hsl(var(--secondary-foreground))]">{t}</h3><p className="mt-3 text-sm leading-6 text-[hsl(var(--secondary-foreground)/.62)]">{b}</p></div>)}</div></div></section>
    <section className="container-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center"><PhotoReady label="A blank canvas, deliberately" className="min-h-[400px]" /><div><SectionIntro kicker="03 / A local perspective" title="Built in Calgary. Mindful of Calgary living." body="Founded in 2021, Falcon Contracting Inc. is a small local team supported by trusted subcontractors. We are building a dependable rhythm of basement, suite and renovation work — one home at a time." /><div className="mt-8 flex items-center gap-4 border-t border-[hsl(var(--border))] pt-5"><Clock3 size={18} className="text-[hsl(var(--primary))]" /><p className="text-sm text-[hsl(var(--muted-foreground))]">Currently booking approximately two months out. Timing varies by scope and season.</p></div></div></section>
    <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--muted)/.45)]"><div className="container-wide grid gap-10 py-16 md:grid-cols-[.8fr_1.2fr] md:py-20"><div><SectionIntro kicker="04 / The word on the street" title="See what Calgary homeowners are saying." /><a href="https://www.google.com/search?q=Falcon+Contracting+Inc+Calgary+reviews" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] underline decoration-[hsl(var(--primary))] underline-offset-4" data-testid="link-google-reviews">View all Google reviews <ArrowUpRight size={14} /></a></div><div className="flex flex-col justify-center border-l-0 border-[hsl(var(--border))] pl-0 md:border-l md:pl-12"><Quote size={30} className="text-[hsl(var(--primary))]" /><p className="mt-5 max-w-xl font-display text-3xl leading-tight md:text-4xl">“The best proof is a home that feels better every day.”</p><p className="mt-5 text-xs uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">Falcon’s standard, not a fabricated testimonial</p></div></div></section>
    <section className="container-wide py-20 md:py-28"><div className="grid gap-12 lg:grid-cols-[1fr_.8fr]"><div><SectionIntro kicker="05 / Where we work" title="Calgary and the communities around it." body="From Discovery Ridge across the city, we bring a local perspective to residential construction. Tell us where your home is and what you have in mind." /><div className="mt-8 flex flex-wrap gap-2">{['Calgary', 'Discovery Ridge', 'Signal Hill', 'Springbank', 'Aspen Woods', 'West Springs', 'And surrounding communities'].map((area) => <span key={area} className="border border-[hsl(var(--border))] px-3 py-2 text-xs text-[hsl(var(--muted-foreground))]">{area}</span>)}</div></div><div className="relative min-h-[290px] overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--muted)/.5)] p-7"><div className="absolute inset-6 border border-[hsl(var(--primary)/.45)]" /><div className="absolute inset-12 soft-grid opacity-25" /><MapPin className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[hsl(var(--primary))]" size={34} /><p className="absolute bottom-7 left-7 font-mono-brand text-[10px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))]">Alberta · YYC</p></div></div></section>
    <CtaBand />
  </main><Footer /></div>;
}

function ServiceRow({ service }: { service: typeof services[number] }) {
  const Icon = service.icon;
  return <Link href={`/services/${service.slug}`} className="group flex items-center gap-4 border-b border-[hsl(var(--border))] py-5 transition-colors hover:border-[hsl(var(--primary))]" data-testid={`link-service-${service.slug}`}><span className="font-mono-brand text-[10px] text-[hsl(var(--muted-foreground))]">{service.number}</span><Icon size={18} strokeWidth={1.5} className="text-[hsl(var(--primary))]" /><span className="flex-1 font-display text-xl">{service.title}</span><ArrowRight size={17} className="text-[hsl(var(--muted-foreground))] transition-transform group-hover:translate-x-1 group-hover:text-[hsl(var(--primary))]" /></Link>;
}

function CtaBand() {
  return <section className="relative overflow-hidden bg-[hsl(var(--primary))]"><div className="container-wide relative z-10 flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end md:py-20"><div><p className="eyebrow text-[hsl(var(--primary-foreground)/.62)]">06 / Start here</p><h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-none tracking-[-.04em] md:text-6xl">Have a space<br />in mind?</h2></div><ButtonLink href="/contact" dark>Tell us about it</ButtonLink></div><div className="pointer-events-none absolute -right-5 -top-20 font-display text-[20rem] font-bold leading-none text-[hsl(var(--primary-foreground)/.07)]">F</div></section>;
}

const serviceDetails: Record<string, { title: string; kicker: string; intro: string; body: string; details: string[]; bullets: string[] }> = {
  'basement-development': { title: 'A basement with a reason to exist.', kicker: 'Basement development', intro: 'More room, without moving addresses.', body: 'A well-built basement should feel like part of the home, not an afterthought below it. We help Calgary homeowners shape unfinished space into rooms with a clear purpose — from family hangouts to quiet work zones and everything around them.', details: ['We start by understanding what the space needs to do for your household. That might mean a comfortable place to gather, a play area that can grow with the family, a home office, a guest room or simply better storage and flow. The layout should follow your everyday life, not the other way around.', 'From framing and insulation through drywall, flooring, trim and finishing details, we keep the project moving as one connected build. We talk through the practical decisions early so the finished basement feels warm, useful and connected to the rest of your Calgary home.'], bullets: ['A scope built around how your household actually lives', 'Thoughtful layouts, finishes and transitions', 'Clear communication through the work, from first conversation onward'] },
  'secondary-suites': { title: 'Make space for what comes next.', kicker: 'Secondary suites', intro: 'A suite can be practical and still feel like home.', body: 'Whether the goal is a little independence for family or a more flexible property, secondary suite work asks for careful planning. We bring a grounded construction approach to the layout, finishes and details that make a separate space work.', details: ['A successful suite begins with the right questions: who will use it, how will people move through it and what should feel separate or shared? We help shape those early decisions into a practical residential plan that respects the existing home and the people who live there.', 'The details matter in a separate living space. Comfortable rooms, sensible storage, durable finishes and a clear connection to the property all contribute to a suite that feels intentional rather than added on. We keep the conversation direct from the first look at the space through the finishing work.'], bullets: ['A clear conversation about intended use and scope', 'Practical residential layouts with a considered finish', 'A dependable local crew supported by trusted subcontractors'] },
  'home-renovations': { title: 'A better version of the home you already love.', kicker: 'Home renovations', intro: 'The most meaningful changes are often the ones that make daily life easier.', body: 'Renovation work has a way of touching everything. Our job is to make the path through it feel clear, while delivering careful work that respects the bones and character of your Calgary home.', details: ['Some renovations are about one room; others are about the way the whole home works together. We can help clarify the priorities, sequence the work and keep the scope grounded in what will make the biggest difference to your daily routine.', 'Working in an existing home calls for care. We pay attention to access, protection, transitions and the small interruptions that can make a project feel harder than it needs to be. With a steady point of contact and honest updates, the work stays understandable as it takes shape.'], bullets: ['Focused scopes that keep the project understandable', 'Careful work in lived-in residential spaces', 'Honest updates as the work takes shape'] },
  'kitchens-bathrooms': { title: 'The rooms that carry the day.', kicker: 'Kitchens & bathrooms', intro: 'Good rooms earn their place through use.', body: 'Kitchens and bathrooms ask for a lot: durability, ease, storage, light and a finish that still feels right years later. We bring the practical decisions and the small details together so the result works hard and looks composed.', details: ['A kitchen renovation is more than a new surface. Cabinet layout, work zones, lighting, storage and the relationship to adjoining rooms all change how a home feels. We help keep those choices connected to the way your household cooks, gathers and moves.', 'Bathrooms need the same balance of function and finish. We think through the everyday details — useful storage, comfortable circulation, durable materials and a clean transition between surfaces — so the room feels considered long after the final fixture is installed.'], bullets: ['Layouts shaped around movement and storage', 'Material and fixture decisions kept grounded', 'A finish that balances function with restraint'] },
  garages: { title: 'Built for the things life brings home.', kicker: 'Garages', intro: 'Useful, durable space beyond the front door.', body: 'A garage can solve more than parking. It can give tools, bikes, gear and growing households a proper place to land. We build garage projects with the same attention to structure and finish as the rest of the home.', details: ['The best garage projects begin with how you plan to use the space. Vehicle storage, workshop areas, seasonal equipment and access to the yard all influence the footprint and interior layout. We help bring those needs into a clear scope before construction begins.', 'A garage should feel like it belongs to the property. We pay attention to proportion, exterior details, weather protection and the practical connections between the garage, driveway and home so the addition is useful from day one and holds up through Calgary seasons.'], bullets: ['A clear approach to footprint and intended use', 'Strong, clean construction details', 'A finished addition that belongs to the property'] },
  landscaping: { title: 'The outside should feel finished, too.', kicker: 'Landscaping', intro: 'Outdoor construction with a residential point of view.', body: 'Thoughtful landscaping ties a home to its site. From hard-working surfaces to a more welcoming approach, we take on construction-minded outdoor improvements that extend the feeling of a well-resolved home.', details: ['Outdoor work has to do more than look good on the day it is finished. It needs to handle movement, weather, drainage and the way your household actually uses the property. We approach landscaping with those practical conditions in mind.', 'Whether the project is a more usable yard, a defined outdoor area or a stronger connection between the home and street, we help make the scope feel clear. The goal is an exterior that is easier to live with and feels like a natural continuation of the house.'], bullets: ['Practical outdoor spaces for Calgary seasons', 'Materials and lines that complement the home', 'A clear scope for the work beyond the threshold'] },
  framing: { title: 'The straight line behind good work.', kicker: 'Framing', intro: 'Everything that follows depends on what happens first.', body: 'Framing is the quiet discipline of residential construction. We bring accuracy, care and a practical site rhythm to the structure that gives every room its shape.', details: ['Good framing creates the conditions for everything that comes after it. Walls, openings, ceilings and transitions need to land where the plan expects them to, while still responding to the existing conditions of the home or addition.', 'We work with a focus on clean layout, dependable sequencing and communication with the trades that follow. Whether framing is part of a basement, renovation, suite or new structure, a careful start helps the entire project move with fewer surprises.'], bullets: ['A considered structural start to the project', 'Attention to alignment, openings and transitions', 'Reliable communication with the work that follows'] },
  roofing: { title: 'Protection, resolved from the top down.', kicker: 'Roofing', intro: 'Dependable residential roofing for Calgary conditions.', body: 'A roof has one job, and it matters. We approach roofing work with practical care, clear scope and the details that help a home stay protected through changing seasons.', details: ['When a roof needs attention, the first step is understanding the condition of the existing system and the work it actually needs. We keep that conversation straightforward, helping homeowners distinguish between a repair, a focused improvement and a larger replacement scope.', 'A completed roofing project should leave the home protected and the property cared for. We pay attention to clean installation, edge details, penetrations, site protection and cleanup so the result performs as it should without leaving the rest of the project behind.'], bullets: ['A straightforward look at the work required', 'Clean, careful residential installation', 'A local point of contact throughout the project'] },
};

function ServicePage({ slug }: { slug: string }) {
  const detail = serviceDetails[slug];
  if (!detail) return <NotFound />;
  const related = services.filter((s) => s.slug !== slug).slice(0, 4);
  const meta = pageMeta[`/services/${slug}`] ?? pageMeta['/'];
  return <div className="grain"><Seo title={meta.title} description={meta.description} schemaType="service" serviceName={detail.kicker} /><Header /><main>
    <section className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]"><div className="container-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_.9fr] lg:items-end"><div className="reveal"><p className="eyebrow text-[hsl(var(--primary))]">{detail.kicker} <span className="mx-2 text-[hsl(var(--secondary-foreground)/.3)]">/</span> Calgary, AB</p><h1 className="mt-7 max-w-3xl font-display text-5xl font-semibold leading-[.92] tracking-[-.055em] md:text-8xl">{detail.title}</h1><p className="mt-8 max-w-xl text-lg leading-8 text-[hsl(var(--secondary-foreground)/.68)]">{detail.intro}</p></div><PhotoReady label="The project takes shape" className="min-h-[330px] border border-[hsl(var(--secondary-foreground)/.14)] reveal reveal-d2" /></div></section>
     <section className="container-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow mb-5">The Falcon approach</p><h2 className="font-display text-4xl leading-tight tracking-[-.04em] md:text-5xl">Clear thinking.<br />Careful building.</h2></div><div><p className="max-w-2xl text-lg leading-8 text-[hsl(var(--muted-foreground))]">{detail.body}</p><div className="mt-8 grid gap-5 max-w-2xl">{detail.details.map((paragraph) => <p key={paragraph} className="text-base leading-8 text-[hsl(var(--muted-foreground))]">{paragraph}</p>)}</div><div className="mt-10 grid gap-0 border-y border-[hsl(var(--border))]">{detail.bullets.map((bullet, i) => <div key={bullet} className="flex gap-4 border-b border-[hsl(var(--border))] py-5 last:border-0"><span className="font-mono-brand text-xs text-[hsl(var(--primary))]">0{i + 1}</span><span className="text-sm leading-6">{bullet}</span></div>)}</div><div className="mt-10"><ButtonLink href="/contact">Discuss your project</ButtonLink></div></div></section>
    <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--muted)/.45)]"><div className="container-wide grid gap-12 py-16 md:grid-cols-[1fr_1.2fr] md:items-center"><PhotoReady label="Your future room" className="min-h-[320px]" /><div><p className="eyebrow mb-5">Good to know</p><h2 className="font-display text-4xl leading-tight tracking-[-.04em]">A construction conversation, not a sales script.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-[hsl(var(--muted-foreground))]">We will ask the useful questions, talk through the scope and tell you what we can see from our side. No invented promises. Just a practical place to begin.</p></div></div></section>
    <section className="container-wide py-20 md:py-24"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow mb-4">Keep exploring</p><h2 className="font-display text-4xl tracking-[-.04em]">More ways we can help.</h2></div><Link href="/contact" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[.12em] sm:flex" data-testid="link-service-bottom-quote">Request a quote <ArrowRight size={15} className="text-[hsl(var(--primary))]" /></Link></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{related.map((item) => <Link key={item.slug} href={`/services/${item.slug}`} className="group border border-[hsl(var(--border))] p-5 transition-all hover:-translate-y-1 hover:border-[hsl(var(--primary))]" data-testid={`link-related-${item.slug}`}><span className="font-mono-brand text-[10px] text-[hsl(var(--muted-foreground))]">{item.number}</span><h3 className="mt-12 font-display text-xl">{item.title}</h3><ArrowUpRight size={16} className="mt-5 text-[hsl(var(--primary))] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></Link>)}</div></section>
    <CtaBand />
  </main><Footer /></div>;
}

function Blog() {
  return <div className="grain"><Seo title={pageMeta['/blog'].title} description={pageMeta['/blog'].description} /><Header /><main><section className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]"><div className="container-wide py-20 md:py-28"><p className="eyebrow text-[hsl(var(--primary))]">The Falcon field notes</p><h1 className="mt-7 max-w-4xl font-display text-6xl font-semibold leading-[.9] tracking-[-.06em] md:text-8xl">Useful thinking<br /><span className="text-[hsl(var(--primary))]">for the work ahead.</span></h1><p className="mt-8 max-w-lg text-lg leading-8 text-[hsl(var(--secondary-foreground)/.66)]">Practical notes for Calgary homeowners planning a better basement, suite or renovation.</p></div></section><section className="container-wide py-20 md:py-28"><div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]"><BlogCard post={posts[0]} featured /><div className="grid gap-5">{posts.slice(1).map((post) => <BlogCard key={post.slug} post={post} />)}</div></div><div className="mt-20 border-t border-[hsl(var(--border))] pt-8"><p className="eyebrow mb-3">A note on publishing</p><p className="max-w-2xl text-sm leading-7 text-[hsl(var(--muted-foreground))]">This is a growing library for the decisions that happen before the tools arrive. New notes can be added monthly as Falcon’s work and conversations continue across Calgary.</p></div></section><CtaBand /></main><Footer /></div>;
}

function BlogCard({ post, featured = false }: { post: typeof posts[number]; featured?: boolean }) {
  return <Link href={`/blog/${post.slug}`} className={`group block border border-[hsl(var(--border))] transition-all hover:-translate-y-1 hover:border-[hsl(var(--primary))] ${featured ? 'min-h-[420px] bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]' : ''}`} data-testid={`link-blog-${post.slug}`}><div className={`relative ${featured ? 'min-h-[190px]' : 'min-h-[110px]'} overflow-hidden ${featured ? 'bg-[hsl(var(--secondary))]' : 'bg-[hsl(var(--muted)/.55)]'}`}><div className="absolute inset-0 soft-grid opacity-20" /><span className={`absolute bottom-5 left-5 font-mono-brand text-[10px] uppercase tracking-[.14em] ${featured ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))]'}`}>{post.category}</span><ArrowUpRight className={`absolute right-5 top-5 ${featured ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))]'} transition-transform group-hover:translate-x-1 group-hover:-translate-y-1`} size={18} /></div><div className="p-6 md:p-7"><p className={`text-xs ${featured ? 'text-[hsl(var(--secondary-foreground)/.55)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{post.date} · {post.read}</p><h2 className={`mt-4 font-display text-2xl leading-tight tracking-[-.03em] ${featured ? 'md:text-4xl' : ''}`}>{post.title}</h2><p className={`mt-4 text-sm leading-6 ${featured ? 'text-[hsl(var(--secondary-foreground)/.66)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{post.excerpt}</p><span className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] ${featured ? 'text-[hsl(var(--primary))]' : ''}`}>Read note <ArrowRight size={14} /></span></div></Link>;
}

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

  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8" role="dialog" aria-modal="true" aria-label={`Enlarged photo: ${photo.title}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="relative flex max-h-full max-w-6xl flex-col items-center">
      <button type="button" onClick={onClose} autoFocus className="absolute -right-1 -top-1 z-10 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]" aria-label="Close enlarged photo" data-testid="button-close-gallery-lightbox"><X size={20} /></button>
      <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} className="max-h-[calc(100vh-7rem)] w-auto max-w-full object-contain shadow-2xl" />
      <div className="mt-4 max-w-xl text-center text-[hsl(var(--secondary-foreground))]">
        <p className="font-mono-brand text-[10px] uppercase tracking-[.14em] text-[hsl(var(--primary))]">{photo.label}</p>
        <p className="mt-2 font-display text-2xl">{photo.title}</p>
      </div>
    </div>
  </div>;
}

function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<typeof galleryItems[number] | null>(null);
  const closeLightbox = () => setSelectedPhoto(null);

  return <div className="grain"><Seo title={pageMeta['/gallery'].title} description={pageMeta['/gallery'].description} /><Header /><main>
    <section className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]"><div className="container-wide grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="eyebrow text-[hsl(var(--primary))]">The Falcon gallery</p><h1 className="mt-7 max-w-4xl font-display text-6xl font-semibold leading-[.9] tracking-[-.06em] md:text-8xl">Built to be<br /><span className="text-[hsl(var(--primary))]">lived in.</span></h1></div><p className="max-w-md text-lg leading-8 text-[hsl(var(--secondary-foreground)/.66)]">A growing look at the spaces, details and construction conversations behind Falcon Contracting’s work in Calgary.</p></div></section>
     <section className="container-wide py-20 md:py-28"><div className="mb-12 grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-end"><div><p className="eyebrow mb-5">Project photography</p><h2 className="font-display text-4xl leading-tight tracking-[-.04em] md:text-5xl">A place for the work to speak.</h2></div><p className="max-w-xl text-base leading-7 text-[hsl(var(--muted-foreground))]">A growing look at interior renovations, outdoor improvements and the details that make a residential project feel considered.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{galleryItems.map((item, index) => <div key={item.label} className={index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}><button type="button" onClick={() => setSelectedPhoto(item)} className={`group relative block w-full overflow-hidden bg-[hsl(var(--secondary))] text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[hsl(var(--primary))] ${index === 0 ? 'min-h-[360px]' : 'min-h-[280px]'}`} aria-label={`View ${item.title} larger`} data-testid={`button-gallery-photo-${index}`}><img src={item.image} alt={item.alt} width={item.width} height={item.height} loading={index === 0 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5" /><p className="absolute bottom-5 left-5 font-mono-brand text-[10px] uppercase tracking-[.14em] text-white/80">{item.label}</p><ArrowUpRight size={18} className="absolute right-5 top-5 text-white/80 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button><div className="border-x border-b border-[hsl(var(--border))] px-4 py-4"><p className="font-display text-xl">{item.title}</p><p className="mt-1 text-xs uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">{item.label}</p></div></div>)}</div></section>
     <CtaBand />
   </main><Footer />{selectedPhoto && <PhotoLightbox photo={selectedPhoto} onClose={closeLightbox} />}</div>;
}

function Article() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return <NotFound />;
  return <div className="grain"><Seo title={`${post.title} | Falcon Field Notes`} description={post.excerpt} article /><Header /><main><article><section className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]"><div className="container-wide max-w-5xl py-20 md:py-28"><p className="eyebrow text-[hsl(var(--primary))]">{post.category} <span className="mx-2 text-[hsl(var(--secondary-foreground)/.3)]">/</span> {post.date}</p><h1 className="mt-7 max-w-4xl font-display text-5xl font-semibold leading-[.93] tracking-[-.06em] md:text-8xl">{post.title}</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-[hsl(var(--secondary-foreground)/.66)]">{post.excerpt}</p></div></section><section className="container-wide grid gap-12 py-16 md:py-24 lg:grid-cols-[.65fr_1.35fr]"><aside><Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em]" data-testid="link-back-blog"><ChevronRight size={15} className="rotate-180 text-[hsl(var(--primary))]" /> All field notes</Link><div className="mt-10 border-t border-[hsl(var(--border))] pt-5"><p className="eyebrow">A practical note</p><p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">For Calgary homeowners considering their next project.</p></div></aside><div className="prose prose-lg max-w-2xl prose-headings:font-display prose-headings:tracking-[-.03em] prose-p:text-[hsl(var(--muted-foreground))] prose-p:leading-8"><p>Home projects tend to get easier when the early questions are put in the right order. Before finishes, furniture or a final wish list, there is a more useful conversation: what should this space do for the people who live here?</p><h2>Start with the everyday</h2><p>Look at the habits that already happen in your home. A basement may need to hold movie nights, muddy boots and a quiet desk. A suite may need a little privacy without feeling disconnected. These details are not decoration — they are the beginning of a sensible scope.</p><h2>Make the unknowns visible</h2><p>Every residential project has questions. Existing conditions, access, structure, sequencing and the decisions that sit between them all deserve a place in the conversation. A clear plan does not make every variable disappear. It gives you a better way to respond when the work reveals something new.</p><h2>Build a better conversation</h2><p>The best contractor relationship is practical and direct. Ask how the work will be approached, who will be involved and how updates will happen. At Falcon, we prefer to make the next useful step obvious — then take it together.</p><div className="not-prose mt-12 border-l-2 border-[hsl(var(--primary))] bg-[hsl(var(--muted)/.5)] p-6"><p className="font-display text-2xl leading-tight">Have a project taking shape?</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em]" data-testid="link-article-contact">Start the conversation <ArrowUpRight size={15} className="text-[hsl(var(--primary))]" /></Link></div></div></section></article><CtaBand /></main><Footer /></div>;
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const missing = ['name', 'phone', 'projectType', 'message'].filter((field) => !String(form.get(field) ?? '').trim());
    if (missing.length) { setErrors(missing); setSubmitted(false); return; }
    setErrors([]); setSubmitted(true); event.currentTarget.reset();
  };
  return <div className="grain"><Seo title={pageMeta['/contact'].title} description={pageMeta['/contact'].description} /><Header /><main><section className="bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]"><div className="container-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_.8fr]"><div><p className="eyebrow text-[hsl(var(--primary))]">Let’s talk about the work</p><h1 className="mt-7 max-w-3xl font-display text-6xl font-semibold leading-[.88] tracking-[-.065em] md:text-8xl">A better home<br /><span className="text-[hsl(var(--primary))]">starts here.</span></h1><p className="mt-8 max-w-lg text-lg leading-8 text-[hsl(var(--secondary-foreground)/.66)]">Tell us a little about the space, the idea and where you are in the process. We will get back to you with the next useful step.</p></div><div className="flex items-end"><div className="border-l-2 border-[hsl(var(--primary))] pl-5"><p className="eyebrow text-[hsl(var(--secondary-foreground)/.48)]">Direct line</p><a href={phoneHref} className="mt-3 block font-display text-3xl hover:text-[hsl(var(--primary))]" data-testid="link-contact-phone">{phone}</a><p className="mt-2 text-sm text-[hsl(var(--secondary-foreground)/.56)]">Calgary and surrounding communities</p></div></div></div></section><section className="container-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[.75fr_1.25fr]"><div><SectionIntro kicker="The first step is simple" title="Give us the shape of the idea." body="Required fields are marked by the shape of the conversation: the basics, the project and what you want it to become." /><div className="mt-10 grid gap-4 text-sm text-[hsl(var(--muted-foreground))]"><p className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 text-[hsl(var(--primary))]" />{address}</p><p className="flex items-start gap-3"><Phone size={17} className="mt-0.5 text-[hsl(var(--primary))]" />Call or text for the quickest conversation.</p><p className="flex items-start gap-3"><Mail size={17} className="mt-0.5 text-[hsl(var(--primary))]" />Use the form and we will respond with next steps.</p></div></div><div>{submitted ? <div className="border border-[hsl(var(--primary))] bg-[hsl(var(--muted)/.5)] p-8 md:p-12" data-testid="status-form-success"><div className="flex h-12 w-12 items-center justify-center bg-[hsl(var(--primary))]"><Check size={24} /></div><h2 className="mt-8 font-display text-4xl">Thanks — we have the shape of it.</h2><p className="mt-4 max-w-md text-sm leading-7 text-[hsl(var(--muted-foreground))]">Your project note is ready for a real conversation. If it is urgent, call Falcon directly at <a href={phoneHref} className="font-bold underline" data-testid="link-success-phone">{phone}</a>.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-8 text-xs font-bold uppercase tracking-[.12em] underline underline-offset-4" data-testid="button-submit-another">Send another project note</button></div> : <form onSubmit={submit} className="grid gap-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><Field name="name" label="Your name" placeholder="Full name" required errors={errors} /><Field name="phone" label="Phone number" placeholder="587-..." required errors={errors} /></div><Field name="email" label="Email (optional)" placeholder="A good way to reach you" type="email" errors={errors} /><label className="grid gap-2 text-xs font-bold uppercase tracking-[.12em]">Project type <select name="projectType" defaultValue="" className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[hsl(var(--primary))] ${errors.includes('projectType') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="select-project-type"><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select></label><label className="grid gap-2 text-xs font-bold uppercase tracking-[.12em]">Tell us about the project <textarea name="message" rows={6} placeholder="What are you hoping to change?" className={`resize-y border bg-[hsl(var(--background))] px-4 py-3 text-sm font-normal normal-case tracking-normal outline-none focus:border-[hsl(var(--primary))] ${errors.includes('message') ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid="textarea-project-message" /></label>{errors.length > 0 && <p className="text-sm text-[hsl(var(--destructive))]" data-testid="status-form-error">Please fill in the highlighted project details before sending.</p>}<button type="submit" className="group inline-flex w-fit items-center gap-3 bg-[hsl(var(--primary))] px-5 py-3.5 text-xs font-bold uppercase tracking-[.13em] transition-transform hover:-translate-y-0.5" data-testid="button-submit-quote">Send project note <ArrowUpRight size={15} /></button><p className="text-xs leading-5 text-[hsl(var(--muted-foreground))]">No backend is connected in this first build. Your submission is shown securely in the browser as a confirmation state.</p></form>}</div></section></main><Footer /></div>;
}

function Field({ name, label, placeholder, type = 'text', required = false, errors }: { name: string; label: string; placeholder: string; type?: string; required?: boolean; errors: string[] }) {
  return <label className="grid gap-2 text-xs font-bold uppercase tracking-[.12em]">{label}{required && <span className="ml-1 text-[hsl(var(--primary))]">*</span>}<input name={name} type={type} placeholder={placeholder} required={required} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm font-normal normal-case tracking-normal outline-none placeholder:text-[hsl(var(--muted-foreground)/.7)] focus:border-[hsl(var(--primary))] ${errors.includes(name) ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid={`input-${name}`} /></label>;
}

function Router() {
  const [location] = useLocation();
  const serviceSlug = location.replace('/services/', '');
  return <ErrorBoundary resetKey={location}><Switch><Route path="/" component={Home} /><Route path="/services/basement-development"><ServicePage slug="basement-development" /></Route><Route path="/services/secondary-suites"><ServicePage slug="secondary-suites" /></Route><Route path="/services/home-renovations"><ServicePage slug="home-renovations" /></Route><Route path="/services/kitchens-bathrooms"><ServicePage slug="kitchens-bathrooms" /></Route><Route path="/services/garages"><ServicePage slug="garages" /></Route><Route path="/services/landscaping"><ServicePage slug="landscaping" /></Route><Route path="/services/framing"><ServicePage slug="framing" /></Route><Route path="/services/roofing"><ServicePage slug="roofing" /></Route><Route path="/blog" component={Blog} /><Route path="/blog/:slug" component={Article} /><Route path="/gallery" component={Gallery} /><Route path="/contact" component={Contact} /><Route path="/services/:slug"><ServicePage slug={serviceSlug} /></Route><Route component={NotFound} /></Switch></ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;