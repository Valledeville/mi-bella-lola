import React, { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  EXTRA_GOOGLE_REVIEWS,
  GOOGLE_RATING_SUMMARY,
  GOOGLE_REVIEWS,
} from '../data/content';
import { GoogleGIcon, StarRow } from './FestiveAccents';

interface ReviewsSectionProps {
  isMobileMode: boolean;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  isMobileMode,
}) => {
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section
      id="opiniones"
      className={
        isMobileMode
          ? 'py-12 scroll-mt-16'
          : 'py-20 lg:py-24 scroll-mt-20'
      }
    >
      <div
        className={
          isMobileMode
            ? 'px-4'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10'
        }
      >
        {/* Encabezado + resumen Google */}
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-4 mb-7'
              : 'flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14'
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
              Familias que ya han celebrado con nosotras
            </p>
            <h2
              className={`font-display font-bold headline-balance tracking-[-0.015em] ${
                isMobileMode
                  ? 'text-[1.6rem] leading-[1.16]'
                  : 'text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.14]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              Opiniones verificadas en Google
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <GoogleGIcon className="w-6 h-6 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="font-display font-bold text-xl tabular-nums leading-none"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {GOOGLE_RATING_SUMMARY.score}
                </span>
                <StarRow rating={4.7} size="sm" />
              </div>
              <p
                className="text-xs mt-1 tabular-nums"
                style={{ color: 'var(--ink-muted)' }}
              >
                Basado en {GOOGLE_RATING_SUMMARY.totalReviews} opiniones de Google
              </p>
            </div>
          </div>
        </div>

        {/* Tres reseñas destacadas */}
        <div
          className={
            isMobileMode
              ? 'grid grid-cols-1 gap-4'
              : 'grid grid-cols-1 lg:grid-cols-3 gap-7'
          }
        >
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className={`card-surface flex flex-col justify-between ${
                isMobileMode ? 'p-5 gap-4' : 'p-7 gap-6'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <StarRow rating={review.rating} size="sm" />
                  <GoogleGIcon className="w-4 h-4 opacity-80" />
                </div>
                <p
                  className={
                    isMobileMode
                      ? 'text-[14px] leading-[1.65]'
                      : 'text-[15px] leading-[1.7]'
                  }
                  style={{ color: 'var(--ink-primary)' }}
                >
                  «{review.text}»
                </p>
              </div>

              <div
                className="flex items-center gap-3 pt-4"
                style={{ borderTop: '1px solid var(--border-subtle)' }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-accent-tint)',
                    color: 'var(--brand-pink)',
                  }}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p
                    className="text-sm font-bold truncate"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {review.author}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {review.serviceUsed} · {review.date}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Enlace «Ver todas en Google» */}
        <div
          className={
            isMobileMode
              ? 'mt-6 flex justify-center'
              : 'mt-10 flex justify-center lg:justify-start'
          }
        >
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-[15px] font-bold hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
            style={{
              color: 'var(--brand-pink)',
              outlineColor: 'var(--brand-pink)',
            }}
          >
            <span>Ver todas en Google</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Modal de vista completa de reseñas de Google */}
      {showAllModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reseñas de Mi bella Lola en Google"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-card)',
              border: '1px solid var(--border-subtle)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-start justify-between gap-4 pb-4 mb-5"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center gap-3">
                <GoogleGIcon className="w-7 h-7" />
                <div>
                  <h3
                    className="font-display font-bold text-lg sm:text-xl"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Mi bella Lola en Google
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-sm tabular-nums">
                      {GOOGLE_RATING_SUMMARY.score}
                    </span>
                    <StarRow rating={4.7} size="sm" />
                    <span
                      className="text-xs tabular-nums"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      ({GOOGLE_RATING_SUMMARY.totalReviews} opiniones)
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Cerrar reseñas"
                className="w-11 h-11 rounded-lg flex items-center justify-center cursor-pointer hover:bg-black/5"
                style={{ color: 'var(--ink-primary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              {[...GOOGLE_REVIEWS, ...EXTRA_GOOGLE_REVIEWS].map((rev) => (
                <div
                  key={rev.id}
                  className="pb-5"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p
                      className="text-sm font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {rev.author}
                    </p>
                    <span
                      className="text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {rev.date}
                    </span>
                  </div>
                  <div className="mb-2">
                    <StarRow rating={rev.rating} size="sm" />
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>

            <p
              className="mt-5 text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              Vista de demostración con reseñas de ejemplo. En la versión definitiva
              este enlace apunta directamente a la ficha real de Google Business
              Profile de Mi bella Lola.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
