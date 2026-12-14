import React, { useState } from 'react';
import { Phone, Calendar, Sparkles } from 'lucide-react';
import {
  CONTACT_INFO,
  GOOGLE_RATING_SUMMARY,
  HERO_IMAGE,
} from '../data/content';
import {
  BalloonClusterSvg,
  ConfettiScatterSvg,
  GoogleGIcon,
  StarRow,
} from './FestiveAccents';

interface HeroProps {
  onReserveClick: () => void;
  isMobileMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onReserveClick,
  isMobileMode,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className={`relative overflow-hidden ${
        isMobileMode
          ? 'pt-7 pb-10'
          : 'pt-[108px] pb-14 lg:pt-[124px] lg:pb-16'
      }`}
    >
      {/* Confeti editorial sutil en la parte superior */}
      <ConfettiScatterSvg
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 max-w-none opacity-80 ${
          isMobileMode ? 'top-0 w-[680px]' : 'top-16 w-[1320px]'
        }`}
      />

      <div
        className={
          isMobileMode
            ? 'px-4 relative'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10 relative'
        }
      >
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-6'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch'
          }
        >
          {/* Columna de texto, botones y valoración Google */}
          <div
            className={
              isMobileMode
                ? 'flex flex-col'
                : 'lg:col-span-6 flex flex-col justify-center py-2 lg:py-6'
            }
          >
            <p
              className={
                isMobileMode
                  ? 'text-xs font-semibold tracking-wide mb-2.5'
                  : 'text-sm font-semibold tracking-wide mb-4'
              }
              style={{ color: 'var(--brand-pink)' }}
            >
              Cumpleaños y eventos infantiles a medida · Globos y candy bar
            </p>

            <h1
              className={`font-display font-bold headline-balance tracking-[-0.02em] ${
                isMobileMode
                  ? 'text-[1.85rem] leading-[1.12] mb-4'
                  : 'leading-[1.09] text-[clamp(2.25rem,3.6vw,3.55rem)] mb-6'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              Estamos aquí para hacer de tu cumpleaños una experiencia inolvidable
            </h1>

            <p
              className={
                isMobileMode
                  ? 'text-[15px] leading-[1.6] mb-6'
                  : 'text-[17px] leading-[1.68] max-w-[54ch] mb-8'
              }
              style={{ color: 'var(--ink-secondary)' }}
            >
              Diseñamos y montamos arcos orgánicos, mosaicos de globos, mesas dulces y
              escenografías temáticas completas para que disfrutes de su gran día sin estrés.
            </p>

            {/* Botones principales */}
            <div
              className={
                isMobileMode
                  ? 'grid grid-cols-1 gap-3 mb-6'
                  : 'flex flex-wrap items-center gap-4 mb-9'
              }
            >
              <button
                type="button"
                onClick={onReserveClick}
                className={`btn-primary inline-flex items-center justify-center gap-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isMobileMode
                    ? 'w-full min-h-[48px] px-5 text-[15px]'
                    : 'px-7 py-3.5 text-base'
                }`}
                style={{ outlineColor: 'var(--brand-pink)' }}
              >
                <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                Reservar fecha
              </button>

              <a
                href={CONTACT_INFO.phoneHref}
                className={`btn-secondary inline-flex items-center justify-center gap-2.5 font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isMobileMode
                    ? 'w-full min-h-[48px] px-5 text-[15px]'
                    : 'px-7 py-3.5 text-base'
                }`}
                style={{ outlineColor: 'var(--brand-pink)' }}
              >
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                Llamar ahora
              </a>
            </div>

            {/* Valoración de Google con estrellas (4,7 de 128 opiniones) */}
            <a
              href="#opiniones"
              className={`group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 w-fit ${
                isMobileMode ? 'pt-4' : 'pt-6'
              }`}
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <GoogleGIcon className="w-5 h-5 shrink-0" />
              <StarRow rating={4.7} size={isMobileMode ? 'sm' : 'md'} />
              <span
                className="text-[15px] font-bold tabular-nums"
                style={{ color: 'var(--ink-primary)' }}
              >
                {GOOGLE_RATING_SUMMARY.score}
              </span>
              <span
                className="text-[14px] group-hover:underline"
                style={{ color: 'var(--ink-secondary)' }}
              >
                de <strong className="tabular-nums">{GOOGLE_RATING_SUMMARY.totalReviews}</strong> opiniones en Google
              </span>
            </a>
          </div>

          {/* Fotografía editorial principal */}
          <div
            className={
              isMobileMode
                ? 'relative'
                : 'lg:col-span-6 relative flex items-stretch'
            }
          >
            {!isMobileMode && (
              <>
                <BalloonClusterSvg
                  variant="right"
                  className="hidden xl:block balloon-float pointer-events-none absolute -top-12 -right-14 w-36 h-44 z-0"
                />
                <BalloonClusterSvg
                  variant="left"
                  className="hidden xl:block balloon-float-delayed pointer-events-none absolute -bottom-10 -left-14 w-32 h-40 z-0"
                />
              </>
            )}

            <div
              className={`relative z-10 w-full overflow-hidden ${
                isMobileMode
                  ? 'aspect-[4/3]'
                  : 'min-h-[340px] lg:min-h-[480px]'
              }`}
              style={{
                borderRadius: 'var(--radius-card)',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-soft)',
              }}
            >
              {!imgError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Sparkles
                    className="w-9 h-9 mb-2.5"
                    style={{ color: 'var(--brand-pink)' }}
                  />
                  <p className="font-display font-semibold text-base">
                    Decoración de cumpleaños Mi bella Lola
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pt-10 pb-3.5">
                <p
                  className={
                    isMobileMode
                      ? 'text-xs font-medium text-white/95 leading-snug'
                      : 'text-sm font-medium text-white/95'
                  }
                >
                  Arcos orgánicos de globos, mesas dulces y montaje en tu salón o jardín
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
