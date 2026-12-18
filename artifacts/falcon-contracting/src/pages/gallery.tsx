import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Home,
  Layers,
  LayoutGrid,
  Phone,
  Search,
  Trees,
  Warehouse,
  X,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EstimateLink } from '@/components/falcon-ui';
import { estimateHref } from '@/data/serviceHierarchy';
import {
  getCategoryPhotoCount,
  getPublishedProjects,
  getServicePhotoCount,
  getServicesForDivision,
  parseGalleryCategory,
  parseGalleryService,
  projectCategories,
  type GalleryPhotoRecord,
  type ProjectDivisionKey,
  type ProjectFilterKey,
  type ProjectServiceFilterKey,
} from '@/data/ourProjectsGallery';
import { phone, phoneHref, trackFalconEvent } from '@/lib/falcon';
import { cn } from '@/lib/utils';

const BATCH_SIZE = 24;

function CategoryIcon({ categoryKey, active }: { categoryKey: ProjectFilterKey; active: boolean }) {
  const className = cn('h-4 w-4 shrink-0', active ? 'text-[#161719]' : 'text-[hsl(var(--primary))]');
  switch (categoryKey) {
    case 'home-renovations':
      return <Home className={className} aria-hidden="true" />;
    case 'basement-development':
      return <Layers className={className} aria-hidden="true" />;
    case 'detached-garages':
      return <Warehouse className={className} aria-hidden="true" />;
    case 'landscaping':
      return <Trees className={className} aria-hidden="true" />;
    default:
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
}

function readFiltersFromLocation(): {
  category: ProjectFilterKey;
  service: ProjectServiceFilterKey;
} {
  if (typeof window === 'undefined') return { category: 'all', service: 'all' };
  const params = new URLSearchParams(window.location.search);
  const category = parseGalleryCategory(params.get('category'));
  const service = parseGalleryService(params.get('service'), category);
  return { category, service };
}

function ProjectsLightbox({
  photos,
  initialIndex,
  onClose,
}: {
  photos: GalleryPhotoRecord[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const move = useCallback(
    (delta: number) => {
      if (photos.length < 2) return;
      setIndex((current) => (current + delta + photos.length) % photos.length);
    },
    [photos.length],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen project photograph viewer"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 px-4 py-14 md:px-16"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          move(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          move(1);
        } else if (event.key === 'Tab') {
          const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
          if (!buttons?.length) return;
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close photograph viewer"
        data-testid="button-lightbox-close"
        className="f-focus absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X size={22} />
      </button>

      <div
        className="flex max-h-[72vh] w-full max-w-6xl items-center justify-center"
        style={{ touchAction: 'pan-y pinch-zoom' }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current !== null && event.changedTouches.length) {
            const delta = touchStartX.current - event.changedTouches[0].clientX;
            if (Math.abs(delta) > 48) move(delta > 0 ? 1 : -1);
          }
          touchStartX.current = null;
        }}
        onTouchCancel={() => {
          touchStartX.current = null;
        }}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="max-h-[70vh] max-w-full object-contain"
          data-testid="img-lightbox-photo"
        />
      </div>

      <div className="mt-4 max-w-3xl text-center">
        <span className="inline-block rounded-[2px] border border-[hsl(var(--primary))]/50 bg-[hsl(var(--primary))]/15 px-2.5 py-0.5 font-mono-brand text-[10px] font-semibold uppercase tracking-[0.14em] text-[hsl(var(--primary))]">
          {photo.serviceLabel}
        </span>
        {photo.caption && (
          <p className="mt-2 text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">
            {photo.caption}
          </p>
        )}
      </div>

      <div className="mt-4 flex w-full max-w-6xl items-center justify-between gap-4 text-white">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={photos.length < 2}
          aria-label="Previous project photograph"
          data-testid="button-lightbox-previous"
          className="f-focus flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 bg-white/5 text-white transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] disabled:opacity-35"
        >
          <ChevronLeft size={20} />
        </button>
        <p aria-live="polite" aria-atomic="true" className="text-sm font-medium text-white/85" data-testid="text-lightbox-count">
          Photo {index + 1} of {photos.length}
        </p>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={photos.length < 2}
          aria-label="Next project photograph"
          data-testid="button-lightbox-next"
          className="f-focus flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 bg-white/5 text-white transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] disabled:opacity-35"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default function OurProjectsPage({ seoNode }: { seoNode?: React.ReactNode }) {
  const initialFilters = useMemo(() => readFiltersFromLocation(), []);
  const [activeCategory, setActiveCategory] = useState<ProjectFilterKey>(initialFilters.category);
  const [activeService, setActiveService] = useState<ProjectServiceFilterKey>(initialFilters.service);
  const [visibleCount, setVisibleCount] = useState<number>(BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const savedScrollYRef = useRef<number>(0);

  useEffect(() => {
    const handlePopState = () => {
      const next = readFiltersFromLocation();
      setLightboxIndex(null);
      setActiveCategory(next.category);
      setActiveService(next.service);
      setVisibleCount(BATCH_SIZE);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeCategoryMeta = useMemo(
    () => projectCategories.find((cat) => cat.key === activeCategory) ?? projectCategories[0],
    [activeCategory],
  );

  const divisionServices = useMemo(
    () => getServicesForDivision(activeCategory),
    [activeCategory],
  );

  const activeServiceMeta = useMemo(
    () => divisionServices.find((svc) => svc.key === activeService),
    [divisionServices, activeService],
  );

  const filteredPhotos = useMemo(
    () => getPublishedProjects(activeCategory, activeService),
    [activeCategory, activeService],
  );
  const visiblePhotos = useMemo(() => filteredPhotos.slice(0, visibleCount), [filteredPhotos, visibleCount]);
  const hasMore = visiblePhotos.length < filteredPhotos.length;

  const updateUrl = (category: ProjectFilterKey, service: ProjectServiceFilterKey) => {
    if (typeof window === 'undefined') return;
    if (category === 'all') {
      window.history.pushState({ category, service: 'all' }, '', '/gallery');
      return;
    }
    const params = new URLSearchParams({ category });
    if (service !== 'all') params.set('service', service);
    window.history.pushState({ category, service }, '', `/gallery?${params.toString()}`);
  };

  const handleSelectCategory = (nextKey: ProjectFilterKey) => {
    if (nextKey === activeCategory && activeService === 'all') return;
    setLightboxIndex(null);
    setActiveCategory(nextKey);
    setActiveService('all');
    setVisibleCount(BATCH_SIZE);
    updateUrl(nextKey, 'all');

    trackFalconEvent('gallery_category_select', {
      category: nextKey,
    });
  };

  const handleSelectService = (nextService: ProjectServiceFilterKey) => {
    if (nextService === activeService) return;
    setLightboxIndex(null);
    setActiveService(nextService);
    setVisibleCount(BATCH_SIZE);
    updateUrl(activeCategory, nextService);

    trackFalconEvent('gallery_service_select', {
      category: activeCategory,
      service: nextService,
    });
  };

  const handleOpenPhoto = (index: number, button: HTMLButtonElement) => {
    triggerButtonRef.current = button;
    savedScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    setLightboxIndex(index);
    trackFalconEvent('gallery_photo_open', {
      category: activeCategory,
      service: activeService,
      photo_id: filteredPhotos[index]?.id ?? '',
      position: String(index + 1),
    });
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' as ScrollBehavior });
        triggerButtonRef.current?.focus();
      });
    }
  };

  const handleLoadMore = () => {
    const nextCount = Math.min(filteredPhotos.length, visibleCount + BATCH_SIZE);
    setVisibleCount(nextCount);
    trackFalconEvent('gallery_load_more', {
      category: activeCategory,
      service: activeService,
      visible_count: String(nextCount),
      total_count: String(filteredPhotos.length),
    });
  };

  const closingEstimateUrl = activeCategoryMeta.estimateCategory
    ? estimateHref({
        category: activeCategoryMeta.estimateCategory,
        service: activeServiceMeta?.estimateService,
      })
    : '/#estimate';

  const activeScopeLabel = activeServiceMeta
    ? `${activeCategoryMeta.label} — ${activeServiceMeta.label}`
    : activeCategoryMeta.label;

  return (
    <div className="min-h-screen bg-white text-[#161719]">
      {seoNode}
      <SiteHeader />
      <main id="main-content">
        {/* 01 — COMPACT TEXT-ONLY HERO */}
        <section
          aria-labelledby="our-projects-heading"
          className="bg-[hsl(var(--paper-grey))] px-4 py-10 text-center text-[hsl(var(--ink))] md:flex md:min-h-[250px] md:items-center md:py-12"
        >
          <div className="container-wide mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-3 flex items-center justify-center gap-2 text-xs text-[hsl(var(--ink-soft))]">
              <Link href="/" className="transition-colors hover:text-[hsl(var(--primary))]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-medium text-[hsl(var(--gold-ink))]">
                Our Projects
              </span>
            </nav>

            <p className="font-mono-brand text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold-ink))]">
              OUR WORK SPEAKS FOR ITSELF
            </p>
            <h1
              id="our-projects-heading"
              className="mt-2 font-display text-[32px] font-bold leading-tight tracking-tight text-[hsl(var(--ink))] sm:text-[36px] md:text-[48px]"
            >
              Our Projects
            </h1>
            <p className="mt-2 text-base font-medium text-[hsl(var(--gold-ink))] md:text-lg">
              Built with Precision. Designed to Last.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[hsl(var(--ink-soft))] md:text-[15px]">
              Explore our portfolio of home renovations, basement developments, detached garages and outdoor living
              projects across Calgary. Discover the quality, craftsmanship and attention to detail behind every Falcon
              transformation.
            </p>
          </div>
        </section>

        {/* 02 & 03 — DIVISION & SERVICE FILTERS + UNIFORM PHOTO GRID */}
        <section aria-label="Project photo gallery" className="bg-white py-8 md:py-12">
          <div className="container-wide">
            <div
              role="group"
              aria-label="Filter projects by service division"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category.key;
                const isAll = category.key === 'all';
                const count = getCategoryPhotoCount(category.key);
                return (
                  <button
                    key={category.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category.key)}
                    data-testid={`button-gallery-category-${category.key}`}
                    className={cn(
                      'f-focus flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border px-3 py-2.5 text-center text-xs font-semibold transition-colors sm:text-[13px]',
                      isAll && 'col-span-2 sm:col-span-1',
                      isActive
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[#161719]'
                        : 'border-[#E5E7EB] bg-[#F3F4F6] text-[#161719] hover:border-[hsl(var(--primary))]',
                    )}
                  >
                    <CategoryIcon categoryKey={category.key} active={isActive} />
                    <span className="leading-snug">{category.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 text-[11px] font-medium tabular-nums',
                        isActive ? 'bg-[#161719]/15 text-[#161719]' : 'bg-black/5 text-[#4B5563]',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Service sub-filters when a specific division is selected */}
            {divisionServices.length > 0 && activeCategory !== 'all' && (
              <div
                role="group"
                aria-label={`Filter ${activeCategoryMeta.label} by service`}
                className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-3.5"
                data-testid="gallery-service-subfilters"
              >
                <button
                  type="button"
                  aria-pressed={activeService === 'all'}
                  onClick={() => handleSelectService('all')}
                  data-testid="button-gallery-service-all"
                  className={cn(
                    'f-focus inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    activeService === 'all'
                      ? 'border-[#161719] bg-[#161719] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[hsl(var(--primary))] hover:text-[#161719]',
                  )}
                >
                  <span>All {activeCategoryMeta.label}</span>
                  <span className={cn('text-[11px] tabular-nums', activeService === 'all' ? 'text-white/75' : 'text-[#6B7280]')}>
                    ({getCategoryPhotoCount(activeCategory)})
                  </span>
                </button>
                {divisionServices.map((service) => {
                  const isActive = activeService === service.key;
                  const count = getServicePhotoCount(activeCategory as ProjectDivisionKey, service.key);
                  return (
                    <button
                      key={service.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectService(service.key)}
                      data-testid={`button-gallery-service-${service.key}`}
                      className={cn(
                        'f-focus inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                        isActive
                          ? 'border-[#161719] bg-[#161719] text-white'
                          : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[hsl(var(--primary))] hover:text-[#161719]',
                      )}
                    >
                      <span>{service.label}</span>
                      <span className={cn('text-[11px] tabular-nums', isActive ? 'text-white/75' : 'text-[#6B7280]')}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between text-xs text-[#4B5563] sm:text-sm">
              <p data-testid="text-gallery-category-count">
                Showing <strong className="font-semibold text-[#161719]">{visiblePhotos.length}</strong> of{' '}
                <strong className="font-semibold text-[#161719]">{filteredPhotos.length}</strong>{' '}
                {filteredPhotos.length === 1 ? 'project photograph' : 'project photographs'}
                {activeCategory !== 'all' ? ` in ${activeScopeLabel}` : ''}
              </p>
            </div>

            {visiblePhotos.length > 0 ? (
              <>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
                  {visiblePhotos.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={(event) => handleOpenPhoto(index, event.currentTarget)}
                      aria-label={`View full-size photograph: ${photo.alt}`}
                      data-testid={`button-gallery-photo-${index}`}
                      className="f-focus group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#F3F4F6]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/70 via-black/25 to-transparent px-2.5 pb-2 pt-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <span className="truncate text-[11px] font-medium text-white">
                          {photo.serviceLabel}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100 group-focus-visible:bg-black/20 group-focus-visible:opacity-100"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161719]/85 text-[hsl(var(--primary))]">
                          <Search size={18} />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={handleLoadMore}
                      data-testid="button-gallery-load-more"
                      className="f-focus inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#161719] bg-white px-7 py-3 text-sm font-semibold text-[#161719] transition-colors hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))]"
                    >
                      Load More ({filteredPhotos.length - visiblePhotos.length} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div
                className="mt-6 rounded-[4px] border border-[#E5E7EB] bg-[#F9FAFB] px-6 py-12 text-center"
                data-testid="gallery-empty-state"
              >
                <p className="text-base font-semibold text-[#161719]">
                  No project photographs are currently available in {activeScopeLabel}.
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5563]">
                  Select All Projects to browse our complete portfolio, or contact Falcon Contracting Inc. to discuss
                  your project.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="f-focus mt-5 inline-flex items-center justify-center rounded-[4px] bg-[hsl(var(--primary))] px-5 py-2.5 text-sm font-semibold text-[#161719]"
                >
                  View All Projects
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 04 — GET A FREE ESTIMATE */}
        <section
          aria-labelledby="our-projects-cta-heading"
          className="bg-[#161719] px-4 py-10 text-center text-white md:py-[72px]"
        >
          <div className="container-wide mx-auto max-w-2xl">
            <p className="font-mono-brand text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
              YOUR PROJECT COULD BE NEXT
            </p>
            <h2
              id="our-projects-cta-heading"
              className="mt-2 font-display text-3xl font-bold leading-tight text-white md:text-4xl"
            >
              Inspired by Our Work?
            </h2>
            <p className="mt-2 text-base font-medium text-[hsl(var(--primary))] md:text-lg">
              Let&apos;s Bring Your Vision to Life.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#D1D5DB]">
              Whether you&apos;re planning a home renovation, developing your basement, building a detached garage or
              transforming your outdoor space, Falcon Contracting Inc. is ready to bring your vision to life. Let&apos;s
              create something exceptional together.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <EstimateLink
                href={closingEstimateUrl}
                location={`gallery_cta_${activeCategory}`}
                className="f-btn f-btn-gold w-full sm:w-auto"
                testId="button-gallery-cta-estimate"
              >
                Get a Free Estimate <ArrowRight size={15} />
              </EstimateLink>
              <a
                href={phoneHref}
                onClick={() =>
                  trackFalconEvent('phone_click', {
                    location: 'gallery_cta',
                    category: activeCategory,
                  })
                }
                data-testid="link-gallery-cta-phone"
                className="f-focus inline-flex items-center gap-2 text-base font-semibold text-white transition-colors hover:text-[hsl(var(--primary))]"
              >
                <Phone size={16} className="text-[hsl(var(--primary))]" aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      {lightboxIndex !== null && (
        <ProjectsLightbox photos={filteredPhotos} initialIndex={lightboxIndex} onClose={handleCloseLightbox} />
      )}
    </div>
  );
}
