import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, Award, Building2, Compass, Fence, Handshake, HardHat, Home as HomeIcon, Layers, Lightbulb, MapPin, MapPinned, Medal, Mountain, Scale, ShieldCheck, Target, Users, Warehouse } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { GoogleReviewsWidget } from '@/components/google-reviews-widget';
import { EstimateLink, Kicker, Reveal } from '@/components/falcon-ui';
import { divisions } from '@/data/serviceHierarchy';
import { email, emailHref, phone, phoneHref, reviewSearchUrl, trackFalconEvent } from '@/lib/falcon';

// Actual Falcon photographs.
import aboutHero from '@assets/AB-01-Hero--IMG-20240226-WA0004_1797369795579.webp';
import storyPhoto from '@assets/AB-02-Our-Story--20220729_154324_1797369813369.webp';
// No rights-cleared Calgary skyline exists in the project assets; an existing Falcon outdoor project photo is used instead.
import calgaryPhoto from '@assets/20250725_144702_1788207036749.webp';

const heroTrust = [
  { icon: ShieldCheck, label: 'Licensed' },
  { icon: HardHat, label: 'Fully Insured' },
  { icon: Award, label: '3-Year Workmanship Warranty' },
  { icon: MapPinned, label: 'Locally Owned & Operated' },
];

const values = [
  { icon: Scale, title: 'Integrity', body: 'We believe in doing the right thing, honoring our commitments and conducting business with honesty and transparency.' },
  { icon: Medal, title: 'Excellence', body: 'We strive for exceptional standards in workmanship, material selection and every detail of our projects.' },
  { icon: ShieldCheck, title: 'Accountability', body: 'We take responsibility for our decisions, actions and workmanship, standing behind the commitments we make.' },
  { icon: HomeIcon, title: 'Respect', body: 'We treat our clients, their homes, our tradespeople and our communities with consideration and professionalism.' },
  { icon: Lightbulb, title: 'Innovation', body: 'We embrace modern construction methods, practical solutions and continuous improvement to deliver better results.' },
  { icon: Handshake, title: 'Collaboration', body: 'We believe the best results come from working closely with our clients, trade partners and suppliers toward a shared vision.' },
];

const expertise = [
  { key: 'home-renovations', icon: Building2, body: 'Transforming existing homes through thoughtful design, structural improvements and quality interior renovations.' },
  { key: 'basement-development', icon: Layers, body: 'Creating functional living spaces through professional basement finishing, renovations and legal secondary suite development.' },
  { key: 'detached-garages', icon: Warehouse, body: 'Delivering practical, durable garage construction and finishing solutions tailored to each property.' },
  { key: 'landscaping-outdoor-living', icon: Fence, body: 'Enhancing outdoor spaces through functional landscape construction, thoughtful design and lasting craftsmanship.' },
];

const assurance = [
  { icon: ShieldCheck, title: 'Licensed Contractor', body: 'Falcon Contracting operates with applicable contractor and business licensing, reflecting our commitment to professional and responsible business practices.' },
  { icon: HardHat, title: 'Fully Insured', body: 'We maintain commercial liability insurance to provide protection against covered risks and give our clients greater peace of mind throughout their construction projects.' },
  { icon: Award, title: '3-Year Workmanship Warranty', body: 'We stand behind the quality of our work with a minimum 3-year workmanship warranty, subject to the applicable warranty terms. Our commitment to our clients extends beyond project completion.' },
];

