import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES, ServicePackage } from '../data/content';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServicePackage['id']) => void;
  isMobileMode: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  isMobileMode,
}) => {
  return (
    <section
      id="servicios"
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
        {/* Encabezado de sección */}
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-3 mb-7'
              : 'flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14'
          }
        >
          <div className={isMobileMode ? '' : 'max-w-2xl'}>
            <p
              className={
                isMobileMode
                  ? 'text-xs font-semibold mb-1.5'
                  : 'text-sm font-semibold mb-2.5'
              }
              style={{ color: 'var(--brand-pink)' }}
            >
              Tarifas claras y montaje sin preocupaciones
            </p>
            <h2
              className={`font-display font-bold headline-balance tracking-[-0.015em] ${
                isMobileMode
                  ? 'text-[1.6rem] leading-[1.16]'
                  : 'text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.14]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              Nuestros servicios para cumpleaños y eventos infantiles
            </h2>
          </div>

          <p
            className={
              isMobileMode
                ? 'text-sm leading-[1.6]'
                : 'text-[15px] leading-[1.65] max-w-md'
            }
            style={{ color: 'var(--ink-secondary)' }}
          >
            Elige el formato que mejor encaja con el espacio y el número de peques.
            Personalizamos siempre la paleta de colores y la temática.
          </p>
        </div>

        {/* Tarjetas de servicios: una sola columna en móvil (390 px), 3 columnas en escritorio */}
        <div
          className={
            isMobileMode
              ? 'grid grid-cols-1 gap-5'
              : 'grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch'
          }
        >
          {SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between transition-transform duration-200 ${
                  isMobileMode ? 'p-5' : 'p-7 lg:p-8 hover:-translate-y-0.5'
                }`}
                style={{
                  backgroundColor: isFeatured
                    ? 'var(--bg-soft)'
                    : 'var(--bg-surface)',
                  border: isFeatured
                    ? '1.5px solid var(--brand-pink)'
                    : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-card)',
                }}
              >
                <div>
                  {/* Cabecera sin pills */}
                  <div className="flex items-baseline justify-between gap-3 mb-2.5">
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: 'var(--brand-pink)' }}
                    >
                      {service.number}. {service.name}
                    </span>
                    {isFeatured && (
                      <span
                        className="text-xs font-semibold"
                        style={{ color: 'var(--brand-pink)' }}
                      >
                        Más elegido
                      </span>
                    )}
                  </div>

                  {/* Precio con cifras tabulares */}
                  <div className="flex items-baseline gap-2 mb-2.5">
                    <span
                      className={`font-display font-bold leading-none tabular-nums tracking-tight ${
                        isMobileMode ? 'text-[2.1rem]' : 'text-[2.5rem]'
                      }`}
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {service.priceFormatted}
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      precio cerrado
                    </span>
                  </div>

                  <p
                    className={`text-[13px] font-medium ${
                      isMobileMode ? 'pb-4 mb-4' : 'pb-5 mb-5 text-sm'
                    }`}
                    style={{
                      color: 'var(--ink-muted)',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    {service.audience}
                  </p>

                  {/* Descripción exacta del servicio */}
                  <p
                    className={`leading-[1.65] ${
                      isMobileMode ? 'text-[14px] mb-4' : 'text-[15px] mb-6'
                    }`}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {service.description}
                  </p>

                  {/* Desglose claro */}
                  <ul className={isMobileMode ? 'space-y-2 mb-6' : 'space-y-2.5 mb-8'}>
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.55]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--brand-pink)' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className={`${
                    isFeatured ? 'btn-primary' : 'btn-secondary'
                  } w-full min-h-[48px] py-3 px-5 text-[15px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2`}
                  style={{ outlineColor: 'var(--brand-pink)' }}
                >
                  <span>Reservar pack {service.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
