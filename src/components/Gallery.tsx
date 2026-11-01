import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { galleryItems, galleryFilters, type GalleryItem } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

type Filter = (typeof galleryFilters)[number]['value'];

export default function Gallery() {
  const { ref, visible } = useReveal();
  const [filter, setFilter] = useState<Filter>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered: GalleryItem[] =
    filter === 'all'
      ? galleryItems
      : galleryItems.filter((i) => i.category === filter);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () =>
      setLightbox((idx) => {
        if (idx === null) return idx;
        return (idx + 1) % filtered.length;
      }),
    [filtered.length],
  );
  const prev = useCallback(
    () =>
      setLightbox((idx) => {
        if (idx === null) return idx;
        return (idx - 1 + filtered.length) % filtered.length;
      }),
    [filtered.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, closeLightbox, next, prev]);

  return (
    <section id="gallery" className="bg-ivory py-24 lg:py-32">
      <div
        ref={ref}
        className={`container-lux reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="section-eyebrow">Portfolio</p>
          <h2 className="section-title">A Glimpse of Our Work</h2>
          <p className="mt-5 text-lg leading-relaxed text-brown/60">
            Browse a selection of braiding, hairstyling and nail looks. Tap any
            photo to view it full size.
          </p>
        </div>

        {/* filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {galleryFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                filter === f.value
                  ? 'bg-gold text-ivory shadow-md shadow-gold/30'
                  : 'bg-cream text-brown/70 hover:bg-blush/50 hover:text-brown'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightbox(idx)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-cream shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-brown/10"
              aria-label={`View photo: ${item.alt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brown/60 via-brown/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="flex items-center gap-2 p-5 text-left text-ivory">
                  <ZoomIn className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.category}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brown-dark/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            onClick={closeLightbox}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20"
            aria-label="Close viewer"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 sm:left-8"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <figure
            className="max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-h-[80vh] w-auto rounded-lg object-contain shadow-2xl animate-scale-in"
            />
            <figcaption className="mt-4 text-center text-sm text-ivory/70">
              {filtered[lightbox].alt} · {lightbox + 1} / {filtered.length}
            </figcaption>
          </figure>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 sm:right-8"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
