import type { MouseEvent } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, Building2, CalendarClock, Check, Fence, FileCheck2, Layers, PencilRuler, Users, Wallet, Warehouse, BadgeCheck } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EstimateLink, FaqAccordion, Kicker, Reveal, useHashScroll } from '@/components/falcon-ui';
import { divisions, type DivisionKey } from '@/data/serviceHierarchy';
import { servicesFaqs } from '@/data/pageFaqs';
import { email, emailHref, phone, phoneHref, scrollToId, trackFalconEvent } from '@/lib/falcon';

// Actual Falcon project photographs — one per division, identical 4:3 framing.
import photoRenovation from '@assets/Falcon3_1787964656305.webp';
import photoBasement from '@assets/falcon-house-finished-basement.webp';
import photoGarage from '@assets/falcon-detached-garage-completed-hero.webp';
import photoLandscape from '@assets/PXL_20250609_221615345_1788206995349.webp';

type Block = { key: DivisionKey; icon: typeof Building2; kicker: string; copy: string; cta: string; image: string; alt: string; dark: boolean };

const blocks: Block[] = [
  { key: 'home-renovations', icon: Building2, kicker: 'Interior & Structural Renovations', copy: 'Transform your home with professional renovation solutions tailored to your lifestyle, functional needs and design preferences. From individual room renovations to complete home transformations and structural modifications, Falcon Contracting Inc. delivers quality craftsmanship and comprehensive project management.', cta: 'Explore Home Renovations', image: photoRenovation, alt: 'Completed interior living room renovation by Falcon Contracting.', dark: false },
  { key: 'basement-development', icon: Layers, kicker: 'Transform Your Lower Level', copy: "Unlock the full potential of your basement with professional development and renovation solutions designed around your lifestyle, space requirements and investment goals. Whether you're finishing an undeveloped basement, upgrading an existing living space or creating a legal secondary suite, Falcon Contracting Inc. delivers functional, comfortable and thoughtfully constructed spaces.", cta: 'Explore Basement Development', image: photoBasement, alt: 'Completed basement development by Falcon Contracting.', dark: true },
  { key: 'detached-garages', icon: Warehouse, kicker: 'Built for Your Property & Lifestyle', copy: "Enhance your property's functionality, convenience and value with professional detached garage construction and finishing services. Whether you're building a new garage or upgrading an existing one, Falcon Contracting Inc. delivers durable, practical and customized solutions tailored to your property, storage requirements and lifestyle.", cta: 'Explore Detached Garages', image: photoGarage, alt: 'Completed detached garage constructed by Falcon Contracting.', dark: false },
  { key: 'landscaping-outdoor-living', icon: Fence, kicker: 'Bring Your Outdoor Vision to Life', copy: "Transform your outdoor space into a beautiful, functional extension of your home. From custom decks and fences to patios, retaining walls and complete landscape transformations, Falcon Contracting Inc. delivers professional outdoor construction solutions that enhance your property's appearance, functionality and long-term value while addressing Calgary's unique climate and seasonal conditions.", cta: 'Explore Landscaping & Outdoor Living', image: photoLandscape, alt: 'Falcon paving stone patio with garden beds and landscaping.', dark: true },
];

const benefits = [
  { icon: PencilRuler, title: 'Planning & Design Coordination', body: 'Coordinating project requirements, design considerations, material selections and construction planning.' },
  { icon: FileCheck2, title: 'Permits & Inspections', body: 'Coordinating applicable permit applications, required documentation and municipal inspections.' },
  { icon: Users, title: 'Trade Coordination', body: 'Managing qualified tradespeople, subcontractors and suppliers throughout your project.' },
  { icon: CalendarClock, title: 'Scheduling & Organization', body: 'Coordinating construction activities, material deliveries and project milestones.' },
  { icon: Wallet, title: 'Budget Management', body: 'Providing transparent estimates, managing project costs and communicating changes throughout construction.' },
  { icon: BadgeCheck, title: 'Quality Control & Handover', body: 'Monitoring workmanship, conducting final walkthroughs and addressing outstanding items before project handover.' },
];

