import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Maximize2, Phone, X } from 'lucide-react';
import { EstimateLink } from '@/components/falcon-ui';
import { estimateHref } from '@/data/serviceHierarchy';
import { galleryHrefForDivision } from '@/data/ourProjectsGallery';
import { phone, phoneHref, trackFalconEvent } from '@/lib/falcon';
import { cn } from '@/lib/utils';

export type ServiceTextSegment = string | { text: string; href: string };

export type ServiceDetailPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  position?: string;
};

export type ServiceDetailData = {
  slug: string;
  serviceName: string;
  division: { name: string; href: string };
  seo: {
    title: string;
    description: string;
    canonical: string;
  };
  hero: {
    title: string;
    tagline: string;
    cta: string;
    photo: {
      src: string;
      alt: string;
      width: number;
      height: number;
      position?: string;
    };
  };
  description: {
    kicker: string;
    title: string;
    paragraphs: ServiceTextSegment[][];
    capabilitiesTitle: string;
    capabilities: string[];
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    cta: string;
    photos: ServiceDetailPhoto[];
  };
  closing: {
    kicker: string;
    title: string;
    body: string;
    cta: string;
  };
  estimatePreselect: { category: string; service: string };
  trackPrefix: string;
};

function ServicePhotoLightbox({
  photos,
  initialIndex,
  serviceName,
  onClose,
}: {
  photos: ServiceDetailPhoto[];
  initialIndex: number;
  serviceName: string;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const move = (direction: number) => setIndex((current) => (current + direction + photos.length) % photos.length);
  const photo = photos[index];

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <div
      ref={dialog}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/95 px-4 pb-6 pt-16 md:px-16"
      role="dialog"
      aria-modal="true"
      aria-label={`${serviceName} project photo viewer`}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); onClose(); }
        if (photos.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
        if (event.key === 'Tab') {
          const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
          if (!buttons?.length) return;
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }}
    >
      <button
        ref={closeButton}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/60 text-white transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
        aria-label="Close photo viewer"
        data-testid="button-service-lightbox-close"
      >
        <X size={22} />
      </button>
      <div className="w-full max-w-5xl">
        <div
          className="relative flex items-center justify-center bg-black/40"
          style={{ touchAction: 'pan-y pinch-zoom' }}
          onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
          onTouchEnd={(event) => {
            if (photos.length > 1 && touchStart.current !== null && event.changedTouches.length) {
              const distance = touchStart.current - event.changedTouches[0].clientX;
              if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1);
            }
            touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="max-h-[68vh] w-auto max-w-full object-contain"
            data-testid="img-service-lightbox-photo"
          />
        </div>
        <p className="mt-4 text-center text-sm leading-6 text-white/85">{photo.caption}</p>
        {photos.length > 1 && (
          <div className="mt-5 flex items-center justify-between gap-4 text-white">
            <button
              type="button"
              onClick={() => move(-1)}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
              aria-label="Previous project photo"
              data-testid="button-service-lightbox-previous"
            >
              <ChevronLeft size={20} />
            </button>
            <p aria-live="polite" aria-atomic="true" className="font-mono-brand text-xs uppercase tracking-[.16em] text-white/75" data-testid="text-service-lightbox-count">
              Photo {index + 1} of {photos.length}
            </p>
            <button
              type="button"
              onClick={() => move(1)}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
              aria-label="Next project photo"
              data-testid="button-service-lightbox-next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ServiceDetail({ data }: { data: ServiceDetailData }) {
  const [index, setIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const photos = data.projects.photos;
  const multiple = photos.length > 1;
  const move = (direction: number) => setIndex((current) => (current + direction + photos.length) % photos.length);
  const estimate = estimateHref(data.estimatePreselect);

  return (
    <>
      {/* 01 — SERVICE HERO */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-[hsl(var(--charcoal))] text-white md:min-h-[500px] lg:min-h-[520px]">
        <img
          src={data.hero.photo.src}
          alt={data.hero.photo.alt}
          width={data.hero.photo.width}
          height={data.hero.photo.height}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          style={{ objectPosition: data.hero.photo.position ?? '50% 50%' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/50" aria-hidden="true" />
        <div className="container-wide relative z-10 py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-10 flex justify-center">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs text-white/75">
              <li><Link href="/" className="transition-colors hover:text-[hsl(var(--primary))]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="transition-colors hover:text-[hsl(var(--primary))]">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={data.division.href} className="transition-colors hover:text-[hsl(var(--primary))]">{data.division.name}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[hsl(var(--primary))]">{data.serviceName}</li>
            </ol>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-[1.65rem] font-bold leading-[1.12] tracking-tight text-white sm:text-[2.35rem] sm:leading-[1.1] lg:text-[2.75rem]">
              {data.hero.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
              {data.hero.tagline}
            </p>
            <div className="mt-8 flex justify-center">
              <EstimateLink
                href={estimate}
                location={`${data.trackPrefix}_hero`}
                className="f-btn f-btn-gold w-full sm:w-auto"
                testId={`link-${data.slug}-hero-estimate`}
              >
                {data.hero.cta} <ArrowRight size={15} />
              </EstimateLink>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SERVICE DESCRIPTION & CAPABILITIES */}
      <section className="bg-white py-16 text-[hsl(var(--charcoal))] md:py-24">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <p className="f-kicker f-kicker-light">{data.description.kicker}</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[hsl(var(--charcoal))] sm:text-4xl">
              {data.description.title}
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#374151]">
              {data.description.paragraphs.map((segments, paragraphIndex) => (
                <p key={paragraphIndex}>
                  {segments.map((segment, segmentIndex) =>
                    typeof segment === 'string' ? (
                      <span key={segmentIndex}>{segment}</span>
                    ) : (
                      <Link
                        key={segmentIndex}
                        href={segment.href}
                        className="font-medium text-[hsl(var(--charcoal))] underline decoration-[hsl(var(--primary))] decoration-2 underline-offset-4 transition-colors hover:text-[hsl(var(--gold-ink))]"
                      >
                        {segment.text}
                      </Link>
                    )
                  )}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-black/10 pt-10">
              <h3 className="font-display text-xl font-bold text-[hsl(var(--charcoal))] sm:text-2xl">
                {data.description.capabilitiesTitle}
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-3.5 md:grid-cols-2">
                {data.description.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3 text-[15px] leading-6 text-[#1f2937]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[hsl(var(--gold-ink))]" aria-hidden="true">
                      <Check size={17} strokeWidth={2.4} />
                    </span>
                    <span className="font-medium">{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — OUR PAST PROJECTS */}
      <section id="past-projects" className="scroll-mt-24 border-t border-[hsl(var(--paper-line))] bg-[hsl(var(--paper-grey))] py-16 text-[hsl(var(--ink))] md:py-24" aria-labelledby="past-projects-heading">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <p className="f-kicker f-kicker-light">{data.projects.kicker}</p>
            <h2 id="past-projects-heading" className="mt-3 font-display text-3xl font-bold leading-tight text-[hsl(var(--ink))] sm:text-4xl">
              {data.projects.title}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[hsl(var(--ink-soft))]">{data.projects.intro}</p>
          </div>

          {photos.length > 0 && (
            <div className="mx-auto mt-10 max-w-4xl">
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label={`${data.serviceName} project photos`}
                tabIndex={multiple ? 0 : undefined}
                className="relative overflow-hidden border border-[hsl(var(--paper-line))] bg-[hsl(var(--paper))] shadow-[0_14px_38px_-24px_rgba(0,0,0,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--primary))]"
                style={{ touchAction: 'pan-y pinch-zoom' }}
                onKeyDown={(event) => {
                  if (!multiple) return;
                  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    move(event.key === 'ArrowLeft' ? -1 : 1);
                  }
                }}
                onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
                onTouchEnd={(event) => {
                  if (multiple && touchStart.current !== null && event.changedTouches.length) {
                    const distance = touchStart.current - event.changedTouches[0].clientX;
                    if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1);
                  }
                  touchStart.current = null;
                }}
                onTouchCancel={() => { touchStart.current = null; }}
                data-testid={`carousel-${data.slug}`}
              >
                <div
                  className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
                  style={{ transform: `translateX(-${index * 100}%)` }}
                >
                  {photos.map((photo, photoIndex) => (
                    <figure
                      key={photo.src}
                      className="min-w-0 shrink-0 basis-full"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`Photo ${photoIndex + 1} of ${photos.length}`}
                      aria-hidden={photoIndex !== index}
                    >
                      <div className="relative h-[280px] w-full overflow-hidden bg-[#F4F3EF] sm:h-[430px] md:h-[520px]">
                        <img
                          src={photo.src}
                          alt=""
                          aria-hidden="true"
                          loading={photoIndex === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[#F4F3EF]/55" aria-hidden="true" />
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(photoIndex)}
                          className="group relative z-[1] flex h-full w-full items-center justify-center p-2 sm:p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[hsl(var(--primary))]"
                          aria-label={`View full-screen photo: ${photo.caption}`}
                          tabIndex={photoIndex === index ? 0 : -1}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading={photoIndex === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            draggable={false}
                            className="max-h-full max-w-full h-auto w-auto object-contain shadow-[0_8px_28px_-12px_rgba(0,0,0,0.22)] transition-transform duration-500 group-hover:scale-[1.015]"
                          />
                          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 border border-white/25 bg-black/70 px-2.5 py-1.5 text-[11px] font-medium text-white/90 transition-colors group-hover:border-[hsl(var(--primary))] group-hover:text-[hsl(var(--primary))]">
                            <Maximize2 size={13} aria-hidden="true" />
                            <span>Full screen</span>
                          </span>
                        </button>
                      </div>
                      <figcaption className="border-t border-[hsl(var(--paper-line))] bg-[hsl(var(--paper))] px-5 py-4 text-sm leading-6 text-[hsl(var(--ink-soft))]">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                {multiple && (
                  <>
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      className="absolute left-3 top-[42%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
                      aria-label="Previous project photo"
                      data-testid={`button-${data.slug}-prev`}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      className="absolute right-3 top-[42%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]"
                      aria-label="Next project photo"
                      data-testid={`button-${data.slug}-next`}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {multiple && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono-brand text-xs uppercase tracking-[.16em] text-[hsl(var(--ink-soft))]" aria-live="polite" aria-atomic="true">
                    Photo {index + 1} of {photos.length}
                  </p>
                  <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select project photo">
                    {photos.map((photo, dotIndex) => (
                      <button
                        key={photo.src}
                        type="button"
                        role="tab"
                        aria-selected={dotIndex === index}
                        aria-label={`Show photo ${dotIndex + 1} of ${photos.length}`}
                        onClick={() => setIndex(dotIndex)}
                        className={cn(
                          'h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--primary))]',
                          dotIndex === index ? 'w-7 bg-[hsl(var(--primary))]' : 'w-2.5 bg-[hsl(var(--ink)/.25)] hover:bg-[hsl(var(--ink)/.5)]'
                        )}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <Link
              href={galleryHrefForDivision(data.division.name)}
              onClick={() => trackFalconEvent('projects_link_click', { location: `${data.trackPrefix}_projects` })}
              className="f-btn f-btn-ghost w-full sm:w-auto text-[hsl(var(--ink))]"
              data-testid={`link-${data.slug}-view-all-projects`}
            >
              {data.projects.cta} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 04 — GET A FREE ESTIMATE */}
      <section id="get-started" className="scroll-mt-24 bg-white py-16 text-[hsl(var(--charcoal))] md:py-24">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="f-kicker f-kicker-light">{data.closing.kicker}</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[hsl(var(--charcoal))] sm:text-4xl">
              {data.closing.title}
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#374151]">{data.closing.body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <EstimateLink
                href={estimate}
                location={`${data.trackPrefix}_closing`}
                className="f-btn f-btn-gold w-full sm:w-auto"
                testId={`link-${data.slug}-closing-estimate`}
              >
                {data.closing.cta} <ArrowRight size={15} />
              </EstimateLink>
              <a
                href={phoneHref}
                onClick={() => trackFalconEvent('phone_click', { location: `${data.trackPrefix}_closing` })}
                className="inline-flex items-center gap-2 px-3 py-2 text-base font-semibold text-[hsl(var(--charcoal))] transition-colors hover:text-[hsl(var(--gold-ink))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--primary))]"
                data-testid={`link-${data.slug}-closing-phone`}
              >
                <Phone size={17} className="text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <ServicePhotoLightbox
          photos={photos}
          initialIndex={lightboxIndex}
          serviceName={data.serviceName}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
