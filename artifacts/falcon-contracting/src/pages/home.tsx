import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, ClipboardCheck, Compass, DollarSign, Hammer, HardHat, Home as HomeIcon, KeyRound, MessagesSquare, PencilRuler, Search, ShieldCheck, Star, Users, Award, MapPinned, Wrench } from 'lucide-react';
import { ProjectInquiryForm } from '@/components/project-inquiry-form';
import { GoogleReviewsWidget } from '@/components/google-reviews-widget';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EstimateLink, FaqAccordion, Kicker, Reveal, useHashScroll } from '@/components/falcon-ui';
import { divisions } from '@/data/serviceHierarchy';
import { homeFaqs } from '@/data/pageFaqs';
import { reviewSearchUrl, trackFalconEvent } from '@/lib/falcon';

// Actual Falcon project photographs only.
import heroRenovation from '@assets/falcon-kitchen-island-grey-cabinets.webp';
import heroBasement from '@assets/falcon-peyman-basement-living-area.webp';
import heroGarage from '@assets/falcon-home-garage-front.webp';
import heroLandscape from '@assets/falcon-home-card-landscaping.webp';
import cardRenovation from '@assets/Falcon3_1787964656305.webp';
import cardBasement from '@assets/falcon-home-card-basements.webp';
import cardGarage from '@assets/falcon-home-garage-front.webp';
import cardLandscape from '@assets/falcon-home-card-landscaping.webp';

const trust = [
  { icon: ShieldCheck, label: 'Licensed' },
  { icon: HardHat, label: 'Fully Insured' },
  { icon: Award, label: '3-Year Workmanship Warranty' },
  { icon: MapPinned, label: 'Locally Owned & Operated' },
];

const serviceCards = [
  { key: 'home-renovations', image: cardRenovation, alt: 'Completed Falcon living room renovation in a Calgary home.', body: 'Transform your home with expert renovations, modern designs and quality craftsmanship.', cta: 'Explore Renovations' },
  { key: 'basement-development', image: cardBasement, alt: 'Finished basement developed by Falcon Contracting.', body: 'Unlock your basement’s potential with functional living spaces and legal secondary suites.', cta: 'Explore Basements' },
  { key: 'detached-garages', image: cardGarage, alt: 'Detached garage built by Falcon Contracting.', body: 'Custom-built garages designed around your property, lifestyle and storage needs.', cta: 'Explore Garages' },
  { key: 'landscaping-outdoor-living', image: cardLandscape, alt: 'Falcon landscaping project with finished outdoor surfaces.', body: 'Create beautiful, functional outdoor spaces that complement your home.', cta: 'Explore Landscaping' },
];

const reasons = [
  { icon: DollarSign, title: 'Transparent Pricing', body: 'Detailed estimates, clearly defined scopes of work and approved change orders.' },
  { icon: Hammer, title: 'Quality Craftsmanship', body: 'Attention to detail, quality materials and professional construction practices.' },
  { icon: MessagesSquare, title: 'Clear Communication', body: 'Regular project updates and open communication throughout construction.' },
  { icon: ClipboardCheck, title: 'Complete Project Management', body: 'Professional coordination of trades, materials and construction schedules.' },
  { icon: HomeIcon, title: 'Respect for Your Home', body: 'We maintain organized worksites, protect your property and minimize disruptions to your daily life.' },
  { icon: Wrench, title: 'One Contractor. Complete Solutions.', body: 'Comprehensive interior and exterior construction services under one roof.' },
];

const steps = [
  { icon: Users, title: 'Initial Consultation', body: 'We discuss your vision, requirements, budget and expectations to understand your project.' },
  { icon: Search, title: 'Site Assessment & Estimate', body: 'We assess your property and prepare a detailed estimate with a clearly defined scope of work.' },
  { icon: PencilRuler, title: 'Planning & Preparation', body: 'We finalize the contract, materials, project schedule and required permits before construction begins.' },
  { icon: Compass, title: 'Construction & Project Management', body: 'Our team manages construction, coordinates trades and keeps you informed throughout the project.' },
  { icon: KeyRound, title: 'Final Walkthrough & Handover', body: 'We review the completed work with you, address outstanding items and provide applicable warranty information.' },
];

const heroTiles = [
  { image: heroRenovation, label: 'Home Renovations', alt: 'Falcon kitchen renovation with a white island, grey cabinetry and pendant lighting.', cls: 'row-span-2', position: '55% center' },
  { image: heroBasement, label: 'Basement Development', alt: 'Furnished Falcon basement with a stone feature wall and recessed lighting.', cls: '', position: 'center 58%' },
  { image: heroGarage, label: 'Detached Garages', alt: 'Front of a completed Falcon detached garage with a dark overhead door.', cls: '', position: 'center 55%' },
  { image: heroLandscape, label: 'Landscaping & Outdoor Living', alt: 'Completed Falcon backyard with green lawn, raised planting beds and paving stones.', cls: 'col-span-2', position: 'center 60%' },
];