export default function ServicesPage() {
  useHashScroll();
  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    window.history.replaceState(window.history.state, '', `#${id}`);
    scrollToId(`${id}-heading`);
  };

  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        {/* 01 HERO & QUICK NAVIGATION */}
        <section className="f-dark f-blueprint">
          <div className="container-wide pb-14 pt-10 md:pb-16 md:pt-12">
            <nav aria-label="Breadcrumb" className="text-[12px] text-[hsl(var(--ink-soft))]">
              <ol className="flex items-center gap-2"><li><Link href="/" className="f-focus hover:text-[hsl(var(--primary))]">Home</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-[hsl(var(--primary))]">Services</li></ol>
            </nav>
            <div className="reveal mx-auto mt-10 max-w-4xl text-center">
              <Kicker>Our Services</Kicker>
              <h1 className="mt-4 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-.025em] sm:mt-5 sm:text-[2.35rem] sm:leading-[1.08] lg:text-[2.75rem]">Complete Home Improvement &amp; Construction Services in Calgary</h1>
              <p className="mx-auto mt-7 max-w-3xl text-[17px] leading-8 f-muted-dark">From transforming your home's interior to developing functional basements, building detached garages and creating beautiful outdoor spaces, Falcon Contracting delivers comprehensive residential construction and home improvement services across Calgary and surrounding communities.</p>
              <EstimateLink location="services_hero" className="f-btn f-btn-gold mt-9" testId="button-services-hero-estimate">Get a Free Estimate <ArrowRight size={15} /></EstimateLink>
            </div>
            <ul className="reveal reveal-d2 mx-auto mt-14 grid max-w-5xl grid-cols-2 border-t border-[hsl(var(--primary)/.4)] lg:grid-cols-4" aria-label="Jump to a service division">
              {blocks.map(({ key, icon: Icon }) => {
                const d = divisions.find((x) => x.key === key)!;
                return (
                  <li key={key}>
                    <a href={`#${d.anchor}`} onClick={(e) => jump(e, d.anchor)} className="f-focus group flex h-full flex-col items-center gap-3 px-3 py-7 text-center" data-testid={`link-services-jump-${d.anchor}`}>
                      <span className="flex h-14 w-14 items-center justify-center border border-[hsl(var(--primary))] text-[hsl(var(--primary))] transition-colors group-hover:bg-[hsl(var(--primary))] group-hover:text-black"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                      <span className="text-[14px] font-bold leading-snug group-hover:text-[hsl(var(--primary))]">{d.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 02–05 DIVISIONS */}
        {blocks.map((b, i) => {
          const d = divisions.find((x) => x.key === b.key)!;
          return (
            <section key={b.key} id={d.anchor} className={`${b.dark ? 'f-dark' : 'f-light'} f-anchor-target py-16 md:py-24`} aria-labelledby={`${d.anchor}-heading`}>
              <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={`f-photo aspect-[4/3] ${b.dark ? 'bg-[hsl(var(--charcoal-2))] lg:order-2' : 'bg-[hsl(var(--paper-grey))]'}`}>
                  <img src={b.image} alt={b.alt} width="1200" height="900" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover" />
                  <span className="f-photo-badge absolute bottom-0 left-0 z-10 bg-[hsl(0_0%_6%)] px-3 py-2 font-mono-brand text-[10px] tracking-[.16em] text-[hsl(var(--primary))]">0{i + 1} / 04</span>
                </Reveal>
                <Reveal delay={80} className={b.dark ? 'lg:order-1' : ''}>
                  <Kicker>{b.kicker}</Kicker>
                  <h2 id={`${d.anchor}-heading`} className="f-h2 f-anchor-target mt-4 outline-none">{d.label}</h2>
                  <span className="f-rule mt-6" />
                  <p className={`mt-6 text-[16px] leading-8 ${b.dark ? 'f-muted-dark' : 'f-muted-light'}`}>{b.copy}</p>
                  <ul className={`mt-7 grid gap-1 border-t pt-5 sm:grid-cols-2 ${b.dark ? 'border-[hsl(var(--charcoal-line))]' : 'border-[hsl(var(--paper-line))]'}`}>
                    {d.services.map((s) => (
                      <li key={s.label}>
                        <Link href={s.href} className="f-focus group flex items-center gap-2.5 py-2 text-[15px] font-semibold" data-testid={`link-services-${d.anchor}-${s.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                          <Check size={15} className="shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                          <span className="f-link-gold">{s.label}</span>
                          <ArrowUpRight size={13} className="text-[hsl(var(--primary))] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={d.href} className="f-btn f-btn-gold mt-8 w-full sm:w-auto" data-testid={`link-services-explore-${d.anchor}`}>{b.cta} <ArrowRight size={15} /></Link>
                </Reveal>
              </div>
            </section>
          );
        })}

        {/* 06 COMPLETE PROJECT MANAGEMENT */}
        <section className="f-grey py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Our Full-Service Approach</Kicker>
              <h2 className="f-h2 mt-4">One Contractor. Complete Project Solutions.</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Managing a construction project shouldn't mean coordinating multiple contractors, suppliers and schedules. Falcon Contracting Inc. brings together the expertise, resources and professional project management required to deliver your project through one dedicated point of contact.</p>
            </Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map(({ icon: Icon, title, body }, i) => (
                <Reveal as="article" key={title} delay={i * 60} className="f-lift border border-[hsl(var(--paper-line))] bg-[hsl(var(--paper))] p-8 shadow-[0_6px_24px_-18px_rgba(0,0,0,.35)] hover:border-[hsl(var(--primary)/.6)]">
                  <div className="flex items-center justify-between"><span className="f-icon-badge h-12 w-12"><Icon size={22} aria-hidden="true" /></span><span className="font-mono-brand text-[11px] tracking-[.16em] text-[hsl(40_72%_34%)]">0{i + 1}</span></div>
                  <h3 className="mt-6 font-display text-lg font-extrabold">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 f-muted-light">{body}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-start gap-2 border-l-[3px] border-[hsl(var(--primary))] bg-[hsl(0_0%_7%)] px-7 py-7 text-[hsl(42_20%_92%)] md:flex-row md:items-center md:justify-between md:px-10">
              <p className="font-display text-xl font-extrabold text-[hsl(var(--primary))] md:text-2xl">One Point of Contact. One Coordinated Team.</p>
              <p className="text-[15px] text-[hsl(42_20%_82%)]">A more organized construction experience from initial consultation to final completion.</p>
            </div>
          </div>
        </section>

        {/* 07 FAQ */}
        <section className="f-light py-20 md:py-28">
          <div className="container-wide max-w-4xl">
            <div className="text-center">
              <Kicker>Helpful Information</Kicker>
              <h2 className="f-h2 mt-4">Frequently Asked Questions About Our Services</h2>
              <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-8 f-muted-light">Planning a home improvement or construction project? Explore answers to common questions about our services, construction capabilities and project management approach to help you make informed decisions about your next project.</p>
            </div>
            <div className="mt-12"><FaqAccordion items={servicesFaqs} defaultOpen={[0]} idPrefix="services" tone="white" /></div>
            <div className="mt-12 text-center">
              <p className="font-display text-xl font-extrabold">Have a Question About Your Project?</p>
              <p className="mt-2 text-[15px] f-muted-light">Our team is here to help you explore your construction options.</p>
              <Link href="/contact" className="f-btn f-btn-gold mt-6" data-testid="link-services-faq-contact">Contact Our Team <ArrowRight size={15} /></Link>
            </div>
          </div>
        </section>

        {/* 08 CALL TO ACTION */}
        <section className="f-dark f-blueprint border-t border-[hsl(var(--primary)/.4)] py-20 text-center md:py-28">
          <div className="container-wide max-w-3xl">
            <Kicker>Let's Get Your Project Started</Kicker>
            <h2 className="f-h2 mt-4">Your Vision. Our Expertise. Let's Build.</h2>
            <p className="mt-6 text-[17px] leading-8 text-[hsl(var(--ink))]">Whether you're planning a home renovation, developing your basement, building a detached garage or transforming your outdoor space, Falcon Contracting Inc. is ready to bring your vision to life.</p>
            <p className="mt-4 text-[16px] leading-8 f-muted-dark">Tell us about your project and discover how our comprehensive construction services can help turn your ideas into reality.</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <EstimateLink location="services_cta" className="f-btn f-btn-gold" testId="button-services-cta-estimate">Get a Free Estimate <ArrowRight size={15} /></EstimateLink>
              <Link href="/gallery" onClick={() => trackFalconEvent('portfolio_click', { location: 'services_cta' })} className="f-btn f-btn-ghost" data-testid="link-services-cta-projects">View Our Projects</Link>
            </div>
            <div className="mt-12 grid gap-6 border-t border-[hsl(var(--charcoal-line))] pt-8 sm:grid-cols-2">
              <div><p className="f-kicker">Call Our Team</p><a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'services_cta' })} className="f-focus mt-2 inline-block text-lg font-bold hover:text-[hsl(var(--primary))]" data-testid="link-services-phone">{phone}</a></div>
              <div><p className="f-kicker">Email Us</p><a href={emailHref} onClick={() => trackFalconEvent('email_click', { location: 'services_cta' })} className="f-focus mt-2 inline-block break-all text-[15px] hover:text-[hsl(var(--primary))]" data-testid="link-services-email">{email}</a></div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