const local = [
  { icon: MapPin, title: 'Locally Owned & Operated', body: 'Based in Calgary, Alberta' },
  { icon: Mountain, title: 'Local Construction Knowledge', body: 'Solutions suited to Calgary’s climate' },
  { icon: Users, title: 'Local Partnerships', body: 'Supporting local trades and suppliers' },
];

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        {/* 01 HERO */}
        <section className="f-dark f-blueprint">
          <div className="container-wide grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr]">
            <div className="reveal">
              <nav aria-label="Breadcrumb" className="mb-8 text-[12px] text-[hsl(var(--ink-soft))]">
                <ol className="flex items-center gap-2"><li><Link href="/" className="f-focus hover:text-[hsl(var(--primary))]">Home</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-[hsl(var(--primary))]">About Us</li></ol>
              </nav>
              <Kicker>About Falcon Contracting Inc.</Kicker>
              <h1 className="mt-5 font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-[-.025em] sm:text-5xl lg:text-[3.6rem]">Built on Trust. <span className="text-[hsl(var(--primary))]">Driven by Quality.</span></h1>
              <p className="mt-7 max-w-xl text-[17px] leading-8 text-[hsl(var(--ink))]">Falcon Contracting Inc. is a locally owned Calgary general contracting and home improvement company committed to quality craftsmanship, integrity and exceptional customer service.</p>
              <p className="mt-4 max-w-xl text-[16px] leading-8 f-muted-dark">With expertise in home renovations, basement development, detached garages and outdoor living, we bring a professional, organized and personalized approach to every project.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <EstimateLink location="about_hero" className="f-btn f-btn-gold" testId="button-about-hero-estimate">Get a Free Estimate <ArrowRight size={15} /></EstimateLink>
                <Link href="/services" className="f-btn f-btn-ghost" data-testid="link-about-hero-services">Explore Our Services</Link>
              </div>
            </div>
            <div className="reveal reveal-d2 f-photo aspect-[4/3] bg-[hsl(var(--charcoal-2))]">
              <img src={aboutHero} alt="Open-concept living and dining room renovation in Calgary by Falcon Contracting featuring a fireplace accent wall, recessed lighting and hardwood flooring." loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="border-t border-[hsl(var(--paper-line))] bg-[hsl(var(--paper))]">
            <ul className="container-wide grid grid-cols-2 lg:grid-cols-4">
              {heroTrust.map(({ icon: Icon, label }, i) => (
                <li key={label} className={`flex items-center gap-3 px-2 py-5 sm:px-5 ${i % 2 === 1 ? 'border-l border-[hsl(var(--paper-line))]' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t border-[hsl(var(--paper-line))] lg:border-t-0' : ''}`}>
                  <Icon size={22} className="shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" /><span className="text-[13px] font-bold leading-tight sm:text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 OUR STORY */}
        <section className="f-light py-20 md:py-28">
          <div className="container-wide grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <Reveal className="f-photo aspect-[4/3.6] bg-[hsl(var(--paper-grey))] lg:aspect-square">
              <img src={storyPhoto} alt="Interior basement framing, ceiling insulation, resilient channels and drywall installation underway on a Falcon Contracting project in Calgary." loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={80}>
              <Kicker>Our Story</Kicker>
              <h2 className="f-h2 mt-4">Building More Than Homes</h2>
              <span className="f-rule mt-6" />
              <div className="mt-7 grid gap-5 text-[16px] leading-8 f-muted-light">
                <p>Falcon Contracting Inc. was established in Calgary with a clear purpose: to provide homeowners with reliable, professional and high-quality construction services.</p>
                <p>Over the years, Falcon Contracting has expanded its expertise across residential renovations, basement development, detached garage construction, landscaping and outdoor living. Our comprehensive range of services allows homeowners to work with one trusted contractor for their evolving home improvement needs.</p>
                <p>We believe successful construction projects are built on more than quality materials and skilled workmanship. They require careful planning, transparent communication, accountability and respect for every client's home and investment.</p>
                <p>As we continue to grow, our commitment remains the same: to deliver lasting value, maintain high standards and build long-term relationships with the homeowners and communities we serve.</p>
              </div>
              <ul className="mt-10 grid grid-cols-1 gap-4 border-t border-[hsl(var(--paper-line))] pt-8 sm:grid-cols-3">
                {[{ icon: MapPin, label: 'Calgary Based' }, { icon: Layers, label: 'Comprehensive Expertise' }, { icon: Handshake, label: 'Long-Term Relationships' }].map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3"><span className="f-icon-badge h-10 w-10 shrink-0"><Icon size={18} aria-hidden="true" /></span><span className="text-[14px] font-bold">{label}</span></li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 03 MISSION & VISION */}
        <section className="f-dark py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Our Purpose &amp; Direction</Kicker>
              <h2 className="f-h2 mt-4">Our Mission &amp; Vision</h2>
              <p className="mt-5 text-[17px] f-muted-dark">A commitment to excellence today. A vision for a better tomorrow.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {[
                { icon: Target, title: 'Our Mission', body: 'Our mission is to enhance homes and outdoor spaces through quality craftsmanship, innovative solutions and professional project management. We are committed to delivering lasting value while maintaining integrity, transparency and respect throughout every project.' },
                { icon: Compass, title: 'Our Vision', body: "Our vision is to become one of Calgary's most trusted and respected residential general contracting companies, recognized for construction excellence, exceptional customer experiences and a comprehensive approach to home improvement." },
              ].map(({ icon: Icon, title, body }, i) => (
                <Reveal key={title} delay={i * 90} className="f-card-dark relative p-8 md:p-12">
                  <span className="absolute left-0 top-0 h-full w-[3px] bg-[hsl(var(--primary))]" aria-hidden="true" />
                  <Icon size={36} strokeWidth={1.4} className="text-[hsl(var(--primary))]" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-[hsl(var(--primary))]">{title}</h3>
                  <p className="mt-4 text-[16px] leading-8 text-[hsl(var(--ink-soft))]">{body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 04 CORE VALUES */}
        <section className="f-light py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Our Core Values</Kicker>
              <h2 className="f-h2 mt-4">The Principles That Define Us</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Our values shape every decision we make, every relationship we build and every project we deliver.</p>
            </Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {values.map(({ icon: Icon, title, body }, i) => (
                <Reveal as="article" key={title} delay={i * 60} className="f-lift group border border-transparent bg-[hsl(var(--paper-grey))] p-8 hover:border-[hsl(var(--primary)/.6)]">
                  <span className="f-icon-badge h-12 w-12"><Icon size={22} aria-hidden="true" /></span>
                  <h3 className="mt-6 font-display text-xl font-extrabold">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 f-muted-light">{body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05 OUR EXPERTISE */}
        <section className="f-dark py-20 md:py-28">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Our Expertise</Kicker>
              <h2 className="f-h2 mt-4">Comprehensive Expertise. Exceptional Results.</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-dark">Our diverse construction expertise allows us to deliver comprehensive home improvement solutions, from transforming interior living spaces to creating functional and beautiful outdoor environments. Across all four service divisions, we maintain the same commitment to quality, professionalism and customer satisfaction.</p>
            </Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {expertise.map(({ key, icon: Icon, body }, i) => {
                const d = divisions.find((x) => x.key === key)!;
                return (
                  <Reveal as="article" key={key} delay={i * 70} className="f-card-dark f-lift group flex flex-col p-7 hover:border-[hsl(var(--primary)/.6)]">
                    <Icon size={34} strokeWidth={1.4} className="text-[hsl(var(--primary))]" aria-hidden="true" />
                    <h3 className="mt-6 font-display text-xl font-extrabold">{d.label}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-7 f-muted-dark">{body}</p>
                    <Link href={d.href} className="f-focus mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))]" aria-label={`Learn more about ${d.label}`} data-testid={`link-about-expertise-${key}`}>Learn More <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></Link>
                  </Reveal>
                );
              })}
            </div>
            <div className="mt-12 text-center"><Link href="/services" className="f-btn f-btn-gold" data-testid="link-about-all-services">Explore All Our Services <ArrowRight size={15} /></Link></div>
          </div>
        </section>

        {/* 06 LICENSING, INSURANCE & WARRANTY — owner-provided copy; launch hold point pending verification. No animation per brief. */}
        <section className="f-light py-20 md:py-28">
          <div className="container-wide">
            <div className="mx-auto max-w-3xl text-center">
              <Kicker>Professional Assurance</Kicker>
              <h2 className="f-h2 mt-4">Your Peace of Mind. Our Commitment.</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Choosing a contractor is an important decision. At Falcon Contracting, we believe homeowners deserve confidence in the company they trust with their property. Our commitment to professional standards, proper licensing, insurance coverage and workmanship protection reflects our dedication to responsible construction.</p>
            </div>
            <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
              {assurance.map(({ icon: Icon, title, body }) => (
                <article key={title} className="text-center">
                  <span className="f-icon-badge mx-auto h-20 w-20 rounded-full"><Icon size={34} strokeWidth={1.5} aria-hidden="true" /></span>
                  <h3 className="mt-6 font-display text-xl font-extrabold">{title}</h3>
                  <p className="mx-auto mt-3 max-w-sm text-[15px] leading-7 f-muted-light">{body}</p>
                </article>
              ))}
            </div>
            <p className="mt-14 text-center text-[14px] font-semibold f-muted-light">Licensing and insurance documentation available upon request.</p>
          </div>
        </section>

        {/* 07 COMMITMENT TO CALGARY */}
        <section className="f-dark py-20 md:py-28">
          <div className="container-wide grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <Kicker>Our Local Commitment</Kicker>
              <h2 className="f-h2 mt-4">Rooted in Calgary. Committed to Our Community.</h2>
              <div className="mt-7 grid gap-5 text-[16px] leading-8 f-muted-dark">
                <p>As a locally owned and operated Calgary general contracting company, Falcon Contracting understands the unique needs of homeowners in our city and surrounding communities.</p>
                <p>From Calgary's challenging climate to its diverse residential architecture and municipal construction requirements, our local knowledge informs how we plan, manage and deliver every project.</p>
                <p>We believe that improving homes means contributing to stronger communities. Through quality construction, responsible business practices and collaboration with local tradespeople and suppliers, we are committed to creating lasting value for the communities we serve.</p>
              </div>
              <ul className="mt-9 grid gap-5 border-t border-[hsl(var(--charcoal-line))] pt-8 sm:grid-cols-3">
                {local.map(({ icon: Icon, title, body }) => (
                  <li key={title}><Icon size={22} className="text-[hsl(var(--primary))]" aria-hidden="true" /><p className="mt-3 text-[14px] font-bold">{title}</p><p className="mt-1 text-[13px] f-muted-dark">{body}</p></li>
                ))}
              </ul>
              <Link href="/service-areas" className="f-btn f-btn-gold mt-10" data-testid="link-about-service-areas">Explore Our Service Areas <ArrowRight size={15} /></Link>
            </Reveal>
            <Reveal delay={80} className="f-photo order-1 aspect-[4/3] bg-[hsl(var(--charcoal-2))] lg:order-2 lg:aspect-[4/4.4]">
              <img src={calgaryPhoto} alt="Front-yard landscaping completed by Falcon Contracting at a Calgary-area home." loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </Reveal>
          </div>
        </section>

        {/* 08 CUSTOMER REVIEWS — existing Elfsight source, isolated iframe */}
        <section className="f-grey py-20 md:py-24">
          <div className="container-wide">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Kicker>Client Experiences</Kicker>
              <h2 className="f-h2 mt-4">Our Reputation Is Built on Your Trust</h2>
              <p className="mt-5 text-[17px] leading-8 f-muted-light">Our clients' experiences are a reflection of our commitment to quality, professionalism and customer satisfaction. We take pride in the relationships we build and the trust homeowners place in Falcon Contracting. Discover what our clients have to say about working with us.</p>
            </Reveal>
            <div className="mx-auto mt-10 max-w-5xl"><GoogleReviewsWidget /></div>
            <div className="mt-8 text-center">
              <a href={reviewSearchUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackFalconEvent('reviews_click', { location: 'about_reviews' })} className="f-btn f-btn-gold" data-testid="link-about-read-reviews">Read All Google Reviews <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        {/* 09 CALL TO ACTION */}
        <section className="f-dark f-blueprint border-t border-[hsl(var(--primary)/.4)] py-20 text-center md:py-28">
          <div className="container-wide max-w-3xl">
            <Kicker>Let’s Get Started</Kicker>
            <h2 className="f-h2 mt-4">Let's Build Something Great Together.</h2>
            <p className="mt-6 text-[17px] leading-8 text-[hsl(var(--ink))]">Whether you're planning a home renovation, developing your basement, building a detached garage or transforming your outdoor space, Falcon Contracting is ready to help bring your vision to life.</p>
            <p className="mt-4 text-[16px] leading-8 f-muted-dark">Contact our team today and take the first step toward your next home improvement project.</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <EstimateLink location="about_cta" className="f-btn f-btn-gold" testId="button-about-cta-estimate">Get a Free Estimate <ArrowRight size={15} /></EstimateLink>
              <Link href="/gallery" onClick={() => trackFalconEvent('portfolio_click', { location: 'about_cta' })} className="f-btn f-btn-ghost" data-testid="link-about-cta-projects">View Our Projects</Link>
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-[hsl(var(--charcoal-line))] pt-8 text-[15px] sm:flex-row sm:gap-8">
              <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'about_cta' })} className="f-focus font-bold hover:text-[hsl(var(--primary))]" data-testid="link-about-phone">{phone}</a>
              <span className="hidden h-4 w-px bg-[hsl(var(--primary))] sm:block" aria-hidden="true" />
              <a href={emailHref} onClick={() => trackFalconEvent('email_click', { location: 'about_cta' })} className="f-focus break-all hover:text-[hsl(var(--primary))]" data-testid="link-about-email">{email}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
