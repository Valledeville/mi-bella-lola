import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';
import { LolaLogo } from './LolaLogo';

type LegalKey = 'aviso' | 'privacidad' | 'cookies';

const LEGAL_COPY: Record<LegalKey, { title: string; body: string }> = {
  aviso: {
    title: 'Aviso legal',
    body: 'Mi bella Lola Eventos Infantiles S.L. (datos ficticios de demostración) · CIF B-88123456 · C/ de la Ilusión 14, 28010 Madrid · Teléfono: 612 345 678 · Correo: hola@mibellalola.es. Todos los textos e imágenes de esta maqueta tienen carácter ilustrativo para la presentación del proyecto web.',
  },
  privacidad: {
    title: 'Política de privacidad',
    body: 'Los datos facilitados mediante el formulario de reserva (nombre, teléfono, fecha del evento y comentarios) se tratarían exclusivamente para gestionar solicitudes de presupuesto y confirmar la disponibilidad del servicio, conforme al RGPD y la LOPDGDD. En esta versión de ejemplo no se almacenan datos personales en servidores externos.',
  },
  cookies: {
    title: 'Política de cookies',
    body: 'Este sitio de demostración únicamente utiliza almacenamiento técnico local imprescindible para recordar la propuesta visual seleccionada durante tu visita y no instala cookies publicitarias ni de seguimiento de terceros.',
  },
};

interface FooterProps {
  isMobileMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isMobileMode }) => {
  const [activeLegal, setActiveLegal] = useState<LegalKey | null>(null);

  return (
    <footer
      className={isMobileMode ? 'pt-10 pb-8' : 'pt-16 pb-10'}
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className={
          isMobileMode
            ? 'px-4'
            : 'max-w-[1320px] mx-auto px-6 lg:px-10'
        }
      >
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-7 pb-8'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12'
          }
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          {/* Datos del negocio */}
          <div className={`${isMobileMode ? '' : 'lg:col-span-5'} space-y-3.5`}>
            <a href="#inicio" aria-label="Volver arriba — Mi bella Lola">
              <LolaLogo size="sm" />
            </a>
            <p
              className="text-sm leading-[1.65] max-w-sm"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Organización y decoración de cumpleaños y eventos infantiles con arcos y
              mosaicos de globos, candy bar y escenografías temáticas a medida.
            </p>
            <div className="text-[13px] space-y-1" style={{ color: 'var(--ink-muted)' }}>
              <p>C/ de la Ilusión 14 · 28010 Madrid (ejemplo)</p>
              <p className="tabular-nums">
                Tel.{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:underline font-medium"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>{' '}
                ·{' '}
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:underline font-medium"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navegación + Legal */}
          <div
            className={
              isMobileMode
                ? 'grid grid-cols-2 gap-6'
                : 'lg:col-span-4 grid grid-cols-2 gap-8'
            }
          >
            <div>
              <h3
                className="font-display font-bold text-sm mb-3"
                style={{ color: 'var(--ink-primary)' }}
              >
                Navegación
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {[
                  { label: 'Servicios', href: '#servicios' },
                  { label: 'Galería', href: '#galeria' },
                  { label: 'Opiniones', href: '#opiniones' },
                  { label: 'Reservar', href: '#reservar' },
                  { label: 'Contacto', href: '#contacto' },
                  { label: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block py-0.5 hover:underline hover:text-[var(--brand-pink)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className="font-display font-bold text-sm mb-3"
                style={{ color: 'var(--ink-primary)' }}
              >
                Legal
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('aviso')}
                    className="py-0.5 hover:underline hover:text-[var(--brand-pink)] transition-colors cursor-pointer text-left"
                  >
                    Aviso legal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('privacidad')}
                    className="py-0.5 hover:underline hover:text-[var(--brand-pink)] transition-colors cursor-pointer text-left"
                  >
                    Política de privacidad
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegal('cookies')}
                    className="py-0.5 hover:underline hover:text-[var(--brand-pink)] transition-colors cursor-pointer text-left"
                  >
                    Política de cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Redes sociales */}
          <div className={isMobileMode ? '' : 'lg:col-span-3'}>
            <h3
              className="font-display font-bold text-sm mb-3"
              style={{ color: 'var(--ink-primary)' }}
            >
              Síguenos en redes
            </h3>
            <p
              className="text-sm mb-3.5 leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Descubre nuestros últimos montajes, paletas de globos y cumpleaños reales.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { name: 'Instagram', href: 'https://instagram.com' },
                { name: 'Pinterest', href: 'https://pinterest.com' },
                { name: 'Facebook', href: 'https://facebook.com' },
                { name: 'TikTok', href: 'https://tiktok.com' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 py-2 inline-flex items-center text-xs font-semibold transition-colors hover:border-[var(--brand-pink)] hover:text-[var(--brand-pink)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-btn)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`pt-6 flex flex-col gap-2 text-xs ${
            isMobileMode ? '' : 'sm:flex-row items-center justify-between'
          }`}
          style={{ color: 'var(--ink-muted)' }}
        >
          <p>© {new Date().getFullYear()} Mi bella Lola · Cumpleaños y eventos infantiles.</p>
          <p>Propuesta de diseño web · Datos de contacto y legales ficticios de ejemplo.</p>
        </div>
      </div>

      {/* Modal legal */}
      {activeLegal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={LEGAL_COPY[activeLegal].title}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="max-w-lg w-full p-5 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-card)',
              border: '1px solid var(--border-subtle)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                className="font-display font-bold text-lg sm:text-xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                {LEGAL_COPY[activeLegal].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Cerrar ventana legal"
                className="w-11 h-11 rounded-lg flex items-center justify-center cursor-pointer hover:bg-black/5"
                style={{ color: 'var(--ink-primary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p
              className="text-sm leading-[1.75]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {LEGAL_COPY[activeLegal].body}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
