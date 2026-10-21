import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type ProjectSlide = {
  image: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export function ServiceProjectCarousel({ photos, serviceName }: { photos: ProjectSlide[]; serviceName: string }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  if (!photos.length) return null;
  const move = (direction: number) => setIndex((current) => (current + direction + photos.length) % photos.length);
  const multiple = photos.length > 1;
  const controlClass = 'inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--primary))]';

  return (
    <section className="border-t border-[hsl(var(--border))] py-16 md:py-20" aria-label={`${serviceName} project photos`}>
      <div className="container-wide">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Our work</p>
            <h2 className="font-display text-3xl font-medium md:text-4xl">Previous projects.</h2>
            <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">Browse project photos and construction details.</p>
          </div>
          {multiple && (
            <div className="flex items-center gap-3">
              <button type="button" className={controlClass} onClick={() => move(-1)} aria-label="Previous project photo" data-testid="project-carousel-previous"><ChevronLeft size={22} /></button>
              <button type="button" className={controlClass} onClick={() => move(1)} aria-label="Next project photo" data-testid="project-carousel-next"><ChevronRight size={22} /></button>
            </div>
          )}
        </div>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={`${serviceName} photos`}
          tabIndex={multiple ? 0 : undefined}
          className="overflow-hidden border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--primary))]"
          style={{ touchAction: 'pan-y pinch-zoom' }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              move(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
          onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
          onTouchEnd={(event) => {
            if (touchStart.current !== null && event.changedTouches.length) {
              const distance = touchStart.current - event.changedTouches[0].clientX;
              if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1);
            }
            touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          data-testid="service-project-carousel"
        >
          <div className="flex transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
            {photos.map((photo, photoIndex) => (
              <figure key={photo.image} className="min-w-0 shrink-0 basis-full" role="group" aria-roledescription="slide" aria-label={`${photoIndex + 1} of ${photos.length}`} aria-hidden={photoIndex !== index}>
                <div className="flex h-[320px] items-center justify-center bg-black/20 sm:h-[440px] lg:h-[560px]">
                  <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading={photoIndex === 0 ? 'eager' : 'lazy'} decoding="async" draggable={false} className="h-full w-full object-contain" />
                </div>
                <figcaption className="border-t border-[hsl(var(--border))] px-5 py-4 text-sm text-[hsl(var(--muted-foreground))] md:px-6">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="font-mono-brand text-xs text-[hsl(var(--muted-foreground))]" aria-live="polite" aria-atomic="true" data-testid="project-carousel-count">Photo {index + 1} of {photos.length}</p>
          {multiple && <p className="text-xs text-[hsl(var(--muted-foreground))]">Use the arrows or swipe to browse.</p>}
        </div>
      </div>
    </section>
  );
}