export default function HomePage() {
  useHashScroll();
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        {/* 03 HERO */}
        <section className="f-dark f-blueprint relative overflow-hidden">
          <div className="container-wide grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="reveal">
              <div className="mb-7 flex items-center gap-3"><span className="f-rule" /><Kicker>Calgary, Alberta</Kicker></div>
              <h1 className="font-display text-[2.35rem] font-extrabold leading-[1.04] tracking-[-.025em] sm:text-5xl lg:text-[3.6rem]" data-testid="text-home-h1">
                Calgary’s Trusted Home Improvement &amp; <span className="text-[hsl(var(--primary))]">General Contracting</span> Company
              </h1>
              <p className="mt-7 max-w-xl text-[17px] leading-8 f-muted-dark">From home renovations and basement development to detached garages and outdoor living spaces, Falcon Contracting brings your vision to life. We deliver quality craftsmanship, transparent pricing, and professional project management from start to finish.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <EstimateLink location="home_hero" className="f-btn f-btn-gold" testId="button-home-hero-cta">Get a Free Estimate <ArrowRight size={15} /></EstimateLink>
                <Link href="/gallery" onClick={() => trackFalconEvent('portfolio_click', { location: 'home_hero' })} className="f-btn f-btn-ghost" data-testid="link-hero-projects">View Our Projects</Link>
              </div>
              <a href={reviewSearchUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackFalconEvent('reviews_click', { location: 'home_hero' })} className="f-focus mt-8 inline-flex items-center gap-3 text-[13px] text-[hsl(0_0%_75%)] hover:text-[hsl(var(--primary))]" data-testid="link-hero-google-reviews">
                Read our reviews on Google <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="reveal reveal-d2 grid h-[420px] grid-cols-2 grid-rows-[1fr_1fr_.8fr] gap-2.5 sm:h-[520px]">
              {heroTiles.map((t, i) => (
                <figure key={t.label} className={`group relative overflow-hidden bg-[hsl(var(--charcoal-2))] ${t.cls}`}>
                  <img src={t.image} alt={t.alt} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" style={{ objectPosition: t.position }} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <figcaption className="absolute bottom-0 left-0 bg-[hsl(0_0%_5%/.85)] px-3 py-1.5 font-mono-brand text-[9.5px] uppercase tracking-[.14em] text-[hsl(var(--primary))]">{t.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          {/* Trust strip — owner-provided claims; launch hold point pending verification. */}
          <div className="border-t border-[hsl(var(--paper-line))] bg-[hsl(var(--paper))]">
            <ul className="container-wide grid grid-cols-2 lg:grid-cols-4" data-testid="list-trust-indicators">
              {trust.map(({ icon: Icon, label }, i) => (
                <li key={label} className={`flex items-center gap-3 px-2 py-5 sm:px-5 ${i % 2 === 1 ? 'border-l border-[hsl(var(--paper-line))]' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t border-[hsl(var(--paper-line))] lg:border-t-0' : ''}`}>
                  <Icon size={22} className="shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                  <span className="text-[13px] font-bold leading-tight sm:text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 OUR SERVICES */}
        <section id="services" className="f-light f-anchor-target py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Our Expertise</Kicker>
              <h2 className="f-h2 mt-4">Complete Home Improvement Solutions</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">From transforming your home’s interior to building functional outdoor spaces, Falcon Contracting provides comprehensive residential construction and renovation services across Calgary and surrounding communities.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {serviceCards.map((card, i) => {
                const d = divisions.find((x) => x.key === card.key)!;
                return (
                  <Reveal as="article" key={card.key} delay={i * 70} className="f-lift group flex flex-col border border-[hsl(var(--paper-line))] bg-white/70" >
                    <div className="f-imgzoom relative aspect-[4/3] overflow-hidden bg-[hsl(var(--paper-grey))]">
                      <img src={card.image} alt={card.alt} width="800" height="600" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                      <span className="absolute left-0 top-0 bg-[hsl(0_0%_7%)] px-3 py-2 font-mono-brand text-[10px] tracking-[.16em] text-[hsl(var(--primary))]">0{i + 1}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-extrabold"><Link href={d.href} className="f-focus hover:text-[hsl(40_72%_34%)]">{d.label}</Link></h3>
                      <span className="mt-3 block h-[2px] w-10 bg-[hsl(var(--primary))] transition-all duration-300 group-hover:w-16" />
                      <p className="mt-4 text-[15px] leading-7 f-muted-light">{card.body}</p>
                      <ul className="mb-6 mt-5 grid flex-1 content-start gap-1.5 border-t border-[hsl(var(--paper-line))] pt-4">
                        {d.services.map((s) => (
                          <li key={s.label}><Link href={s.href} className="f-focus group/l flex items-center justify-between py-0.5 text-[14px] font-medium hover:text-[hsl(40_72%_34%)]" data-testid={`link-home-service-${s.slug}-${i}`}>{s.label}<ArrowRight size={13} className="text-[hsl(var(--primary))] opacity-0 transition-opacity group-hover/l:opacity-100" /></Link></li>
                        ))}
                      </ul>
                      <Link href={d.href} className="f-btn f-btn-gold w-full !text-[11px]" data-testid={`link-home-explore-${card.key}`}>{card.cta} <ArrowRight size={14} /></Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 08 WHY CHOOSE FALCON */}
        <section className="f-dark py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>The Falcon Difference</Kicker>
              <h2 className="f-h2 mt-4">Why Calgary Homeowners Choose Falcon Contracting</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-dark">We believe every successful project begins with trust, clear communication and a commitment to quality.</p>
            </Reveal>
            <div className="mt-14 grid border-l border-t border-[hsl(var(--charcoal-line))] md:grid-cols-2 lg:grid-cols-3">
              {reasons.map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 60} className="group border-b border-r border-[hsl(var(--charcoal-line))] p-8 transition-colors hover:bg-[hsl(var(--charcoal-2))] md:p-10">
                  <Icon size={34} strokeWidth={1.4} className="text-[hsl(var(--primary))] transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 f-muted-dark">{body}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 text-center"><EstimateLink location="home_why" className="f-btn f-btn-gold" testId="button-home-why-cta">Let’s Discuss Your Project <ArrowRight size={15} /></EstimateLink></div>
          </div>
        </section>

        {/* 09 CUSTOMER REVIEWS — existing Elfsight integration, unchanged and isolated in its iframe */}
        <section id="reviews" className="f-grey f-anchor-target pt-20 pb-14 md:pt-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Customer Reviews</Kicker>
              <h2 className="f-h2 mt-4">Trusted by Calgary Homeowners</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Our reputation is built on quality work, lasting relationships and the experiences of our clients. See what homeowners have to say about working with Falcon Contracting.</p>
            </Reveal>
            <div className="mt-10"><GoogleReviewsWidget /></div>
            <div className="mt-8 flex justify-center">
              <a href={reviewSearchUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackFalconEvent('reviews_click', { location: 'home_reviews' })} className="f-btn f-btn-ghost" data-testid="link-read-all-reviews">Read All Google Reviews <ArrowUpRight size={15} /></a>
              {/* "Leave Us a Review" requires the verified Google Business Profile review URL (Place ID) — pending from owner. */}
            </div>
          </div>
        </section>

        {/* 10 OUR PROCESS */}
        <section id="our-process" className="f-dark f-anchor-target py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>How We Work</Kicker>
              <h2 className="f-h2 mt-4">From Concept to Completion</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-dark">A clear, organized approach to bringing your project to life.</p>
            </Reveal>
            <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
              <span className="pointer-events-none absolute left-[27px] top-2 bottom-2 w-px bg-[hsl(var(--primary)/.55)] lg:left-[8%] lg:right-[8%] lg:top-[27px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
              {steps.map(({ icon: Icon, title, body }, i) => (
                <Reveal as="li" key={title} delay={i * 90} className="relative grid grid-cols-[56px_1fr] gap-5 lg:block lg:text-center">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center border border-[hsl(var(--primary))] bg-[hsl(var(--charcoal))] lg:mx-auto"><Icon size={22} className="text-[hsl(var(--primary))]" aria-hidden="true" /></span>
                  <div>
                    <p className="font-mono-brand text-[11px] tracking-[.16em] text-[hsl(var(--primary))] lg:mt-6">0{i + 1}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug">{title}</h3>
                    <p className="mt-3 text-[14.5px] leading-7 f-muted-dark">{body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div className="mt-14 text-center"><EstimateLink location="home_process" className="f-btn f-btn-gold" testId="button-home-process-cta">Start Your Project <ArrowRight size={15} /></EstimateLink></div>
          </div>
        </section>

        {/* 11 FAQ */}
        <section id="faq" className="f-grey f-anchor-target py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <span className="f-rule" />
              <h2 className="f-h2 mt-6">Frequently Asked Questions</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Have questions about your upcoming project? Find answers to some of the most common questions about working with Falcon Contracting.</p>
              <Link href="/contact" className="f-btn f-btn-gold mt-8" data-testid="link-home-faq-contact">Contact Our Team <ArrowRight size={15} /></Link>
            </div>
            <FaqAccordion items={homeFaqs} idPrefix="home" />
          </div>
        </section>

        {/* 04 ESTIMATE REQUEST FORM — the site's single central form */}
        <section id="estimate" className="f-dark f-anchor-target relative py-20 outline-none md:py-28" aria-labelledby="estimate-heading">
          <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div>
              <Kicker>Free Estimate</Kicker>
              <h2 id="estimate-heading" className="f-h2 mt-4">Let’s Build Something Great Together</h2>
              <span className="f-rule mt-8" />
            </div>
            <div className="min-w-0 border border-[hsl(var(--primary)/.45)] bg-[hsl(var(--card))] p-6 sm:p-8 md:p-10">
              <ProjectInquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
