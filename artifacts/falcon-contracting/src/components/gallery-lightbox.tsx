import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type GalleryPhoto = { image: string; title: string; alt: string; caption: string; label: string; width: number; height: number };

export function GalleryLightbox({ photos, initialIndex, onClose }: { photos: GalleryPhoto[]; initialIndex: number; onClose: () => void }) {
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
    <div ref={dialog} className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/95 px-4 pb-6 pt-20 md:px-20" role="dialog" aria-modal="true" aria-label="Project photo viewer"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); onClose(); }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
        if (event.key === 'Tab') {
          const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>('button');
          if (!buttons?.length) return;
          const first = buttons[0], last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }}>
      <button ref={closeButton} type="button" onClick={onClose} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close photo viewer" data-testid="button-lightbox-close"><X size={24} /></button>
      <div className="w-full max-w-6xl">
        <div className="relative" style={{ touchAction: 'pan-y pinch-zoom' }}
          onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
          onTouchEnd={(event) => {
            if (touchStart.current !== null && event.changedTouches.length) {
              const distance = touchStart.current - event.changedTouches[0].clientX;
              if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1);
            }
            touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}>
          <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} className="h-[48vh] w-full object-contain md:h-[62vh]" data-testid="img-lightbox-photo" />
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 text-white">
          <button type="button" disabled={photos.length < 2} onClick={() => move(-1)} className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 disabled:opacity-40" aria-label="Previous gallery photo" data-testid="button-lightbox-previous"><ChevronLeft /></button>
          <p aria-live="polite" aria-atomic="true" className="text-sm" data-testid="text-lightbox-count">Photo {index + 1} of {photos.length}</p>
          <button type="button" disabled={photos.length < 2} onClick={() => move(1)} className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 disabled:opacity-40" aria-label="Next gallery photo" data-testid="button-lightbox-next"><ChevronRight /></button>
        </div>
        <h2 className="mt-5 font-display text-xl text-white md:text-2xl" data-testid="text-lightbox-title">{photo.title}</h2>
        <p className="mt-2 text-sm leading-6 text-white/70">{photo.caption}</p>
        <p className="mt-3 text-xs text-white/60">{photo.label} · Use the arrows, keyboard or swipe to browse.</p>
      </div>
    </div>
  );
}
