import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/content';

const CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'mosaicos', label: 'Mosaicos de globos' },
  { id: 'tematicos', label: 'Temáticos' },
  { id: 'candybar', label: 'Candy bar' },
];

interface GallerySectionProps {
  isMobileMode: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  isMobileMode,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems: GalleryItem[] =
    activeCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="galeria"
      className={
        isMobileMode
          ? 'py-12 scroll-mt-16'
          : 'py-20 lg:py-24 scroll-mt-20'
      }
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className={
          isMobileMode
            ? 'px-4'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10'
        }
      >
        {/* Cabecera + filtros interactivos */}
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-4 mb-6'
              : 'flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12'
          }
        >
          <div className={isMobileMode ? '' : 'max-w-xl'}>
            <p
              className={
                isMobileMode
                  ? 'text-xs font-semibold mb-1.5'
                  : 'text-sm font-semibold mb-2.5'
              }
              style={{ color: 'var(--brand-pink)' }}
            >
              Inspiración de eventos y montajes de ejemplo
            </p>
            <h2
              className={`font-display font-bold headline-balance tracking-[-0.015em] ${
                isMobileMode
                  ? 'text-[1.6rem] leading-[1.16]'
                  : 'text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.14]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              Galería de mosaicos de globos y cumpleaños temáticos
            </h2>
          </div>

          {/* Controles interactivos de filtro */}
          <div
            role="tablist"
            aria-label="Filtrar galería por tipo de montaje"
            className={
              isMobileMode
                ? 'flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1'
                : 'flex flex-wrap items-center gap-2'
            }
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isMobileMode
                      ? 'min-h-[44px] px-4 text-[13px]'
                      : 'px-4 py-2 text-sm'
                  }`}
                  style={{
                    borderRadius: 'var(--radius-btn)',
                    backgroundColor: selected
                      ? 'var(--brand-pink)'
                      : 'var(--bg-surface)',
                    color: selected ? '#ffffff' : 'var(--ink-secondary)',
                    border: selected
                      ? '1px solid var(--brand-pink)'
                      : '1px solid var(--border-subtle)',
                    outlineColor: 'var(--brand-pink)',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mosaico fotográfico: una columna limpia en 390px, bento asimétrico en escritorio */}
        <div
          className={
            isMobileMode
              ? 'grid grid-cols-1 gap-5'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6'
          }
        >
          {visibleItems.map((item, idx) => {
            const colSpanClass = isMobileMode
              ? ''
              : activeCategory === 'todos' && item.featuredSpan
                ? 'lg:col-span-7'
                : activeCategory === 'todos'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

            const isFailed = Boolean(failedImages[item.id]);

            return (
              <figure
                key={item.id}
                className={`${colSpanClass} group overflow-hidden flex flex-col`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-card)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset ${
                    isMobileMode
                      ? 'aspect-[4/3]'
                      : 'aspect-[4/3] lg:h-[340px] lg:aspect-auto'
                  }`}
                  style={{
                    backgroundColor: 'var(--bg-band)',
                    outlineColor: 'var(--brand-pink)',
                  }}
                  aria-label={`Ampliar fotografía: ${item.title}`}
                >
                  {!isFailed ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <Sparkles
                        className="w-8 h-8 mb-2"
                        style={{ color: 'var(--brand-pink)' }}
                      />
                      <span className="font-display font-semibold">
                        {item.title}
                      </span>
                    </div>
                  )}

                  <span
                    className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-opacity duration-200 bg-black/55 text-white ${
                      isMobileMode ? 'opacity-90' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </button>

                <figcaption
                  className={
                    isMobileMode
                      ? 'p-4 flex flex-col gap-1'
                      : 'p-5 lg:p-6 flex flex-col gap-1.5'
                  }
                >
                  <div
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span style={{ color: 'var(--brand-pink)' }}>
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.packRef}</span>
                  </div>
                  <h3
                    className={`font-display font-bold ${
                      isMobileMode ? 'text-[17px]' : 'text-lg'
                    }`}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[13.5px] leading-[1.6]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 lg:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-card)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Cerrar imagen ampliada"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer hover:bg-black/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black/5 max-h-[68vh] overflow-hidden flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer hover:bg-black/80 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % visibleItems.length
                      )
                    }
                    aria-label="Foto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer hover:bg-black/80 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: 'var(--brand-pink)' }}
                >
                  {activePhoto.categoryLabel} · {activePhoto.packRef}
                </p>
                <h3
                  className="font-display font-bold text-lg sm:text-xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {activePhoto.title}
                </h3>
                <p
                  className="text-sm mt-1"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {activePhoto.caption}
                </p>
              </div>
              <span
                className="text-xs font-semibold tabular-nums shrink-0"
                style={{ color: 'var(--ink-muted)' }}
              >
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
