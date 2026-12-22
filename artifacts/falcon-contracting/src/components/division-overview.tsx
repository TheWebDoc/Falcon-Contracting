import type { MouseEvent } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { EstimateLink, FaqAccordion, Kicker, Reveal, useHashScroll } from '@/components/falcon-ui';
import { estimateHref } from '@/data/serviceHierarchy';
import { galleryHrefForDivision } from '@/data/ourProjectsGallery';
import type { DivisionOverviewData, DivisionService } from '@/data/homeRenovations';
import { email, emailHref, phone, phoneHref, scrollToId, trackFalconEvent } from '@/lib/falcon';

/** Template B: division overview. Hero + quick nav, alternating service blocks, process timeline, FAQ, closing CTA. */
export function DivisionOverview({ data }: { data: DivisionOverviewData }) {
  useHashScroll();
  const t = data.trackPrefix;
  const estimate = estimateHref(data.estimatePreselect);

  const jump = (event: MouseEvent<HTMLAnchorElement>, anchor: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, '', `#${anchor}`);
    scrollToId(`${anchor}-heading`);
  };

  const { hero } = data;
  const desktopCols: Record<number, string> = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
  };
  const navColsClass = desktopCols[data.services.length] ?? 'lg:grid-cols-3';
  return (
    <>
      {/* 01 HERO */}
      <section className="f-dark f-blueprint border-b border-[hsl(var(--primary)/.35)]" aria-labelledby="division-hero-heading">
        <div className="container-wide pb-12 pt-8 md:pb-16 md:pt-10">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[hsl(var(--ink-soft))]">
            <ol className="flex flex-wrap items-center gap-2">
              {data.breadcrumb.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? <Link href={c.href} className="f-focus hover:text-[hsl(var(--primary))]" data-testid={`link-breadcrumb-${i}`}>{c.label}</Link> : <span aria-current="page" className="text-[hsl(var(--primary))]">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-9 lg:mt-12 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
            <div className={`f-photo order-1 bg-[hsl(var(--charcoal-2))] lg:order-2 ${hero.photo.frameClass ?? 'aspect-[16/10] lg:aspect-[4/3.4]'}`}>
              <img src={hero.photo.src} alt={hero.photo.alt} width={hero.photo.width} height={hero.photo.height} loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: hero.photo.position }} data-testid="img-division-hero" />
              <span className="f-photo-badge absolute bottom-0 left-0 z-10 bg-[hsl(0_0%_6%)] px-3 py-2 font-mono-brand text-[10px] tracking-[.16em] text-[hsl(var(--primary))]">FALCON PROJECT / CALGARY</span>
            </div>
            <div className="reveal order-2 lg:order-1">
              <Kicker>{hero.kicker}</Kicker>
              <h1 id="division-hero-heading" className="mt-4 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-.025em] text-[hsl(42_20%_96%)] sm:mt-5 sm:text-[2.35rem] sm:leading-[1.08] lg:text-[2.75rem]">{hero.title}</h1>
              <span className="f-rule mt-7" />
              {hero.paragraphs.map((p, i) => <p key={i} className={`max-w-xl text-[16.5px] leading-8 ${i === 0 ? 'mt-7 text-[hsl(var(--ink))]' : 'mt-4 f-muted-dark'}`}>{p}</p>)}
              <EstimateLink href={estimate} location={`${t}_hero`} className="f-btn f-btn-gold mt-9 w-full sm:w-auto" testId="button-division-hero-estimate">{hero.cta} <ArrowRight size={15} /></EstimateLink>
            </div>
          </div>

          <nav aria-label={hero.navAriaLabel ?? 'Jump to a service'} className="mt-12 lg:mt-16">
            <ul className={`grid grid-cols-2 border-t border-[hsl(var(--primary)/.4)] ${navColsClass}`}>
              {data.services.map(({ anchor, navLabel, navIcon: Icon }, i) => (
                <li key={anchor} className={i === data.services.length - 1 && data.services.length % 2 === 1 ? 'col-span-2 flex justify-center lg:col-span-1 lg:block' : ''}>
                  <a href={`#${anchor}`} onClick={(e) => jump(e, anchor)} className="f-focus group flex h-full flex-col items-center gap-3 px-3 py-6 text-center lg:py-7" data-testid={`link-division-jump-${anchor}`}>
                    <span className="flex h-14 w-14 items-center justify-center border border-[hsl(var(--primary))] text-[hsl(var(--primary))] transition-colors group-hover:bg-[hsl(var(--primary))] group-hover:text-[hsl(0_0%_6%)]"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                    <span className="text-[14px] font-bold leading-snug text-[hsl(var(--ink))] group-hover:text-[hsl(var(--primary))]">{navLabel}</span>
                    <ChevronDown size={16} className="text-[hsl(var(--primary))] transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 02-06 SERVICES */}
      {data.services.map((s, i) => <ServiceBlock key={s.anchor} service={s} index={i} total={data.services.length} track={t} />)}

      {/* 07 PROCESS */}
      <section id={data.process.anchor} className="f-dark f-anchor-target border-t border-[hsl(var(--charcoal-line))] py-20 md:py-28" aria-labelledby={`${data.process.anchor}-heading`}>
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <Kicker>{data.process.kicker}</Kicker>
            <h2 id={`${data.process.anchor}-heading`} className="f-h2 f-anchor-target mt-4 text-[hsl(42_20%_96%)] outline-none">{data.process.title}</h2>
            <p className="mt-6 text-[17px] leading-8 f-muted-dark">{data.process.intro}</p>
          </div>
          <ol className="relative mt-14 grid gap-0 lg:mt-16 lg:grid-cols-5 lg:gap-6 lg:before:absolute lg:before:left-[10%] lg:before:right-[10%] lg:before:top-7 lg:before:h-px lg:before:bg-[hsl(var(--primary)/.55)] lg:before:content-['']">
            {data.process.steps.map(({ title, body, icon: Icon }, i) => (
              <li key={title} className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center">
                {i < data.process.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-7 top-14 w-px bg-[hsl(var(--primary)/.55)] lg:hidden" />}
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border border-[hsl(var(--primary))] bg-[hsl(var(--charcoal))] text-[hsl(var(--primary))]"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
                <div className="pt-1 lg:pt-0">
                  <p className="font-mono-brand text-[11px] tracking-[.18em] text-[hsl(var(--primary))]">STEP 0{i + 1}</p>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-[hsl(42_20%_96%)]">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-7 f-muted-dark">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-14 text-center">
            {data.process.closingLine && <p className="mb-5 font-display text-xl font-extrabold text-[hsl(42_20%_96%)]">{data.process.closingLine}</p>}
            <EstimateLink href={estimate} location={`${t}_process`} className="f-btn f-btn-gold w-full sm:w-auto" testId="button-division-process-estimate">{data.process.cta} <ArrowRight size={15} /></EstimateLink>
          </div>
        </div>
      </section>

      {/* 08 FAQ */}
      <section id={data.faq.anchor} className="f-light f-anchor-target py-20 md:py-28" aria-labelledby={`${data.faq.anchor}-heading`}>
        <div className="container-wide max-w-4xl">
          <div className="text-center">
            <Kicker>{data.faq.kicker}</Kicker>
            <h2 id={`${data.faq.anchor}-heading`} className="f-h2 f-anchor-target mt-4 outline-none">{data.faq.title}</h2>
            <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-8 f-muted-light">{data.faq.intro}</p>
          </div>
          <div className="f-faq-gold mt-12">
            <FaqAccordion items={data.faq.items} defaultOpen={[0]} idPrefix={t} tone="white" />
          </div>
          <div className="mt-12 text-center">
            <p className="font-display text-xl font-extrabold">{data.faq.closingTitle}</p>
            <p className="mt-2 text-[15px] f-muted-light">{data.faq.closingBody}</p>
            <Link href="/contact" onClick={() => trackFalconEvent('contact_click', { location: `${t}_faq` })} className="f-btn f-btn-gold mt-6 w-full sm:w-auto" data-testid="link-division-faq-contact">{data.faq.cta} <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* 09 CLOSING CTA */}
      <section id={data.closing.anchor} className="f-dark f-blueprint f-anchor-target border-t border-[hsl(var(--primary)/.4)] py-20 text-center md:py-28" aria-labelledby={`${data.closing.anchor}-heading`}>
        <div className="container-wide max-w-3xl">
          <Kicker>{data.closing.kicker}</Kicker>
          <h2 id={`${data.closing.anchor}-heading`} className="f-h2 mt-4 text-[hsl(42_20%_96%)]">{data.closing.title}</h2>
          <p className="mt-6 text-[17px] leading-8 text-[hsl(var(--ink))]">{data.closing.paragraphs[0]}</p>
          <p className="mt-4 text-[16px] leading-8 f-muted-dark">{data.closing.paragraphs[1]}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <EstimateLink href={estimate} location={`${t}_cta`} className="f-btn f-btn-gold w-full sm:w-auto" testId="button-division-cta-estimate">{data.closing.primary} <ArrowRight size={15} /></EstimateLink>
            <Link href={galleryHrefForDivision(data.estimatePreselect.category)} onClick={() => trackFalconEvent('portfolio_click', { location: `${t}_cta` })} className="f-btn f-btn-ghost w-full sm:w-auto" data-testid="link-division-cta-projects">{data.closing.secondary}</Link>
          </div>
          <div className="mt-12 grid gap-6 border-t border-[hsl(var(--charcoal-line))] pt-8 sm:grid-cols-2">
            <div><p className="f-kicker">Call Our Team</p><a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: `${t}_cta` })} className="f-focus mt-2 inline-block text-lg font-bold hover:text-[hsl(var(--primary))]" data-testid="link-division-phone">{phone}</a></div>
            <div><p className="f-kicker">Email Us</p><a href={emailHref} onClick={() => trackFalconEvent('email_click', { location: `${t}_cta` })} className="f-focus mt-2 inline-block break-all text-[15px] hover:text-[hsl(var(--primary))]" data-testid="link-division-email">{email}</a></div>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceBlock({ service: s, index, total, track }: { service: DivisionService; index: number; total: number; track: string }) {
  const dark = s.tone === 'dark';
  return (
    <section id={s.anchor} className={`${dark ? 'f-dark' : 'f-light'} f-anchor-target py-16 md:py-24`} aria-labelledby={`${s.anchor}-heading`}>
      <div className="container-wide grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <Reveal className={`f-photo ${s.photo.frameClass ?? 'aspect-[4/3]'} ${dark ? 'bg-[hsl(var(--charcoal-2))] lg:order-2' : 'bg-[hsl(var(--paper-grey))]'}`}>
          <img src={s.photo.src} alt={s.photo.alt} width={s.photo.width} height={s.photo.height} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: s.photo.position }} data-testid={`img-division-${s.anchor}`} />
          <span className="f-photo-badge absolute bottom-0 left-0 z-10 bg-[hsl(0_0%_6%)] px-3 py-2 font-mono-brand text-[10px] tracking-[.16em] text-[hsl(var(--primary))]">0{index + 1} / 0{total}</span>
        </Reveal>
        <Reveal delay={80} className={dark ? 'lg:order-1' : ''}>
          <Kicker>{s.kicker}</Kicker>
          <h2 id={`${s.anchor}-heading`} className={`f-h2 f-anchor-target mt-4 outline-none ${dark ? 'text-[hsl(42_20%_96%)]' : ''}`}>{s.title}</h2>
          <span className="f-rule mt-6" />
          {s.paragraphs.map((p, i) => <p key={i} className={`${i === 0 ? 'mt-6' : 'mt-4'} text-[16px] leading-8 ${dark ? 'f-muted-dark' : 'f-muted-light'}`}>{p}</p>)}
          <ul className={`mt-7 grid gap-x-6 gap-y-3 border-t pt-6 md:grid-cols-2 ${dark ? 'border-[hsl(var(--charcoal-line))]' : 'border-[hsl(var(--paper-line))]'}`} aria-label={`${s.title} capabilities`}>
            {s.capabilities.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-start gap-3 text-[15px] font-semibold leading-snug">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center border ${dark ? 'border-[hsl(var(--primary))] text-[hsl(var(--primary))]' : 'border-[hsl(40_72%_38%)] text-[hsl(40_72%_32%)]'}`}><Icon size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <span className="pt-1.5 text-[hsl(var(--ink))]">{label}</span>
              </li>
            ))}
          </ul>
          <Link href={s.href} onClick={() => trackFalconEvent('service_click', { location: `${track}_${s.anchor}` })} className="f-btn f-btn-gold mt-9 w-full sm:w-auto" data-testid={`link-division-explore-${s.anchor}`}>{s.cta} <ArrowRight size={15} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
