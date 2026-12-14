import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

interface ContactSectionProps {
  isMobileMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  isMobileMode,
}) => {
  return (
    <section
      id="contacto"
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
        <div className={isMobileMode ? 'mb-6' : 'max-w-xl mb-12'}>
          <p
            className={
              isMobileMode
                ? 'text-xs font-semibold mb-1.5'
                : 'text-sm font-semibold mb-2.5'
            }
            style={{ color: 'var(--brand-pink)' }}
          >
            Trato directo y cercano
          </p>
          <h2
            className={`font-display font-bold headline-balance tracking-[-0.015em] ${
              isMobileMode
                ? 'text-[1.6rem] leading-[1.16]'
                : 'text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.14]'
            }`}
            style={{ color: 'var(--ink-primary)' }}
          >
            Contacto directo
          </h2>
          <p
            className={`mt-2.5 leading-[1.65] ${
              isMobileMode ? 'text-sm' : 'text-[15px]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            ¿Prefieres hablar directamente o preguntarnos una duda rápida sobre una
            temática? Llámanos o escríbenos cuando te venga mejor.
          </p>
        </div>

        <div
          className={
            isMobileMode
              ? 'grid grid-cols-1 gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch'
          }
        >
          {/* Teléfono móvil */}
          <div
            className={`${
              isMobileMode ? 'p-5 gap-5' : 'lg:col-span-5 p-7 gap-6'
            } card-surface flex flex-col justify-between`}
          >
            <div>
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{
                  backgroundColor: 'var(--bg-accent-tint)',
                  color: 'var(--brand-pink)',
                }}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <p
                className="text-xs font-semibold mb-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                Teléfono y WhatsApp
              </p>
              <a
                href={CONTACT_INFO.phoneHref}
                className={`font-display font-bold tabular-nums hover:underline ${
                  isMobileMode ? 'text-2xl' : 'text-2xl sm:text-[1.75rem]'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <p
                className="text-sm mt-2 leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Atendemos llamadas y mensajes de WhatsApp para consultas rápidas de
                fechas y presupuestos.
              </p>
            </div>

            <div
              className={
                isMobileMode
                  ? 'grid grid-cols-1 gap-2.5'
                  : 'flex flex-wrap items-center gap-3'
              }
            >
              <a
                href={CONTACT_INFO.phoneHref}
                className="btn-primary min-h-[46px] px-5 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Llamar ahora
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[46px] px-5 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Correo electrónico */}
          <div
            className={`${
              isMobileMode ? 'p-5 gap-5' : 'lg:col-span-4 p-7 gap-6'
            } card-surface flex flex-col justify-between`}
          >
            <div>
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{
                  backgroundColor: 'var(--bg-accent-tint)',
                  color: 'var(--brand-pink)',
                }}
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <p
                className="text-xs font-semibold mb-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                Correo electrónico
              </p>
              <a
                href={CONTACT_INFO.emailHref}
                className={`font-display font-bold break-all hover:underline ${
                  isMobileMode ? 'text-xl' : 'text-xl sm:text-2xl'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {CONTACT_INFO.email}
              </a>
              <p
                className="text-sm mt-2 leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Ideal si quieres enviarnos fotos de inspiración, medidas del salón o
                ideas de temática.
              </p>
            </div>

            <div>
              <a
                href={CONTACT_INFO.emailHref}
                className={`btn-secondary min-h-[46px] px-5 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                  isMobileMode ? 'w-full' : ''
                }`}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Enviar correo
              </a>
            </div>
          </div>

          {/* Horario y zona */}
          <div
            className={`${
              isMobileMode ? 'p-5 gap-4' : 'md:col-span-2 lg:col-span-3 p-7 gap-6'
            } flex flex-col justify-between`}
            style={{
              backgroundColor: 'var(--bg-band)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-card)',
            }}
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: 'var(--brand-pink)' }}
                  aria-hidden="true"
                />
                <div>
                  <p
                    className="text-xs font-semibold mb-0.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Horario de atención
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: 'var(--brand-pink)' }}
                  aria-hidden="true"
                />
                <div>
                  <p
                    className="text-xs font-semibold mb-0.5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Zona de montaje
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Datos de contacto de ejemplo para la presentación del diseño web.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
